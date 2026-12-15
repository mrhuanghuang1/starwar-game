import {IN,OUT} from './world.js';
const $=id=>document.getElementById(id);
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
export const touchGuide=[
 ['移动与倒退','左下拖动'],['高速推进','左杆推到底'],
 ['调整方向','右侧滑动'],['锁定连射','按住开火'],
 ['自动航行','点接近'],['脱离自动航行','推动左杆'],
 ['空间闪跃','点闪跃'],['左右翻滚','从闪跃横滑'],
 ['天穹断裂','点天穹'],['战术地图','点雷达'],
 ['切换视角','点取景框'],['暂停设置','点右上角 Ⅱ']
];
export function createTouch({io,ship,playing,onPause,skip}){
 const deck=$('touchDeck'),fight=$('pilotDeck'),skipButton=$('tSkip'),stick=$('stick'),nub=stick.querySelector('i');
 const fire=$('tFire'),dash=$('tDash'),ult=$('tUlt'),nav=$('tNav'),map=$('tMap');
 const fingers=new Map(),owners=new Map();
 let stickRadius=40,short=390,phase='',lastUpdate=-1;
 $('keys').innerHTML=touchGuide.map(([a,b])=>'<span>'+a+'<kbd>'+b+'</kbd></span>').join('');
 document.querySelector('.tip').textContent='先保护三艘友舰。点「接近」追踪任务目标，按住「开火」清除金色标记的僚舰，再击破锚点与核心。脉冲来袭时点「闪跃」。';
 function pressed(el,val){if(el.getAttribute('aria-pressed')!==String(val))el.setAttribute('aria-pressed',String(val))}
 function center(){
  io.axisX=io.axisY=0;io.boost=false;
  stick.classList.remove('active','boost');
  stick.style.transform=nub.style.transform='';
 }
 function release(id){
  const f=fingers.get(id);
  if(!f)return;
  fingers.delete(id);owners.delete(f.key);
  f.button?.classList.remove('pressed');
  if(f.key==='stick')center();
  if(f.key==='tFire')io.left=io.right=false;
 }
 function clear(){
  for(let id of fingers.keys())release(id);
  io.keys.Tab=false;io.mx=io.my=0;io.tapped=false;
  io.right=io.left=false;center();pressed(map,false);lastUpdate=-1;
 }
 function resize(){
   clear();short=Math.min(innerWidth,innerHeight);
   stickRadius=parseFloat(getComputedStyle(stick).width)*.36||36
 }
 function moveStick(f,x,y){
   const dx=x-f.x,dy=f.y-y,n=Math.hypot(dx,dy),a=clamp((n/stickRadius-.105)/.895,0,1);
   io.axisX=a*dx/(n||1);io.axisY=a*dy/(n||1);
   io.boost=dy>1.06*stickRadius&&io.axisY>.77;
   stick.classList.toggle('boost',io.boost);
   const s=Math.min(1,stickRadius/(n||1));
   nub.style.transform='translate('+dx*s+'px,'+(-dy*s)+'px)'
 }
 function down(e){
  if(!playing()||e.button!==0)return;
  const x=e.clientX,y=e.clientY,b=e.target.closest('button');
  const onStick=stick.contains(e.target);
  if(!b&&!onStick&&e.target!==$('view'))return;
  e.preventDefault();
  if(!b&&!onStick&&io.keys.Tab){io.keys.Tab=false;pressed(map,false);return}
  const key=b?b.id:(onStick||x<innerWidth*.45&&y>innerHeight*.4?'stick':'look');
  if(owners.has(key)||(!b&&fight.hidden))return;
  const f={key,x,y,button:b};
  fingers.set(e.pointerId,f);owners.set(key,e.pointerId);
  try{e.target.setPointerCapture(e.pointerId)}catch{}
  b?.classList.add('pressed');
  if(key==='stick'){
    const box=stick.getBoundingClientRect(),r=box.width/2;
    const cx=box.left+r,cy=box.top+r;
    // Inside the shown dock it acts as a fixed stick. Else it follows the thumb.
    if(Math.hypot(x-cx,y-cy)<r){f.x=cx;f.y=cy}
    else stick.style.transform='translate('+(x-cx)+'px,'+(y-cy)+'px)';
    stickRadius=r*.72;stick.classList.add('active');moveStick(f,x,y)
  }else if(key==='tFire'){
    io.left=io.right=io.tapped=true;
  }else if(key==='tUlt')ship().fireUltimate()
 }
 function move(e){
  const f=fingers.get(e.pointerId);if(!f)return;
  e.preventDefault();const x=e.clientX,y=e.clientY;
  if(f.key==='stick')moveStick(f,x,y);
  if(f.key==='look'){
    const scale=clamp(865/short,1.25,3);
    io.mx+=clamp(x-f.x,-92,92)*scale;io.my+=clamp(y-f.y,-92,92)*scale*.84;
    f.x=x;f.y=y
  }
 }
 function up(e){
  const f=fingers.get(e.pointerId);if(!f)return;
  release(e.pointerId);
  if(!playing())return;
  const dx=e.clientX-f.x,dy=e.clientY-f.y,g=ship();
  if(f.key==='tDash'){
    if(Math.abs(dx)>34&&Math.abs(dx)>Math.abs(dy))g.wantRoll-=Math.sign(dx)*Math.PI*2;
    else g.jump();
    return
  }
  if(!f.button||Math.hypot(dx,dy)>36)return;
  switch(f.key){
   case 'tPause':onPause();break;
   case 'tSkip':skip();break;
   case 'tCam':g.changeView();break;
   case 'tMap':io.keys.Tab=!io.keys.Tab;pressed(map,io.keys.Tab);break;
   case 'tNav':g.travel();break;
  }
 }
 function gauge(el,value,ready,remaining){
   const p=Math.round(100*clamp(value,0,1));
   if(el.dataset.p!==String(p)){
     el.dataset.p=p;el.style.setProperty('--charge',p+'%');el.classList.toggle('cool',p<100)
   }
   const label=p>=100&&value>=.999?ready:remaining;
   if(el.lastElementChild.textContent!==label)el.lastElementChild.textContent=label
 }
 function update(){
  const g=ship(),t=g.t,next=g.failed||g.solved?'end':t<14.04?'movie':t<IN?'gate':'play';
  if(phase!==next){
    phase=next;fight.hidden=next!=='play';skipButton.hidden=next!=='movie';
    if(next==='end')clear()
  }
  if(fight.hidden)return;
  if(lastUpdate<0||t-lastUpdate>=.085||t<lastUpdate){
    const sec=Math.max(0,g.lastDash+3.2-t);
    gauge(dash,1-sec/3.2,'闪跃',sec.toFixed(1)+'s');
    gauge(ult,g.energy,'天穹',Math.floor(g.energy*100)+'%');
    pressed(nav,g.pilot);const text=g.pilot?'接管':'接近';
    if(nav.lastElementChild.textContent!==text)nav.lastElementChild.textContent=text;
    lastUpdate=t
  }
 }
 for(const [evt,fn] of Object.entries({pointerdown:down,pointermove:move,pointerup:up,pointercancel:e=>release(e.pointerId),lostpointercapture:e=>release(e.pointerId)}))window.addEventListener(evt,fn,{passive:false});
 deck.addEventListener('contextmenu',e=>e.preventDefault());
 resize();
 return {clear,update,resize}
}
