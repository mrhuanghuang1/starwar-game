import {OUT} from '../Source/world.js';
import {instrumentPanel} from './instruments.js';
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const moves=['KeyW','KeyA','KeyS','KeyD','ShiftLeft'];
export function createTouch({io,ship,playing,onPause,skip,cameraMode}){
 const stick=$('stick'),nub=stick.querySelector('i'),fight=$('pilotDeck'),map=$('tMap');
 const pointers=new Map(),occupied=new Set(),panel=instrumentPanel();
 let scale=2,phase='',slot=-1;
 function center(){
   for(const code of moves)io.keys[code]=false;
   stick.classList.remove('active','boost');stick.style.transform=nub.style.transform='';
 }
 function release(id,cancel=true){
   const f=pointers.get(id);if(!f)return;
   pointers.delete(id);occupied.delete(f.key);f.button?.classList.remove('pressed');
   if(f.key==='stick')center();
   if(f.key==='tFire'){io.left=io.right=false;if(cancel)io.tapped=false}
   if(f.key==='tLift')io.keys.KeyX=io.keys.KeyC=false;
   if(cancel&&ship()){
     if(f.key==='tDash')ship().dashAt=0;
     if(f.key==='tUlt')ship().ultAt=0;
   }
 }
 function toggleMap(open){
   io.keys.Tab=open;map.setAttribute('aria-pressed',String(open));
   fight.classList.toggle('mapOpen',open)
 }
 function clear(){
   for(const id of pointers.keys())release(id);
   center();io.keys.KeyX=io.keys.KeyC=io.left=io.right=io.tapped=false;
   io.mx=io.my=0;toggleMap(false);panel.reset()
 }
 function resize(){
   clear();
   scale=clamp(820/Math.max(1,Math.min(innerWidth,innerHeight)),1.35,3);
   const rect=map.getBoundingClientRect();
   io.radar={x:rect.x+rect.width/2,y:rect.y+rect.height/2,r:rect.width/2};
   if(innerHeight>innerWidth&&playing())onPause()
 }
 function steer(f,x,y){
   const dx=x-f.x,dy=y-f.y,d=Math.hypot(dx,dy),k=io.keys;
   const limit=Math.max(.2*f.r,d*.39);
   k.KeyW=dy< -limit;k.KeyS=dy>limit;k.KeyA=dx< -limit;k.KeyD=dx>limit;
   k.ShiftLeft=d>f.r*.92&&!k.KeyS;stick.classList.toggle('boost',k.ShiftLeft);
   const a=Math.min(1,f.r/(d||1));
   nub.style.transform='translate('+dx*a+'px,'+dy*a+'px)'
 }
 function down(e){
   if(!playing()||e.button!==0)return;
   const x=e.clientX,y=e.clientY,b=e.target.closest('button'),onStick=stick.contains(e.target);
   if(!b&&!onStick&&e.target!==$('view'))return;
   if(b&&!$('touchDeck').contains(b))return;
   e.preventDefault();
   if(io.keys.Tab&&b!==map&&b!==$('tPause')){toggleMap(false);return}
   const key=b?b.id:onStick||x<innerWidth*.39&&y>innerHeight*.52?'stick':'look';
   if(occupied.has(key)||fight.hidden&&!['tPause','tSkip'].includes(key))return;
   const f={x,y,key,button:b,start:e.timeStamp};
   pointers.set(e.pointerId,f);occupied.add(key);
   try{(b||e.target).setPointerCapture(e.pointerId)}catch{}
   b?.classList.add('pressed');
   const g=ship();
   if(key==='stick'){
     const box=stick.getBoundingClientRect(),r=box.width/2,cx=box.left+r,cy=box.top+r;
     if(Math.hypot(x-cx,y-cy)<r){f.x=cx;f.y=cy}
     else stick.style.transform='translate('+(x-cx)+'px,'+(y-cy)+'px)';
     f.r=r*.72;stick.classList.add('active');steer(f,x,y);
   }else if(key==='tFire')io.tapped=io.left=io.right=true;
   else if(key==='tDash')g.jump();
   else if(key==='tUlt')g.fireUltimate();
 }
 function move(e){
   const f=pointers.get(e.pointerId);if(!f)return;
   e.preventDefault();
   const x=e.clientX,y=e.clientY,dx=x-f.x,dy=y-f.y;
   if(f.key==='stick')steer(f,x,y);
   if(f.key==='look'||f.key==='tFire'){
     const rate=f.key==='look'?scale:scale*.65;
     io.mx+=clamp(dx,-86,86)*rate;io.my+=clamp(dy,-86,86)*rate*.84;
     f.x=x;f.y=y
   }
   if(f.key==='tLift'){io.keys.KeyX=dy< -10;io.keys.KeyC=dy>10}
 }
 function up(e){
   const f=pointers.get(e.pointerId);if(!f)return;
   release(e.pointerId,false);if(!playing())return;
   const g=ship(),dx=e.clientX-f.x,dy=e.clientY-f.y;
   if(f.key==='tDash'||f.key==='tUlt'){g.releaseCharge(f.key==='tUlt');return}
   if(f.key==='tLift'&&Math.abs(dx)>24&&Math.abs(dx)>Math.abs(dy)){g.wantRoll-=Math.sign(dx)*Math.PI*2;return}
   if(!f.button||Math.hypot(dx,dy)>32)return;
   switch(f.key){
     case 'tPause':onPause();break;
     case 'tSkip':skip();break;
     case 'tCam':
       if(e.timeStamp-f.start>=430){cameraMode(false);g.changeView()}
       else cameraMode(!g.cockpit);
       break;
     case 'tMap':toggleMap(!io.keys.Tab);break;
     case 'tNav':g.travel();break;
     case 'tBase':g.travel(true);break;
     case 'tFlip':g.turnAround();break;
     case 'tSwap':g.swap();break;
   }
 }
 function update(){
   const g=ship(),next=g.failed||g.solved?'end':g.t<14.04?'movie':g.t<OUT?'gate':'flight';
   if(next!==phase){
     phase=next;fight.hidden=next!=='flight';$('tSkip').hidden=next!=='movie';
     if(!fight.hidden)resize();else clear()
   }
   if(fight.hidden)return;
   if(slot!==g.slot||g.transferAt&&pointers.size){slot=g.slot;clear()}
   panel.draw(g)
 }
 const cancel=e=>release(e.pointerId);
 for(const [name,fn] of Object.entries({pointerdown:down,pointermove:move,pointerup:up,pointercancel:cancel,lostpointercapture:cancel}))
   window.addEventListener(name,fn,{passive:false});
 $('touchDeck').addEventListener('contextmenu',e=>e.preventDefault());
 resize();
 return {clear,resize,update}
}
