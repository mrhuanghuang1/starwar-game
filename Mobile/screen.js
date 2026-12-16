// Installed after the shared menu bindings, only by the handset entry point.
const root=document.documentElement, $=id=>document.getElementById(id);
$('tPause').insertAdjacentHTML('afterend',`
 <button id="tFull" type="button" aria-pressed="false">
  <svg viewBox="0 0 24 24" aria-hidden="true">
   <path class="expand" d="M14 4h6v6m0-6-6 6M10 20H4v-6m0 6 6-6"/>
   <path class="shrink" d="M20 10h-6V4m0 6 6-6M4 14h6v6m0-6-6 6"/>
  </svg><span>全屏</span>
 </button>`);
document.body.insertAdjacentHTML('beforeend','<div id="screenNotice" role="status" hidden></div>');
const button=$('tFull'),notice=$('screenNotice'),rotate=$('rotateFull');
const active=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
let timer,pending=false;
function notify(message){
  clearTimeout(timer);notice.textContent=message;notice.hidden=false;
  timer=setTimeout(()=>notice.hidden=true,3500)
}
function blocked(){
  notify(active()?'请使用系统返回键退出全屏':'浏览器未允许全屏，请尝试在浏览器菜单中隐藏工具栏')
}
function sync(){
  const on=active(),label=on?'退出全屏':'全屏';
  button.setAttribute('aria-pressed',String(on));
  button.setAttribute('aria-label',on?'退出全屏':'进入全屏');
  button.lastElementChild.textContent=on?'退出':'全屏';
  for(const id of ['fullscreen','pfull']){
    $(id).hidden=false;$(id).textContent=label
  }
  notice.hidden=true
}
async function toggle(event){
  if(pending)return;
  const landscape=event.currentTarget===rotate;
  pending=true;
  try{
    if(active()&&!landscape){
      await (document.exitFullscreen||document.webkitExitFullscreen).call(document)
    }else{
      if(!active()){
        if(root.requestFullscreen){
          if(document.fullscreenEnabled===false)return blocked();
          await root.requestFullscreen({navigationUI:'hide'})
        }else if(root.webkitRequestFullscreen&&document.webkitFullscreenEnabled!==false)
          await root.webkitRequestFullscreen();
        else throw Error('Fullscreen unavailable')
      }
      if(landscape){
        try{await screen.orientation.lock('landscape')}
        catch{rotate.textContent='请打开自动旋转后横屏'}
      }
    }
    sync()
  }catch{
    blocked()
  }finally{pending=false}
}
// Rely on a native tap for the browser's user gesture. No aim or fire input.
button.addEventListener('pointerdown',e=>e.stopPropagation());
for(const el of [button,$('fullscreen'),$('pfull'),rotate])el.onclick=toggle;
rotate.hidden=!(screen.orientation?.lock&&(root.requestFullscreen||root.webkitRequestFullscreen));
for(const name of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(name,sync);
document.addEventListener('webkitfullscreenerror',blocked);
sync();
