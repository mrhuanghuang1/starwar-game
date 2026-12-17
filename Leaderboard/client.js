import css from './panel.css';
import {pilot,ranks,stage,validName,choose,listen,identify,refresh} from './records.js';
const style=document.createElement('style');style.textContent=css;document.head.append(style);
const $=id=>document.getElementById(id), menu=$('menu'),results=$('results');
const pad=(s,n=2)=>String(s).padStart(n,'0');
const fmt=ms=>ms!=null?pad(Math.floor(ms/60000))+':'+pad(Math.floor(ms/1000)%60)+'.'+pad(ms%1000,3):'—';
const stamp=(n)=>{if(!n)return '—';const d=new Date(n);return pad(d.getMonth()+1)+'/'+pad(d.getDate())+' '+pad(d.getHours())+':'+pad(d.getMinutes())};
const delta=n=>(Math.abs(n)/1000).toFixed(3);
const crown='<svg class="cup" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 5h16v9a8 8 0 1 1-16 0ZM10 8H3v2a8 8 0 0 0 8 8M26 8h7v2a8 8 0 0 1-8 8M18 22v8m-6 0h12"/></svg>';
const pencil='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="m3 21 1-5L17.6 2.4l4 4L8 20Zm11-15 4 4M5 16l3 3"/></svg>';
const leaf='<g transform="translate(-1 0) scale(.84 1)"><path d="M18 27C9 24 5 14 8 5" stroke="currentColor" fill="none" stroke-width="1.1"/><path d="M8 9Q5 5 10 2Q11 6 8 9M7 13Q2 10 4 6Q7 8 7 13M8 17Q3 16 2 11Q6 12 8 17M10 21Q4 21 3 17Q7 17 10 21M13 24Q8 26 6 22Q10 21 13 24M17 27Q12 30 10 27Q13 25 17 27M8 13Q8 9 12 8Q12 12 8 13M9 18Q8 13 13 13Q12 17 9 18M12 22Q10 18 13 17Q15 20 12 22M15 25Q13 21 16 20Q18 23 15 25"/></g>';
const wreath='<svg class="wreath" viewBox="0 0 48 32" fill="currentColor">'+leaf+'<g transform="translate(48) scale(-1 1)">'+leaf+'</g></svg>';
const wingSide='<path fill="url(#winMetal)" d="M0 3l75 14 14 17-66-14L8 13l48 8L10 11zm26 21 52 11 8 6-40-7zm28 15 30 5-10 4Z"/>';
const wings='<svg viewBox="0 0 200 65" class="victory-badge"><defs><linearGradient id="winMetal" x1="0" y1="0" x2="0.25" y2="1"><stop stop-color="#849bab"/><stop offset=".3" stop-color="#fff"/><stop offset=".52" stop-color="#bcd8eb"/><stop offset=".55" stop-color="#6f8fa5"/><stop offset=".87" stop-color="#ecf8ff"/></linearGradient></defs>'+wingSide+'<g transform="translate(200) scale(-1 1)">'+wingSide+'</g><path d="M100 0l7 23 20 4-19 9-8 28-8-28-19-9 20-4Z" fill="url(#winMetal)"/><path d="M100 7v47l-4-19-11-6 11-2Z" fill="#fcffff"/><path d="M100 19v18l5-8Z" fill="#1d3749"/></svg>';
// An angular, fixed-width chronometer keeps the millisecond digits aligned.
const digit=[
'M7 0h28l7 7v48l-7 7H7l-7-7V7ZM10 9v44h22V9Z',
'M6 9 21 0h9v62H20V13L6 20Z',
'M0 7 7 0h28l7 7v19l-7 8-25 8v11h32v9H0V42l7-8 25-8V9H10v8H0Z',
'M0 0h35l7 7v19l-5 5 5 5v19l-7 7H0v-9h32V36H12v-9h20V9H0Z',
'M24 0h11v39h7v9h-7v14H25V48H0v-9ZM10 39h15V14Z',
'M0 0h41v9H10v16h25l7 7v23l-7 7H0v-9h32V34H0Z',
'M7 0h34v9H10v16h25l7 7v23l-7 7H7l-7-7V7ZM10 34v19h22V34Z',
'M0 0h42v9L20 62H9L31 9H0Z',
'M7 0h28l7 7v19l-5 5 5 5v19l-7 7H7l-7-7V36l5-5-5-5V7ZM10 9v17h22V9ZM10 36v17h22V36Z',
'M7 0h28l7 7v48l-7 7H1v-9h31V37H7l-7-7V7ZM10 9v19h22V9Z'
];
function chrono(ms){
 let x=0,paths='';
 for(const ch of fmt(ms)){
  const d=ch===':'?'M0 13h10v10H0ZM0 40h10v10H0Z':ch==='.'?'M0 52h10v10H0Z':digit[Number(ch)];
  paths+='<path transform="translate('+x+' 0)" d="'+d+'"/>';x+=d===digit[Number(ch)]?52:20
 }
 return '<svg fill="currentColor" fill-rule="evenodd" viewBox="0 0 '+(x-10)+' 62" aria-label="'+fmt(ms)+'">'+paths+'</svg>'
}
const board=document.createElement('aside');
board.id='starRanks';board.setAttribute('aria-label','全球竞速榜');
board.innerHTML=`
 <div class="sr-title">${crown}<div><h2>全球竞速榜</h2><small>GLOBAL RANKING</small></div><b>TOP 30</b></div>
 <div class="sr-cols sr-head"><span>排名</span><span>飞行员</span><span>最高成绩</span><span>达成时间</span></div>
 <div id="srRows" tabindex="0" aria-label="按用时排序，未通关按进度排序"></div>
 <div id="srBottom"></div>`;
