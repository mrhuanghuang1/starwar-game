import css from './panel.css';

const storage='earth.guard.record.v1',base='/api/ranks';
const validName=/^[\p{Script=Han}a-zA-Z0-9_-]{1,12}$/u;
const by=id=>document.getElementById(id);
const pad=(n,size=2)=>String(n).padStart(size,'0');
const clock=ms=>ms?pad(Math.floor(ms/60000))+':'+pad(Math.floor(ms/1000)%60)+'.'+pad(ms%1000,3):'--:--.---';
let profile={};
try{profile=JSON.parse(localStorage.getItem(storage))||{}}catch{}
if(!/^[0-9a-f]{32}$/.test(profile.id)){
 const id=Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('');
 profile={id}
}
if(!validName.test(profile.callsign||''))profile.callsign='飞行员-'+profile.id.slice(0,5).toUpperCase();
const persist=()=>{try{localStorage.setItem(storage,JSON.stringify(profile));return true}catch{return false}};
persist();

const trophy='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.55"><path d="M6 4h12v5a6 6 0 0 1-12 0zM6 6H2v1q0 5 5 5M18 6h4v1q0 5-5 5M12 15v5M7 20h10"/></svg>';
const style=document.createElement('style');style.textContent=css;document.head.append(style);
const board=document.createElement('dialog');
board.id='raceBoard';board.setAttribute('aria-labelledby','rankTitle');
board.innerHTML=`
 <div class="raceHead">
  <div><small>EARTH GUARD　/　TOP 20</small><h2 id="rankTitle">通关竞速榜</h2></div>
  <button type="button" id="raceClose" aria-label="关闭排行榜" autofocus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m5 5 14 14M19 5 5 19"/></svg></button>
 </div>
 <div class="racePilot">
  <form id="raceForm" autocomplete="off">
   <label for="raceName">我的代号</label>
   <span><input id="raceName" maxlength="12" spellcheck="false" aria-describedby="raceInfo" autocomplete="off"><button id="raceSave" type="submit">保存</button></span>
  </form>
  <div>本机最快<strong id="raceBest"></strong></div>
 </div>
 <p id="raceInfo" role="status"></p>
 <div class="raceLabels"><span>排名</span><span>飞行员</span><span>通关用时</span></div>
 <div id="raceList" tabindex="0" aria-label="最快通关纪录"></div>
 <div class="raceFoot"><span id="raceState" role="status"></span><button type="button" id="raceRefresh">刷新</button></div>`;
document.body.append(board);
const close=()=>board.close();
by('raceClose').onclick=close;
board.addEventListener('click',e=>{
 if(e.target!==board)return;
 const r=board.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()
});
function button(id){
 const el=document.createElement('button');
 el.type='button';el.id=id;el.title='通关竞速榜';el.setAttribute('aria-label','通关竞速榜');
 el.innerHTML=trophy+'<span>竞速榜</span>';
 el.onclick=openBoard;return el
}
by('guide').before(button('raceOpen'));
const row=by('results').querySelector('.row');
const note=document.createElement('div');
note.id='raceNote';note.hidden=true;note.setAttribute('role','status');
row.before(note);row.append(button('raceResults'));

