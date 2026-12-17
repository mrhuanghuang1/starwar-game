// Only read v1. Keep the same browser identity, even for a renamed pilot.
const storage='earth.guard.record.v2',base='/api/ranks';
const validId=v=>typeof v==='string'&&/^[0-9a-f]{32}$/.test(v);
export const validName=/^[\p{Script=Han}a-zA-Z0-9_-]{1,12}$/u;
const validMs=v=>Number.isSafeInteger(v)&&v>=20000&&v<=7200000;
const hex=bytes=>Array.from(bytes,n=>n.toString(16).padStart(2,'0')).join('');
function read(key){
 try{
  const value=JSON.parse(localStorage.getItem(key));
  if(value&&typeof value==='object'&&!Array.isArray(value))return value
 }catch{}
 return {}
}
const legacy=read('earth.guard.record.v1'),local=read(storage);
const id=local.id=[local.id,legacy.id].find(validId)||hex(crypto.getRandomValues(new Uint8Array(16)));
const generated='飞行员-'+id.slice(0,5).toUpperCase();
const oldName=legacy.callsign===generated?'':legacy.callsign;
export const pilot={
 name:[local.name,oldName].find(n=>typeof n==='string'&&validName.test(n))||'',
 generated,
 get listed(){return !!own},
 get alias(){return this.name||generated},
 get best(){const times=[legacy.best,local.ms,own?.ms].filter(validMs);return times.length?Math.min(...times):null},
 get progress(){return Math.max(local.progress||0,own?.progress||0)},
 get linkable(){return validMs(legacy.best)&&!local.linked&&(!own?.ms||legacy.best<own.ms)?legacy.best:null},
 temporary:false
};
function persist(){
 try{localStorage.setItem(storage,JSON.stringify(local));pilot.temporary=false}
 catch{pilot.temporary=true}
}
persist();
export const ranks={rows:[],status:'loading',tag:local.tag||legacy.tag,recap:null};
let own=null,run=null,lastRead=0,loading=false,revision=0;
export function stage(progress){
 if(progress>=40)return '舰体损伤 '+(progress-40)+'%';
 if(progress>=30)return '破盾 '+(progress-30)+'/3';
 return progress>=20?'舰队突进':progress?'拦截先遣':''
}
async function api(path,data,keepalive=false){
 const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),5500);
 try{
  const options={keepalive,signal:abort.signal,cache:'no-store',mode:'same-origin',credentials:'omit'};
  if(data)Object.assign(options,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
  const r=await fetch(base+path,options);
  if(!r.ok)return null;
  return await r.json()
 }catch{return null}finally{clearTimeout(timer)}
}

const compare=(a,b)=>(a.ms||Infinity)-(b.ms||Infinity)||b.progress-a.progress||a.at-b.at||(a.tag<b.tag?-1:a.tag>b.tag?1:0);
function remember(row){
 if(!row?.tag)return;
 // A cached public list can lag behind a finish or a rename.
 if(own&&compare(own,row)<0)return;
 own=row;
 ranks.tag=local.tag=row.tag;
 if(row.linked)local.linked=true;
 if(validMs(row.ms)&&(!validMs(local.ms)||row.ms<local.ms))local.ms=row.ms;
 if(row.progress>0)local.progress=Math.max(row.progress,local.progress||0);
 persist()
}
function merge(){
 if(!own||ranks.status==='loading'||!lastRead)return;
 ranks.rows=[...ranks.rows.filter(r=>r.tag!==own.tag),own].sort(compare).slice(0,30)
}
export async function refresh(draw){
 if(loading||Date.now()-lastRead<60000)return;
 loading=true;
 const current=revision;
 const data=await api('');
 if(Array.isArray(data?.rows)){
  lastRead=Date.now();
  ranks.rows=data.rows.slice(0,30);
  ranks.status='ready';
  const me=ranks.rows.find(r=>r.tag===ranks.tag);
  if(me&&(!own||compare(me,own)<0))remember(me);
  if(!own&&!me&&(legacy.tag||legacy.best||local.ms||local.progress||local.name)&&current===revision){
   const profile=await api('/profile',{id});
   if(current===revision)remember(profile?.row)
  }
  merge()
 }else ranks.status='offline';
 loading=false;draw()
}
export async function identify(draw){
 if(!ranks.tag&&crypto.subtle){
  const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('earth-guard:'+id));
  ranks.tag=local.tag=hex(new Uint8Array(hash)).slice(0,12);
  persist()
 }
 await refresh(draw)
}
export async function choose(name,link,draw){
 const importMs=link?pilot.linkable:null;
 const rename=pilot.alias!==name||own?.callsign!==name;
 pilot.name=local.name=name;persist();
 const current=++revision;
 draw();
 if(!importMs&&(!rename||!(own||local.ms||local.progress||legacy.tag)))return;
 const response=await api('/profile',{id,callsign:name,...(importMs?{importMs}:{})});
 if(current!==revision)return;
 if(response?.row){remember(response.row);merge()}
 else if(!response)ranks.status='offline';
 draw()
}

async function submit(r,d,leaving,draw){
 const progress=d.phase===3?140-d.hull:d.phase===2?30+d.nodes:d.phase===1?20:10;
 const report={
  ms:d.ms,won:d.won,stage:stage(progress),previous:pilot.best,
  before:ranks.rows.findIndex(x=>x.tag===ranks.tag),state:'saving'
 };
 if(!leaving)ranks.recap=report;
 if(d.won&&validMs(d.ms)&&(!pilot.best||d.ms<pilot.best))local.ms=d.ms;
 if(!d.won)local.progress=Math.max(pilot.progress,progress);
 persist();
 let row;
 if(d.won){
  const split=await r.split;
  if(split?.ticket)row=await api('/finish',{...d,ticket:split.ticket,callsign:pilot.alias},true)
 }else if(own&&(own.ms||own.progress>=progress)){
  row=own
 }else{
  const start=await r.start;
  if(start?.ticket){
   const reply=await api('/progress',{...d,ticket:start.ticket,callsign:pilot.alias},true);
   row=reply?.row
  }
 }
 if(row?.tag){
  remember(row);merge();
  report.state='saved'
 }else report.state='local';
 if(!leaving&&ranks.recap===report){
  draw();refresh(draw)
 }
}
export function listen(draw){
 document.addEventListener('earth:run',({detail:{kind,...d}})=>{
  if(kind==='start'){
   ranks.recap=null;
   const start=api('/start',{id,callsign:pilot.alias,join:!own});
   run={start,pause:0,pausedAt:null};
   return
  }
  if(!run)return;
  if(kind==='pause'){
   if(run.pausedAt===null)run.pausedAt=performance.now();return
  }
  if(kind==='resume'){
   if(run.pausedAt!==null){run.pause+=performance.now()-run.pausedAt;run.pausedAt=null}
   return
  }
  d.pause=Math.round(run.pause);
  if(kind==='split'&&!run.split){
   run.split=run.start.then(s=>s?.ticket?api('/split',{...d,ticket:s.ticket}):null)
  }else if(['finish','lost','leave'].includes(kind)){
   submit(run,d,kind==='leave',draw).catch(()=>{});
   run=null
  }
 })
}
