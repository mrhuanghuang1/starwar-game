// Matching static files are served directly by Workers Assets, even if D1 is down.
const FIELDS = 'substr(player,1,12) AS tag, callsign, best_ms AS ms, progress, achieved_at AS at, source';
const TOP = `SELECT ${FIELDS} FROM standings
 ORDER BY (best_ms IS NULL), best_ms, progress DESC, achieved_at, player LIMIT 30`;
const MINE = `SELECT ${FIELDS}, imported_ms IS NOT NULL AS linked FROM standings WHERE player=?1`;
const RENAME = `UPDATE standings SET callsign=?2 WHERE player=?1 AND callsign<>?2
 RETURNING ${FIELDS}, imported_ms IS NOT NULL AS linked`;
// A browser can link one pre-existing local best. Never use a nickname as an
// identity. A slower or equal import must not change the original finish date.
const IMPORT = `INSERT INTO standings(player,callsign,best_ms,achieved_at,imported_ms,source)
 VALUES (?1,?2,?3,?4,?3,'import')
 ON CONFLICT(player) DO UPDATE SET
   callsign=excluded.callsign, imported_ms=excluded.best_ms,
   source=CASE WHEN best_ms IS NULL OR excluded.best_ms<best_ms THEN 'import' ELSE source END,
   achieved_at=CASE WHEN best_ms IS NULL OR excluded.best_ms<best_ms THEN excluded.achieved_at ELSE achieved_at END,
   best_ms=min(coalesce(best_ms,excluded.best_ms),excluded.best_ms), progress=0
 WHERE imported_ms IS NULL
 RETURNING ${FIELDS}, imported_ms IS NOT NULL AS linked`;
// Joining a battle can create an initial row. Only forward progress is saved.
const PROGRESS = `INSERT INTO standings(player,callsign,progress,achieved_at,source)
 VALUES (?1,?2,?3,?4,'progress')
 ON CONFLICT(player) DO UPDATE SET progress=excluded.progress, achieved_at=excluded.achieved_at
 WHERE best_ms IS NULL AND progress<excluded.progress
 RETURNING ${FIELDS}`;
// Consume a run and update the personal best in the same atomic statement.
// Concurrent retries and older tickets cannot replace a newer result.
const SAVE = `INSERT INTO standings (player,callsign,best_ms,achieved_at,last_start,source)
 VALUES (?1,?2,?3,?4,?5,'run')
 ON CONFLICT(player) DO UPDATE SET
   callsign=excluded.callsign, progress=0,
   best_ms=min(coalesce(best_ms,excluded.best_ms),excluded.best_ms),
   source=CASE WHEN best_ms IS NULL OR excluded.best_ms<best_ms THEN 'run' ELSE source END,
   achieved_at=CASE WHEN best_ms IS NULL OR excluded.best_ms<best_ms THEN excluded.achieved_at ELSE achieved_at END,
   last_start=excluded.last_start
 WHERE excluded.last_start>standings.last_start
 RETURNING ${FIELDS}`;