const name=by('raceName'),list=by('raceList'),state=by('raceState'),info=by('raceInfo');
const explanation='通关自动上榜，每人保留最快成绩。序章和暂停不计时。';
by('raceForm').onsubmit=e=>{
 e.preventDefault();
 const value=name.value.trim().normalize('NFKC');
 if(!validName.test(value)){info.textContent='请输入 1–12 个汉字、字母、数字、短横线或下划线。';return}
 name.value=profile.callsign=value;
 info.textContent=persist()?'代号已保存，下次通关后更新榜单。':'代号仅本次有效，浏览器未允许本地存储。'
};
let race,lastRead=0,cached=null,loading=false;
async function api(path,data){
 const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),5500);
 try{
  const options={signal:abort.signal,cache:'no-store',mode:'same-origin',credentials:'omit'};
  if(data)Object.assign(options,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
  const r=await fetch(base+path,options);
  if(!r.ok)return null;
  return await r.json()
 }catch{return null}finally{clearTimeout(timer)}
}
function draw(rows){
 list.replaceChildren();
 if(!rows?.length){
  const blank=document.createElement('div');blank.className='raceBlank';
  blank.innerHTML=trophy+'<strong></strong><span></span>';
  blank.querySelector('strong').textContent=rows?'等待首位通关的飞行员':'暂时无法连接排行榜';
  blank.querySelector('span').textContent=rows?'击破三处节点，摧毁断环号，留下你的纪录。':'仍可正常游戏，本机最快成绩会保留。';
  list.append(blank);return
 }
 rows.forEach((item,i)=>{
  const el=document.createElement('div');el.className='raceEntry';
  const rank=document.createElement('b'),pilot=document.createElement('span'),time=document.createElement('time');
  rank.textContent=pad(i+1);pilot.textContent=item.callsign;time.textContent=clock(item.ms);
  if(item.tag===profile.tag){
   el.classList.add('raceMe');const you=document.createElement('i');you.textContent='我';pilot.append(you)
  }
  el.append(rank,pilot,time);list.append(el)
 })
}
async function load(force){
 if(loading)return;
 if(lastRead && Date.now()-lastRead<(force?5000:60000)){
  if(force)state.textContent='已刷新，榜单约每分钟更新一次';
  return
 }
 loading=true;by('raceRefresh').disabled=true;
 state.textContent='正在连接排行榜…';
 const reply=await api('');
 if(Array.isArray(reply?.rows)){
  cached=reply.rows.slice(0,20);lastRead=Date.now();
  state.textContent='按用时从短到长排列　·　同分先到优先'
 }else state.textContent=cached?'暂时离线，显示上次榜单':'排行榜暂不可用';
 draw(cached);loading=false;by('raceRefresh').disabled=false
}
function openBoard(){
 if(board.open)return;
 by('raceBest').textContent=clock(profile.best);
 name.value=profile.callsign;info.textContent=explanation;
 board.showModal();list.scrollTop=0;load(false)
}
by('raceRefresh').onclick=()=>load(true);

function message(run,text){
 if(run!==race)return;
 note.hidden=false;note.textContent=text
}
async function save(run,result){
 const best=!profile.best||result.ms<profile.best;
 if(best)profile.best=result.ms;
 const local=persist();
 by('raceBest').textContent=clock(profile.best);
 const prefix='本次 '+clock(result.ms)+'　·　';
 message(run,prefix+'正在保存…');
 const split=await run.ticket;
 const reply=split?.ticket&&run.split?await api('/finish',{...result,ticket:split.ticket,callsign:profile.callsign}):null;
 if(reply?.tag){
  profile.tag=reply.tag;profile.best=Math.min(profile.best,reply.ms);persist();lastRead=0;
  by('raceBest').textContent=clock(profile.best);
  message(run,prefix+(reply.improved?'已更新个人纪录':'已同步，个人最快 '+clock(reply.ms)));
  if(board.open)load(false)
 }else message(run,prefix+(local?'仅保存至本机，未上榜':'未能保存，仍可继续游戏'))
}
document.addEventListener('earth:run',e=>{
 const {kind,...d}=e.detail;
 if(kind==='lost'){note.hidden=true;race=null;return}
 if(kind==='start'){
  note.hidden=true;
  race={ticket:api('/start',{id:profile.id}),pause:0,pausedAt:null};return
 }
 if(kind==='pause'){
  if(race&&race.pausedAt===null)race.pausedAt=performance.now();return
 }
 if(kind==='resume'){
  if(race&&race.pausedAt!==null){race.pause+=performance.now()-race.pausedAt;race.pausedAt=null}
  return
 }
 const run=race??={ticket:Promise.resolve(null),pause:0};
 d.pause=Math.round(run.pause);
 if(kind==='split'&&!run.split){
  run.split=true;
  run.ticket=run.ticket.then(first=>first?.ticket?api('/split',{...d,ticket:first.ticket}):null)
 }else if(kind==='finish'&&!run.sent){
  run.sent=true;
  save(run,d).catch(()=>message(run,'成绩未能同步，仍可继续游戏'))
 }
});
