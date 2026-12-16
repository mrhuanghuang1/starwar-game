// No cloud access or real game session is needed for these tests. Node 22.13+.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
import worker from '../Worker/index.js';

const origin='https://game.example', split={phase:3,shield:0,nodes:3,ms:90000,hits:84,shots:109,kills:8,pause:0,home:62,hull:100,won:false};
function harness(t){
 const db=new DatabaseSync(':memory:');
 db.exec(readFileSync(new URL('../migrations/0001_records.sql',import.meta.url),'utf8'));
 t.after(()=>db.close());
 t.mock.timers.enable({apis:['Date'],now:1800000000000});
 const plus=n=>t.mock.timers.tick(n);
 const env={RANK_KEY:crypto.randomUUID(),RECORDS:{prepare(sql){
  const statement=db.prepare(sql);
  return {all:()=>({results:statement.all()}),bind:(...values)=>({first:()=>statement.get(Object.fromEntries(values.map((v,i)=>[i+1,v])))})}
 }}};
 async function call(path='',data,code=200,from=origin){
  const req=new Request(origin+'/api/ranks'+path,{headers:{Origin:from,'Content-Type':'application/json'},
    method:data?'POST':'GET',body:JSON.stringify(data)});
  const res=await worker.fetch(req,env,{});
  const body=await res.json();
  assert.equal(res.status,code,path+' '+JSON.stringify(body));return body
 }
 const start=async(id='0'.repeat(32))=>(await call('/start',{id})).ticket;
 async function run(id,ms=123456,pause=0,callsign='应龙'){
  const startToken=await start(id);plus(split.ms);
  const {ticket}=await call('/split',{...split,ticket:startToken});
  plus(ms-split.ms+pause);
  return {...split,ms,pause,hits:105,hull:0,won:true,ticket,callsign}
 }
 return {db,env,call,start,run,plus}
}

test('fastest time per browser, pause exclusion, duplicate and stale tickets, no raw credential on the board',async t=>{
 const {db,call,run}=harness(t);
 const a='7'.repeat(32),b='c'.repeat(32);
 const win=await run(a,140000,35000);
 const best=await call('/finish',win);
 assert.equal(best.improved,true);assert.equal(best.ms,140000);
 await call('/finish',win,409);
 const old=await run(a,121000);
 const slow=await call('/finish',await run(a,200000));
 assert.equal(slow.ms,140000);assert.equal(slow.improved,false);
 await call('/finish',{...old,pause:200000},409);
 await call('/finish',await run(b,135555,0,'远航'));
 await call('/finish',await run(a,135555));
 const list=await call();
 assert.deepEqual(list.rows.map(x=>[x.callsign,x.ms]),[['远航',135555],['应龙',135555]]);
 assert.deepEqual(Object.keys(list.rows[0]),['tag','callsign','ms']);
 assert.equal(JSON.stringify(list).includes(a),false);
 assert.equal(db.prepare('SELECT COUNT(*) n FROM records').get().n,2)
});
test('invalid requests, stage skipping, forged or expired signatures, impossible timings, unverifiable victory',async t=>{
 const {db,call,start,plus,run}=harness(t);
 await call('/start',{id:'x'},400);
 await call('/start',{id:'x'.repeat(1700)},413);
 await call('/start',{id:'3'.repeat(32)},403,'https://elsewhere.example');
 const ticket=await start();await call('/split',{ticket,...split},422);
 plus(split.ms);
 await call('/finish',{ticket,...split},403);
 await call('/split',{ticket,...split,nodes:2},400);
 await call('/split',{ticket:ticket.slice(0,-1)+(ticket.endsWith('0')?'1':'0'),...split},403);
 const win=await run();
 for(const data of [{won:false},{hull:1},{hits:4},{ms:100000},{ms:250000},{pause:41000}])
  await call('/finish',{...win,...data},422);
 for(const data of [{ms:1500},{ms:123456.9},{home:0},{callsign:'<script>'},{shots:999999}])
  await call('/finish',{...win,...data},400);
 plus(14400001);await call('/finish',win,403);
 assert.equal(db.prepare('SELECT count(*) n FROM records').get().n,0)
});
test('top 20 by index and safe rate-limit / database errors',async t=>{
 const {db,env,call,run}=harness(t);
 for(let i=1;i<=23;i++)await call('/finish',await run(i.toString(16).padStart(32,'0'),130000-i));
 const {rows}=await call();assert.equal(rows.length,20);assert.equal(rows[0].ms,129977);
 const plan=db.prepare('EXPLAIN QUERY PLAN SELECT substr(player,1,12),callsign,best_ms FROM records ORDER BY best_ms,achieved_at,player LIMIT 20').all();
 assert.match(JSON.stringify(plan),/fastest/);
 const win=await run();
 env.RECORDS=null;await call('',undefined,503);await call('/finish',win,503);
 env.RANK_LIMIT={limit:async()=>({success:false})};await call('',undefined,429)
});