const panel=results.querySelector('section');
panel.id='reviewResult';
const brand=document.querySelector('#menu .logo').cloneNode(true);brand.classList.add('resultBrand');results.prepend(brand);
const hero=document.createElement('div');
hero.className='result-hero';
hero.innerHTML=wings+'<div id="rankMission"></div><div id="heroTitle"></div><div id="heroTime"></div><div id="heroDelta"></div>';
panel.prepend(hero);
const columns=panel.querySelector('.numbers');columns.firstElementChild.classList.add('oldTimer');
$('safe').parentElement.firstChild.textContent='昆仑号余盾';
const edit=document.createElement('dialog');
edit.id='pilotName';
edit.innerHTML=`<form><small>EARTH GUARD　 /　 PILOT ID</small><h2>你的飞行代号</h2><p id="pilotHint"></p>
<label for="callsign">昵称</label><input id="callsign" name="callsign" autocomplete="off" autofocus maxlength="12" placeholder="留空使用随机代号">
<label id="linkPrompt" hidden><input id="linkOld" type="checkbox"><span></span></label>
<p id="validMsg" role="status">可以重名，以后也能修改。</p><div><button type="button" id="cancelName">返回</button><button type="submit" id="saveName">保存</button></div></form>`;
document.body.append(edit);
let firstRun=null;
function editName(trigger){
 if(edit.open)return;
 firstRun=trigger;
 $('pilotHint').textContent=pilot.temporary?'当前浏览器不允许保存昵称。':'昵称将公开显示，并记在这台设备的浏览器里。';
 $('callsign').value=pilot.name;
 $('linkPrompt').hidden=!pilot.linkable;
 $('linkOld').checked=!!pilot.linkable;
 $('linkPrompt').querySelector('span').textContent='关联本机旧成绩 '+fmt(pilot.linkable)+'，按补录时间显示';
 $('validMsg').textContent='可以重名，以后也能修改。';
 $('saveName').textContent=trigger?'保存并出击':'保存昵称';
 edit.showModal();$('callsign').focus();$('callsign').select()
}
edit.querySelector('form').onsubmit=e=>{
 e.preventDefault();
 const name=$('callsign').value.trim().normalize('NFKC')||pilot.generated;
 if(!validName.test(name)){$('validMsg').textContent='请输入 1 至 12 个汉字、字母、数字、短横线或下划线。';return}
 const next=firstRun;firstRun=null;
 choose(name,$('linkOld').checked,update).catch(()=>{});
 edit.close();if(next)next.click()
};
$('cancelName').onclick=()=>edit.close();
for(const id of ['launch','jump','again']){
 $(id).addEventListener('click',e=>{
  if(!pilot.name&&edit.showModal){e.stopImmediatePropagation();e.preventDefault();editName($(id))}
 },true)
}
window.addEventListener('keydown',event=>{
 if(!pilot.name&&edit.showModal&&!menu.hidden&&!edit.open&&event.target===document.body&&event.code==='Enter'&&!$('launch').disabled){
  event.preventDefault();event.stopImmediatePropagation();editName($('launch'))
 }
},true);
const label=(parent,tag,text,cls='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=text;parent.append(e);return e};
function drawBoard(){
 const recap=ranks.recap,end=!!recap;
 const all=ranks.rows,idx=all.findIndex(p=>p.tag===ranks.tag);
 const rows=$('srRows'),bottom=$('srBottom');
 rows.replaceChildren();bottom.replaceChildren();
 board.dataset.view=end?'end':'home';
 const offline=ranks.status==='offline';
 board.querySelector('.sr-title small').textContent=offline?'暂时离线':'GLOBAL RANKING';
 if(!all.length){
  const line=label(rows,'div','','sr-empty');
  label(line,'strong',offline?'暂时无法连接排行榜':ranks.status==='loading'?'正在读取排行榜…':'等待首位飞行员参战');
  if(ranks.status!=='loading')label(line,'span',offline?'仍可正常游戏':'未通关也会记录最远进度')
 }
 for(const [i,row] of all.entries()){
   const p={...row,mine:i===idx,name:row.callsign,time:row.at,stage:stage(row.progress)};
   const el=label(rows,'div','','sr-cols sr-item'+(p.mine?' own':'')+(p.ms?'':' incomplete'));
   const rank=label(el,'span',pad(i+1),'sr-rank');
   if(i<3&&p.ms){rank.insertAdjacentHTML('afterbegin',wreath);el.classList.add('medal'+(i+1))}
   const cell=label(el,'div','','sr-nick');
   const nick=label(cell,'span',p.name);nick.title=p.name;
   if(/^飞行员-[A-F0-9]{5}$/.test(p.name))nick.classList.add('sr-auto');
   if(p.mine)label(cell,'em','我');
   const score=label(el,'span',p.ms?fmt(p.ms):p.stage,p.ms?'sr-score':'sr-stage');
   if(!p.ms)label(score,'small','未通关');
   const date=label(el,'time',stamp(p.time),'sr-date');
   if(p.time)date.title=new Date(p.time).toLocaleString('zh-CN');
   if(p.source==='import'){
    date.title='补录时间 '+date.title;
    date.prepend('补录 ');
    date.classList.add('sr-import')
   }
   if(!p.ms)el.title='未通关 · '+p.stage
 }
 if(!end){
   const me=label(bottom,'button','','sr-cols sr-personal');
   me.type='button';me.setAttribute('aria-label','编辑昵称');me.onclick=()=>editName(null);
   label(me,'span',idx>=0?pad(idx+1):pilot.listed&&all.length===30?'30+':'—','sr-rank');
   const who=label(me,'span','','sr-name');
   const score=pilot.best||null,progress=stage(pilot.progress);
   label(who,'b',pilot.name||all[idx]?.callsign||'设置昵称');
   label(who,'small',pilot.linkable?'关联旧成绩':pilot.temporary?'仅本次有效':score?'个人最佳纪录':progress?'最远进度':'可以重名');
   const time=label(me,'span',score?fmt(score):progress||'待出击','sr-score');
   if(!score)time.classList.add('sr-note');
   time.insertAdjacentHTML('afterend',pencil);
 }else{
   const summary=label(bottom,'div','','sr-summary');
   const before=recap.before;
   const status=recap.state==='saving'?'正在同步…':recap.state==='local'?(pilot.temporary?'同步失败':'仅存本机'):idx<0?(offline?'已同步':'未入前 30'):before>idx?'▲ 上升 '+(before-idx)+' 名':'全球第 '+(idx+1)+' 名';
   label(summary,'strong',status);
   const faster=idx>0&&all[idx-1].ms;
   label(summary,'span',!recap.won?'本次未通关':faster?'距第 '+idx+' 名 '+delta(all[idx].ms-faster)+' 秒':'个人最佳 '+fmt(pilot.best))
 }
 rows.scrollTop=0;
 if(idx>=0)requestAnimationFrame(()=>{
  const row=rows.children[idx];
  if(row&&row.offsetTop+row.offsetHeight>rows.clientHeight+1)rows.scrollTop=row.offsetTop-rows.clientHeight*.5
 })
}
function renderEnd(){
 const result=ranks.recap;
 $('rankMission').textContent=result.won?'MISSION COMPLETE':'MISSION REPORT';
 $('heroTitle').textContent=result.won?'地球守住了':($('outcome').textContent||'任务中止');
 $('heroTime').innerHTML=chrono(result.ms);
 const last=result.previous;
 $('heroDelta').textContent=!result.won?'未通关　·　'+result.stage:!last?'首次通关':result.ms<last?'刷新个人纪录　　快了 '+delta(last-result.ms)+' 秒':'个人最佳　　'+fmt(last);
 if(board.parentElement!==results)results.append(board);
 drawBoard()
}
function update(){
 if(!results.hidden&&ranks.recap)renderEnd();
 else if(!menu.hidden){
  ranks.recap=null;
  if(board.parentElement!==menu)menu.append(board);
  drawBoard()
 }
}
const watch=new MutationObserver(()=>{
 update();
 if(!menu.hidden)refresh(update)
});
for(const el of [menu,results])watch.observe(el,{attributeFilter:['hidden']});
listen(update);update();identify(update).catch(()=>{ranks.status='offline';update()})
