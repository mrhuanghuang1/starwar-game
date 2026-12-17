// No cloud access or real game session is needed for these tests. Node 22.13+.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
import worker from '../Worker/index.js';

const origin='https://game.example', split={phase:3,shield:0,nodes:3,ms:90000,hits:84,shots:109,kills:8,pause:0,home:62,hull:100,won:false};
import {createHash} from 'node:crypto';
const migration=readFileSync(new URL('../migrations/0002_standings.sql',import.meta.url),'utf8');
function harness(t){
 const db=new DatabaseSync(':memory:');
 db.exec(readFileSync(new URL('../migrations/0001_records.sql',import.meta.url),'utf8'));
 db.exec(migration);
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
  const res=await worker.fetch(req,env,{waitUntil:promise=>promise.catch(assert.fail)});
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
 assert.deepEqual(Object.keys(list.rows[0]),['tag','callsign','ms','progress','at','source']);
 assert.equal(JSON.stringify(list).includes(a),false);
 assert.equal(db.prepare('SELECT COUNT(*) n FROM standings').get().n,2)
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
 assert.equal(db.prepare('SELECT count(*) n FROM standings').get().n,0)
});
test('top 30 by index and safe rate-limit / database errors',async t=>{
 const {db,env,call,run}=harness(t);
 for(let i=1;i<=34;i++)await call('/finish',await run(i.toString(16).padStart(32,'0'),130000-i));
 const {rows}=await call();assert.equal(rows.length,30);assert.equal(rows[0].ms,129966);
 const plan=db.prepare('EXPLAIN QUERY PLAN SELECT substr(player,1,12),callsign,best_ms FROM standings ORDER BY (best_ms IS NULL),best_ms,progress DESC,achieved_at,player LIMIT 30').all();
 assert.match(JSON.stringify(plan),/top_runs/);
 const win=await run();
 env.RECORDS=null;await call('',undefined,503);await call('/finish',win,503);
 env.RANK_LIMIT={limit:async()=>({success:false})};await call('',undefined,429)
});

test('legacy rows and dates survive migration, rename and a repeated local import',async t=>{
 const {db,call}=harness(t);
 const id='a'.repeat(32),player=createHash('sha256').update('earth-guard:'+id).digest('hex');
 db.prepare('INSERT INTO records VALUES (?,?,?,?,?)').run(player,'原代号',220000,1700000000123,1699999700000);
 const original=db.prepare('SELECT * FROM records').get();
 db.exec(migration);db.exec(migration);
 const old=(await call('/profile',{id})).row;
 assert.equal(old.source,'v1');assert.equal(old.linked,0);
 assert.equal(old.at,original.achieved_at);
 const renamed=(await call('/profile',{id,callsign:'同名'})).row;
 assert.equal(renamed.ms,220000);assert.equal(renamed.at,old.at);
 const data={id,callsign:'同名',importMs:213000};
 const imported=(await call('/profile',data)).row;
 assert.equal(imported.linked,1);assert.equal(imported.ms,data.importMs);
 assert.equal(imported.source,'import');
 assert.deepEqual((await call('/profile',{...data,importMs:210000})).row,imported);
 await call('/profile',{...data,importMs:100},400);
 await call('/profile',{id,callsign:'<name>'},400);
 const other='b'.repeat(32);
 await call('/profile',{id:other,callsign:'同名'});
 assert.equal((await call()).rows.length,1);
 await call('/profile',{...data,id:other});
 db.exec(migration);
 assert.equal((await call()).rows.length,2);
 assert.deepEqual(db.prepare('SELECT * FROM records').get(),original)
});
test('non-finishers appear after wins, ordered by best progress, never displacing their own win',async t=>{
 const {call,plus,run}=harness(t);
 const id='e'.repeat(32),callsign='远征';
 const {ticket}=await call('/start',{id,callsign,join:true});
 assert.equal((await call()).rows[0].progress,10);
 const partial={...split,phase:2,shield:25,nodes:2,ticket,callsign};
 await call('/progress',partial,422);
 plus(split.ms);
 assert.equal((await call('/progress',partial)).row.progress,32);
 assert.equal((await call('/progress',{...partial,nodes:0})).row.progress,32);
 await call('/progress',{...partial,nodes:3},400);
 await call('/progress',{...partial,won:true},400);
 const hull={...split,ticket,callsign,hull:28};
 assert.equal((await call('/progress',hull)).row.progress,112);
 await call('/start',{id:'f'.repeat(32),callsign,join:true});
 await call('/finish',await run('1'.repeat(32)));
 assert.deepEqual((await call()).rows.map(x=>x.progress),[0,112,10]);
 const win=await call('/finish',await run(id,150000,0,callsign));
 const after=(await call('/progress',hull)).row;
 assert.equal(after.ms,win.ms);assert.equal(after.at,win.at);
 const slower=(await call('/profile',{id,callsign,importMs:160000})).row;
 assert.equal(slower.ms,win.ms);assert.equal(slower.at,win.at);
 assert.equal((await call()).rows.length,3)
});
