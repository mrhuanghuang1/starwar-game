import css from './phone.css';
const $=id=>document.getElementById(id);
const style=document.createElement('style');style.textContent=css;document.head.append(style);
window.maps.canopy={url:'canopy.webp',size:CANOPY_BYTES};
document.title='地球护卫队 · Earth Guard';
document.querySelector('.logo b').textContent='地球护卫队';
document.querySelector('.title .pre').textContent='2187  /  近地轨道防御战';
document.querySelector('h1').textContent='地球护卫队';
document.querySelector('.title .en').textContent='EARTH GUARD';
document.querySelector('#menu .mobile').textContent='左手移动加速　右手转向开火';
$('jump').textContent='直接参战';
$('tFire').setAttribute('aria-label','按住连射，滑动瞄准');
$('guide').insertAdjacentHTML('beforebegin','<button id="settings" aria-expanded="false" aria-controls="settingsBox">设置</button><i class="sep"></i>');
$('menu').insertAdjacentHTML('beforeend',`
<section id="settingsBox" hidden>
 <label>初始机位<select id="startCamera"><option value="0">第三人称</option><option value="1">第一人称</option></select></label>
 <button id="bgm"></button><button id="showFps"></button>
</section>`);
$('pmute').insertAdjacentHTML('afterend','<button id="pmusic"></button>');
$('mute').textContent='';
document.body.insertAdjacentHTML('beforeend',`
<aside id="rotate" role="status">
 <svg viewBox="0 0 80 60" fill="none" stroke="currentColor" stroke-width="1.8">
  <rect x="11" y="14" width="58" height="32" rx="6"/><path d="M16 25v10M34 42h14M25 6Q50 -5 69 9l-1-7M69 9l-8 1M55 54Q30 65 11 51l1 7M11 51l8-1"/>
 </svg>
 <strong>请将手机横过来</strong><span>地球护卫队　 /　横屏飞行</span>
 <button id="rotateFull" class="primary" hidden>尝试横屏全屏</button>
</aside>`);
if(document.fullscreenEnabled && screen.orientation?.lock){
  $('rotateFull').hidden=false;
  $('rotateFull').onclick=async()=>{
    try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen();
      await screen.orientation.lock('landscape')
    }catch{$('rotateFull').textContent='请打开自动旋转后横屏'}
  }
}
$('pilotDeck').insertAdjacentHTML('beforeend',`
 <div id="mission"><span id="task"></span><i id="stepBar"></i></div>
 <div id="war"><div><span id="earth"></span><i id="earthBar"></i></div><div><span id="ring"></span><i id="ringBar"></i></div></div>
 <div id="vitals"><div><b id="craft"></b><strong id="shield"></strong><small id="tally"></small></div><i id="lifeBar"></i></div>
 <div id="warning" hidden role="status"><strong id="alarm"></strong><span id="hint"></span><i id="clock"></i></div>
 <div id="electric" hidden></div>
 <button id="tBase" aria-label="返航补盾">返航</button>
 <button id="tFlip" aria-label="快速掉头">掉头</button>
 <button id="tSwap" aria-label="换舰">换舰</button>
 <button id="tLift" aria-label="纵向滑动升降，横滑翻滚">
  <svg viewBox="0 0 24 24"><path d="m6 9 6-6 6 6M6 15l6 6 6-6"/></svg>
 </button>`);
$('tCam').ariaLabel='切换驾驶舱与外部视角';
$('keys').innerHTML=[
 ['左摇杆','前进、倒退、横移'],['推到外圈','加速或侧推'],['右侧滑动','转向瞄准'],['按住开火','手动连射，滑动瞄准'],
 ['闪跃 / 舰技','按住蓄力，松开发动'],['升降键','上下滑升降，横滑翻滚'],
 ['接近 / 返航','自动突进 / 返回补盾'],['换舰','接管另一艘友舰'],
 ['取景框','点按进出座舱，长按换机位'],['雷达','展开或收起战术地图']
].map(([a,b])=>'<span>'+a+'<kbd>'+b+'</kbd></span>').join('');
document.querySelector('.tip').textContent='掩护昆仑号，击破断环号的三处金色节点，再集中攻击舰体。留意蓝色电弧警报，横推摇杆躲避。';
