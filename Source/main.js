
import {loadMap,preheat,ready as finishLoading,refineMaps,mobile} from './loading.js';
import {createTouch} from './touch.js';
import {makeRenderer} from './render.js';
import {Orbit,IN,OUT} from './world.js';
import {AudioBus} from './audio.js';
import {createReel} from './cinema.js';
import {display} from './hud.js';
import {drawVictory} from './results.js';

const $=id=>document.getElementById(id),view=$('view'),table=$('hud'),menu=$('menu'),pause=$('pause'),fps=$('fps');
const choices=mobile?['流畅','均衡','精细','自适应']:['流畅 · 720p','均衡 · 1080p','精细 · 1440p','自适应'];
const hotkeys=[
 ['自动突进 / 手动','T'],['返回昆仑号补盾','B'],['加速 / 制动倒退','W   S'],['左右平移','A   D'],['调整航向','鼠标移动'],['快速掉头','V'],
 ['主炮 · 手动瞄准','按住左键'],['推进 / A 或 D 侧推','Shift'],['上升 / 下降','X   C'],['向左 / 向右翻滚','Q   E'],
 ['闪跃 · 按住蓄力，松开释放','空格'],['舰型技能 · 按住蓄力，松开释放','R'],['随机接管友舰','G'],['战术地图','按住 Tab'],
 ['进出驾驶舱 / 外部机位','F   Z'],['全部声音 / 战斗音乐','M   N'],['画面净屏 / 帧率','H   F2'],['暂停 / 继续','P   Esc'],['跳过序章','K'],['重新开场','F4'],['切换全屏','F11']
];
$('keys').innerHTML=hotkeys.map(([a,b])=>'<span>'+a+'<kbd>'+b+'</kbd></span>').join('');
document.querySelector('.tip').textContent='移动鼠标调整航向，滚轮调距。A / D 横移，V 快速掉头。主炮定向后用 Shift + A / D 侧推。击破三处金色节点后，攻击任意舰体。敌舰剩余 10% 耐久时集中攻击暴露的弱点。';
document.querySelector('.dialog .mini').textContent='EARTH GUARD    /    FLIGHT CONTROL';
$('safe').parentElement.firstChild.textContent='昆仑号余盾';
const optional=fn=>{try{return fn()}catch{}};
// The leaderboard is optional. It receives snapshots only at race boundaries,
// never a simulation reference, and is excluded from the debug/seek client.
let race=0;
function rankEvent(kind){
 if(review)return;
 const pct=o=>Math.ceil(100*o.hp/o.max);
 document.dispatchEvent(new CustomEvent('earth:run',{detail:{
  kind,ms:Math.max(0,Math.floor(((g.solved?g.solvedAt:g.failed?g.failedAt:g.t)-OUT)*1000)),
  won:g.solved,phase:g.phase,nodes:g.brokenNodes,shield:g.boss.hp,
  hull:pct(g.body),home:pct(g.home),shots:g.shots,hits:g.hits,kills:g.score
 }}))
}
function leaveRun(){
 if(race===1||race===2)rankEvent('leave');
 race=0
}
window.addEventListener('pagehide',e=>{if(!e.persisted)leaveRun()});
const qualityKey=mobile?'s17-mobile-quality':'s17-quality',autoBase=mobile?576:1080;
let quality=Number(optional(()=>localStorage.getItem(qualityKey)??'3')??3);
if(!Number.isInteger(quality)||quality<0||quality>3)quality=3;
let app='loading',hidden=false,meters=false,r,g,automatic=autoBase,review=location.hash==='#review',ready=false,enteredAt=0;
let prev=0,frames=0,span=0,slowCount=0,fastCount=0,lastResize=0,lockRequest=false,lockTime=0;
const s=new AudioBus(),hud=display(table,mobile),reel=createReel($('prologue'));
s.on=optional(()=>localStorage.getItem('s17-audio'))!=='0';
s.music=true;
let firstPerson=optional(()=>localStorage.getItem('eg-cockpit'))==='1';
const panel=$('settingsBox'),settings=$('settings');
function showSettings(open){
 panel.hidden=!open;settings.setAttribute('aria-expanded',String(open))
}
settings.onclick=()=>showSettings(panel.hidden);
document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!panel.contains(e.target)&&!settings.contains(e.target))showSettings(false)});
document.addEventListener('focusin',e=>{if(!panel.hidden&&!panel.contains(e.target)&&!settings.contains(e.target))showSettings(false)});
function cameraMode(f){
 firstPerson=f;optional(()=>localStorage.setItem('eg-cockpit',f?'1':'0'));
 $('startCamera').value=f?'1':'0';
 if(g)g.cockpit=f
}
$('startCamera').onchange=e=>cameraMode(e.target.value==='1');
const io={mobile,keys:{},mx:0,my:0,left:false,clear(){g?.cancelCharge();this.keys={};this.mx=this.my=0;this.tapped=this.left=false;touch?.clear()}};
function skipIntro(){if(app==='play'&&g.t<IN){reel.stop();g.step(Math.max(14.04,g.t),0);prev=0}}
const touch=mobile?createTouch({io,ship:()=>g,playing:()=>app==='play',onPause:()=>hold(),skip:skipIntro}):null;
if(!document.fullscreenEnabled||!document.documentElement.requestFullscreen){
 $('pfull').hidden=$('fullscreen').hidden=true
}
function res(){
 if(!r)return;
 let a=innerWidth/Math.max(innerHeight,1);
 const short=mobile?[432,576,768,automatic][quality]:0;
 let H=mobile?Math.min(innerHeight*devicePixelRatio,short/Math.min(1,a),Math.sqrt(1380000/a)):Math.min(innerHeight*devicePixelRatio,[720,1080,1440,automatic][quality],Math.sqrt(4280000/a));
 H=Math.max(2,Math.floor(H/2)*2);
 const W=Math.max(2,Math.floor(H*a/2)*2);
 r.resize(W,H,quality===3?(mobile?(automatic>=648?1:0):(automatic<860?0:1)):quality);
 const h=mobile?Math.round(Math.min(innerHeight*Math.min(devicePixelRatio,2.2),Math.sqrt(1700000/a))):Math.min(1280,Math.round(innerHeight*devicePixelRatio));
 hud.resize(Math.round(h*a),h);
 if(app==='results'&&g)optional(()=>g.solved?drawVictory(g):g.render());
 lastResize=performance.now();fastCount=slowCount=0;
}
function ui(){
 const state=v=>v?'开':'关';
 $('mute').classList.toggle('silent',!s.on);$('mute').title='全部声音 '+state(s.on);
 $('mute').setAttribute('aria-pressed',String(s.on));$('pmute').textContent='声音 '+state(s.on);
 $('pmusic').textContent='战斗音乐 '+state(s.music);
 $('bgm').innerHTML='战斗音乐<b>'+state(s.music)+'</b>';
 $('bgm').setAttribute('aria-pressed',String(s.music));$('pmusic').setAttribute('aria-pressed',String(s.music));
 $('showFps').innerHTML='帧率显示<b>'+state(meters)+'</b>';
 $('showFps').setAttribute('aria-pressed',String(meters));
 $('startCamera').value=firstPerson?'1':'0';s.updateGain();
 $('pfps').textContent='帧率 '+(meters?'开':'关');
 fps.hidden=!meters||hidden||app!=='play';
 for(let id of ['pq','quality'])$(id).value=quality;
}
function full(){if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{});else document.documentElement.requestFullscreen?.().catch(()=>{})}
let lockGeneration=0,locked=false,escapeGuard=0;
function showUnlock(){
 if(mobile||review||app!=='play'||document.pointerLockElement===view)return;
 lockRequest=false;
 document.body.classList.add('unlocked');
 $('grab').hidden=false;
 $('grabText').textContent=view.requestPointerLock?'请允许浏览器锁定鼠标':'当前浏览器不支持锁定，请用 Chrome 或 Edge';
 $('grabButton').hidden=!view.requestPointerLock
}
function release(){
 ++lockGeneration;locked=lockRequest=false;
 $('grab').hidden=true;document.body.classList.remove('unlocked');
 if(document.pointerLockElement===view)document.exitPointerLock()
}
function pointer(){
 if(mobile||app!=='play'||document.pointerLockElement===view||lockRequest||review)return;
 if(!view.requestPointerLock){showUnlock();return}
 const request=++lockGeneration;
 lockRequest=true;lockTime=performance.now();
 view.focus({preventScroll:true});
 const denied=()=>{if(request===lockGeneration&&lockRequest)showUnlock()};
 try{view.requestPointerLock()?.catch(denied)}catch{denied()}
 setTimeout(denied,1800)
}
$('grabButton').onclick=pointer;
document.addEventListener('pointerlockerror',()=>{if(lockRequest)showUnlock()});
document.addEventListener('pointerlockchange',()=>{
 const wasLocked=locked;
 locked=document.pointerLockElement===view;
 if(locked){
    lockRequest=false;
    if(app!=='play'){release();return}
    $('grab').hidden=true;document.body.classList.remove('unlocked');
    io.mx=io.my=0
 }else if(wasLocked&&app==='play'){
    escapeGuard=performance.now()+500;
    hold(true)
 }
});
// On embedded browsers that deny pointer lock keep drag input captured,
// and stop flight if the user moves out of the window.
view.addEventListener('pointerdown',e=>{
 if(!mobile&&app==='play'&&!review&&!document.pointerLockElement)optional(()=>view.setPointerCapture(e.pointerId))
});
document.addEventListener('mouseleave',()=>{
 if(!mobile&&!review&&app==='play'&&!document.pointerLockElement&&!lockRequest)hold(true)
});
function run(skip=false){
 if(!ready)return;
 leaveRun();
 $('results').hidden=true;
 showSettings(false);s.score?.end(true);s.mute(false);s.unlock();g.reset();g.cockpit=firstPerson;hidden=false;
 if(skip){reel.stop();g.step(14.04,0)}else reel.start();
 enteredAt=g.t;app='play';prev=frames=span=0;menu.hidden=pause.hidden=true;
 document.body.className='ingame';touch?.update();ui();pointer();schedule()
}
function hold(lost=false){
 if(app!=='play')return;
 if(race===1||race===2)rankEvent('pause');
 reel.pause();io.clear();s.mute(true);app='pause';pause.hidden=false;document.body.className='';
 $('heading').textContent=lost&&!mobile?'鼠标已释放':'航行暂停';$('resume').textContent=lost&&!mobile?'继续并锁定鼠标':'继续航行';$('home').hidden=$('replay').hidden=false;
 pause.querySelector('.dialog').scrollTop=0;
 ui();release()
}
function resume(){
 if(app==='guide'){app=ready?'home':'loading';pause.hidden=true;return}
 if(app!=='pause')return;
 if(race===1||race===2)rankEvent('resume');
 io.clear();s.mute(false);s.unlock();reel.resume();app='play';prev=frames=span=0;
 pause.hidden=true;document.body.className='ingame';ui();pointer();schedule()
}
function goHome(){
 leaveRun();
 reel.stop();
 $('results').hidden=true;app='home';io.clear();s.mute(true);hidden=false;
 menu.hidden=false;pause.hidden=true;document.body.className='';ui();
 release()
}
function finish(){
 app='results';s.mute(true);io.clear();document.body.className='';
 release();
 let seconds=Math.floor((g.solved?g.solvedAt:g.failedAt)-OUT);
 $('duration').textContent=String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');
 $('safe').textContent=Math.ceil(g.home.hp/g.home.max*100)+'%';$('kills').textContent=g.score;$('best').textContent=g.best;
 $('report').textContent=g.solved?'地球护卫队    /    任务完成':'地球护卫队    /    任务中止';
 $('outcome').textContent=g.solved?'地球守住了':g.failed;
 if(!g.solved)rankEvent('lost');
 else optional(()=>drawVictory(g));
 race=0;
 hud.draw(g,true);
 $('results').hidden=false;ui()
}
$('again').onclick=()=>run(true);$('leave').onclick=goHome;
function toggleSound(){s.on=!s.on;optional(()=>localStorage.setItem('s17-audio',s.on?'1':'0'));ui()}
for(let id of ['quality','pq']){
 let el=$(id);choices.forEach((n,i)=>el.add(new Option(n,i)));
 el.onchange=()=>{quality=Number(el.value);automatic=autoBase;optional(()=>localStorage.setItem(qualityKey,String(quality)));res();ui()}
}
$('guide').onclick=()=>{showSettings(false);app='guide';pause.hidden=false;$('heading').textContent='飞行控制';$('resume').textContent='返回';$('replay').hidden=$('home').hidden=true;ui()};
$('resume').onclick=resume;$('home').onclick=goHome;$('replay').onclick=()=>run(false);
$('jump').onclick=()=>run(true);$('launch').onclick=()=>run(false);
$('mute').onclick=$('pmute').onclick=toggleSound;
function music(){s.music=!s.music;ui()}
$('pmusic').onclick=$('bgm').onclick=music;
$('showFps').onclick=$('pfps').onclick=()=>{meters=!meters;ui()};
$('pfull').onclick=$('fullscreen').onclick=full;
let resizeFrame=0;
window.addEventListener('resize',()=>{
 if(!mobile){res();return}
 if(!resizeFrame)resizeFrame=requestAnimationFrame(()=>{resizeFrame=0;touch.resize();res()})
});
window.addEventListener('blur',()=>{io.clear();if(!review)hold(true)});
document.addEventListener('visibilitychange',()=>{if(document.hidden)hold()});
window.addEventListener('contextmenu',e=>{if(app==='play')e.preventDefault()});
window.addEventListener('mousedown',e=>{
 if(mobile||app!=='play')return;
 if(e.target.closest?.('#grab'))return;
 if(!document.pointerLockElement&&performance.now()-lockTime>180)pointer();
 if(e.button===1){e.preventDefault();return}
 if(e.button===0)io.tapped=io.left=true;
});
window.addEventListener('mouseup',e=>{
 if(mobile)return;
 if(e.button===0)io.left=false;

});
window.addEventListener('wheel',e=>{
 if(mobile||app!=='play'||g.inSeat||!e.deltaY||e.ctrlKey||e.metaKey)return;
 e.preventDefault();g.zoomView(e.deltaMode?Math.sign(e.deltaY)*100:e.deltaY)
},{passive:false});
window.addEventListener('mousemove',e=>{
 if(mobile||app!=='play'||g.t<IN||e.target.closest?.('#grab'))return;
 io.mx+=Math.max(-180,Math.min(180,e.movementX));io.my+=Math.max(-180,Math.min(180,e.movementY))
});
window.addEventListener('keyup',e=>{
 const held=io.keys[e.code];io.keys[e.code]=false;
 if(held&&app==='play'&&(e.code==='Space'||e.code==='KeyR'))g.releaseCharge(e.code==='KeyR')
});
window.addEventListener('keydown',e=>{
 let k=e.code;if(e.altKey||e.ctrlKey||e.metaKey)return;
 if(k==='Escape'&&!panel.hidden){showSettings(false);settings.focus();return}
 if(app==='home'&&!$('launch').disabled&&k==='Enter'&&e.target===document.body){run();return}
 if(app==='play')io.keys[k]=true;
 if(e.repeat)return;
 if(k==='KeyP'||k==='Escape'){
   if(k==='Escape'&&performance.now()<escapeGuard)return;
   if(app==='play'){if(k==='Escape'&&document.pointerLockElement)return;hold()}
   else if(app==='pause'||app==='guide')resume();return
 }
 if(app!=='play')return;
 if(k!=='F11')e.preventDefault();
 if(k==='KeyM'){toggleSound();g.note(s.on?'声音已开启':'声音已关闭',1.16)}
 if(k==='KeyN'){music();g.note(!s.music?'战斗音乐已关闭':s.on?'战斗音乐已开启':'战斗音乐已开启    /    M 解除静音',1.3)}
 if(k==='F2'){meters=!meters;ui()}
 if(k==='KeyH'){hidden=!hidden;ui()}
 if(k==='F4'){leaveRun();s.score?.end(true);g.reset();g.cockpit=firstPerson;reel.start();prev=0}
 if(k==='KeyK')skipIntro();
 if(g.t>=IN){
   if(k==='KeyG')g.swap();if(k==='KeyT')g.travel();if(k==='KeyB')g.travel(true);if(k==='KeyV')g.turnAround();
   if(k==='KeyF'){cameraMode(!g.cockpit);g.note(g.cockpit?'第一人称':'第三人称',1)}
   if(k==='KeyZ'){cameraMode(false);g.changeView()}
   if(k==='KeyQ'||k==='KeyE')g.wantRoll+=(k==='KeyQ'?1:-1)*Math.PI*2;
   if(k==='Space')g.jump();
   if(k==='KeyR')g.fireUltimate()
 }
});
function metrics(ms,now){
 if(ms<=0||ms>320)return;
 frames++;span+=ms;if(span<880)return;
 const hz=frames*1000/span;
 if(meters)fps.textContent=hz.toFixed(0)+' FPS    /    '+view.width+' × '+view.height;
 if(quality===3&&now-lastResize>3000){
   slowCount=hz<53?slowCount+1:0;fastCount=hz>=59.1?fastCount+1:0;
   if(mobile){
     if(slowCount>=2&&automatic>360){automatic=Math.max(360,automatic-72);res()}
     else if(fastCount>=12&&automatic<648){automatic+=72;res()}
   }
   else if(slowCount>=2&&automatic>720){automatic=automatic>900?900:720;res()}
   else if(fastCount>=14&&automatic<1080){automatic=automatic<900?900:1080;res()}
 }
 frames=0;span=0
}
let raf=0;
function schedule(){if(!raf)raf=requestAnimationFrame(frame)}
function frame(now){
 raf=0;if(app!=='play')return;
 if(mobile&&prev&&now-prev<12){schedule();return}
 const dt=prev?Math.max(0,now-prev):0;prev=now;
 // Match the decoded picture until the cut to live 3D, then use elapsed time.
 let next=reel.tick(dt,g.t)??g.t+(g.t<OUT?dt:Math.min(dt,80))*.001;
 g.step(next,Math.min(.057,dt*.001));
 if(!review&&race<3&&next>=OUT){
   if(!race){race=1;rankEvent('start')}
   if(race===1&&g.bossOpen){race=2;rankEvent('split')}
   if(g.solved){race=3;rankEvent('finish')}
 }
 if(!reel.active){g.render();metrics(dt,now)}
 else if(meters)fps.textContent=reel.stats(g.t);
 s.soundtrack(g,g.t>=OUT);touch?.update();hud.draw(g,hidden);
 if(g.ended)finish();else schedule()
}
ui();
async function init(){
 if(!view.getContext('webgl2',{antialias:false,powerPreference:'high-performance',alpha:false}))throw new Error(mobile?'需要支持 WebGL 2 的浏览器，请用系统 Safari 或 Chrome 打开。':'需要启用硬件加速的 WebGL 2 浏览器，请用 Chrome 或 Edge 打开。');
 const filmReady=reel.prepare();
 r=await makeRenderer(view,loadMap,mobile);window.maps=null;res();preheat(0);
 g=new Orbit(r,s,io);
 // Warm actual render passes, meshes and interactive effects before frame zero.
 const warmup=mobile?[.78,13.35,15.82,17.34,31]:[.78,3.5,11.22,13.35,15.01,15.82,16.48,16.69,17.34,31];
 for(const [index,tm] of warmup.entries()){
   g.cockpit=tm===16.69;g.step(tm,0);if(tm===31){g.changePhase(2);g.ray.charge=.6;g.ray.power=.35;g.ray.until=1.5;g.ray.source.copy(g.boss.p);g.jet=.57}if(tm===17.34){g.fire();g.step(tm+.035,0)}g.render();hud.draw(g,false);
   preheat((index+1)/(warmup.length+1));
   await new Promise(resolve=>requestAnimationFrame(resolve))
 }
 r.renderer.getContext().finish();g.reset();hud.draw(g,false);
 ready=true;if(app==='loading')app='home';
 $('jump').hidden=false;preheat(1);
 await filmReady;
 finishLoading();
 const canUpgrade=()=>quality!==0&&(app==='home'||app==='guide'||app==='pause'||(reel.active&&g.t<11.3));
 refineMaps(r,canUpgrade).catch(()=>{});
 if(review){
   window.r=r;window.sim=g;
   window.seek=(t,clean=false)=>{reel.stop();app='review';menu.hidden=pause.hidden=true;g.reset();g.step(t,0);g.render();hud.draw(g,clean)};
   window.debug={hud,s,run,hold,resume,goHome,io,get app(){return app},snapshot(){return {t:g.t,score:g.score,mode:g.mode,shield:g.shield,hidden,meters,pos:g.pos.toArray(),lock:false,app,contact:g.contacted,...r.stats()}}};
 }
}
view.addEventListener('webglcontextlost',e=>{e.preventDefault();hold()});
view.addEventListener('webglcontextrestored',()=>location.reload());
init().catch(reportProblem)
if(!review)optional(()=>{
 const script=document.createElement('script');
 script.async=true;script.fetchPriority='low';script.src='ranks.js';
 document.body.append(script)
})

