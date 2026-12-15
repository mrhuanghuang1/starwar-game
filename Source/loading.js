// The transfer total is generated at build time. It remains available even
// on hosts that use chunked encoding or omit Content-Length.
const el=id=>document.getElementById(id);
const maps=window.maps;
export const mobile=document.documentElement.classList.contains('touch');
if(mobile){
 const video=el('prologue').dataset;
 if(video.phone){video.src=video.phone;video.size=video.phoneSize}
 for(const m of Object.values(maps)){
   if(m.small){m.url=m.small;m.size=m.smallSize}
   delete m.hd;
 }
}
const names={canopy:'座舱',day:'地球',clouds:'云层',night:'城市灯光',stars:'星空',moon:'月球',film:'序章'};
const tasks=Object.fromEntries(Object.entries(maps).map(([name,m])=>[name,{size:m.size,bytes:0}]));
tasks.film={size:Number(el('prologue').dataset.size),bytes:0};
const items=Object.values(tasks),total=items.reduce((sum,v)=>sum+v.size,0);
const online=!/^(data|blob):/.test(maps.day.url);
let warm=0,rendering=false,queued=false,finished=false,lastProgress=performance.now(),highest=0;
let note='',reduced=false;
const mb=n=>(n/1e6).toFixed(1);
const set=(id,value)=>{let node=el(id);if(node.textContent!==value)node.textContent=value};
function paint(){
 queued=false;
 let bytes=0,complete=0,available=0;
 for(const part of items){
   bytes+=part.bytes;
   complete+=part.done?1:0;
   available+=part.done?part.size:part.bytes
 }
 const pct=finished?100:Math.min(99,Math.floor(80*available/total+7*complete/items.length+12*warm));
 highest=Math.max(highest,pct);
 const slow=performance.now()-lastProgress>4000;
 let phase=rendering?warm===1?'正在载入序章':'正在预热画面':'正在装载舰队';
 let detail=slow?'网络较慢，正在等待数据':rendering?warm===1?'可跳过序章，直接跃迁':'准备战场和光影':online?'下载场景与序章':'读取本地资源';
 if(note)detail=note;
 if(finished){phase='准备就绪';detail='舰队已就位'}
 set('loadStage',phase);set('loadHint',detail);
 set('loadPct',highest+'%');
 set('loadData',online&&!reduced?mb(bytes)+' / '+mb(total)+' MB':complete+' / '+items.length+' 项');
 el('loadFill').style.transform='scaleX('+highest/100+')';
 el('loadTrack').setAttribute('aria-valuenow',highest);
 el('loadTrack').setAttribute('aria-valuetext',phase+' '+highest+'%')
}
function update(){
 lastProgress=performance.now();
 if(!finished&&!queued){queued=true;requestAnimationFrame(paint)}
}
const timer=setInterval(()=>{if(!finished&&performance.now()-lastProgress>4000)paint()},1200);
function count(key,bytes){
 const task=tasks[key];
 task.bytes=Math.min(task.size,Math.max(task.bytes,bytes));
 update()
}
function done(key,fallback=false){
 let task=tasks[key];task.done=true;task.fallback=fallback;
 if(!fallback)task.bytes=task.size;
 reduced||=fallback;note='';update()
}
// Reset the stall watchdog on every chunk. A slow transfer that is still
// making progress should not be discarded because of its total duration.
async function transfer(url,expected,key,retry=false){
 const controller=new AbortController();
 let watchdog;
 const arm=()=>{
   clearTimeout(watchdog);
   watchdog=setTimeout(()=>controller.abort(),key?9000:14000)
 };
 try{
   arm();
   const result=await fetch(url,{signal:controller.signal,cache:retry?'reload':'default',priority:key&&key!=='film'?'high':'low'});
   if(!result.ok||/text\/html/.test(result.headers.get('content-type')||''))throw Error('asset '+result.status);
   const parts=[];let received=0;
   if(result.body?.getReader){
     const reader=result.body.getReader();
     for(;;){
       const chunk=await reader.read();
       if(chunk.done)break;
       parts.push(chunk.value);received+=chunk.value.byteLength;
       arm();if(key)count(key,received)
     }
   }else{
     const data=await result.arrayBuffer();parts.push(data);received=data.byteLength;
     if(key)count(key,received)
   }
   if(!received||received!==expected)throw Error('incomplete asset');
   return new Blob(parts,{type:key==='film'?'video/mp4':url.endsWith('.webp')?'image/webp':'image/jpeg'})
 }finally{clearTimeout(watchdog)}
}
async function attempt(key,fn){
 for(let i=0;i<2;i++){
   try{return await fn(i===1)}
   catch{
     if(i>0)break;
     note='正在重试'+names[key]+(key==='film'?'':'贴图');update();
     await new Promise(ok=>setTimeout(ok,280))
   }
 }
}
function decode(src){
 return new Promise((ok,fail)=>{
   const image=new Image();
   const timeout=setTimeout(()=>finish(false),8000);
   function finish(valid){
     clearTimeout(timeout);image.onload=image.onerror=null;
     if(valid&&image.naturalWidth)ok(image);else fail(Error('invalid image'))
   }
   image.decoding='async';image.onerror=()=>finish(false);
   image.onload=()=>finish(true);image.src=src
 })
}
async function picture(url,size,key,retry){
 if(/^(data|blob):/.test(url))return decode(url);
 const uri=URL.createObjectURL(await transfer(url,size,key,retry));
 try{return await decode(uri)}finally{URL.revokeObjectURL(uri)}
}
export async function loadMap(key,spec,limit){
 let image;
 if(limit>=(key==='canopy'?1672:mobile?2048:4096))image=await attempt(key,retry=>picture(spec.url,spec.size,key,retry));
 if(!image){
   // Covers transport errors, truncated files and local decode failures.
   try{if(!spec.fallback)throw Error('No fallback');image=await decode(spec.fallback)}
   catch{
     image=document.createElement('canvas');image.width=4;image.height=2;
     const ctx=image.getContext('2d');ctx.fillStyle=key==='day'?'#143753':key==='moon'?'#89929b':'#000';ctx.fillRect(0,0,4,2)
   }
   done(key,true)
 }else done(key);
 if(spec.url.startsWith('blob:'))URL.revokeObjectURL(spec.url);
 return image
}
export async function getFilm(src){
 if(/^(data|blob):/.test(src))return src;
 const data=await attempt('film',retry=>transfer(src,tasks.film.size,'film',retry));
 return data?URL.createObjectURL(data):null
}
export function filmDone(ok){done('film',!ok)}
export function preheat(part){rendering=true;warm=part;update()}
export function ready(){
 finished=true;clearInterval(timer);paint();
 el('loading').hidden=true;el('launch').hidden=false;el('launch').disabled=false;
 if(reduced){
   const notices=[];
   if(tasks.film.fallback)notices.push('序章已切换为实时画面');
   if(Object.keys(maps).some(k=>tasks[k].fallback))notices.push('已启用备用贴图');
   el('notice').hidden=false;set('notice',notices.join(' · '))
 }
}
// Decode and upload one high-resolution map at a time. Never replace a
// texture during live flight, and keep the working version on any failure.
export async function refineMaps(r,canUpload){
 if(mobile||!online||navigator.connection?.saveData||r.renderer.capabilities.maxTextureSize<8192)return;
 // Let playback and input settle first. Skip the optional layer if
 // the pilot has already chosen direct entry.
 await new Promise(ok=>setTimeout(ok,1300));
 for(const key of ['day','night','clouds','stars','moon']){
   if(!canUpload())return;
   const m=maps[key];
   try{
     const image=await picture(m.hd,m.hdSize,null,false);
     if(image.decode)await image.decode();
     if(window.requestIdleCallback)await new Promise(ok=>requestIdleCallback(ok,{timeout:1200}));
     if(!canUpload())return;
     const previous=r.u[key].value;
     const tex=new previous.constructor(image);
     tex.wrapS=previous.wrapS;tex.minFilter=previous.minFilter;
     tex.anisotropy=previous.anisotropy;tex.needsUpdate=true;
     r.renderer.initTexture(tex);r.u[key].value=tex;previous.dispose()
   }catch{/* the already decoded map remains in use */}
 }
}
paint()