const encoder=new TextEncoder();
const hex=buf=>Array.from(new Uint8Array(buf),b=>b.toString(16).padStart(2,'0')).join('');
const integer=(v,lo,hi)=>Number.isSafeInteger(v)&&v>=lo&&v<=hi;
const alias=/^[\p{Script=Han}a-zA-Z0-9_-]{1,12}$/u;
const json=(body,status=200,ttl=0)=>Response.json(body,{status,headers:{
 'Cache-Control':ttl?'public, max-age='+ttl:'no-store',
 'X-Content-Type-Options':'nosniff','Cross-Origin-Resource-Policy':'same-origin'
}});
function requireValid(ok,status=400){if(!ok)throw json({error:'invalid'},status)}
async function payload(req){
 requireValid(/^application\/json(?:\s*;|$)/i.test(req.headers.get('content-type')||''),415);
 requireValid(req.body && Number(req.headers.get('content-length')||0)<=1536,413);
 const reader=req.body.getReader(),decoder=new TextDecoder();
 let n=0,s='';
 for(;;){
  const {value,done}=await reader.read();if(done)break;
  n+=value.byteLength;
  if(n>1536){reader.cancel().catch(()=>{});requireValid(false,413)}
  s+=decoder.decode(value,{stream:true})
 }
 let data;
 try{data=JSON.parse(s+decoder.decode())}catch{requireValid(false)}
 requireValid(data && typeof data==='object' && !Array.isArray(data));
 return data
}
async function issue(key,data){
 const body=btoa(JSON.stringify(data));
 const mac=await crypto.subtle.sign('HMAC',key,encoder.encode(body));
 return json({ticket:body+'.'+hex(mac)})
}
async function verify(key,ticket,stage,now){
 requireValid(typeof ticket==='string'&&/^[a-zA-Z0-9+/]{1,960}={0,2}\.[0-9a-f]{64}$/.test(ticket));
 const [body,sig]=ticket.split('.');
 const bytes=Uint8Array.from(sig.match(/../g),s=>parseInt(s,16));
 requireValid(await crypto.subtle.verify('HMAC',key,bytes,encoder.encode(body)),403);
 const t=JSON.parse(atob(body));
 requireValid(t.v===1&&t.stage===stage&&t.start<=now+2000&&now-t.start<=14400000,403);
 return t
}
function checkProgress(d,t,now,final){
 requireValid(d.nodes===3&&d.phase===3&&d.shield===0&&d.home>0&&integer(d.home,1,100));
 requireValid(integer(d.ms,final?20000:12000,7200000)&&integer(d.pause,0,14400000));
 requireValid(integer(d.shots,0,12*d.ms/1000+10)&&integer(d.hits,final?4:3,40*d.ms/1000+50));
 requireValid(integer(d.kills,0,8*d.ms/1000+60));
 // OUT and solvedAt exclude the intro, pauses, and the victory shot. Allow for
 // network jitter and occasional long frames, but check BOTH legs of the run.
 const active=d.ms-(t.ms||0),paused=d.pause-(t.pause||0);
 requireValid(active>=1000 && paused>=0 && Math.abs(now-t.at-paused-active)<=5000+.14*active,422);
 if(final)requireValid(d.won===true&&d.hull===0&&d.shots>=t.shots&&d.hits>t.hits&&d.kills>=t.kills,422);
 else requireValid(d.won===false&&integer(d.hull,1,100),422)
}
function checkName(name){requireValid(typeof name==='string'&&alias.test(name))}
async function playerFor(id){
 requireValid(typeof id==='string'&&/^[a-f0-9]{32}$/.test(id));
 return hex(await crypto.subtle.digest('SHA-256',encoder.encode('earth-guard:'+id)))
}
function stage(d,t,now){
 requireValid(d.won===false&&integer(d.phase,0,3)&&integer(d.nodes,0,3)&&integer(d.hull,1,100));
 requireValid(integer(d.ms,0,7200000)&&d.ms<=now-t.start+5000,422);
 if(d.phase===3){requireValid(d.nodes===3&&d.shield===0&&d.ms>=12000);return 40+100-d.hull}
 requireValid(d.nodes<3);
 return d.phase===2?30+d.nodes:d.phase===1?20:10
}
async function handle(req,env,ctx){
 const u=new URL(req.url),path=u.pathname,read=path==='/api/ranks';
 if(!read&&!['/api/ranks/start','/api/ranks/split','/api/ranks/finish','/api/ranks/progress','/api/ranks/profile'].includes(path))return json({error:'missing'},404);
 if(req.method!==(read?'GET':'POST'))return json({error:'method'},405);
 const origin=req.headers.get('Origin'),site=req.headers.get('Sec-Fetch-Site');
 requireValid((read&&!origin||origin===u.origin)&&(!site||site==='same-origin'||(read&&site==='none')),403);
 const ip=req.headers.get('CF-Connecting-IP')||'dev';
 if(env.RANK_LIMIT&&!(await env.RANK_LIMIT.limit({key:path+'|'+ip})).success)return json({error:'slow_down'},429);
 const cache=globalThis.caches?.default,cacheKey=u.origin+'/api/ranks?version=30';
 const invalidate=()=>{if(cache)ctx.waitUntil(cache.delete(cacheKey).catch(()=>{}))};
 if(read){
  const known=await cache?.match(cacheKey).catch(()=>null);
  if(known)return known;
  const {results}=await env.RECORDS.prepare(TOP).all();
  const res=json({rows:results},200,60);
  if(cache)ctx.waitUntil(cache.put(cacheKey,res.clone()).catch(()=>{}));
  return res
 }
 const d=await payload(req),now=Date.now();
 if(path.endsWith('/profile')){
  const player=await playerFor(d.id);
  let row;
  if(d.callsign!==undefined){
   checkName(d.callsign);
   if(d.importMs!==undefined){
    requireValid(integer(d.importMs,20000,7200000));
    row=await env.RECORDS.prepare(IMPORT).bind(player,d.callsign,d.importMs,now).first()
   }else row=await env.RECORDS.prepare(RENAME).bind(player,d.callsign).first();
   if(row)invalidate()
  }
  return json({row:row||await env.RECORDS.prepare(MINE).bind(player).first()||null})
 }
 if(!env.RANK_KEY||env.RANK_KEY.length<32)throw Error('Signing not configured');
 const key=await crypto.subtle.importKey('raw',encoder.encode(env.RANK_KEY),{name:'HMAC',hash:'SHA-256'},false,['sign','verify']);
 if(path.endsWith('/start')){
  const player=await playerFor(d.id);
  if(d.join===true){
   checkName(d.callsign);
   // Don't hold up a start ticket on a database call. Opening the menu never joins.
   ctx.waitUntil((async()=>{
    const added=await env.RECORDS.prepare(PROGRESS).bind(player,d.callsign,10,now).first();
    if(added&&cache)await cache.delete(cacheKey)
   })().catch(()=>{}))
  }
  return issue(key,{v:1,stage:0,player,start:now,at:now})
 }
 const final=path.endsWith('/finish');
 const t=await verify(key,d.ticket,final?1:0,now);
 if(path.endsWith('/progress')){
  checkName(d.callsign);
  const progress=stage(d,t,now);
  const row=await env.RECORDS.prepare(PROGRESS).bind(t.player,d.callsign,progress,now).first();
  if(row)invalidate();
  return json({row:row||await env.RECORDS.prepare(MINE).bind(t.player).first()||null})
 }
 checkProgress(d,t,now,final);
 if(!final)return issue(key,{...t,stage:1,at:now,ms:d.ms,pause:d.pause,shots:d.shots,hits:d.hits,kills:d.kills});
 checkName(d.callsign);
 const row=await env.RECORDS.prepare(SAVE).bind(t.player,d.callsign,d.ms,now,t.start).first();
 if(!row)return json({error:'used'},409);
 invalidate();
 return json({...row,improved:row.at===now})
}
export default {
 async fetch(request,env,ctx){
  try{return await handle(request,env,ctx)}
  catch(e){return e instanceof Response?e:json({error:'unavailable'},503)}
 }
};
