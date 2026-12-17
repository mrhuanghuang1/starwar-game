(()=>{var su=`/* Everything here is bundled only into the handset entry point. */
.touch{--l:max(12px,env(safe-area-inset-left));--r:max(12px,env(safe-area-inset-right));--t:max(8px,env(safe-area-inset-top));--b:max(10px,env(safe-area-inset-bottom));--aqua:#97eaff}
/* A browser toolbar can reduce the visible height without changing 100vh. */
@supports(height:100dvh){
 .touch :is(#menu,#pause,#results,#rotate){height:min(100%,100dvh)}
 .touch #touchDeck{max-height:calc(100dvh - var(--t) - var(--b))}
}
.touch #menu{background-position:50% 48%}
.touch #menu:after{background:linear-gradient(#00091569,transparent 23%,#020b1330 52%,#020914ae)}
.touch #menu>*{z-index:1}
.touch #menu header,.touch #menu footer{font-size:12px}
.touch #menu header .row{gap:9px}
.touch #menu .logo{color:#ddf3ff}
.touch #menu .title{top:37%}
.touch #menu h1{font-size:clamp(32px,min(11.8vh,7.6vw),82px);font-weight:500;line-height:1.25;letter-spacing:.23em;text-indent:.23em}
.touch #menu .pre{font-size:10px;letter-spacing:.34em;margin-bottom:9px}
.touch #menu .en{font-size:10px;letter-spacing:.68em;color:#b2d5ec;margin-top:8px}
.touch #menu .start{top:68%;display:flex;flex-direction:row;gap:14px;justify-content:center}
.touch #menu .start:has(#notice:not([hidden])){flex-wrap:wrap;gap:5px}
.touch #menu #launch,.touch #menu #jump{min-width:132px;border:1px solid #bddbec77;background:#041324b8;font-size:13px;letter-spacing:.19em;text-indent:.19em;padding:9px 16px}
.touch #menu #launch{color:#051829;background:linear-gradient(115deg,#effdff,#92defb);box-shadow:0 4px 24px #398abc40}
.touch #menu button:active{color:#c4f7ff;background:#266085cb}
.touch #menu .mobile{left:var(--l);bottom:calc(var(--b) + 13px);font-size:11px;letter-spacing:.04em;color:#d4ecfa}
.touch #menu footer .row{gap:10px}
.touch #menu #mute:after{content:"\u58F0\u97F3  \u5F00"}
.touch #menu #mute.silent:after{content:"\u58F0\u97F3  \u5173"}
.touch #menu #settingsBox{position:absolute;top:calc(var(--t) + 44px);right:var(--r);z-index:5;display:grid;min-width:202px;padding:6px 12px;background:#03111ff5;border:1px solid #99daff45;box-shadow:0 10px 30px #0008;font-size:13px}
#settingsBox :is(button,label){display:flex;justify-content:space-between;align-items:center;padding:0 4px;letter-spacing:.08em}
#settingsBox :is(select,b){color:var(--aqua)}
#rotate{display:none}
@media(orientation:portrait){
 #rotate{position:fixed;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:14px;z-index:20;inset:0;background:linear-gradient(#00091ae8,#061326c2),url(cover.webp) 50% 50%/cover;letter-spacing:.13em}
 #rotate svg{width:78px;color:var(--aqua);margin-bottom:12px}
 #rotate strong{font-size:20px;font-weight:500}#rotate span{font-size:11px;color:#b3d8ef}#rotate button{margin-top:18px}
}
.touch #touchDeck{--stick:clamp(88px,min(28vh,16vw),136px);--fire:clamp(68px,min(21vh,13vw),102px);--skill:clamp(48px,14.2vh,70px);--dial:clamp(40px,10vh,48px);--panel:clamp(150px,24vw,238px);font-variant-numeric:tabular-nums;text-shadow:0 1px 4px #00101f,0 1px 8px #000}
#pilotDeck{position:absolute;inset:0;pointer-events:none}
#touchDeck button,#touchDeck #stick{pointer-events:auto;touch-action:none}
#touchDeck :is(#tCam,#tPause,#tLift,#tBase,#tFlip,#tSwap){width:var(--dial);height:var(--dial);font-size:clamp(11px,2.9vh,13px);border-radius:50%;letter-spacing:0}
#touchDeck{--full:clamp(66px,9vw,82px)}
#touchDeck #tFull{top:0;right:calc(var(--dial) + 7px);width:var(--full);height:var(--dial);border-radius:24px;flex-direction:row;gap:4px;color:#c7f4ff;border-color:#a0e6ff9c;letter-spacing:.06em}
#touchDeck #tFull svg{width:18px;height:18px;stroke-width:2}
#tFull[aria-pressed=false] .shrink,#tFull[aria-pressed=true] .expand{display:none}
#touchDeck #tCam{top:0;right:calc(var(--dial) + var(--full) + 14px)}
#touchDeck #tMap{right:calc(2 * var(--dial) + var(--full) + 21px);top:0;width:clamp(50px,16vh,80px);height:clamp(50px,16vh,80px)}
#screenNotice{position:fixed;z-index:24;pointer-events:none;top:calc(var(--t) + 49px);left:50%;transform:translateX(-50%);width:max-content;max-width:75vw;text-align:center;background:#061829ee;border:1px solid #8adaff78;color:#dcf4ff;line-height:1.5;font-size:13px;padding:8px 13px;border-radius:6px}
#touchDeck #tMap[aria-pressed=true]{width:78px;height:40px}
#touchDeck #stick{left:clamp(2px,1.8vw,24px);bottom:3px}
#touchDeck #tNav,#touchDeck #tBase{bottom:calc(var(--stick) + 12px);height:var(--dial)}
#touchDeck #tNav{left:0;min-width:56px;width:calc(var(--dial) + 23px);gap:3px;font-size:11px}
#touchDeck #tBase{left:calc(var(--dial) + 29px)}
#touchDeck #tFlip,#touchDeck #tLift{left:calc(var(--stick) + 3vw);bottom:6px}
#touchDeck #tLift{bottom:calc(var(--dial) + 14px)}
#touchDeck #tSwap{bottom:calc(var(--fire) + 18px);right:calc(var(--fire) + 3px)}
#touchDeck #tDash{right:calc(var(--fire) + 18px);bottom:10px}
#touchDeck #tUlt{right:12px;bottom:calc(var(--fire) + 20px)}
#touchDeck #tFire{right:3px;bottom:4px;gap:0}
#touchDeck .ability:not(.cool){color:#a7eeff;box-shadow:0 0 11px #70d8ff4d,inset 0 0 16px #4aaeff4d}
#touchDeck .ability.charging{background:#155478c4;box-shadow:0 0 19px #75dfff9c}
#touchDeck #tSwap.danger{color:white;border-color:#ff9b83;background:#aa3028d9;box-shadow:0 0 16px #ff52489e}
#touchDeck .mapOpen button:not(#tMap),#touchDeck .mapOpen #stick{opacity:.23;pointer-events:none}
#mission,#war,#vitals,#warning{position:absolute;line-height:1.32;letter-spacing:.04em;font-size:clamp(11px,3vh,15px);font-weight:550;white-space:nowrap}
#mission{top:5px;left:1px;color:#ecfaff;width:min(22vw,164px)}
#mission span{padding-left:7px;border-left:2px solid var(--aqua)}
#war,#vitals,#warning{left:50%;transform:translateX(-50%)}
#war{top:5px;display:flex;gap:10px;font-size:clamp(10px,2.9vh,14px)}
#war div{width:clamp(72px,13.3vw,176px);color:#def6ff}
#war div+div{color:#ffb2a2;text-align:right}
#pilotDeck :is(#lifeBar,#stepBar,#earthBar,#ringBar,#clock){display:block;height:3px;background:linear-gradient(to right,var(--bar,var(--aqua)) var(--charge,0%),#9cc6e54a 0);box-shadow:0 0 4px #020913cd;margin-top:4px}
#ringBar{--bar:#ff897a;transform:scaleX(-1)}
#mission #stepBar{height:2px;width:85%}
#vitals{bottom:1px;width:var(--panel);padding:6px 8px 7px;background:linear-gradient(90deg,transparent,#03121fc4 12%,#03121fc4 88%,transparent)}
#vitals div{display:flex;align-items:baseline;justify-content:space-between;gap:4px}
#vitals b,#vitals strong{font-weight:550}#vitals strong{color:var(--aqua)}
#vitals small{font-size:.85em;color:#d1e1ec;letter-spacing:0}
#vitals.danger{--aqua:#ff9073}
#pilotDeck #lifeBar{height:4px}
.touch #fps{top:calc(var(--t) + 34px);left:calc(var(--l) + 1px);transform:none;padding:0;font-size:10px}
#warning{top:18%;max-width:54vw;padding:6px 13px;text-align:center;color:var(--light,#e8f6ff);border-inline:2px solid currentColor;background:linear-gradient(100deg,#061623ba,#020e1fe6,#061623ba);white-space:normal}
#warning strong{font-size:clamp(13px,3.6vh,19px);letter-spacing:.07em;font-weight:600}
#warning span:not(:empty){display:block;color:white;font-size:.96em;margin-top:2px}
#warning[data-kind=info]{border:none;background:linear-gradient(90deg,transparent,#05121fc9 20%,#05121fc9 80%,transparent)}
#warning[data-kind=info] strong{font-size:1em}
#warning[data-kind=arc]{--light:#bdfaff;background:linear-gradient(110deg,#074585e8,#09193ef7 48%,#163f88e6);box-shadow:0 0 22px #268eff92,inset 0 0 12px #40bfff64}
#warning[data-kind=danger]{--light:#ffae88;background:#320e0de3}
#warning[data-kind=safe]{--light:#adffdf}
#warning #clock{--bar:var(--light);height:2px;margin:4px -12px -5px}
#pilotDeck #clock[data-fill="0%"]{display:none}
#electric{position:fixed;inset:0;z-index:-1;pointer-events:none;box-shadow:inset 0 0 5px 2px #a2f2ff,inset 0 0 8vh #2d9affae;background:radial-gradient(ellipse closest-side,transparent 63%,#3567ff24 100%)}
@media(prefers-reduced-motion:no-preference){
 #electric{animation:arcFlash .65s ease-out forwards}
 #touchDeck .ability:not(.cool):not(.charging):after{animation:lit 2s ease-in-out infinite alternate}
 @keyframes arcFlash{0%{opacity:1}100%{opacity:.46}}
 @keyframes lit{from{opacity:.65}to{opacity:1}}
}
@media(max-height:360px),(max-width:670px){
 .touch #menu .mobile{display:none}.touch #menu .title{top:36%}
 .touch #menu .start{top:68%}.touch #menu footer{bottom:max(2px,env(safe-area-inset-bottom))}
 .touch #touchDeck{--dial:38px;--skill:46px;--stick:82px}
 .touch #touchDeck #tNav{bottom:calc(var(--stick) + 12px)}
 #warning{top:19%}#vitals small{display:none}
}
@media(max-width:760px){
 #touchDeck #tFull{right:0;top:calc(var(--dial) + 7px);width:calc(2 * var(--dial) + 7px)}
 #touchDeck #tCam{right:calc(var(--dial) + 7px)}
 #touchDeck #tMap{right:calc(2 * var(--dial) + 15px)}
}
@media(max-width:590px){
 #touchDeck #tMap{right:calc(2 * var(--dial) + 9px);width:42px;height:42px}
 #war div{width:64px}#mission{font-size:10px}
 .touch #touchDeck{--panel:107px;--stick:77px;--fire:62px}
 #touchDeck #tFlip,#touchDeck #tLift{left:calc(var(--stick) + 11px)}
 #touchDeck #tDash{right:calc(var(--fire) + 14px)}
}
`;var mn=s=>document.getElementById(s),ru=document.createElement("style");ru.textContent=su;document.head.append(ru);window.maps.canopy={url:"canopy.webp",size:129366};document.title="\u5730\u7403\u62A4\u536B\u961F \xB7 Earth Guard";document.querySelector(".logo b").textContent="\u5730\u7403\u62A4\u536B\u961F";document.querySelector(".title .pre").textContent="2187  /  \u8FD1\u5730\u8F68\u9053\u9632\u5FA1\u6218";document.querySelector("h1").textContent="\u5730\u7403\u62A4\u536B\u961F";document.querySelector(".title .en").textContent="EARTH GUARD";document.querySelector("#menu .mobile").textContent="\u5DE6\u624B\u79FB\u52A8\u52A0\u901F\u3000\u53F3\u624B\u8F6C\u5411\u5F00\u706B";mn("jump").textContent="\u76F4\u63A5\u53C2\u6218";mn("tFire").setAttribute("aria-label","\u6309\u4F4F\u8FDE\u5C04\uFF0C\u6ED1\u52A8\u7784\u51C6");mn("guide").insertAdjacentHTML("beforebegin",'<button id="settings" aria-expanded="false" aria-controls="settingsBox">\u8BBE\u7F6E</button><i class="sep"></i>');mn("menu").insertAdjacentHTML("beforeend",`
<section id="settingsBox" hidden>
 <label>\u521D\u59CB\u673A\u4F4D<select id="startCamera"><option value="0">\u7B2C\u4E09\u4EBA\u79F0</option><option value="1">\u7B2C\u4E00\u4EBA\u79F0</option></select></label>
 <button id="bgm"></button><button id="showFps"></button>
</section>`);mn("pmute").insertAdjacentHTML("afterend",'<button id="pmusic"></button>');mn("mute").textContent="";document.body.insertAdjacentHTML("beforeend",`
<aside id="rotate" role="status">
 <svg viewBox="0 0 80 60" fill="none" stroke="currentColor" stroke-width="1.8">
  <rect x="11" y="14" width="58" height="32" rx="6"/><path d="M16 25v10M34 42h14M25 6Q50 -5 69 9l-1-7M69 9l-8 1M55 54Q30 65 11 51l1 7M11 51l8-1"/>
 </svg>
 <strong>\u8BF7\u5C06\u624B\u673A\u6A2A\u8FC7\u6765</strong><span>\u5730\u7403\u62A4\u536B\u961F\u3000 /\u3000\u6A2A\u5C4F\u98DE\u884C</span>
 <button id="rotateFull" class="primary" hidden>\u5C1D\u8BD5\u6A2A\u5C4F\u5168\u5C4F</button>
</aside>`);mn("pilotDeck").insertAdjacentHTML("beforeend",`
 <div id="mission"><span id="task"></span><i id="stepBar"></i></div>
 <div id="war"><div><span id="earth"></span><i id="earthBar"></i></div><div><span id="ring"></span><i id="ringBar"></i></div></div>
 <div id="vitals"><div><b id="craft"></b><strong id="shield"></strong><small id="tally"></small></div><i id="lifeBar"></i></div>
 <div id="warning" hidden role="status"><strong id="alarm"></strong><span id="hint"></span><i id="clock"></i></div>
 <div id="electric" hidden></div>
 <button id="tBase" aria-label="\u8FD4\u822A\u8865\u76FE">\u8FD4\u822A</button>
 <button id="tFlip" aria-label="\u5FEB\u901F\u6389\u5934">\u6389\u5934</button>
 <button id="tSwap" aria-label="\u6362\u8230">\u6362\u8230</button>
 <button id="tLift" aria-label="\u7EB5\u5411\u6ED1\u52A8\u5347\u964D\uFF0C\u6A2A\u6ED1\u7FFB\u6EDA">
  <svg viewBox="0 0 24 24"><path d="m6 9 6-6 6 6M6 15l6 6 6-6"/></svg>
 </button>`);mn("tCam").ariaLabel="\u5207\u6362\u9A7E\u9A76\u8231\u4E0E\u5916\u90E8\u89C6\u89D2";mn("keys").innerHTML=[["\u5DE6\u6447\u6746","\u524D\u8FDB\u3001\u5012\u9000\u3001\u6A2A\u79FB"],["\u63A8\u5230\u5916\u5708","\u52A0\u901F\u6216\u4FA7\u63A8"],["\u53F3\u4FA7\u6ED1\u52A8","\u8F6C\u5411\u7784\u51C6"],["\u6309\u4F4F\u5F00\u706B","\u624B\u52A8\u8FDE\u5C04\uFF0C\u6ED1\u52A8\u7784\u51C6"],["\u95EA\u8DC3 / \u8230\u6280","\u6309\u4F4F\u84C4\u529B\uFF0C\u677E\u5F00\u53D1\u52A8"],["\u5347\u964D\u952E","\u4E0A\u4E0B\u6ED1\u5347\u964D\uFF0C\u6A2A\u6ED1\u7FFB\u6EDA"],["\u63A5\u8FD1 / \u8FD4\u822A","\u81EA\u52A8\u7A81\u8FDB / \u8FD4\u56DE\u8865\u76FE"],["\u6362\u8230","\u63A5\u7BA1\u53E6\u4E00\u8258\u53CB\u8230"],["\u53D6\u666F\u6846","\u70B9\u6309\u8FDB\u51FA\u5EA7\u8231\uFF0C\u957F\u6309\u6362\u673A\u4F4D"],["\u96F7\u8FBE","\u5C55\u5F00\u6216\u6536\u8D77\u6218\u672F\u5730\u56FE"]].map(([s,t])=>"<span>"+s+"<kbd>"+t+"</kbd></span>").join("");document.querySelector(".tip").textContent="\u63A9\u62A4\u6606\u4ED1\u53F7\uFF0C\u51FB\u7834\u65AD\u73AF\u53F7\u7684\u4E09\u5904\u91D1\u8272\u8282\u70B9\uFF0C\u518D\u96C6\u4E2D\u653B\u51FB\u8230\u4F53\u3002\u7559\u610F\u84DD\u8272\u7535\u5F27\u8B66\u62A5\uFF0C\u6A2A\u63A8\u6447\u6746\u8EB2\u907F\u3002";var sn=s=>document.getElementById(s),kr=window.maps,He=document.documentElement.classList.contains("touch");if(He){let s=sn("prologue").dataset;s.phone&&(s.src=s.phone,s.size=s.phoneSize);for(let t of Object.values(kr))t.small&&(t.url=t.small,t.size=t.smallSize),delete t.hd}var pp={canopy:"\u5EA7\u8231",day:"\u5730\u7403",clouds:"\u4E91\u5C42",night:"\u57CE\u5E02\u706F\u5149",stars:"\u661F\u7A7A",moon:"\u6708\u7403",film:"\u5E8F\u7AE0"},hs=Object.fromEntries(Object.entries(kr).map(([s,t])=>[s,{size:t.size,bytes:0}]));hs.film={size:Number(sn("prologue").dataset.size),bytes:0};var Fa=Object.values(hs),au=Fa.reduce((s,t)=>s+t.size,0),$l=!/^(data|blob):/.test(kr.day.url),Na=0,Kl=!1,jl=!1,Nr=!1,ec=performance.now(),Fs=0,ka="",ic=!1,ou=s=>(s/1e6).toFixed(1),Fr=(s,t)=>{let e=sn(s);e.textContent!==t&&(e.textContent=t)};function Oa(){jl=!1;let s=0,t=0,e=0;for(let o of Fa)s+=o.bytes,t+=o.done?1:0,e+=o.done?o.size:o.bytes;let i=Nr?100:Math.min(99,Math.floor(80*e/au+7*t/Fa.length+12*Na));Fs=Math.max(Fs,i);let n=performance.now()-ec>4e3,r=Kl?Na===1?"\u6B63\u5728\u8F7D\u5165\u5E8F\u7AE0":"\u6B63\u5728\u9884\u70ED\u753B\u9762":"\u6B63\u5728\u88C5\u8F7D\u8230\u961F",a=n?"\u7F51\u7EDC\u8F83\u6162\uFF0C\u6B63\u5728\u7B49\u5F85\u6570\u636E":Kl?Na===1?"\u53EF\u8DF3\u8FC7\u5E8F\u7AE0\uFF0C\u76F4\u63A5\u8DC3\u8FC1":"\u51C6\u5907\u6218\u573A\u548C\u5149\u5F71":$l?"\u4E0B\u8F7D\u573A\u666F\u4E0E\u5E8F\u7AE0":"\u8BFB\u53D6\u672C\u5730\u8D44\u6E90";ka&&(a=ka),Nr&&(r="\u51C6\u5907\u5C31\u7EEA",a="\u8230\u961F\u5DF2\u5C31\u4F4D"),Fr("loadStage",r),Fr("loadHint",a),Fr("loadPct",Fs+"%"),Fr("loadData",$l&&!ic?ou(s)+" / "+ou(au)+" MB":t+" / "+Fa.length+" \u9879"),sn("loadFill").style.transform="scaleX("+Fs/100+")",sn("loadTrack").setAttribute("aria-valuenow",Fs),sn("loadTrack").setAttribute("aria-valuetext",r+" "+Fs+"%")}function Ba(){ec=performance.now(),!Nr&&!jl&&(jl=!0,requestAnimationFrame(Oa))}var mp=setInterval(()=>{!Nr&&performance.now()-ec>4e3&&Oa()},1200);function lu(s,t){let e=hs[s];e.bytes=Math.min(e.size,Math.max(e.bytes,t)),Ba()}function Ql(s,t=!1){let e=hs[s];e.done=!0,e.fallback=t,t||(e.bytes=e.size),ic||=t,ka="",Ba()}async function cu(s,t,e,i=!1){let n=new AbortController,r,a=()=>{clearTimeout(r),r=setTimeout(()=>n.abort(),e?9e3:14e3)};try{a();let o=await fetch(s,{signal:n.signal,cache:i?"reload":"default",priority:e&&e!=="film"?"high":"low"});if(!o.ok||/text\/html/.test(o.headers.get("content-type")||""))throw Error("asset "+o.status);let l=[],h=0;if(o.body?.getReader){let d=o.body.getReader();for(;;){let u=await d.read();if(u.done)break;l.push(u.value),h+=u.value.byteLength,a(),e&&lu(e,h)}}else{let d=await o.arrayBuffer();l.push(d),h=d.byteLength,e&&lu(e,h)}if(!h||h!==t)throw Error("incomplete asset");return new Blob(l,{type:e==="film"?"video/mp4":s.endsWith(".webp")?"image/webp":"image/jpeg"})}finally{clearTimeout(r)}}async function hu(s,t){for(let e=0;e<2;e++)try{return await t(e===1)}catch{if(e>0)break;ka="\u6B63\u5728\u91CD\u8BD5"+pp[s]+(s==="film"?"":"\u8D34\u56FE"),Ba(),await new Promise(i=>setTimeout(i,280))}}function tc(s){return new Promise((t,e)=>{let i=new Image,n=setTimeout(()=>r(!1),8e3);function r(a){clearTimeout(n),i.onload=i.onerror=null,a&&i.naturalWidth?t(i):e(Error("invalid image"))}i.decoding="async",i.onerror=()=>r(!1),i.onload=()=>r(!0),i.src=s})}async function uu(s,t,e,i){if(/^(data|blob):/.test(s))return tc(s);let n=URL.createObjectURL(await cu(s,t,e,i));try{return await tc(n)}finally{URL.revokeObjectURL(n)}}async function du(s,t,e){let i;if(e>=(s==="canopy"?1672:He?2048:4096)&&(i=await hu(s,n=>uu(t.url,t.size,s,n))),i)Ql(s);else{try{if(!t.fallback)throw Error("No fallback");i=await tc(t.fallback)}catch{i=document.createElement("canvas"),i.width=4,i.height=2;let n=i.getContext("2d");n.fillStyle=s==="day"?"#143753":s==="moon"?"#89929b":"#000",n.fillRect(0,0,4,2)}Ql(s,!0)}return t.url.startsWith("blob:")&&URL.revokeObjectURL(t.url),i}async function fu(s){if(/^(data|blob):/.test(s))return s;let t=await hu("film",e=>cu(s,hs.film.size,"film",e));return t?URL.createObjectURL(t):null}function nc(s){Ql("film",!s)}function za(s){Kl=!0,Na=s,Ba()}function pu(){if(Nr=!0,clearInterval(mp),Oa(),sn("loading").hidden=!0,sn("launch").hidden=!1,sn("launch").disabled=!1,ic){let s=[];hs.film.fallback&&s.push("\u5E8F\u7AE0\u5DF2\u5207\u6362\u4E3A\u5B9E\u65F6\u753B\u9762"),Object.keys(kr).some(t=>hs[t].fallback)&&s.push("\u5DF2\u542F\u7528\u5907\u7528\u8D34\u56FE"),sn("notice").hidden=!1,Fr("notice",s.join(" \xB7 "))}}async function mu(s,t){if(!(He||!$l||navigator.connection?.saveData||s.renderer.capabilities.maxTextureSize<8192)){await new Promise(e=>setTimeout(e,1300));for(let e of["day","night","clouds","stars","moon"]){if(!t())return;let i=kr[e];try{let n=await uu(i.hd,i.hdSize,null,!1);if(n.decode&&await n.decode(),window.requestIdleCallback&&await new Promise(o=>requestIdleCallback(o,{timeout:1200})),!t())return;let r=s.u[e].value,a=new r.constructor(n);a.wrapS=r.wrapS,a.minFilter=r.minFilter,a.anisotropy=r.anisotropy,a.needsUpdate=!0,s.renderer.initTexture(a),s.u[e].value=a,r.dispose()}catch{}}}}Oa();var Ou=0,Dc=1,Bu=2;var Lc=1,zu=2,un=3,Sn=0,yi=1,Ke=2,En=0,wn=1,Cn=2,Uc=3,Fc=4,Vu=5,Gn=100,Hu=101,Gu=102,Wu=103,Xu=104,qu=200,Yu=201,Zu=202,Ju=203,oo=204,lo=205,$u=206,Ku=207,ju=208,Qu=209,td=210,ed=211,id=212,nd=213,sd=214,Eo=0,Co=1,Ro=2,gs=3,Io=4,Po=5,Do=6,Lo=7,Nc=0,rd=1,ad=2,Rn=0,od=1,ld=2,cd=3,hd=4,ud=5,dd=6,fd=7;var kc=300,Ms=301,Ss=302,Uo=303,Fo=304,ua=306,ln=1e3,on=1001,co=1002,ri=1003,pd=1004;var da=1005;var ai=1006,No=1007;var Ji=1008;var zi=1009,Oc=1010,Bc=1011,or=1012,ko=1013,$i=1014,Ki=1015,Yn=1016,Oo=1017,Bo=1018,lr=1020,zc=35902,Vc=35899,Hc=1021,Gc=1022,Ti=1023,Ks=1026,cr=1027,zo=1028,Vo=1029,Wc=1030,Ho=1031;var Go=1033,fa=33776,pa=33777,ma=33778,ga=33779,Wo=35840,Xo=35841,qo=35842,Yo=35843,Zo=36196,Jo=37492,$o=37496,Ko=37808,jo=37809,Qo=37810,tl=37811,el=37812,il=37813,nl=37814,sl=37815,rl=37816,al=37817,ol=37818,ll=37819,cl=37820,hl=37821,ul=36492,dl=36494,fl=36495,pl=36283,ml=36284,gl=36285,xl=36286;var qr=2300,ho=2301,ao=2302,Tc=2400,Ac=2401,Ec=2402;var md=3200,gd=3201;var xd=0,vd=1,In="",Pi="srgb",xs="srgb-linear",Yr="linear",ye="srgb";var ms=7680;var Cc=519,yd=512,_d=513,bd=514,Xc=515,Md=516,Sd=517,wd=518,Td=519,Rc=35044,hr=35048;var qc="300 es",Zi=2e3,Zr=2001;var Tn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},ci=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gu=1234567,Wr=Math.PI/180,js=180/Math.PI;function ur(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ci[s&255]+ci[s>>8&255]+ci[s>>16&255]+ci[s>>24&255]+"-"+ci[t&255]+ci[t>>8&255]+"-"+ci[t>>16&15|64]+ci[t>>24&255]+"-"+ci[e&63|128]+ci[e>>8&255]+"-"+ci[e>>16&255]+ci[e>>24&255]+ci[i&255]+ci[i>>8&255]+ci[i>>16&255]+ci[i>>24&255]).toLowerCase()}function ae(s,t,e){return Math.max(t,Math.min(e,s))}function Yc(s,t){return(s%t+t)%t}function gp(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function xp(s,t,e){return s!==t?(e-s)/(t-s):0}function Xr(s,t,e){return(1-e)*s+e*t}function vp(s,t,e,i){return Xr(s,t,1-Math.exp(-e*i))}function yp(s,t=1){return t-Math.abs(Yc(s,t*2)-t)}function _p(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function bp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Mp(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Sp(s,t){return s+Math.random()*(t-s)}function wp(s){return s*(.5-Math.random())}function Tp(s){s!==void 0&&(gu=s);let t=gu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ap(s){return s*Wr}function Ep(s){return s*js}function Cp(s){return(s&s-1)===0&&s!==0}function Rp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ip(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Pp(s,t,e,i,n){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),h=r((t+i)/2),d=a((t+i)/2),u=r((t-i)/2),c=a((t-i)/2),f=r((i-t)/2),m=a((i-t)/2);switch(n){case"XYX":s.set(o*d,l*u,l*c,o*h);break;case"YZY":s.set(l*c,o*d,l*u,o*h);break;case"ZXZ":s.set(l*u,l*c,o*d,o*h);break;case"XZX":s.set(o*d,l*m,l*f,o*h);break;case"YXY":s.set(l*f,o*d,l*m,o*h);break;case"ZYZ":s.set(l*m,l*f,o*d,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Js(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function vi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Zc={DEG2RAD:Wr,RAD2DEG:js,generateUUID:ur,clamp:ae,euclideanModulo:Yc,mapLinear:gp,inverseLerp:xp,lerp:Xr,damp:vp,pingpong:yp,smoothstep:_p,smootherstep:bp,randInt:Mp,randFloat:Sp,randFloatSpread:wp,seededRandom:Tp,degToRad:Ap,radToDeg:Ep,isPowerOfTwo:Cp,ceilPowerOfTwo:Rp,floorPowerOfTwo:Ip,setQuaternionFromProperEuler:Pp,normalize:vi,denormalize:Js},ue=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ge=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],h=i[n+1],d=i[n+2],u=i[n+3],c=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=d,t[e+3]=u;return}if(o===1){t[e+0]=c,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==c||h!==f||d!==m){let g=1-o,p=l*c+h*f+d*m+u*x,E=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let I=Math.sqrt(M),R=Math.atan2(I,p*E);g=Math.sin(g*R)/I,o=Math.sin(o*R)/I}let _=o*E;if(l=l*g+c*_,h=h*g+f*_,d=d*g+m*_,u=u*g+x*_,g===1-o){let I=1/Math.sqrt(l*l+h*h+d*d+u*u);l*=I,h*=I,d*=I,u*=I}}t[e]=l,t[e+1]=h,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],h=i[n+2],d=i[n+3],u=r[a],c=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+d*u+l*f-h*c,t[e+1]=l*m+d*c+h*u-o*f,t[e+2]=h*m+d*f+o*c-l*u,t[e+3]=d*m-o*u-l*c-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(i/2),d=o(n/2),u=o(r/2),c=l(i/2),f=l(n/2),m=l(r/2);switch(a){case"XYZ":this._x=c*d*u+h*f*m,this._y=h*f*u-c*d*m,this._z=h*d*m+c*f*u,this._w=h*d*u-c*f*m;break;case"YXZ":this._x=c*d*u+h*f*m,this._y=h*f*u-c*d*m,this._z=h*d*m-c*f*u,this._w=h*d*u+c*f*m;break;case"ZXY":this._x=c*d*u-h*f*m,this._y=h*f*u+c*d*m,this._z=h*d*m+c*f*u,this._w=h*d*u-c*f*m;break;case"ZYX":this._x=c*d*u-h*f*m,this._y=h*f*u+c*d*m,this._z=h*d*m-c*f*u,this._w=h*d*u+c*f*m;break;case"YZX":this._x=c*d*u+h*f*m,this._y=h*f*u+c*d*m,this._z=h*d*m-c*f*u,this._w=h*d*u-c*f*m;break;case"XZY":this._x=c*d*u-h*f*m,this._y=h*f*u-c*d*m,this._z=h*d*m+c*f*u,this._w=h*d*u+c*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],d=e[6],u=e[10],c=i+o+u;if(c>0){let f=.5/Math.sqrt(c+1);this._w=.25/f,this._x=(d-l)*f,this._y=(r-h)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(d-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+h)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-h)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+d)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+h)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,d=e._w;return this._x=i*d+a*o+n*h-r*l,this._y=n*d+a*l+r*o-i*h,this._z=r*d+a*h+i*l-n*o,this._w=a*d-i*o-n*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+n*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),d=Math.atan2(h,o),u=Math.sin((1-e)*d)/h,c=Math.sin(e*d)/h;return this._w=a*u+this._w*c,this._x=i*u+this._x*c,this._y=n*u+this._y*c,this._z=r*u+this._z*c,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class s{constructor(t=0,e=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*n-o*i),d=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*h+a*u-o*d,this.y=i+l*d+o*h-r*u,this.z=n+l*u+r*d-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return sc.copy(this).projectOnVector(t),this.sub(sc)}reflect(t){return this.sub(sc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sc=new k,xu=new Ge,Kt=class s{constructor(t,e,i,n,r,a,o,l,h){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,h)}set(t,e,i,n,r,a,o,l,h){let d=this.elements;return d[0]=t,d[1]=n,d[2]=o,d[3]=e,d[4]=r,d[5]=l,d[6]=i,d[7]=a,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],d=i[4],u=i[7],c=i[2],f=i[5],m=i[8],x=n[0],g=n[3],p=n[6],E=n[1],M=n[4],_=n[7],I=n[2],R=n[5],P=n[8];return r[0]=a*x+o*E+l*I,r[3]=a*g+o*M+l*R,r[6]=a*p+o*_+l*P,r[1]=h*x+d*E+u*I,r[4]=h*g+d*M+u*R,r[7]=h*p+d*_+u*P,r[2]=c*x+f*E+m*I,r[5]=c*g+f*M+m*R,r[8]=c*p+f*_+m*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],d=t[8];return e*a*d-e*o*h-i*r*d+i*o*l+n*r*h-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],d=t[8],u=d*a-o*h,c=o*l-d*r,f=h*r-a*l,m=e*u+i*c+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(n*h-d*i)*x,t[2]=(o*i-n*a)*x,t[3]=c*x,t[4]=(d*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=f*x,t[7]=(i*l-h*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+t,-n*h,n*l,-n*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(rc.makeScale(t,e)),this}rotate(t){return this.premultiply(rc.makeRotation(-t)),this}translate(t,e){return this.premultiply(rc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},rc=new Kt;function Jc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Jr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ad(){let s=Jr("canvas");return s.style.display="block",s}var vu={};function Qs(s){s in vu||(vu[s]=!0,console.warn(s))}function Ed(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var yu=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_u=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dp(){let s={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ye&&(n.r=Mn(n.r),n.g=Mn(n.g),n.b=Mn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(n.r=$s(n.r),n.g=$s(n.g),n.b=$s(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===In?Yr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return Qs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return Qs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[xs]:{primaries:t,whitePoint:i,transfer:Yr,toXYZ:yu,fromXYZ:_u,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pi},outputColorSpaceConfig:{drawingBufferColorSpace:Pi}},[Pi]:{primaries:t,whitePoint:i,transfer:ye,toXYZ:yu,fromXYZ:_u,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pi}}}),s}var he=Dp();function Mn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function $s(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ns,uo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ns===void 0&&(Ns=Jr("canvas")),Ns.width=t.width,Ns.height=t.height;let n=Ns.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Ns}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Jr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Mn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Mn(e[i]/255)*255):e[i]=Mn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lp=0,tr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=ur(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(ac(n[a].image)):r.push(ac(n[a]))}else r=ac(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function ac(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?uo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Up=0,oc=new k,oi=class s extends Tn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=on,n=on,r=ai,a=Ji,o=Ti,l=zi,h=s.DEFAULT_ANISOTROPY,d=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=ur(),this.name="",this.source=new tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(oc).x}get height(){return this.source.getSize(oc).y}get depth(){return this.source.getSize(oc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ln:t.x=t.x-Math.floor(t.x);break;case on:t.x=t.x<0?0:1;break;case co:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ln:t.y=t.y-Math.floor(t.y);break;case on:t.y=t.y<0?0:1;break;case co:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};oi.DEFAULT_IMAGE=null;oi.DEFAULT_MAPPING=kc;oi.DEFAULT_ANISOTROPY=1;var be=class s{constructor(t=0,e=0,i=0,n=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,h=l[0],d=l[4],u=l[8],c=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(d-c)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(d+c)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(h+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(h+1)/2,_=(f+1)/2,I=(p+1)/2,R=(d+c)/4,P=(u+x)/4,N=(m+g)/4;return M>_&&M>I?M<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(M),n=R/i,r=P/i):_>I?_<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(_),i=R/n,r=N/n):I<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(I),i=P/r,n=N/r),this.set(i,n,r,e),this}let E=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(c-d)*(c-d));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(u-x)/E,this.z=(c-d)/E,this.w=Math.acos((h+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fo=class extends Tn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);let n={width:t,height:e,depth:i.depth},r=new oi(n);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new tr(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Di=class extends fo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},$r=class extends oi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ri,this.minFilter=ri,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var er=class extends oi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ri,this.minFilter=ri,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oi=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xi):Xi.fromBufferAttribute(r,a),Xi.applyMatrix4(t.matrixWorld),this.expandByPoint(Xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Va.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Va.copy(i.boundingBox)),Va.applyMatrix4(t.matrixWorld),this.union(Va)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xi),Xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Or),Ha.subVectors(this.max,Or),ks.subVectors(t.a,Or),Os.subVectors(t.b,Or),Bs.subVectors(t.c,Or),kn.subVectors(Os,ks),On.subVectors(Bs,Os),us.subVectors(ks,Bs);let e=[0,-kn.z,kn.y,0,-On.z,On.y,0,-us.z,us.y,kn.z,0,-kn.x,On.z,0,-On.x,us.z,0,-us.x,-kn.y,kn.x,0,-On.y,On.x,0,-us.y,us.x,0];return!lc(e,ks,Os,Bs,Ha)||(e=[1,0,0,0,1,0,0,0,1],!lc(e,ks,Os,Bs,Ha))?!1:(Ga.crossVectors(kn,On),e=[Ga.x,Ga.y,Ga.z],lc(e,ks,Os,Bs,Ha))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gn=[new k,new k,new k,new k,new k,new k,new k,new k],Xi=new k,Va=new Oi,ks=new k,Os=new k,Bs=new k,kn=new k,On=new k,us=new k,Or=new k,Ha=new k,Ga=new k,ds=new k;function lc(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){ds.fromArray(s,r);let o=n.x*Math.abs(ds.x)+n.y*Math.abs(ds.y)+n.z*Math.abs(ds.z),l=t.dot(ds),h=e.dot(ds),d=i.dot(ds);if(Math.max(-Math.max(l,h,d),Math.min(l,h,d))>o)return!1}return!0}var Fp=new Oi,Br=new k,cc=new k,cn=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Fp.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Br.subVectors(t,this.center);let e=Br.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Br,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Br.copy(t.center).add(cc)),this.expandByPoint(Br.copy(t.center).sub(cc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},xn=new k,hc=new k,Wa=new k,Bn=new k,uc=new k,Xa=new k,dc=new k,Kr=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xn.copy(this.origin).addScaledVector(this.direction,e),xn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){hc.copy(t).add(e).multiplyScalar(.5),Wa.copy(e).sub(t).normalize(),Bn.copy(this.origin).sub(hc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Wa),o=Bn.dot(this.direction),l=-Bn.dot(Wa),h=Bn.lengthSq(),d=Math.abs(1-a*a),u,c,f,m;if(d>0)if(u=a*l-o,c=a*o-l,m=r*d,u>=0)if(c>=-m)if(c<=m){let x=1/d;u*=x,c*=x,f=u*(u+a*c+2*o)+c*(a*u+c+2*l)+h}else c=r,u=Math.max(0,-(a*c+o)),f=-u*u+c*(c+2*l)+h;else c=-r,u=Math.max(0,-(a*c+o)),f=-u*u+c*(c+2*l)+h;else c<=-m?(u=Math.max(0,-(-a*r+o)),c=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+c*(c+2*l)+h):c<=m?(u=0,c=Math.min(Math.max(-r,-l),r),f=c*(c+2*l)+h):(u=Math.max(0,-(a*r+o)),c=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+c*(c+2*l)+h);else c=a>0?-r:r,u=Math.max(0,-(a*c+o)),f=-u*u+c*(c+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(hc).addScaledVector(Wa,c),f}intersectSphere(t,e){xn.subVectors(t.center,this.origin);let i=xn.dot(this.direction),n=xn.dot(xn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,h=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,c=this.origin;return h>=0?(i=(t.min.x-c.x)*h,n=(t.max.x-c.x)*h):(i=(t.max.x-c.x)*h,n=(t.min.x-c.x)*h),d>=0?(r=(t.min.y-c.y)*d,a=(t.max.y-c.y)*d):(r=(t.max.y-c.y)*d,a=(t.min.y-c.y)*d),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-c.z)*u,l=(t.max.z-c.z)*u):(o=(t.max.z-c.z)*u,l=(t.min.z-c.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,xn)!==null}intersectTriangle(t,e,i,n,r){uc.subVectors(e,t),Xa.subVectors(i,t),dc.crossVectors(uc,Xa);let a=this.direction.dot(dc),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Bn.subVectors(this.origin,t);let l=o*this.direction.dot(Xa.crossVectors(Bn,Xa));if(l<0)return null;let h=o*this.direction.dot(uc.cross(Bn));if(h<0||l+h>a)return null;let d=-o*Bn.dot(dc);return d<0?null:this.at(d/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ce=class s{constructor(t,e,i,n,r,a,o,l,h,d,u,c,f,m,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,h,d,u,c,f,m,x,g)}set(t,e,i,n,r,a,o,l,h,d,u,c,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=h,p[6]=d,p[10]=u,p[14]=c,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/zs.setFromMatrixColumn(t,0).length(),r=1/zs.setFromMatrixColumn(t,1).length(),a=1/zs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),h=Math.sin(n),d=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let c=a*d,f=a*u,m=o*d,x=o*u;e[0]=l*d,e[4]=-l*u,e[8]=h,e[1]=f+m*h,e[5]=c-x*h,e[9]=-o*l,e[2]=x-c*h,e[6]=m+f*h,e[10]=a*l}else if(t.order==="YXZ"){let c=l*d,f=l*u,m=h*d,x=h*u;e[0]=c+x*o,e[4]=m*o-f,e[8]=a*h,e[1]=a*u,e[5]=a*d,e[9]=-o,e[2]=f*o-m,e[6]=x+c*o,e[10]=a*l}else if(t.order==="ZXY"){let c=l*d,f=l*u,m=h*d,x=h*u;e[0]=c-x*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*d,e[9]=x-c*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let c=a*d,f=a*u,m=o*d,x=o*u;e[0]=l*d,e[4]=m*h-f,e[8]=c*h+x,e[1]=l*u,e[5]=x*h+c,e[9]=f*h-m,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let c=a*l,f=a*h,m=o*l,x=o*h;e[0]=l*d,e[4]=x-c*u,e[8]=m*u+f,e[1]=u,e[5]=a*d,e[9]=-o*d,e[2]=-h*d,e[6]=f*u+m,e[10]=c-x*u}else if(t.order==="XZY"){let c=a*l,f=a*h,m=o*l,x=o*h;e[0]=l*d,e[4]=-u,e[8]=h*d,e[1]=c*u+x,e[5]=a*d,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*d,e[10]=x*u+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Np,t,kp)}lookAt(t,e,i){let n=this.elements;return Ri.subVectors(t,e),Ri.lengthSq()===0&&(Ri.z=1),Ri.normalize(),zn.crossVectors(i,Ri),zn.lengthSq()===0&&(Math.abs(i.z)===1?Ri.x+=1e-4:Ri.z+=1e-4,Ri.normalize(),zn.crossVectors(i,Ri)),zn.normalize(),qa.crossVectors(Ri,zn),n[0]=zn.x,n[4]=qa.x,n[8]=Ri.x,n[1]=zn.y,n[5]=qa.y,n[9]=Ri.y,n[2]=zn.z,n[6]=qa.z,n[10]=Ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],d=i[1],u=i[5],c=i[9],f=i[13],m=i[2],x=i[6],g=i[10],p=i[14],E=i[3],M=i[7],_=i[11],I=i[15],R=n[0],P=n[4],N=n[8],A=n[12],S=n[1],C=n[5],U=n[9],z=n[13],W=n[2],Q=n[6],Z=n[10],ut=n[14],Y=n[3],Mt=n[7],Tt=n[11],Pt=n[15];return r[0]=a*R+o*S+l*W+h*Y,r[4]=a*P+o*C+l*Q+h*Mt,r[8]=a*N+o*U+l*Z+h*Tt,r[12]=a*A+o*z+l*ut+h*Pt,r[1]=d*R+u*S+c*W+f*Y,r[5]=d*P+u*C+c*Q+f*Mt,r[9]=d*N+u*U+c*Z+f*Tt,r[13]=d*A+u*z+c*ut+f*Pt,r[2]=m*R+x*S+g*W+p*Y,r[6]=m*P+x*C+g*Q+p*Mt,r[10]=m*N+x*U+g*Z+p*Tt,r[14]=m*A+x*z+g*ut+p*Pt,r[3]=E*R+M*S+_*W+I*Y,r[7]=E*P+M*C+_*Q+I*Mt,r[11]=E*N+M*U+_*Z+I*Tt,r[15]=E*A+M*z+_*ut+I*Pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],d=t[2],u=t[6],c=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*u-n*h*u-r*o*c+i*h*c+n*o*f-i*l*f)+x*(+e*l*f-e*h*c+r*a*c-n*a*f+n*h*d-r*l*d)+g*(+e*h*u-e*o*f-r*a*u+i*a*f+r*o*d-i*h*d)+p*(-n*o*d-e*l*u+e*o*c+n*a*u-i*a*c+i*l*d)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],d=t[8],u=t[9],c=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],E=u*g*h-x*c*h+x*l*f-o*g*f-u*l*p+o*c*p,M=m*c*h-d*g*h-m*l*f+a*g*f+d*l*p-a*c*p,_=d*x*h-m*u*h+m*o*f-a*x*f-d*o*p+a*u*p,I=m*u*l-d*x*l-m*o*c+a*x*c+d*o*g-a*u*g,R=e*E+i*M+n*_+r*I;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/R;return t[0]=E*P,t[1]=(x*c*r-u*g*r-x*n*f+i*g*f+u*n*p-i*c*p)*P,t[2]=(o*g*r-x*l*r+x*n*h-i*g*h-o*n*p+i*l*p)*P,t[3]=(u*l*r-o*c*r-u*n*h+i*c*h+o*n*f-i*l*f)*P,t[4]=M*P,t[5]=(d*g*r-m*c*r+m*n*f-e*g*f-d*n*p+e*c*p)*P,t[6]=(m*l*r-a*g*r-m*n*h+e*g*h+a*n*p-e*l*p)*P,t[7]=(a*c*r-d*l*r+d*n*h-e*c*h-a*n*f+e*l*f)*P,t[8]=_*P,t[9]=(m*u*r-d*x*r-m*i*f+e*x*f+d*i*p-e*u*p)*P,t[10]=(a*x*r-m*o*r+m*i*h-e*x*h-a*i*p+e*o*p)*P,t[11]=(d*o*r-a*u*r-d*i*h+e*u*h+a*i*f-e*o*f)*P,t[12]=I*P,t[13]=(d*x*n-m*u*n+m*i*c-e*x*c-d*i*g+e*u*g)*P,t[14]=(m*o*n-a*x*n-m*i*l+e*x*l+a*i*g-e*o*g)*P,t[15]=(a*u*n-d*o*n+d*i*l-e*u*l-a*i*c+e*o*c)*P,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,h=r*a,d=r*o;return this.set(h*a+i,h*o-n*l,h*l+n*o,0,h*o+n*l,d*o+i,d*l-n*a,0,h*l-n*o,d*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,d=a+a,u=o+o,c=r*h,f=r*d,m=r*u,x=a*d,g=a*u,p=o*u,E=l*h,M=l*d,_=l*u,I=i.x,R=i.y,P=i.z;return n[0]=(1-(x+p))*I,n[1]=(f+_)*I,n[2]=(m-M)*I,n[3]=0,n[4]=(f-_)*R,n[5]=(1-(c+p))*R,n[6]=(g+E)*R,n[7]=0,n[8]=(m+M)*P,n[9]=(g-E)*P,n[10]=(1-(c+x))*P,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,r=zs.set(n[0],n[1],n[2]).length(),a=zs.set(n[4],n[5],n[6]).length(),o=zs.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],qi.copy(this);let h=1/r,d=1/a,u=1/o;return qi.elements[0]*=h,qi.elements[1]*=h,qi.elements[2]*=h,qi.elements[4]*=d,qi.elements[5]*=d,qi.elements[6]*=d,qi.elements[8]*=u,qi.elements[9]*=u,qi.elements[10]*=u,e.setFromRotationMatrix(qi),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,n,r,a,o=Zi,l=!1){let h=this.elements,d=2*r/(e-t),u=2*r/(i-n),c=(e+t)/(e-t),f=(i+n)/(i-n),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===Zi)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Zr)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=d,h[4]=0,h[8]=c,h[12]=0,h[1]=0,h[5]=u,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Zi,l=!1){let h=this.elements,d=2/(e-t),u=2/(i-n),c=-(e+t)/(e-t),f=-(i+n)/(i-n),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===Zi)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Zr)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=d,h[4]=0,h[8]=0,h[12]=c,h[1]=0,h[5]=u,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=m,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},zs=new k,qi=new Ce,Np=new k(0,0,0),kp=new k(1,1,1),zn=new k,qa=new k,Ri=new k,bu=new Ce,Mu=new Ge,wi=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],h=n[5],d=n[9],u=n[2],c=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(c,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(c,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(c,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return bu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mu.setFromEuler(this),this.setFromQuaternion(Mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wi.DEFAULT_ORDER="XYZ";var ir=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Op=0,Su=new k,Vs=new Ge,vn=new Ce,Ya=new k,zr=new k,Bp=new k,zp=new Ge,wu=new k(1,0,0),Tu=new k(0,1,0),Au=new k(0,0,1),Eu={type:"added"},Vp={type:"removed"},Hs={type:"childadded",child:null},fc={type:"childremoved",child:null},Bi=class s extends Tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new k,e=new wi,i=new Ge,n=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ce},normalMatrix:{value:new Kt}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.premultiply(Vs),this}rotateX(t){return this.rotateOnAxis(wu,t)}rotateY(t){return this.rotateOnAxis(Tu,t)}rotateZ(t){return this.rotateOnAxis(Au,t)}translateOnAxis(t,e){return Su.copy(t).applyQuaternion(this.quaternion),this.position.add(Su.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wu,t)}translateY(t){return this.translateOnAxis(Tu,t)}translateZ(t){return this.translateOnAxis(Au,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ya.copy(t):Ya.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vn.lookAt(zr,Ya,this.up):vn.lookAt(Ya,zr,this.up),this.quaternion.setFromRotationMatrix(vn),n&&(vn.extractRotation(n.matrixWorld),Vs.setFromRotationMatrix(vn),this.quaternion.premultiply(Vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Eu),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vp),fc.child=t,this.dispatchEvent(fc),fc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Eu),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,t,Bp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,zp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,d=l.length;h<d;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),d=a(t.images),u=a(t.shapes),c=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),c.length>0&&(i.skeletons=c),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){let l=[];for(let h in o){let d=o[h];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Bi.DEFAULT_UP=new k(0,1,0);Bi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yi=new k,yn=new k,pc=new k,_n=new k,Gs=new k,Ws=new k,Cu=new k,mc=new k,gc=new k,xc=new k,vc=new be,yc=new be,_c=new be,an=class s{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Yi.subVectors(t,e),n.cross(Yi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Yi.subVectors(n,e),yn.subVectors(i,e),pc.subVectors(t,e);let a=Yi.dot(Yi),o=Yi.dot(yn),l=Yi.dot(pc),h=yn.dot(yn),d=yn.dot(pc),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;let c=1/u,f=(h*l-o*d)*c,m=(a*d-o*l)*c;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,_n)===null?!1:_n.x>=0&&_n.y>=0&&_n.x+_n.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,_n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_n.x),l.addScaledVector(a,_n.y),l.addScaledVector(o,_n.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return vc.setScalar(0),yc.setScalar(0),_c.setScalar(0),vc.fromBufferAttribute(t,e),yc.fromBufferAttribute(t,i),_c.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(vc,r.x),a.addScaledVector(yc,r.y),a.addScaledVector(_c,r.z),a}static isFrontFacing(t,e,i,n){return Yi.subVectors(i,e),yn.subVectors(t,e),Yi.cross(yn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yi.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),Yi.cross(yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;Gs.subVectors(n,i),Ws.subVectors(r,i),mc.subVectors(t,i);let l=Gs.dot(mc),h=Ws.dot(mc);if(l<=0&&h<=0)return e.copy(i);gc.subVectors(t,n);let d=Gs.dot(gc),u=Ws.dot(gc);if(d>=0&&u<=d)return e.copy(n);let c=l*u-d*h;if(c<=0&&l>=0&&d<=0)return a=l/(l-d),e.copy(i).addScaledVector(Gs,a);xc.subVectors(t,r);let f=Gs.dot(xc),m=Ws.dot(xc);if(m>=0&&f<=m)return e.copy(r);let x=f*h-l*m;if(x<=0&&h>=0&&m<=0)return o=h/(h-m),e.copy(i).addScaledVector(Ws,o);let g=d*m-f*u;if(g<=0&&u-d>=0&&f-m>=0)return Cu.subVectors(r,n),o=(u-d)/(u-d+(f-m)),e.copy(n).addScaledVector(Cu,o);let p=1/(g+x+c);return a=x*p,o=c*p,e.copy(i).addScaledVector(Gs,a).addScaledVector(Ws,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},Za={h:0,s:0,l:0};function bc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var ge=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=he.workingColorSpace){if(t=Yc(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=bc(a,r,t+1/3),this.g=bc(a,r,t),this.b=bc(a,r,t-1/3)}return he.colorSpaceToWorking(this,n),this}setStyle(t,e=Pi){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pi){let i=Cd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mn(t.r),this.g=Mn(t.g),this.b=Mn(t.b),this}copyLinearToSRGB(t){return this.r=$s(t.r),this.g=$s(t.g),this.b=$s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pi){return he.workingToColorSpace(hi.copy(this),t),Math.round(ae(hi.r*255,0,255))*65536+Math.round(ae(hi.g*255,0,255))*256+Math.round(ae(hi.b*255,0,255))}getHexString(t=Pi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(hi.copy(this),e);let i=hi.r,n=hi.g,r=hi.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,h,d=(o+a)/2;if(o===a)l=0,h=0;else{let u=a-o;switch(h=d<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=d,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(hi.copy(this),e),t.r=hi.r,t.g=hi.g,t.b=hi.b,t}getStyle(t=Pi){he.workingToColorSpace(hi.copy(this),t);let e=hi.r,i=hi.g,n=hi.b;return t!==Pi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Vn),this.setHSL(Vn.h+t,Vn.s+e,Vn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Vn),t.getHSL(Za);let i=Xr(Vn.h,Za.h,e),n=Xr(Vn.s,Za.s,e),r=Xr(Vn.l,Za.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new ge;ge.NAMES=Cd;var Hp=0,vs=class extends Tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=ur(),this.name="",this.type="Material",this.blending=wn,this.side=Sn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oo,this.blendDst=lo,this.blendEquation=Gn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==wn&&(i.blending=this.blending),this.side!==Sn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==oo&&(i.blendSrc=this.blendSrc),this.blendDst!==lo&&(i.blendDst=this.blendDst),this.blendEquation!==Gn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==gs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},jr=class extends vs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=Nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ye=new k,Ja=new ue,Gp=0,Si=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Rc,this.updateRanges=[],this.gpuType=Ki,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ja.fromBufferAttribute(this,e),Ja.applyMatrix3(t),this.setXY(e,Ja.x,Ja.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Js(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=vi(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Js(e,this.array)),e}setX(t,e){return this.normalized&&(e=vi(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Js(e,this.array)),e}setY(t,e){return this.normalized&&(e=vi(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Js(e,this.array)),e}setZ(t,e){return this.normalized&&(e=vi(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Js(e,this.array)),e}setW(t,e){return this.normalized&&(e=vi(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=vi(e,this.array),i=vi(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=vi(e,this.array),i=vi(i,this.array),n=vi(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=vi(e,this.array),i=vi(i,this.array),n=vi(n,this.array),r=vi(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rc&&(t.usage=this.usage),t}};var Qr=class extends Si{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ta=class extends Si{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Oe=class extends Si{constructor(t,e,i){super(new Float32Array(t),e,i)}},Wp=0,ki=new Ce,Mc=new Bi,Xs=new k,Ii=new Oi,Vr=new Oi,ni=new k,di=class s extends Tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jc(t)?ta:Qr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ki.makeRotationFromQuaternion(t),this.applyMatrix4(ki),this}rotateX(t){return ki.makeRotationX(t),this.applyMatrix4(ki),this}rotateY(t){return ki.makeRotationY(t),this.applyMatrix4(ki),this}rotateZ(t){return ki.makeRotationZ(t),this.applyMatrix4(ki),this}translate(t,e,i){return ki.makeTranslation(t,e,i),this.applyMatrix4(ki),this}scale(t,e,i){return ki.makeScale(t,e,i),this.applyMatrix4(ki),this}lookAt(t){return Mc.lookAt(t),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Oe(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Ii.setFromBufferAttribute(r),this.morphTargetsRelative?(ni.addVectors(this.boundingBox.min,Ii.min),this.boundingBox.expandByPoint(ni),ni.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(ni)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(Ii.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Vr.setFromBufferAttribute(o),this.morphTargetsRelative?(ni.addVectors(Ii.min,Vr.min),Ii.expandByPoint(ni),ni.addVectors(Ii.max,Vr.max),Ii.expandByPoint(ni)):(Ii.expandByPoint(Vr.min),Ii.expandByPoint(Vr.max))}Ii.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)ni.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(ni));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,d=o.count;h<d;h++)ni.fromBufferAttribute(o,h),l&&(Xs.fromBufferAttribute(t,h),ni.add(Xs)),n=Math.max(n,i.distanceToSquared(ni))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Si(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let N=0;N<i.count;N++)o[N]=new k,l[N]=new k;let h=new k,d=new k,u=new k,c=new ue,f=new ue,m=new ue,x=new k,g=new k;function p(N,A,S){h.fromBufferAttribute(i,N),d.fromBufferAttribute(i,A),u.fromBufferAttribute(i,S),c.fromBufferAttribute(r,N),f.fromBufferAttribute(r,A),m.fromBufferAttribute(r,S),d.sub(h),u.sub(h),f.sub(c),m.sub(c);let C=1/(f.x*m.y-m.x*f.y);isFinite(C)&&(x.copy(d).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(C),g.copy(u).multiplyScalar(f.x).addScaledVector(d,-m.x).multiplyScalar(C),o[N].add(x),o[A].add(x),o[S].add(x),l[N].add(g),l[A].add(g),l[S].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let N=0,A=E.length;N<A;++N){let S=E[N],C=S.start,U=S.count;for(let z=C,W=C+U;z<W;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let M=new k,_=new k,I=new k,R=new k;function P(N){I.fromBufferAttribute(n,N),R.copy(I);let A=o[N];M.copy(A),M.sub(I.multiplyScalar(I.dot(A))).normalize(),_.crossVectors(R,A);let C=_.dot(l[N])<0?-1:1;a.setXYZW(N,M.x,M.y,M.z,C)}for(let N=0,A=E.length;N<A;++N){let S=E[N],C=S.start,U=S.count;for(let z=C,W=C+U;z<W;z+=3)P(t.getX(z+0)),P(t.getX(z+1)),P(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Si(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let c=0,f=i.count;c<f;c++)i.setXYZ(c,0,0,0);let n=new k,r=new k,a=new k,o=new k,l=new k,h=new k,d=new k,u=new k;if(t)for(let c=0,f=t.count;c<f;c+=3){let m=t.getX(c+0),x=t.getX(c+1),g=t.getX(c+2);n.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),d.subVectors(a,r),u.subVectors(n,r),d.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,g),o.add(d),l.add(d),h.add(d),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let c=0,f=e.count;c<f;c+=3)n.fromBufferAttribute(e,c+0),r.fromBufferAttribute(e,c+1),a.fromBufferAttribute(e,c+2),d.subVectors(a,r),u.subVectors(n,r),d.cross(u),i.setXYZ(c+0,d.x,d.y,d.z),i.setXYZ(c+1,d.x,d.y,d.z),i.setXYZ(c+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ni.fromBufferAttribute(t,e),ni.normalize(),t.setXYZ(e,ni.x,ni.y,ni.z)}toNonIndexed(){function t(o,l){let h=o.array,d=o.itemSize,u=o.normalized,c=new h.constructor(l.length*d),f=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*d;for(let p=0;p<d;p++)c[m++]=h[f++]}return new Si(c,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],h=t(l,i);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let d=0,u=h.length;d<u;d++){let c=h[d],f=t(c,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],d=[];for(let u=0,c=h.length;u<c;u++){let f=h[u];d.push(f.toJSON(t.data))}d.length>0&&(n[l]=d,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let h in n){let d=n[h];this.setAttribute(h,d.clone(e))}let r=t.morphAttributes;for(let h in r){let d=[],u=r[h];for(let c=0,f=u.length;c<f;c++)d.push(u[c].clone(e));this.morphAttributes[h]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,d=a.length;h<d;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ru=new Ce,fs=new Kr,$a=new cn,Iu=new k,Ka=new k,ja=new k,Qa=new k,Sc=new k,to=new k,Pu=new k,eo=new k,Ue=class extends Bi{constructor(t=new di,e=new jr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){to.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let d=o[l],u=r[l];d!==0&&(Sc.fromBufferAttribute(u,t),a?to.addScaledVector(Sc,d):to.addScaledVector(Sc.sub(e),d))}e.add(to)}return e}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$a.copy(i.boundingSphere),$a.applyMatrix4(r),fs.copy(t.ray).recast(t.near),!($a.containsPoint(fs.origin)===!1&&(fs.intersectSphere($a,Iu)===null||fs.origin.distanceToSquared(Iu)>(t.far-t.near)**2))&&(Ru.copy(r).invert(),fs.copy(t.ray).applyMatrix4(Ru),!(i.boundingBox!==null&&fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,fs)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,c=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=c.length;m<x;m++){let g=c[m],p=a[g.materialIndex],E=Math.max(g.start,f.start),M=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=E,I=M;_<I;_+=3){let R=o.getX(_),P=o.getX(_+1),N=o.getX(_+2);n=io(this,p,t,i,h,d,u,R,P,N),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let E=o.getX(g),M=o.getX(g+1),_=o.getX(g+2);n=io(this,a,t,i,h,d,u,E,M,_),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=c.length;m<x;m++){let g=c[m],p=a[g.materialIndex],E=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=E,I=M;_<I;_+=3){let R=_,P=_+1,N=_+2;n=io(this,p,t,i,h,d,u,R,P,N),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let E=g,M=g+1,_=g+2;n=io(this,a,t,i,h,d,u,E,M,_),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function Xp(s,t,e,i,n,r,a,o){let l;if(t.side===yi?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Sn,o),l===null)return null;eo.copy(o),eo.applyMatrix4(s.matrixWorld);let h=e.ray.origin.distanceTo(eo);return h<e.near||h>e.far?null:{distance:h,point:eo.clone(),object:s}}function io(s,t,e,i,n,r,a,o,l,h){s.getVertexPosition(o,Ka),s.getVertexPosition(l,ja),s.getVertexPosition(h,Qa);let d=Xp(s,t,e,i,Ka,ja,Qa,Pu);if(d){let u=new k;an.getBarycoord(Pu,Ka,ja,Qa,u),n&&(d.uv=an.getInterpolatedAttribute(n,o,l,h,u,new ue)),r&&(d.uv1=an.getInterpolatedAttribute(r,o,l,h,u,new ue)),a&&(d.normal=an.getInterpolatedAttribute(a,o,l,h,u,new k),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let c={a:o,b:l,c:h,normal:new k,materialIndex:0};an.getNormal(Ka,ja,Qa,c.normal),d.face=c,d.barycoord=u}return d}var nr=class s extends di{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],d=[],u=[],c=0,f=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,n,a,2),m("x","z","y",1,-1,t,i,-e,n,a,3),m("x","y","z",1,-1,t,e,i,n,r,4),m("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Oe(h,3)),this.setAttribute("normal",new Oe(d,3)),this.setAttribute("uv",new Oe(u,2));function m(x,g,p,E,M,_,I,R,P,N,A){let S=_/P,C=I/N,U=_/2,z=I/2,W=R/2,Q=P+1,Z=N+1,ut=0,Y=0,Mt=new k;for(let Tt=0;Tt<Z;Tt++){let Pt=Tt*C-z;for(let Ht=0;Ht<Q;Ht++){let le=Ht*S-U;Mt[x]=le*E,Mt[g]=Pt*M,Mt[p]=W,h.push(Mt.x,Mt.y,Mt.z),Mt[x]=0,Mt[g]=0,Mt[p]=R>0?1:-1,d.push(Mt.x,Mt.y,Mt.z),u.push(Ht/P),u.push(1-Tt/N),ut+=1}}for(let Tt=0;Tt<N;Tt++)for(let Pt=0;Pt<P;Pt++){let Ht=c+Pt+Q*Tt,le=c+Pt+Q*(Tt+1),Me=c+(Pt+1)+Q*(Tt+1),se=c+(Pt+1)+Q*Tt;l.push(Ht,le,se),l.push(le,Me,se),Y+=6}o.addGroup(f,Y,A),f+=Y,c+=ut}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ws(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function fi(s){let t={};for(let e=0;e<s.length;e++){let i=ws(s[e]);for(let n in i)t[n]=i[n]}return t}function qp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function $c(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var Rd={clone:ws,merge:fi},Yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,We=class extends vs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yp,this.fragmentShader=Zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=qp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ea=class extends Bi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hn=new k,Du=new ue,Lu=new ue,ui=class extends ea{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return js*2*Math.atan(Math.tan(Wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z),Hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z)}getViewSize(t,e){return this.getViewBounds(t,Du,Lu),e.subVectors(Lu,Du)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Wr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/h,n*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qs=-90,Ys=1,po=class extends Bi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ui(qs,Ys,t,e);n.layers=this.layers,this.add(n);let r=new ui(qs,Ys,t,e);r.layers=this.layers,this.add(r);let a=new ui(qs,Ys,t,e);a.layers=this.layers,this.add(a);let o=new ui(qs,Ys,t,e);o.layers=this.layers,this.add(o);let l=new ui(qs,Ys,t,e);l.layers=this.layers,this.add(l);let h=new ui(qs,Ys,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===Zi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,d]=this.children,u=t.getRenderTarget(),c=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,h),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,d),t.setRenderTarget(u,c,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ia=class extends oi{constructor(t=[],e=Ms,i,n,r,a,o,l,h,d){super(t,e,i,n,r,a,o,l,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},mo=class extends Di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new ia(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new nr(5,5,5),r=new We({name:"CubemapFromEquirect",uniforms:ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yi,blending:En});r.uniforms.tEquirect.value=e;let a=new Ue(n,r),o=e.minFilter;return e.minFilter===Ji&&(e.minFilter=ai),new po(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},bn=class extends Bi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jp={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(h,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let d=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],c=d.position.distanceTo(u.position),f=.02,m=.005;h.inputState.pinching&&c>f+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&c<=f-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jp)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new bn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var na=class extends Bi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var rr=class extends oi{constructor(t=null,e=1,i=1,n,r,a,o,l,h=ri,d=ri,u,c){super(null,a,o,l,h,d,n,r,u,c),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var An=class extends Si{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Zs=new Ce,Uu=new Ce,no=[],Fu=new Oi,$p=new Ce,Hr=new Ue,Gr=new cn,sa=class extends Ue{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new An(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,$p)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Zs),Fu.copy(t.boundingBox).applyMatrix4(Zs),this.boundingBox.union(Fu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Zs),Gr.copy(t.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(Gr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(i),t.ray.intersectsSphere(Gr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Zs),Uu.multiplyMatrices(i,Zs),Hr.matrixWorld=Uu,Hr.raycast(t,no);for(let a=0,o=no.length;a<o;a++){let l=no[a];l.instanceId=r,l.object=this,e.push(l)}no.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new An(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new rr(new Float32Array(n*this.count),n,this.count,zo,Ki));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},wc=new k,Kp=new k,jp=new Kt,rn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=wc.subVectors(i,e).cross(Kp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(wc),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||jp.getNormalMatrix(t),n=this.coplanarPoint(wc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ps=new cn,Qp=new ue(.5,.5),so=new k,ys=class{constructor(t=new rn,e=new rn,i=new rn,n=new rn,r=new rn,a=new rn){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Zi,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],d=r[4],u=r[5],c=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],E=r[12],M=r[13],_=r[14],I=r[15];if(n[0].setComponents(h-a,f-d,p-m,I-E).normalize(),n[1].setComponents(h+a,f+d,p+m,I+E).normalize(),n[2].setComponents(h+o,f+u,p+x,I+M).normalize(),n[3].setComponents(h-o,f-u,p-x,I-M).normalize(),i)n[4].setComponents(l,c,g,_).normalize(),n[5].setComponents(h-l,f-c,p-g,I-_).normalize();else if(n[4].setComponents(h-l,f-c,p-g,I-_).normalize(),e===Zi)n[5].setComponents(h+l,f+c,p+g,I+_).normalize();else if(e===Zr)n[5].setComponents(l,c,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(t){ps.center.set(0,0,0);let e=Qp.distanceTo(t.center);return ps.radius=.7071067811865476+e,ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(so.x=n.normal.x>0?t.max.x:t.min.x,so.y=n.normal.y>0?t.max.y:t.min.y,so.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(so)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ra=class extends oi{constructor(t,e,i,n,r,a,o,l,h){super(t,e,i,n,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wn=class extends oi{constructor(t,e,i=$i,n,r,a,o=ri,l=ri,h,d=Ks,u=1){if(d!==Ks&&d!==cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:t,height:e,depth:u};super(c,n,r,a,o,l,d,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},aa=class extends oi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var oa=class s extends di{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;n=Math.floor(n),r=Math.floor(r);let d=[],u=[],c=[],f=[],m=0,x=[],g=i/2,p=0;E(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new Oe(u,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(f,2));function E(){let _=new k,I=new k,R=0,P=(e-t)/i;for(let N=0;N<=r;N++){let A=[],S=N/r,C=S*(e-t)+t;for(let U=0;U<=n;U++){let z=U/n,W=z*l+o,Q=Math.sin(W),Z=Math.cos(W);I.x=C*Q,I.y=-S*i+g,I.z=C*Z,u.push(I.x,I.y,I.z),_.set(Q,P,Z).normalize(),c.push(_.x,_.y,_.z),f.push(z,1-S),A.push(m++)}x.push(A)}for(let N=0;N<n;N++)for(let A=0;A<r;A++){let S=x[A][N],C=x[A+1][N],U=x[A+1][N+1],z=x[A][N+1];(t>0||A!==0)&&(d.push(S,C,z),R+=3),(e>0||A!==r-1)&&(d.push(C,U,z),R+=3)}h.addGroup(p,R,0),p+=R}function M(_){let I=m,R=new ue,P=new k,N=0,A=_===!0?t:e,S=_===!0?1:-1;for(let U=1;U<=n;U++)u.push(0,g*S,0),c.push(0,S,0),f.push(.5,.5),m++;let C=m;for(let U=0;U<=n;U++){let W=U/n*l+o,Q=Math.cos(W),Z=Math.sin(W);P.x=A*Z,P.y=g*S,P.z=A*Q,u.push(P.x,P.y,P.z),c.push(0,S,0),R.x=Q*.5+.5,R.y=Z*.5*S+.5,f.push(R.x,R.y),m++}for(let U=0;U<n;U++){let z=I+U,W=C+U;_===!0?d.push(W,W+1,z):d.push(W+1,W,z),N+=3}h.addGroup(p,N,_===!0?1:2),p+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var hn=class s extends di{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),h=o+1,d=l+1,u=t/o,c=e/l,f=[],m=[],x=[],g=[];for(let p=0;p<d;p++){let E=p*c-a;for(let M=0;M<h;M++){let _=M*u-r;m.push(_,-E,0),x.push(0,0,1),g.push(M/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<o;E++){let M=E+h*p,_=E+h*(p+1),I=E+1+h*(p+1),R=E+1+h*p;f.push(M,_,R),f.push(_,I,R)}this.setIndex(f),this.setAttribute("position",new Oe(m,3)),this.setAttribute("normal",new Oe(x,3)),this.setAttribute("uv",new Oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var ar=class extends vs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},go=class extends vs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ro(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function tm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var _s=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xo=class extends _s{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tc,endingEnd:Tc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ac:r=t,o=2*e-i;break;case Ec:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ac:a=t,l=2*i-e;break;case Ec:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let h=(i-e)*.5,d=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-i),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,d=this._offsetPrev,u=this._offsetNext,c=this._weightPrev,f=this._weightNext,m=(i-e)/(n-e),x=m*m,g=x*m,p=-c*g+2*c*x-c*m,E=(1+c)*g+(-1.5-2*c)*x+(-.5+c)*m+1,M=(-1-f)*g+(1.5+f)*x+.5*m,_=f*g-f*x;for(let I=0;I!==o;++I)r[I]=p*a[d+I]+E*a[h+I]+M*a[l+I]+_*a[u+I];return r}},vo=class extends _s{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,d=(i-e)/(n-e),u=1-d;for(let c=0;c!==o;++c)r[c]=a[h+c]*u+a[l+c]*d;return r}},yo=class extends _s{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Li=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ro(e,this.TimeBufferType),this.values=ro(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ro(t.times,Array),values:ro(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case qr:e=this.InterpolantFactoryMethodDiscrete;break;case ho:e=this.InterpolantFactoryMethodLinear;break;case ao:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qr;case this.InterpolantFactoryMethodLinear:return ho;case this.InterpolantFactoryMethodSmooth:return ao}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&tm(n))for(let o=0,l=n.length;o!==l;++o){let h=n[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ao,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],d=t[o+1];if(h!==d&&(o!==1||h!==t[0]))if(n)l=!0;else{let u=o*i,c=u-i,f=u+i;for(let m=0;m!==i;++m){let x=e[u+m];if(x!==e[c+m]||x!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,c=a*i;for(let f=0;f!==i;++f)e[c+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,h=0;h!==i;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};Li.prototype.ValueTypeName="";Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=ho;var Xn=class extends Li{constructor(t,e,i){super(t,e,i)}};Xn.prototype.ValueTypeName="bool";Xn.prototype.ValueBufferType=Array;Xn.prototype.DefaultInterpolation=qr;Xn.prototype.InterpolantFactoryMethodLinear=void 0;Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends Li{constructor(t,e,i,n){super(t,e,i,n)}};_o.prototype.ValueTypeName="color";var bo=class extends Li{constructor(t,e,i,n){super(t,e,i,n)}};bo.prototype.ValueTypeName="number";var Mo=class extends _s{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),h=t*o;for(let d=h+o;h!==d;h+=4)Ge.slerpFlat(r,0,a,h-o,a,h,l);return r}},la=class extends Li{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Mo(this.times,this.values,this.getValueSize(),t)}};la.prototype.ValueTypeName="quaternion";la.prototype.InterpolantFactoryMethodSmooth=void 0;var qn=class extends Li{constructor(t,e,i){super(t,e,i)}};qn.prototype.ValueTypeName="string";qn.prototype.ValueBufferType=Array;qn.prototype.DefaultInterpolation=qr;qn.prototype.InterpolantFactoryMethodLinear=void 0;qn.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends Li{constructor(t,e,i,n){super(t,e,i,n)}};So.prototype.ValueTypeName="vector";var wo=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(d){o++,r===!1&&n.onStart!==void 0&&n.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,n.onProgress!==void 0&&n.onProgress(d,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(d){n.onError!==void 0&&n.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return h.push(d,u),this},this.removeHandler=function(d){let u=h.indexOf(d);return u!==-1&&h.splice(u,2),this},this.getHandler=function(d){for(let u=0,c=h.length;u<c;u+=2){let f=h[u],m=h[u+1];if(f.global&&(f.lastIndex=0),f.test(d))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Id=new wo,To=class{constructor(t){this.manager=t!==void 0?t:Id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};To.DEFAULT_MATERIAL_NAME="__DEFAULT";var bs=class extends ea{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ca=class extends di{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ao=class extends ui{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Kc="\\[\\]\\.:\\/",em=new RegExp("["+Kc+"]","g"),jc="[^"+Kc+"]",im="[^"+Kc.replace("\\.","")+"]",nm=/((?:WC+[\/:])*)/.source.replace("WC",jc),sm=/(WCOD+)?/.source.replace("WCOD",im),rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jc),am=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jc),om=new RegExp("^"+nm+sm+rm+am+"$"),lm=["material","materials","bones","map"],Ic=class{constructor(t,e,i){let n=i||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Le=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(em,"")}static parseTrackName(t){let e=om.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);lm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===h){h=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[n];if(a===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Ic;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qv=new Float32Array(1);var Nu=new Ce,ha=class{constructor(t,e,i=0,n=1/0){this.ray=new Kr(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Nu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nu),this}intersectObject(t,e=!0,i=[]){return Pc(t,this,i,e),i.sort(ku),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)Pc(t[n],this,i,e);return i.sort(ku),i}};function ku(s,t){return s.distance-t.distance}function Pc(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Pc(r[a],t,e,!0)}}function Qc(s,t,e,i){let n=cm(i);switch(e){case Hc:return s*t;case zo:return s*t/n.components*n.byteLength;case Vo:return s*t/n.components*n.byteLength;case Wc:return s*t*2/n.components*n.byteLength;case Ho:return s*t*2/n.components*n.byteLength;case Gc:return s*t*3/n.components*n.byteLength;case Ti:return s*t*4/n.components*n.byteLength;case Go:return s*t*4/n.components*n.byteLength;case fa:case pa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ma:case ga:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Xo:case Yo:return Math.max(s,16)*Math.max(t,8)/4;case Wo:case qo:return Math.max(s,8)*Math.max(t,8)/2;case Zo:case Jo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case $o:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case jo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case tl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case el:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case il:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case nl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case sl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case rl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case al:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ol:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ll:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case cl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case hl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ul:case dl:case fl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case pl:case ml:return Math.ceil(s/4)*Math.ceil(t/4)*8;case gl:case xl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cm(s){switch(s){case zi:case Oc:return{byteLength:1,components:1};case or:case Bc:case Yn:return{byteLength:2,components:1};case Oo:case Bo:return{byteLength:2,components:4};case $i:case ko:case Ki:return{byteLength:4,components:1};case zc:case Vc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function tf(){let s=null,t=!1,e=null,i=null;function n(r,a){e(r,a),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function um(s){let t=new WeakMap;function e(o,l){let h=o.array,d=o.usage,u=h.byteLength,c=s.createBuffer();s.bindBuffer(l,c),s.bufferData(l,h,d),o.onUploadCallback();let f;if(h instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=s.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=s.SHORT;else if(h instanceof Uint32Array)f=s.UNSIGNED_INT;else if(h instanceof Int32Array)f=s.INT;else if(h instanceof Int8Array)f=s.BYTE;else if(h instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:c,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,h){let d=l.array,u=l.updateRanges;if(s.bindBuffer(h,o),u.length===0)s.bufferSubData(h,0,d);else{u.sort((f,m)=>f.start-m.start);let c=0;for(let f=1;f<u.length;f++){let m=u[c],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++c,u[c]=x)}u.length=c+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];s.bufferSubData(h,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:n,remove:r,update:a}}var dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_m=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Tm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Am=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Fm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Nm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,km=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$m=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,t0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,s0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,r0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,h0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,u0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,d0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,f0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,b0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,M0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,A0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,C0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,I0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,U0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,F0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,V0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,J0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,$0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,K0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,j0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,e1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,s1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,r1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,a1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,o1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,l1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,c1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,h1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,u1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,v1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,y1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,_1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,b1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,w1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,T1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,A1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,E1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,C1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,R1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,I1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,P1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,D1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,L1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,U1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,F1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,N1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,k1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,O1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,B1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,z1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,V1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,H1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,G1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,W1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ie={alphahash_fragment:dm,alphahash_pars_fragment:fm,alphamap_fragment:pm,alphamap_pars_fragment:mm,alphatest_fragment:gm,alphatest_pars_fragment:xm,aomap_fragment:vm,aomap_pars_fragment:ym,batching_pars_vertex:_m,batching_vertex:bm,begin_vertex:Mm,beginnormal_vertex:Sm,bsdfs:wm,iridescence_fragment:Tm,bumpmap_pars_fragment:Am,clipping_planes_fragment:Em,clipping_planes_pars_fragment:Cm,clipping_planes_pars_vertex:Rm,clipping_planes_vertex:Im,color_fragment:Pm,color_pars_fragment:Dm,color_pars_vertex:Lm,color_vertex:Um,common:Fm,cube_uv_reflection_fragment:Nm,defaultnormal_vertex:km,displacementmap_pars_vertex:Om,displacementmap_vertex:Bm,emissivemap_fragment:zm,emissivemap_pars_fragment:Vm,colorspace_fragment:Hm,colorspace_pars_fragment:Gm,envmap_fragment:Wm,envmap_common_pars_fragment:Xm,envmap_pars_fragment:qm,envmap_pars_vertex:Ym,envmap_physical_pars_fragment:s0,envmap_vertex:Zm,fog_vertex:Jm,fog_pars_vertex:$m,fog_fragment:Km,fog_pars_fragment:jm,gradientmap_pars_fragment:Qm,lightmap_pars_fragment:t0,lights_lambert_fragment:e0,lights_lambert_pars_fragment:i0,lights_pars_begin:n0,lights_toon_fragment:r0,lights_toon_pars_fragment:a0,lights_phong_fragment:o0,lights_phong_pars_fragment:l0,lights_physical_fragment:c0,lights_physical_pars_fragment:h0,lights_fragment_begin:u0,lights_fragment_maps:d0,lights_fragment_end:f0,logdepthbuf_fragment:p0,logdepthbuf_pars_fragment:m0,logdepthbuf_pars_vertex:g0,logdepthbuf_vertex:x0,map_fragment:v0,map_pars_fragment:y0,map_particle_fragment:_0,map_particle_pars_fragment:b0,metalnessmap_fragment:M0,metalnessmap_pars_fragment:S0,morphinstance_vertex:w0,morphcolor_vertex:T0,morphnormal_vertex:A0,morphtarget_pars_vertex:E0,morphtarget_vertex:C0,normal_fragment_begin:R0,normal_fragment_maps:I0,normal_pars_fragment:P0,normal_pars_vertex:D0,normal_vertex:L0,normalmap_pars_fragment:U0,clearcoat_normal_fragment_begin:F0,clearcoat_normal_fragment_maps:N0,clearcoat_pars_fragment:k0,iridescence_pars_fragment:O0,opaque_fragment:B0,packing:z0,premultiplied_alpha_fragment:V0,project_vertex:H0,dithering_fragment:G0,dithering_pars_fragment:W0,roughnessmap_fragment:X0,roughnessmap_pars_fragment:q0,shadowmap_pars_fragment:Y0,shadowmap_pars_vertex:Z0,shadowmap_vertex:J0,shadowmask_pars_fragment:$0,skinbase_vertex:K0,skinning_pars_vertex:j0,skinning_vertex:Q0,skinnormal_vertex:t1,specularmap_fragment:e1,specularmap_pars_fragment:i1,tonemapping_fragment:n1,tonemapping_pars_fragment:s1,transmission_fragment:r1,transmission_pars_fragment:a1,uv_pars_fragment:o1,uv_pars_vertex:l1,uv_vertex:c1,worldpos_vertex:h1,background_vert:u1,background_frag:d1,backgroundCube_vert:f1,backgroundCube_frag:p1,cube_vert:m1,cube_frag:g1,depth_vert:x1,depth_frag:v1,distanceRGBA_vert:y1,distanceRGBA_frag:_1,equirect_vert:b1,equirect_frag:M1,linedashed_vert:S1,linedashed_frag:w1,meshbasic_vert:T1,meshbasic_frag:A1,meshlambert_vert:E1,meshlambert_frag:C1,meshmatcap_vert:R1,meshmatcap_frag:I1,meshnormal_vert:P1,meshnormal_frag:D1,meshphong_vert:L1,meshphong_frag:U1,meshphysical_vert:F1,meshphysical_frag:N1,meshtoon_vert:k1,meshtoon_frag:O1,points_vert:B1,points_frag:z1,shadow_vert:V1,shadow_frag:H1,sprite_vert:G1,sprite_frag:W1},It={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},dn={basic:{uniforms:fi([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:fi([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new ge(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:fi([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:fi([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:fi([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new ge(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:fi([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:fi([It.points,It.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:fi([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:fi([It.common,It.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:fi([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:fi([It.sprite,It.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:fi([It.common,It.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:fi([It.lights,It.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};dn.physical={uniforms:fi([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var vl={r:0,b:0,g:0},Ts=new wi,X1=new Ce;function q1(s,t,e,i,n,r,a){let o=new ge(0),l=r===!0?0:1,h,d,u=null,c=0,f=null;function m(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function x(M){let _=!1,I=m(M);I===null?p(o,l):I&&I.isColor&&(p(I,1),_=!0);let R=s.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(M,_){let I=m(_);I&&(I.isCubeTexture||I.mapping===ua)?(d===void 0&&(d=new Ue(new nr(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:ws(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(R,P,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),Ts.copy(_.backgroundRotation),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),d.material.uniforms.envMap.value=I,d.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(X1.makeRotationFromEuler(Ts)),d.material.toneMapped=he.getTransfer(I.colorSpace)!==ye,(u!==I||c!==I.version||f!==s.toneMapping)&&(d.material.needsUpdate=!0,u=I,c=I.version,f=s.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):I&&I.isTexture&&(h===void 0&&(h=new Ue(new hn(2,2),new We({name:"BackgroundMaterial",uniforms:ws(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=I,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.toneMapped=he.getTransfer(I.colorSpace)!==ye,I.matrixAutoUpdate===!0&&I.updateMatrix(),h.material.uniforms.uvTransform.value.copy(I.matrix),(u!==I||c!==I.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=I,c=I.version,f=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null))}function p(M,_){M.getRGB(vl,$c(s)),i.buffers.color.setClear(vl.r,vl.g,vl.b,_,a)}function E(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,_=1){o.set(M),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:x,addToRenderList:g,dispose:E}}function Y1(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=c(null),r=n,a=!1;function o(S,C,U,z,W){let Q=!1,Z=u(z,U,C);r!==Z&&(r=Z,h(r.object)),Q=f(S,z,U,W),Q&&m(S,z,U,W),W!==null&&t.update(W,s.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,_(S,C,U,z),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return s.createVertexArray()}function h(S){return s.bindVertexArray(S)}function d(S){return s.deleteVertexArray(S)}function u(S,C,U){let z=U.wireframe===!0,W=i[S.id];W===void 0&&(W={},i[S.id]=W);let Q=W[C.id];Q===void 0&&(Q={},W[C.id]=Q);let Z=Q[z];return Z===void 0&&(Z=c(l()),Q[z]=Z),Z}function c(S){let C=[],U=[],z=[];for(let W=0;W<e;W++)C[W]=0,U[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:z,object:S,attributes:{},index:null}}function f(S,C,U,z){let W=r.attributes,Q=C.attributes,Z=0,ut=U.getAttributes();for(let Y in ut)if(ut[Y].location>=0){let Tt=W[Y],Pt=Q[Y];if(Pt===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(Pt=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(Pt=S.instanceColor)),Tt===void 0||Tt.attribute!==Pt||Pt&&Tt.data!==Pt.data)return!0;Z++}return r.attributesNum!==Z||r.index!==z}function m(S,C,U,z){let W={},Q=C.attributes,Z=0,ut=U.getAttributes();for(let Y in ut)if(ut[Y].location>=0){let Tt=Q[Y];Tt===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(Tt=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(Tt=S.instanceColor));let Pt={};Pt.attribute=Tt,Tt&&Tt.data&&(Pt.data=Tt.data),W[Y]=Pt,Z++}r.attributes=W,r.attributesNum=Z,r.index=z}function x(){let S=r.newAttributes;for(let C=0,U=S.length;C<U;C++)S[C]=0}function g(S){p(S,0)}function p(S,C){let U=r.newAttributes,z=r.enabledAttributes,W=r.attributeDivisors;U[S]=1,z[S]===0&&(s.enableVertexAttribArray(S),z[S]=1),W[S]!==C&&(s.vertexAttribDivisor(S,C),W[S]=C)}function E(){let S=r.newAttributes,C=r.enabledAttributes;for(let U=0,z=C.length;U<z;U++)C[U]!==S[U]&&(s.disableVertexAttribArray(U),C[U]=0)}function M(S,C,U,z,W,Q,Z){Z===!0?s.vertexAttribIPointer(S,C,U,W,Q):s.vertexAttribPointer(S,C,U,z,W,Q)}function _(S,C,U,z){x();let W=z.attributes,Q=U.getAttributes(),Z=C.defaultAttributeValues;for(let ut in Q){let Y=Q[ut];if(Y.location>=0){let Mt=W[ut];if(Mt===void 0&&(ut==="instanceMatrix"&&S.instanceMatrix&&(Mt=S.instanceMatrix),ut==="instanceColor"&&S.instanceColor&&(Mt=S.instanceColor)),Mt!==void 0){let Tt=Mt.normalized,Pt=Mt.itemSize,Ht=t.get(Mt);if(Ht===void 0)continue;let le=Ht.buffer,Me=Ht.type,se=Ht.bytesPerElement,nt=Me===s.INT||Me===s.UNSIGNED_INT||Mt.gpuType===ko;if(Mt.isInterleavedBufferAttribute){let ft=Mt.data,T=ft.stride,j=Mt.offset;if(ft.isInstancedInterleavedBuffer){for(let J=0;J<Y.locationSize;J++)p(Y.location+J,ft.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let J=0;J<Y.locationSize;J++)g(Y.location+J);s.bindBuffer(s.ARRAY_BUFFER,le);for(let J=0;J<Y.locationSize;J++)M(Y.location+J,Pt/Y.locationSize,Me,Tt,T*se,(j+Pt/Y.locationSize*J)*se,nt)}else{if(Mt.isInstancedBufferAttribute){for(let ft=0;ft<Y.locationSize;ft++)p(Y.location+ft,Mt.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let ft=0;ft<Y.locationSize;ft++)g(Y.location+ft);s.bindBuffer(s.ARRAY_BUFFER,le);for(let ft=0;ft<Y.locationSize;ft++)M(Y.location+ft,Pt/Y.locationSize,Me,Tt,Pt*se,Pt/Y.locationSize*ft*se,nt)}}else if(Z!==void 0){let Tt=Z[ut];if(Tt!==void 0)switch(Tt.length){case 2:s.vertexAttrib2fv(Y.location,Tt);break;case 3:s.vertexAttrib3fv(Y.location,Tt);break;case 4:s.vertexAttrib4fv(Y.location,Tt);break;default:s.vertexAttrib1fv(Y.location,Tt)}}}}E()}function I(){N();for(let S in i){let C=i[S];for(let U in C){let z=C[U];for(let W in z)d(z[W].object),delete z[W];delete C[U]}delete i[S]}}function R(S){if(i[S.id]===void 0)return;let C=i[S.id];for(let U in C){let z=C[U];for(let W in z)d(z[W].object),delete z[W];delete C[U]}delete i[S.id]}function P(S){for(let C in i){let U=i[C];if(U[S.id]===void 0)continue;let z=U[S.id];for(let W in z)d(z[W].object),delete z[W];delete U[S.id]}}function N(){A(),a=!0,r!==n&&(r=n,h(r.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:N,resetDefaultState:A,dispose:I,releaseStatesOfGeometry:R,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:g,disableUnusedAttributes:E}}function Z1(s,t,e){let i;function n(h){i=h}function r(h,d){s.drawArrays(i,h,d),e.update(d,i,1)}function a(h,d,u){u!==0&&(s.drawArraysInstanced(i,h,d,u),e.update(d,i,u))}function o(h,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,d,0,u);let f=0;for(let m=0;m<u;m++)f+=d[m];e.update(f,i,1)}function l(h,d,u,c){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<h.length;m++)a(h[m],d[m],c[m]);else{f.multiDrawArraysInstancedWEBGL(i,h,0,d,0,c,0,u);let m=0;for(let x=0;x<u;x++)m+=d[x]*c[x];e.update(m,i,1)}}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function J1(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(P){return!(P!==Ti&&i.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let N=P===Yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==zi&&i.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Ki&&!N)}function l(P){if(P==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",d=l(h);d!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);let u=e.logarithmicDepthBuffer===!0,c=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),I=m>0,R=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:c,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:E,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:I,maxSamples:R}}function $1(s){let t=this,e=null,i=0,n=!1,r=!1,a=new rn,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,c){let f=u.length!==0||c||i!==0||n;return n=c,i=u.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,c){e=d(u,c,0)},this.setState=function(u,c,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!n||m===null||m.length===0||r&&!g)r?d(null):h();else{let E=r?0:i,M=E*4,_=p.clippingState||null;l.value=_,_=d(m,c,M,f);for(let I=0;I!==M;++I)_[I]=e[I];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(u,c,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,E=c.matrixWorldInverse;o.getNormalMatrix(E),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,_=f;M!==x;++M,_+=4)a.copy(u[M]).applyMatrix4(E,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function K1(s){let t=new WeakMap;function e(a,o){return o===Uo?a.mapping=Ms:o===Fo&&(a.mapping=Ss),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Uo||o===Fo)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new mo(l.height);return h.fromEquirectangularTexture(s,a),t.set(a,h),a.addEventListener("dispose",n),e(h.texture,a.mapping)}else return null}}return a}function n(a){let o=a.target;o.removeEventListener("dispose",n);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var fr=4,Pd=[.125,.215,.35,.446,.526,.582],Cs=20,th=new bs,Dd=new ge,eh=null,ih=0,nh=0,sh=!1,Es=(1+Math.sqrt(5))/2,dr=1/Es,Ld=[new k(-Es,dr,0),new k(Es,dr,0),new k(-dr,0,Es),new k(dr,0,Es),new k(0,Es,-dr),new k(0,Es,dr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],j1=new k,bl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=j1}=r;eh=this._renderer.getRenderTarget(),ih=this._renderer.getActiveCubeFace(),nh=this._renderer.getActiveMipmapLevel(),sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,n,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(eh,ih,nh),this._renderer.xr.enabled=sh,t.scissorTest=!1,yl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ms||t.mapping===Ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),eh=this._renderer.getRenderTarget(),ih=this._renderer.getActiveCubeFace(),nh=this._renderer.getActiveMipmapLevel(),sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:Yn,format:Ti,colorSpace:xs,depthBuffer:!1},n=Ud(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ud(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Q1(r)),this._blurMaterial=tg(r,t,e)}return n}_compileMaterial(t){let e=new Ue(this._lodPlanes[0],t);this._renderer.compile(e,th)}_sceneToCubeUV(t,e,i,n,r){let l=new ui(90,1,e,i),h=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,c=u.autoClear,f=u.toneMapping;u.getClearColor(Dd),u.toneMapping=Rn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null));let x=new jr({name:"PMREM.Background",side:yi,depthWrite:!1,depthTest:!1}),g=new Ue(new nr,x),p=!1,E=t.background;E?E.isColor&&(x.color.copy(E),t.background=null,p=!0):(x.color.copy(Dd),p=!0);for(let M=0;M<6;M++){let _=M%3;_===0?(l.up.set(0,h[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[M],r.y,r.z)):_===1?(l.up.set(0,0,h[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[M],r.z)):(l.up.set(0,h[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[M]));let I=this._cubeSize;yl(n,_*I,M>2?I:0,I,I),u.setRenderTarget(n),p&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=c,t.background=E}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===Ms||t.mapping===Ss;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fd());let r=n?this._cubemapMaterial:this._equirectMaterial,a=new Ue(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;yl(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,th)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ld[(n-r-1)%Ld.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,n,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",r),this._halfBlur(a,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,u=new Ue(this._lodPlanes[n],h),c=h.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Cs-1),x=r/m,g=isFinite(r)?1+Math.floor(d*x):Cs;g>Cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Cs}`);let p=[],E=0;for(let P=0;P<Cs;++P){let N=P/x,A=Math.exp(-N*N/2);p.push(A),P===0?E+=A:P<g&&(E+=2*A)}for(let P=0;P<p.length;P++)p[P]=p[P]/E;c.envMap.value=t.texture,c.samples.value=g,c.weights.value=p,c.latitudinal.value=a==="latitudinal",o&&(c.poleAxis.value=o);let{_lodMax:M}=this;c.dTheta.value=m,c.mipInt.value=M-i;let _=this._sizeLods[n],I=3*_*(n>M-fr?n-M+fr:0),R=4*(this._cubeSize-_);yl(e,I,R,3*_,2*_),l.setRenderTarget(e),l.render(u,th)}};function Q1(s){let t=[],e=[],i=[],n=s,r=s-fr+1+Pd.length;for(let a=0;a<r;a++){let o=Math.pow(2,n);e.push(o);let l=1/o;a>s-fr?l=Pd[a-s+fr-1]:a===0&&(l=0),i.push(l);let h=1/(o-2),d=-h,u=1+h,c=[d,d,u,d,u,u,d,d,u,u,d,u],f=6,m=6,x=3,g=2,p=1,E=new Float32Array(x*m*f),M=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let R=0;R<f;R++){let P=R%3*2/3-1,N=R>2?0:-1,A=[P,N,0,P+2/3,N,0,P+2/3,N+1,0,P,N,0,P+2/3,N+1,0,P,N+1,0];E.set(A,x*m*R),M.set(c,g*m*R);let S=[R,R,R,R,R,R];_.set(S,p*m*R)}let I=new di;I.setAttribute("position",new Si(E,x)),I.setAttribute("uv",new Si(M,g)),I.setAttribute("faceIndex",new Si(_,p)),t.push(I),n>fr&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Ud(s,t,e){let i=new Di(s,t,e);return i.texture.mapping=ua,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function yl(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function tg(s,t,e){let i=new Float32Array(Cs),n=new k(0,1,0);return new We({name:"SphericalGaussianBlur",defines:{n:Cs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:En,depthTest:!1,depthWrite:!1})}function Fd(){return new We({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:En,depthTest:!1,depthWrite:!1})}function Nd(){return new We({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:En,depthTest:!1,depthWrite:!1})}function ph(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function eg(s){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,h=l===Uo||l===Fo,d=l===Ms||l===Ss;if(h||d){let u=t.get(o),c=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==c)return e===null&&(e=new bl(s)),u=h?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return h&&f&&f.height>0||d&&f&&n(f)?(e===null&&(e=new bl(s)),u=h?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function n(o){let l=0,h=6;for(let d=0;d<h;d++)o[d]!==void 0&&l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function ig(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Qs("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function ng(s,t,e,i){let n={},r=new WeakMap;function a(u){let c=u.target;c.index!==null&&t.remove(c.index);for(let m in c.attributes)t.remove(c.attributes[m]);c.removeEventListener("dispose",a),delete n[c.id];let f=r.get(c);f&&(t.remove(f),r.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function o(u,c){return n[c.id]===!0||(c.addEventListener("dispose",a),n[c.id]=!0,e.memory.geometries++),c}function l(u){let c=u.attributes;for(let f in c)t.update(c[f],s.ARRAY_BUFFER)}function h(u){let c=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let E=f.array;x=f.version;for(let M=0,_=E.length;M<_;M+=3){let I=E[M+0],R=E[M+1],P=E[M+2];c.push(I,R,R,P,P,I)}}else if(m!==void 0){let E=m.array;x=m.version;for(let M=0,_=E.length/3-1;M<_;M+=3){let I=M+0,R=M+1,P=M+2;c.push(I,R,R,P,P,I)}}else return;let g=new(Jc(c)?ta:Qr)(c,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function d(u){let c=r.get(u);if(c){let f=u.index;f!==null&&c.version<f.version&&h(u)}else h(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:d}}function sg(s,t,e){let i;function n(c){i=c}let r,a;function o(c){r=c.type,a=c.bytesPerElement}function l(c,f){s.drawElements(i,f,r,c*a),e.update(f,i,1)}function h(c,f,m){m!==0&&(s.drawElementsInstanced(i,f,r,c*a,m),e.update(f,i,m))}function d(c,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,c,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,i,1)}function u(c,f,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<c.length;p++)h(c[p]/a,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,c,0,x,0,m);let p=0;for(let E=0;E<m;E++)p+=f[E]*x[E];e.update(p,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function rg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function ag(s,t,e){let i=new WeakMap,n=new be;function r(a,o,l){let h=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0,c=i.get(o);if(c===void 0||c.count!==u){let A=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",A)};c!==void 0&&c.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let _=o.attributes.position.count*M,I=1;_>t.maxTextureSize&&(I=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let R=new Float32Array(_*I*4*u),P=new $r(R,_,I,u);P.type=Ki,P.needsUpdate=!0;let N=M*4;for(let S=0;S<u;S++){let C=g[S],U=p[S],z=E[S],W=_*I*4*S;for(let Q=0;Q<C.count;Q++){let Z=Q*N;f===!0&&(n.fromBufferAttribute(C,Q),R[W+Z+0]=n.x,R[W+Z+1]=n.y,R[W+Z+2]=n.z,R[W+Z+3]=0),m===!0&&(n.fromBufferAttribute(U,Q),R[W+Z+4]=n.x,R[W+Z+5]=n.y,R[W+Z+6]=n.z,R[W+Z+7]=0),x===!0&&(n.fromBufferAttribute(z,Q),R[W+Z+8]=n.x,R[W+Z+9]=n.y,R[W+Z+10]=n.z,R[W+Z+11]=z.itemSize===4?n.w:1)}}c={count:u,texture:P,size:new ue(_,I)},i.set(o,c),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<h.length;x++)f+=h[x];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",c.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",c.size)}return{update:r}}function og(s,t,e,i){let n=new WeakMap;function r(l){let h=i.render.frame,d=l.geometry,u=t.get(l,d);if(n.get(u)!==h&&(t.update(u),n.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==h&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,h))),l.isSkinnedMesh){let c=l.skeleton;n.get(c)!==h&&(c.update(),n.set(c,h))}return u}function a(){n=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}var ef=new oi,kd=new Wn(1,1),nf=new $r,sf=new er,rf=new ia,Od=[],Bd=[],zd=new Float32Array(16),Vd=new Float32Array(9),Hd=new Float32Array(4);function mr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Od[n];if(r===void 0&&(r=new Float32Array(n),Od[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function je(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Qe(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Sl(s,t){let e=Bd[t];e===void 0&&(e=new Int32Array(t),Bd[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function lg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function cg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;s.uniform2fv(this.addr,t),Qe(e,t)}}function hg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;s.uniform3fv(this.addr,t),Qe(e,t)}}function ug(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;s.uniform4fv(this.addr,t),Qe(e,t)}}function dg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;Hd.set(i),s.uniformMatrix2fv(this.addr,!1,Hd),Qe(e,i)}}function fg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;Vd.set(i),s.uniformMatrix3fv(this.addr,!1,Vd),Qe(e,i)}}function pg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;zd.set(i),s.uniformMatrix4fv(this.addr,!1,zd),Qe(e,i)}}function mg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function gg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;s.uniform2iv(this.addr,t),Qe(e,t)}}function xg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;s.uniform3iv(this.addr,t),Qe(e,t)}}function vg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;s.uniform4iv(this.addr,t),Qe(e,t)}}function yg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function _g(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;s.uniform2uiv(this.addr,t),Qe(e,t)}}function bg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;s.uniform3uiv(this.addr,t),Qe(e,t)}}function Mg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;s.uniform4uiv(this.addr,t),Qe(e,t)}}function Sg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(kd.compareFunction=Xc,r=kd):r=ef,e.setTexture2D(t||r,n)}function wg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||sf,n)}function Tg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||rf,n)}function Ag(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||nf,n)}function Eg(s){switch(s){case 5126:return lg;case 35664:return cg;case 35665:return hg;case 35666:return ug;case 35674:return dg;case 35675:return fg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return xg;case 35669:case 35673:return vg;case 5125:return yg;case 36294:return _g;case 36295:return bg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Ag}}function Cg(s,t){s.uniform1fv(this.addr,t)}function Rg(s,t){let e=mr(t,this.size,2);s.uniform2fv(this.addr,e)}function Ig(s,t){let e=mr(t,this.size,3);s.uniform3fv(this.addr,e)}function Pg(s,t){let e=mr(t,this.size,4);s.uniform4fv(this.addr,e)}function Dg(s,t){let e=mr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Lg(s,t){let e=mr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Ug(s,t){let e=mr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Fg(s,t){s.uniform1iv(this.addr,t)}function Ng(s,t){s.uniform2iv(this.addr,t)}function kg(s,t){s.uniform3iv(this.addr,t)}function Og(s,t){s.uniform4iv(this.addr,t)}function Bg(s,t){s.uniform1uiv(this.addr,t)}function zg(s,t){s.uniform2uiv(this.addr,t)}function Vg(s,t){s.uniform3uiv(this.addr,t)}function Hg(s,t){s.uniform4uiv(this.addr,t)}function Gg(s,t,e){let i=this.cache,n=t.length,r=Sl(e,n);je(i,r)||(s.uniform1iv(this.addr,r),Qe(i,r));for(let a=0;a!==n;++a)e.setTexture2D(t[a]||ef,r[a])}function Wg(s,t,e){let i=this.cache,n=t.length,r=Sl(e,n);je(i,r)||(s.uniform1iv(this.addr,r),Qe(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||sf,r[a])}function Xg(s,t,e){let i=this.cache,n=t.length,r=Sl(e,n);je(i,r)||(s.uniform1iv(this.addr,r),Qe(i,r));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||rf,r[a])}function qg(s,t,e){let i=this.cache,n=t.length,r=Sl(e,n);je(i,r)||(s.uniform1iv(this.addr,r),Qe(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||nf,r[a])}function Yg(s){switch(s){case 5126:return Cg;case 35664:return Rg;case 35665:return Ig;case 35666:return Pg;case 35674:return Dg;case 35675:return Lg;case 35676:return Ug;case 5124:case 35670:return Fg;case 35667:case 35671:return Ng;case 35668:case 35672:return kg;case 35669:case 35673:return Og;case 5125:return Bg;case 36294:return zg;case 36295:return Vg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return qg}}var ah=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Eg(e.type)}},oh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Yg(e.type)}},lh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},rh=/(\w+)(\])?(\[|\.)?/g;function Gd(s,t){s.seq.push(t),s.map[t.id]=t}function Zg(s,t,e){let i=s.name,n=i.length;for(rh.lastIndex=0;;){let r=rh.exec(i),a=rh.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===n){Gd(e,h===void 0?new ah(o,s,t):new oh(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new lh(o),Gd(e,u)),e=u}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=t.getActiveUniform(e,n),a=t.getUniformLocation(e,r.name);Zg(r,a,this)}}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Wd(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Jg=37297,$g=0;function Kg(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Xd=new Kt;function jg(s){he._getMatrix(Xd,he.workingColorSpace,s);let t=`mat3( ${Xd.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(s)){case Yr:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function qd(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Kg(s.getShaderSource(t),o)}else return r}function Qg(s,t){let e=jg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function tx(s,t){let e;switch(t){case od:e="Linear";break;case ld:e="Reinhard";break;case cd:e="Cineon";break;case hd:e="ACESFilmic";break;case dd:e="AgX";break;case fd:e="Neutral";break;case ud:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _l=new k;function ex(){he.getLuminanceCoefficients(_l);let s=_l.x.toFixed(4),t=_l.y.toFixed(4),e=_l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ix(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function nx(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function sx(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function xa(s){return s!==""}function Yd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Zd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(s){return s.replace(rx,ox)}var ax=new Map;function ox(s,t){let e=ie[t];if(e===void 0){let i=ax.get(t);if(i!==void 0)e=ie[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ch(e)}var lx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jd(s){return s.replace(lx,cx)}function cx(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function $d(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function hx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Lc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===zu?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===un&&(t="SHADOWMAP_TYPE_VSM"),t}function ux(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ms:case Ss:t="ENVMAP_TYPE_CUBE";break;case ua:t="ENVMAP_TYPE_CUBE_UV";break}return t}function dx(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ss&&(t="ENVMAP_MODE_REFRACTION"),t}function fx(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Nc:t="ENVMAP_BLENDING_MULTIPLY";break;case rd:t="ENVMAP_BLENDING_MIX";break;case ad:t="ENVMAP_BLENDING_ADD";break}return t}function px(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function mx(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=hx(e),h=ux(e),d=dx(e),u=fx(e),c=px(e),f=ix(e),m=nx(r),x=n.createProgram(),g,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(xa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(xa).join(`
`),p.length>0&&(p+=`
`)):(g=[$d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),p=[$d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Rn?"#define TONE_MAPPING":"",e.toneMapping!==Rn?ie.tonemapping_pars_fragment:"",e.toneMapping!==Rn?tx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,Qg("linearToOutputTexel",e.outputColorSpace),ex(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xa).join(`
`)),a=ch(a),a=Yd(a,e),a=Zd(a,e),o=ch(o),o=Yd(o,e),o=Zd(o,e),a=Jd(a),o=Jd(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=E+g+a,_=E+p+o,I=Wd(n,n.VERTEX_SHADER,M),R=Wd(n,n.FRAGMENT_SHADER,_);n.attachShader(x,I),n.attachShader(x,R),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function P(C){if(s.debug.checkShaderErrors){let U=n.getProgramInfoLog(x)||"",z=n.getShaderInfoLog(I)||"",W=n.getShaderInfoLog(R)||"",Q=U.trim(),Z=z.trim(),ut=W.trim(),Y=!0,Mt=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,x,I,R);else{let Tt=qd(n,I,"vertex"),Pt=qd(n,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+Q+`
`+Tt+`
`+Pt)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):(Z===""||ut==="")&&(Mt=!1);Mt&&(C.diagnostics={runnable:Y,programLog:Q,vertexShader:{log:Z,prefix:g},fragmentShader:{log:ut,prefix:p}})}n.deleteShader(I),n.deleteShader(R),N=new pr(n,x),A=sx(n,x)}let N;this.getUniforms=function(){return N===void 0&&P(this),N};let A;this.getAttributes=function(){return A===void 0&&P(this),A};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=n.getProgramParameter(x,Jg)),S},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$g++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=R,this}var gx=0,hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new uh(t),e.set(t,i)),i}},uh=class{constructor(t){this.id=gx++,this.code=t,this.usedTimes=0}};function xx(s,t,e,i,n,r,a){let o=new ir,l=new hh,h=new Set,d=[],u=n.logarithmicDepthBuffer,c=n.vertexTextures,f=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(A){return h.add(A),A===0?"uv":`uv${A}`}function g(A,S,C,U,z){let W=U.fog,Q=z.geometry,Z=A.isMeshStandardMaterial?U.environment:null,ut=(A.isMeshStandardMaterial?e:t).get(A.envMap||Z),Y=ut&&ut.mapping===ua?ut.image.height:null,Mt=m[A.type];A.precision!==null&&(f=n.getMaxPrecision(A.precision),f!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",f,"instead."));let Tt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Pt=Tt!==void 0?Tt.length:0,Ht=0;Q.morphAttributes.position!==void 0&&(Ht=1),Q.morphAttributes.normal!==void 0&&(Ht=2),Q.morphAttributes.color!==void 0&&(Ht=3);let le,Me,se,nt;if(Mt){let xe=dn[Mt];le=xe.vertexShader,Me=xe.fragmentShader}else le=A.vertexShader,Me=A.fragmentShader,l.update(A),se=l.getVertexShaderID(A),nt=l.getFragmentShaderID(A);let ft=s.getRenderTarget(),T=s.state.buffers.depth.getReversed(),j=z.isInstancedMesh===!0,J=z.isBatchedMesh===!0,rt=!!A.map,st=!!A.matcap,w=!!ut,xt=!!A.aoMap,wt=!!A.lightMap,mt=!!A.bumpMap,lt=!!A.normalMap,D=!!A.displacementMap,B=!!A.emissiveMap,X=!!A.metalnessMap,H=!!A.roughnessMap,ct=A.anisotropy>0,y=A.clearcoat>0,v=A.dispersion>0,L=A.iridescence>0,O=A.sheen>0,tt=A.transmission>0,q=ct&&!!A.anisotropyMap,at=y&&!!A.clearcoatMap,ot=y&&!!A.clearcoatNormalMap,yt=y&&!!A.clearcoatRoughnessMap,it=L&&!!A.iridescenceMap,et=L&&!!A.iridescenceThicknessMap,At=O&&!!A.sheenColorMap,Ut=O&&!!A.sheenRoughnessMap,Nt=!!A.specularMap,Et=!!A.specularColorMap,Wt=!!A.specularIntensityMap,F=tt&&!!A.transmissionMap,pt=tt&&!!A.thicknessMap,gt=!!A.gradientMap,kt=!!A.alphaMap,vt=A.alphaTest>0,ht=!!A.alphaHash,zt=!!A.extensions,jt=Rn;A.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(jt=s.toneMapping);let Ee={shaderID:Mt,shaderType:A.type,shaderName:A.name,vertexShader:le,fragmentShader:Me,defines:A.defines,customVertexShaderID:se,customFragmentShaderID:nt,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:f,batching:J,batchingColor:J&&z._colorsTexture!==null,instancing:j,instancingColor:j&&z.instanceColor!==null,instancingMorph:j&&z.morphTexture!==null,supportsVertexTextures:c,outputColorSpace:ft===null?s.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:xs,alphaToCoverage:!!A.alphaToCoverage,map:rt,matcap:st,envMap:w,envMapMode:w&&ut.mapping,envMapCubeUVHeight:Y,aoMap:xt,lightMap:wt,bumpMap:mt,normalMap:lt,displacementMap:c&&D,emissiveMap:B,normalMapObjectSpace:lt&&A.normalMapType===vd,normalMapTangentSpace:lt&&A.normalMapType===xd,metalnessMap:X,roughnessMap:H,anisotropy:ct,anisotropyMap:q,clearcoat:y,clearcoatMap:at,clearcoatNormalMap:ot,clearcoatRoughnessMap:yt,dispersion:v,iridescence:L,iridescenceMap:it,iridescenceThicknessMap:et,sheen:O,sheenColorMap:At,sheenRoughnessMap:Ut,specularMap:Nt,specularColorMap:Et,specularIntensityMap:Wt,transmission:tt,transmissionMap:F,thicknessMap:pt,gradientMap:gt,opaque:A.transparent===!1&&A.blending===wn&&A.alphaToCoverage===!1,alphaMap:kt,alphaTest:vt,alphaHash:ht,combine:A.combine,mapUv:rt&&x(A.map.channel),aoMapUv:xt&&x(A.aoMap.channel),lightMapUv:wt&&x(A.lightMap.channel),bumpMapUv:mt&&x(A.bumpMap.channel),normalMapUv:lt&&x(A.normalMap.channel),displacementMapUv:D&&x(A.displacementMap.channel),emissiveMapUv:B&&x(A.emissiveMap.channel),metalnessMapUv:X&&x(A.metalnessMap.channel),roughnessMapUv:H&&x(A.roughnessMap.channel),anisotropyMapUv:q&&x(A.anisotropyMap.channel),clearcoatMapUv:at&&x(A.clearcoatMap.channel),clearcoatNormalMapUv:ot&&x(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&x(A.clearcoatRoughnessMap.channel),iridescenceMapUv:it&&x(A.iridescenceMap.channel),iridescenceThicknessMapUv:et&&x(A.iridescenceThicknessMap.channel),sheenColorMapUv:At&&x(A.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&x(A.sheenRoughnessMap.channel),specularMapUv:Nt&&x(A.specularMap.channel),specularColorMapUv:Et&&x(A.specularColorMap.channel),specularIntensityMapUv:Wt&&x(A.specularIntensityMap.channel),transmissionMapUv:F&&x(A.transmissionMap.channel),thicknessMapUv:pt&&x(A.thicknessMap.channel),alphaMapUv:kt&&x(A.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(lt||ct),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Q.attributes.uv&&(rt||kt),fog:!!W,useFog:A.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:T,skinning:z.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:Pt,morphTextureStride:Ht,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:A.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:jt,decodeVideoTexture:rt&&A.map.isVideoTexture===!0&&he.getTransfer(A.map.colorSpace)===ye,decodeVideoTextureEmissive:B&&A.emissiveMap.isVideoTexture===!0&&he.getTransfer(A.emissiveMap.colorSpace)===ye,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Ke,flipSided:A.side===yi,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:zt&&A.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&A.extensions.multiDraw===!0||J)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Ee.vertexUv1s=h.has(1),Ee.vertexUv2s=h.has(2),Ee.vertexUv3s=h.has(3),h.clear(),Ee}function p(A){let S=[];if(A.shaderID?S.push(A.shaderID):(S.push(A.customVertexShaderID),S.push(A.customFragmentShaderID)),A.defines!==void 0)for(let C in A.defines)S.push(C),S.push(A.defines[C]);return A.isRawShaderMaterial===!1&&(E(S,A),M(S,A),S.push(s.outputColorSpace)),S.push(A.customProgramCacheKey),S.join()}function E(A,S){A.push(S.precision),A.push(S.outputColorSpace),A.push(S.envMapMode),A.push(S.envMapCubeUVHeight),A.push(S.mapUv),A.push(S.alphaMapUv),A.push(S.lightMapUv),A.push(S.aoMapUv),A.push(S.bumpMapUv),A.push(S.normalMapUv),A.push(S.displacementMapUv),A.push(S.emissiveMapUv),A.push(S.metalnessMapUv),A.push(S.roughnessMapUv),A.push(S.anisotropyMapUv),A.push(S.clearcoatMapUv),A.push(S.clearcoatNormalMapUv),A.push(S.clearcoatRoughnessMapUv),A.push(S.iridescenceMapUv),A.push(S.iridescenceThicknessMapUv),A.push(S.sheenColorMapUv),A.push(S.sheenRoughnessMapUv),A.push(S.specularMapUv),A.push(S.specularColorMapUv),A.push(S.specularIntensityMapUv),A.push(S.transmissionMapUv),A.push(S.thicknessMapUv),A.push(S.combine),A.push(S.fogExp2),A.push(S.sizeAttenuation),A.push(S.morphTargetsCount),A.push(S.morphAttributeCount),A.push(S.numDirLights),A.push(S.numPointLights),A.push(S.numSpotLights),A.push(S.numSpotLightMaps),A.push(S.numHemiLights),A.push(S.numRectAreaLights),A.push(S.numDirLightShadows),A.push(S.numPointLightShadows),A.push(S.numSpotLightShadows),A.push(S.numSpotLightShadowsWithMaps),A.push(S.numLightProbes),A.push(S.shadowMapType),A.push(S.toneMapping),A.push(S.numClippingPlanes),A.push(S.numClipIntersection),A.push(S.depthPacking)}function M(A,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),A.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),A.push(o.mask)}function _(A){let S=m[A.type],C;if(S){let U=dn[S];C=Rd.clone(U.uniforms)}else C=A.uniforms;return C}function I(A,S){let C;for(let U=0,z=d.length;U<z;U++){let W=d[U];if(W.cacheKey===S){C=W,++C.usedTimes;break}}return C===void 0&&(C=new mx(s,S,A,r),d.push(C)),C}function R(A){if(--A.usedTimes===0){let S=d.indexOf(A);d[S]=d[d.length-1],d.pop(),A.destroy()}}function P(A){l.remove(A)}function N(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:I,releaseProgram:R,releaseShaderCache:P,programs:d,dispose:N}}function vx(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function yx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Kd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function jd(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u,c,f,m,x,g){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:c,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},s[t]=p):(p.id=u.id,p.object=u,p.geometry=c,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function o(u,c,f,m,x,g){let p=a(u,c,f,m,x,g);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function l(u,c,f,m,x,g){let p=a(u,c,f,m,x,g);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function h(u,c){e.length>1&&e.sort(u||yx),i.length>1&&i.sort(c||Kd),n.length>1&&n.sort(c||Kd)}function d(){for(let u=t,c=s.length;u<c;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:o,unshift:l,finish:d,sort:h}}function _x(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new jd,s.set(i,[a])):n>=r.length?(a=new jd,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function bx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new ge};break;case"SpotLight":e={position:new k,direction:new k,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new ge,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":e={color:new ge,position:new k,halfWidth:new k,halfHeight:new k};break}return s[t.id]=e,e}}}function Mx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Sx=0;function wx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Tx(s){let t=new bx,e=Mx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new k);let n=new k,r=new Ce,a=new Ce;function o(h){let d=0,u=0,c=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,E=0,M=0,_=0,I=0,R=0,P=0;h.sort(wx);for(let A=0,S=h.length;A<S;A++){let C=h[A],U=C.color,z=C.intensity,W=C.distance,Q=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)d+=U.r*z,u+=U.g*z,c+=U.b*z;else if(C.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(C.sh.coefficients[Z],z);P++}else if(C.isDirectionalLight){let Z=t.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ut=C.shadow,Y=e.get(C);Y.shadowIntensity=ut.intensity,Y.shadowBias=ut.bias,Y.shadowNormalBias=ut.normalBias,Y.shadowRadius=ut.radius,Y.shadowMapSize=ut.mapSize,i.directionalShadow[f]=Y,i.directionalShadowMap[f]=Q,i.directionalShadowMatrix[f]=C.shadow.matrix,E++}i.directional[f]=Z,f++}else if(C.isSpotLight){let Z=t.get(C);Z.position.setFromMatrixPosition(C.matrixWorld),Z.color.copy(U).multiplyScalar(z),Z.distance=W,Z.coneCos=Math.cos(C.angle),Z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Z.decay=C.decay,i.spot[x]=Z;let ut=C.shadow;if(C.map&&(i.spotLightMap[I]=C.map,I++,ut.updateMatrices(C),C.castShadow&&R++),i.spotLightMatrix[x]=ut.matrix,C.castShadow){let Y=e.get(C);Y.shadowIntensity=ut.intensity,Y.shadowBias=ut.bias,Y.shadowNormalBias=ut.normalBias,Y.shadowRadius=ut.radius,Y.shadowMapSize=ut.mapSize,i.spotShadow[x]=Y,i.spotShadowMap[x]=Q,_++}x++}else if(C.isRectAreaLight){let Z=t.get(C);Z.color.copy(U).multiplyScalar(z),Z.halfWidth.set(C.width*.5,0,0),Z.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=Z,g++}else if(C.isPointLight){let Z=t.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),Z.distance=C.distance,Z.decay=C.decay,C.castShadow){let ut=C.shadow,Y=e.get(C);Y.shadowIntensity=ut.intensity,Y.shadowBias=ut.bias,Y.shadowNormalBias=ut.normalBias,Y.shadowRadius=ut.radius,Y.shadowMapSize=ut.mapSize,Y.shadowCameraNear=ut.camera.near,Y.shadowCameraFar=ut.camera.far,i.pointShadow[m]=Y,i.pointShadowMap[m]=Q,i.pointShadowMatrix[m]=C.shadow.matrix,M++}i.point[m]=Z,m++}else if(C.isHemisphereLight){let Z=t.get(C);Z.skyColor.copy(C.color).multiplyScalar(z),Z.groundColor.copy(C.groundColor).multiplyScalar(z),i.hemi[p]=Z,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=c;let N=i.hash;(N.directionalLength!==f||N.pointLength!==m||N.spotLength!==x||N.rectAreaLength!==g||N.hemiLength!==p||N.numDirectionalShadows!==E||N.numPointShadows!==M||N.numSpotShadows!==_||N.numSpotMaps!==I||N.numLightProbes!==P)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=_+I-R,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=P,N.directionalLength=f,N.pointLength=m,N.spotLength=x,N.rectAreaLength=g,N.hemiLength=p,N.numDirectionalShadows=E,N.numPointShadows=M,N.numSpotShadows=_,N.numSpotMaps=I,N.numLightProbes=P,i.version=Sx++)}function l(h,d){let u=0,c=0,f=0,m=0,x=0,g=d.matrixWorldInverse;for(let p=0,E=h.length;p<E;p++){let M=h[p];if(M.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(g),u++}else if(M.isSpotLight){let _=i.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(g),f++}else if(M.isRectAreaLight){let _=i.rectArea[m];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){let _=i.point[c];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),c++}else if(M.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:i}}function Qd(s){let t=new Tx(s),e=[],i=[];function n(d){h.camera=d,e.length=0,i.length=0}function r(d){e.push(d)}function a(d){i.push(d)}function o(){t.setup(e)}function l(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Ax(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Qd(s),t.set(n,[o])):r>=a.length?(o=new Qd(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Ex=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Rx(s,t,e){let i=new ys,n=new ue,r=new ue,a=new be,o=new ar({depthPacking:gd}),l=new go,h={},d=e.maxTextureSize,u={[Sn]:yi,[yi]:Sn,[Ke]:Ke},c=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:Ex,fragmentShader:Cx}),f=c.clone();f.defines.HORIZONTAL_PASS=1;let m=new di;m.setAttribute("position",new Si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ue(m,c),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lc;let p=this.type;this.render=function(R,P,N){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;let A=s.getRenderTarget(),S=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),U=s.state;U.setBlending(En),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let z=p!==un&&this.type===un,W=p===un&&this.type!==un;for(let Q=0,Z=R.length;Q<Z;Q++){let ut=R[Q],Y=ut.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",ut,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;n.copy(Y.mapSize);let Mt=Y.getFrameExtents();if(n.multiply(Mt),r.copy(Y.mapSize),(n.x>d||n.y>d)&&(n.x>d&&(r.x=Math.floor(d/Mt.x),n.x=r.x*Mt.x,Y.mapSize.x=r.x),n.y>d&&(r.y=Math.floor(d/Mt.y),n.y=r.y*Mt.y,Y.mapSize.y=r.y)),Y.map===null||z===!0||W===!0){let Pt=this.type!==un?{minFilter:ri,magFilter:ri}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Di(n.x,n.y,Pt),Y.map.texture.name=ut.name+".shadowMap",Y.camera.updateProjectionMatrix()}s.setRenderTarget(Y.map),s.clear();let Tt=Y.getViewportCount();for(let Pt=0;Pt<Tt;Pt++){let Ht=Y.getViewport(Pt);a.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),U.viewport(a),Y.updateMatrices(ut,Pt),i=Y.getFrustum(),_(P,N,Y.camera,ut,this.type)}Y.isPointLightShadow!==!0&&this.type===un&&E(Y,N),Y.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(A,S,C)};function E(R,P){let N=t.update(x);c.defines.VSM_SAMPLES!==R.blurSamples&&(c.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,c.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Di(n.x,n.y)),c.uniforms.shadow_pass.value=R.map.texture,c.uniforms.resolution.value=R.mapSize,c.uniforms.radius.value=R.radius,s.setRenderTarget(R.mapPass),s.clear(),s.renderBufferDirect(P,null,N,c,x,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,s.setRenderTarget(R.map),s.clear(),s.renderBufferDirect(P,null,N,f,x,null)}function M(R,P,N,A){let S=null,C=N.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(C!==void 0)S=C;else if(S=N.isPointLight===!0?l:o,s.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let U=S.uuid,z=P.uuid,W=h[U];W===void 0&&(W={},h[U]=W);let Q=W[z];Q===void 0&&(Q=S.clone(),W[z]=Q,P.addEventListener("dispose",I)),S=Q}if(S.visible=P.visible,S.wireframe=P.wireframe,A===un?S.side=P.shadowSide!==null?P.shadowSide:P.side:S.side=P.shadowSide!==null?P.shadowSide:u[P.side],S.alphaMap=P.alphaMap,S.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,S.map=P.map,S.clipShadows=P.clipShadows,S.clippingPlanes=P.clippingPlanes,S.clipIntersection=P.clipIntersection,S.displacementMap=P.displacementMap,S.displacementScale=P.displacementScale,S.displacementBias=P.displacementBias,S.wireframeLinewidth=P.wireframeLinewidth,S.linewidth=P.linewidth,N.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let U=s.properties.get(S);U.light=N}return S}function _(R,P,N,A,S){if(R.visible===!1)return;if(R.layers.test(P.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&S===un)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,R.matrixWorld);let z=t.update(R),W=R.material;if(Array.isArray(W)){let Q=z.groups;for(let Z=0,ut=Q.length;Z<ut;Z++){let Y=Q[Z],Mt=W[Y.materialIndex];if(Mt&&Mt.visible){let Tt=M(R,Mt,A,S);R.onBeforeShadow(s,R,P,N,z,Tt,Y),s.renderBufferDirect(N,null,z,Tt,R,Y),R.onAfterShadow(s,R,P,N,z,Tt,Y)}}}else if(W.visible){let Q=M(R,W,A,S);R.onBeforeShadow(s,R,P,N,z,Q,null),s.renderBufferDirect(N,null,z,Q,R,null),R.onAfterShadow(s,R,P,N,z,Q,null)}}let U=R.children;for(let z=0,W=U.length;z<W;z++)_(U[z],P,N,A,S)}function I(R){R.target.removeEventListener("dispose",I);for(let N in h){let A=h[N],S=R.target.uuid;S in A&&(A[S].dispose(),delete A[S])}}}var Ix={[Eo]:Co,[Ro]:Do,[Io]:Lo,[gs]:Po,[Co]:Eo,[Do]:Ro,[Lo]:Io,[Po]:gs};function Px(s,t){function e(){let F=!1,pt=new be,gt=null,kt=new be(0,0,0,0);return{setMask:function(vt){gt!==vt&&!F&&(s.colorMask(vt,vt,vt,vt),gt=vt)},setLocked:function(vt){F=vt},setClear:function(vt,ht,zt,jt,Ee){Ee===!0&&(vt*=jt,ht*=jt,zt*=jt),pt.set(vt,ht,zt,jt),kt.equals(pt)===!1&&(s.clearColor(vt,ht,zt,jt),kt.copy(pt))},reset:function(){F=!1,gt=null,kt.set(-1,0,0,0)}}}function i(){let F=!1,pt=!1,gt=null,kt=null,vt=null;return{setReversed:function(ht){if(pt!==ht){let zt=t.get("EXT_clip_control");ht?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),pt=ht;let jt=vt;vt=null,this.setClear(jt)}},getReversed:function(){return pt},setTest:function(ht){ht?ft(s.DEPTH_TEST):T(s.DEPTH_TEST)},setMask:function(ht){gt!==ht&&!F&&(s.depthMask(ht),gt=ht)},setFunc:function(ht){if(pt&&(ht=Ix[ht]),kt!==ht){switch(ht){case Eo:s.depthFunc(s.NEVER);break;case Co:s.depthFunc(s.ALWAYS);break;case Ro:s.depthFunc(s.LESS);break;case gs:s.depthFunc(s.LEQUAL);break;case Io:s.depthFunc(s.EQUAL);break;case Po:s.depthFunc(s.GEQUAL);break;case Do:s.depthFunc(s.GREATER);break;case Lo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}kt=ht}},setLocked:function(ht){F=ht},setClear:function(ht){vt!==ht&&(pt&&(ht=1-ht),s.clearDepth(ht),vt=ht)},reset:function(){F=!1,gt=null,kt=null,vt=null,pt=!1}}}function n(){let F=!1,pt=null,gt=null,kt=null,vt=null,ht=null,zt=null,jt=null,Ee=null;return{setTest:function(xe){F||(xe?ft(s.STENCIL_TEST):T(s.STENCIL_TEST))},setMask:function(xe){pt!==xe&&!F&&(s.stencilMask(xe),pt=xe)},setFunc:function(xe,pn,nn){(gt!==xe||kt!==pn||vt!==nn)&&(s.stencilFunc(xe,pn,nn),gt=xe,kt=pn,vt=nn)},setOp:function(xe,pn,nn){(ht!==xe||zt!==pn||jt!==nn)&&(s.stencilOp(xe,pn,nn),ht=xe,zt=pn,jt=nn)},setLocked:function(xe){F=xe},setClear:function(xe){Ee!==xe&&(s.clearStencil(xe),Ee=xe)},reset:function(){F=!1,pt=null,gt=null,kt=null,vt=null,ht=null,zt=null,jt=null,Ee=null}}}let r=new e,a=new i,o=new n,l=new WeakMap,h=new WeakMap,d={},u={},c=new WeakMap,f=[],m=null,x=!1,g=null,p=null,E=null,M=null,_=null,I=null,R=null,P=new ge(0,0,0),N=0,A=!1,S=null,C=null,U=null,z=null,W=null,Q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,ut=0,Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(Y)[1]),Z=ut>=1):Y.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),Z=ut>=2);let Mt=null,Tt={},Pt=s.getParameter(s.SCISSOR_BOX),Ht=s.getParameter(s.VIEWPORT),le=new be().fromArray(Pt),Me=new be().fromArray(Ht);function se(F,pt,gt,kt){let vt=new Uint8Array(4),ht=s.createTexture();s.bindTexture(F,ht),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let zt=0;zt<gt;zt++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(pt,0,s.RGBA,1,1,kt,0,s.RGBA,s.UNSIGNED_BYTE,vt):s.texImage2D(pt+zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,vt);return ht}let nt={};nt[s.TEXTURE_2D]=se(s.TEXTURE_2D,s.TEXTURE_2D,1),nt[s.TEXTURE_CUBE_MAP]=se(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[s.TEXTURE_2D_ARRAY]=se(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),nt[s.TEXTURE_3D]=se(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ft(s.DEPTH_TEST),a.setFunc(gs),mt(!1),lt(Dc),ft(s.CULL_FACE),xt(En);function ft(F){d[F]!==!0&&(s.enable(F),d[F]=!0)}function T(F){d[F]!==!1&&(s.disable(F),d[F]=!1)}function j(F,pt){return u[F]!==pt?(s.bindFramebuffer(F,pt),u[F]=pt,F===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=pt),F===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=pt),!0):!1}function J(F,pt){let gt=f,kt=!1;if(F){gt=c.get(pt),gt===void 0&&(gt=[],c.set(pt,gt));let vt=F.textures;if(gt.length!==vt.length||gt[0]!==s.COLOR_ATTACHMENT0){for(let ht=0,zt=vt.length;ht<zt;ht++)gt[ht]=s.COLOR_ATTACHMENT0+ht;gt.length=vt.length,kt=!0}}else gt[0]!==s.BACK&&(gt[0]=s.BACK,kt=!0);kt&&s.drawBuffers(gt)}function rt(F){return m!==F?(s.useProgram(F),m=F,!0):!1}let st={[Gn]:s.FUNC_ADD,[Hu]:s.FUNC_SUBTRACT,[Gu]:s.FUNC_REVERSE_SUBTRACT};st[Wu]=s.MIN,st[Xu]=s.MAX;let w={[qu]:s.ZERO,[Yu]:s.ONE,[Zu]:s.SRC_COLOR,[oo]:s.SRC_ALPHA,[td]:s.SRC_ALPHA_SATURATE,[ju]:s.DST_COLOR,[$u]:s.DST_ALPHA,[Ju]:s.ONE_MINUS_SRC_COLOR,[lo]:s.ONE_MINUS_SRC_ALPHA,[Qu]:s.ONE_MINUS_DST_COLOR,[Ku]:s.ONE_MINUS_DST_ALPHA,[ed]:s.CONSTANT_COLOR,[id]:s.ONE_MINUS_CONSTANT_COLOR,[nd]:s.CONSTANT_ALPHA,[sd]:s.ONE_MINUS_CONSTANT_ALPHA};function xt(F,pt,gt,kt,vt,ht,zt,jt,Ee,xe){if(F===En){x===!0&&(T(s.BLEND),x=!1);return}if(x===!1&&(ft(s.BLEND),x=!0),F!==Vu){if(F!==g||xe!==A){if((p!==Gn||_!==Gn)&&(s.blendEquation(s.FUNC_ADD),p=Gn,_=Gn),xe)switch(F){case wn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Cn:s.blendFunc(s.ONE,s.ONE);break;case Uc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Fc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case wn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Cn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Uc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}E=null,M=null,I=null,R=null,P.set(0,0,0),N=0,g=F,A=xe}return}vt=vt||pt,ht=ht||gt,zt=zt||kt,(pt!==p||vt!==_)&&(s.blendEquationSeparate(st[pt],st[vt]),p=pt,_=vt),(gt!==E||kt!==M||ht!==I||zt!==R)&&(s.blendFuncSeparate(w[gt],w[kt],w[ht],w[zt]),E=gt,M=kt,I=ht,R=zt),(jt.equals(P)===!1||Ee!==N)&&(s.blendColor(jt.r,jt.g,jt.b,Ee),P.copy(jt),N=Ee),g=F,A=!1}function wt(F,pt){F.side===Ke?T(s.CULL_FACE):ft(s.CULL_FACE);let gt=F.side===yi;pt&&(gt=!gt),mt(gt),F.blending===wn&&F.transparent===!1?xt(En):xt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let kt=F.stencilWrite;o.setTest(kt),kt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),B(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ft(s.SAMPLE_ALPHA_TO_COVERAGE):T(s.SAMPLE_ALPHA_TO_COVERAGE)}function mt(F){S!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),S=F)}function lt(F){F!==Ou?(ft(s.CULL_FACE),F!==C&&(F===Dc?s.cullFace(s.BACK):F===Bu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):T(s.CULL_FACE),C=F}function D(F){F!==U&&(Z&&s.lineWidth(F),U=F)}function B(F,pt,gt){F?(ft(s.POLYGON_OFFSET_FILL),(z!==pt||W!==gt)&&(s.polygonOffset(pt,gt),z=pt,W=gt)):T(s.POLYGON_OFFSET_FILL)}function X(F){F?ft(s.SCISSOR_TEST):T(s.SCISSOR_TEST)}function H(F){F===void 0&&(F=s.TEXTURE0+Q-1),Mt!==F&&(s.activeTexture(F),Mt=F)}function ct(F,pt,gt){gt===void 0&&(Mt===null?gt=s.TEXTURE0+Q-1:gt=Mt);let kt=Tt[gt];kt===void 0&&(kt={type:void 0,texture:void 0},Tt[gt]=kt),(kt.type!==F||kt.texture!==pt)&&(Mt!==gt&&(s.activeTexture(gt),Mt=gt),s.bindTexture(F,pt||nt[F]),kt.type=F,kt.texture=pt)}function y(){let F=Tt[Mt];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function v(){try{s.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function L(){try{s.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function O(){try{s.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{s.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function q(){try{s.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{s.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ot(){try{s.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function yt(){try{s.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function it(){try{s.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function et(){try{s.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function At(F){le.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),le.copy(F))}function Ut(F){Me.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),Me.copy(F))}function Nt(F,pt){let gt=h.get(pt);gt===void 0&&(gt=new WeakMap,h.set(pt,gt));let kt=gt.get(F);kt===void 0&&(kt=s.getUniformBlockIndex(pt,F.name),gt.set(F,kt))}function Et(F,pt){let kt=h.get(pt).get(F);l.get(pt)!==kt&&(s.uniformBlockBinding(pt,kt,F.__bindingPointIndex),l.set(pt,kt))}function Wt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},Mt=null,Tt={},u={},c=new WeakMap,f=[],m=null,x=!1,g=null,p=null,E=null,M=null,_=null,I=null,R=null,P=new ge(0,0,0),N=0,A=!1,S=null,C=null,U=null,z=null,W=null,le.set(0,0,s.canvas.width,s.canvas.height),Me.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ft,disable:T,bindFramebuffer:j,drawBuffers:J,useProgram:rt,setBlending:xt,setMaterial:wt,setFlipSided:mt,setCullFace:lt,setLineWidth:D,setPolygonOffset:B,setScissorTest:X,activeTexture:H,bindTexture:ct,unbindTexture:y,compressedTexImage2D:v,compressedTexImage3D:L,texImage2D:it,texImage3D:et,updateUBOMapping:Nt,uniformBlockBinding:Et,texStorage2D:ot,texStorage3D:yt,texSubImage2D:O,texSubImage3D:tt,compressedTexSubImage2D:q,compressedTexSubImage3D:at,scissor:At,viewport:Ut,reset:Wt}}function Dx(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ue,d=new WeakMap,u,c=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(y,v){return f?new OffscreenCanvas(y,v):Jr("canvas")}function x(y,v,L){let O=1,tt=ct(y);if((tt.width>L||tt.height>L)&&(O=L/Math.max(tt.width,tt.height)),O<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let q=Math.floor(O*tt.width),at=Math.floor(O*tt.height);u===void 0&&(u=m(q,at));let ot=v?m(q,at):u;return ot.width=q,ot.height=at,ot.getContext("2d").drawImage(y,0,0,q,at),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+q+"x"+at+")."),ot}else return"data"in y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),y;return y}function g(y){return y.generateMipmaps}function p(y){s.generateMipmap(y)}function E(y){return y.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?s.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(y,v,L,O,tt=!1){if(y!==null){if(s[y]!==void 0)return s[y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let q=v;if(v===s.RED&&(L===s.FLOAT&&(q=s.R32F),L===s.HALF_FLOAT&&(q=s.R16F),L===s.UNSIGNED_BYTE&&(q=s.R8)),v===s.RED_INTEGER&&(L===s.UNSIGNED_BYTE&&(q=s.R8UI),L===s.UNSIGNED_SHORT&&(q=s.R16UI),L===s.UNSIGNED_INT&&(q=s.R32UI),L===s.BYTE&&(q=s.R8I),L===s.SHORT&&(q=s.R16I),L===s.INT&&(q=s.R32I)),v===s.RG&&(L===s.FLOAT&&(q=s.RG32F),L===s.HALF_FLOAT&&(q=s.RG16F),L===s.UNSIGNED_BYTE&&(q=s.RG8)),v===s.RG_INTEGER&&(L===s.UNSIGNED_BYTE&&(q=s.RG8UI),L===s.UNSIGNED_SHORT&&(q=s.RG16UI),L===s.UNSIGNED_INT&&(q=s.RG32UI),L===s.BYTE&&(q=s.RG8I),L===s.SHORT&&(q=s.RG16I),L===s.INT&&(q=s.RG32I)),v===s.RGB_INTEGER&&(L===s.UNSIGNED_BYTE&&(q=s.RGB8UI),L===s.UNSIGNED_SHORT&&(q=s.RGB16UI),L===s.UNSIGNED_INT&&(q=s.RGB32UI),L===s.BYTE&&(q=s.RGB8I),L===s.SHORT&&(q=s.RGB16I),L===s.INT&&(q=s.RGB32I)),v===s.RGBA_INTEGER&&(L===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),L===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),L===s.UNSIGNED_INT&&(q=s.RGBA32UI),L===s.BYTE&&(q=s.RGBA8I),L===s.SHORT&&(q=s.RGBA16I),L===s.INT&&(q=s.RGBA32I)),v===s.RGB&&(L===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),L===s.UNSIGNED_INT_10F_11F_11F_REV&&(q=s.R11F_G11F_B10F)),v===s.RGBA){let at=tt?Yr:he.getTransfer(O);L===s.FLOAT&&(q=s.RGBA32F),L===s.HALF_FLOAT&&(q=s.RGBA16F),L===s.UNSIGNED_BYTE&&(q=at===ye?s.SRGB8_ALPHA8:s.RGBA8),L===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),L===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function _(y,v){let L;return y?v===null||v===$i||v===lr?L=s.DEPTH24_STENCIL8:v===Ki?L=s.DEPTH32F_STENCIL8:v===or&&(L=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===$i||v===lr?L=s.DEPTH_COMPONENT24:v===Ki?L=s.DEPTH_COMPONENT32F:v===or&&(L=s.DEPTH_COMPONENT16),L}function I(y,v){return g(y)===!0||y.isFramebufferTexture&&y.minFilter!==ri&&y.minFilter!==ai?Math.log2(Math.max(v.width,v.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?v.mipmaps.length:1}function R(y){let v=y.target;v.removeEventListener("dispose",R),N(v),v.isVideoTexture&&d.delete(v)}function P(y){let v=y.target;v.removeEventListener("dispose",P),S(v)}function N(y){let v=i.get(y);if(v.__webglInit===void 0)return;let L=y.source,O=c.get(L);if(O){let tt=O[v.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&A(y),Object.keys(O).length===0&&c.delete(L)}i.remove(y)}function A(y){let v=i.get(y);s.deleteTexture(v.__webglTexture);let L=y.source,O=c.get(L);delete O[v.__cacheKey],a.memory.textures--}function S(y){let v=i.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),i.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(v.__webglFramebuffer[O]))for(let tt=0;tt<v.__webglFramebuffer[O].length;tt++)s.deleteFramebuffer(v.__webglFramebuffer[O][tt]);else s.deleteFramebuffer(v.__webglFramebuffer[O]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[O])}else{if(Array.isArray(v.__webglFramebuffer))for(let O=0;O<v.__webglFramebuffer.length;O++)s.deleteFramebuffer(v.__webglFramebuffer[O]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let O=0;O<v.__webglColorRenderbuffer.length;O++)v.__webglColorRenderbuffer[O]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[O]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let L=y.textures;for(let O=0,tt=L.length;O<tt;O++){let q=i.get(L[O]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),a.memory.textures--),i.remove(L[O])}i.remove(y)}let C=0;function U(){C=0}function z(){let y=C;return y>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+n.maxTextures),C+=1,y}function W(y){let v=[];return v.push(y.wrapS),v.push(y.wrapT),v.push(y.wrapR||0),v.push(y.magFilter),v.push(y.minFilter),v.push(y.anisotropy),v.push(y.internalFormat),v.push(y.format),v.push(y.type),v.push(y.generateMipmaps),v.push(y.premultiplyAlpha),v.push(y.flipY),v.push(y.unpackAlignment),v.push(y.colorSpace),v.join()}function Q(y,v){let L=i.get(y);if(y.isVideoTexture&&X(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&L.__version!==y.version){let O=y.image;if(O===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(O.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(L,y,v);return}}else y.isExternalTexture&&(L.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,L.__webglTexture,s.TEXTURE0+v)}function Z(y,v){let L=i.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&L.__version!==y.version){nt(L,y,v);return}e.bindTexture(s.TEXTURE_2D_ARRAY,L.__webglTexture,s.TEXTURE0+v)}function ut(y,v){let L=i.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&L.__version!==y.version){nt(L,y,v);return}e.bindTexture(s.TEXTURE_3D,L.__webglTexture,s.TEXTURE0+v)}function Y(y,v){let L=i.get(y);if(y.version>0&&L.__version!==y.version){ft(L,y,v);return}e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+v)}let Mt={[ln]:s.REPEAT,[on]:s.CLAMP_TO_EDGE,[co]:s.MIRRORED_REPEAT},Tt={[ri]:s.NEAREST,[pd]:s.NEAREST_MIPMAP_NEAREST,[da]:s.NEAREST_MIPMAP_LINEAR,[ai]:s.LINEAR,[No]:s.LINEAR_MIPMAP_NEAREST,[Ji]:s.LINEAR_MIPMAP_LINEAR},Pt={[yd]:s.NEVER,[Td]:s.ALWAYS,[_d]:s.LESS,[Xc]:s.LEQUAL,[bd]:s.EQUAL,[wd]:s.GEQUAL,[Md]:s.GREATER,[Sd]:s.NOTEQUAL};function Ht(y,v){if(v.type===Ki&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===ai||v.magFilter===No||v.magFilter===da||v.magFilter===Ji||v.minFilter===ai||v.minFilter===No||v.minFilter===da||v.minFilter===Ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(y,s.TEXTURE_WRAP_S,Mt[v.wrapS]),s.texParameteri(y,s.TEXTURE_WRAP_T,Mt[v.wrapT]),(y===s.TEXTURE_3D||y===s.TEXTURE_2D_ARRAY)&&s.texParameteri(y,s.TEXTURE_WRAP_R,Mt[v.wrapR]),s.texParameteri(y,s.TEXTURE_MAG_FILTER,Tt[v.magFilter]),s.texParameteri(y,s.TEXTURE_MIN_FILTER,Tt[v.minFilter]),v.compareFunction&&(s.texParameteri(y,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(y,s.TEXTURE_COMPARE_FUNC,Pt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===ri||v.minFilter!==da&&v.minFilter!==Ji||v.type===Ki&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let L=t.get("EXT_texture_filter_anisotropic");s.texParameterf(y,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,n.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function le(y,v){let L=!1;y.__webglInit===void 0&&(y.__webglInit=!0,v.addEventListener("dispose",R));let O=v.source,tt=c.get(O);tt===void 0&&(tt={},c.set(O,tt));let q=W(v);if(q!==y.__cacheKey){tt[q]===void 0&&(tt[q]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,L=!0),tt[q].usedTimes++;let at=tt[y.__cacheKey];at!==void 0&&(tt[y.__cacheKey].usedTimes--,at.usedTimes===0&&A(v)),y.__cacheKey=q,y.__webglTexture=tt[q].texture}return L}function Me(y,v,L){return Math.floor(Math.floor(y/L)/v)}function se(y,v,L,O){let q=y.updateRanges;if(q.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,v.width,v.height,L,O,v.data);else{q.sort((et,At)=>et.start-At.start);let at=0;for(let et=1;et<q.length;et++){let At=q[at],Ut=q[et],Nt=At.start+At.count,Et=Me(Ut.start,v.width,4),Wt=Me(At.start,v.width,4);Ut.start<=Nt+1&&Et===Wt&&Me(Ut.start+Ut.count-1,v.width,4)===Et?At.count=Math.max(At.count,Ut.start+Ut.count-At.start):(++at,q[at]=Ut)}q.length=at+1;let ot=s.getParameter(s.UNPACK_ROW_LENGTH),yt=s.getParameter(s.UNPACK_SKIP_PIXELS),it=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,v.width);for(let et=0,At=q.length;et<At;et++){let Ut=q[et],Nt=Math.floor(Ut.start/4),Et=Math.ceil(Ut.count/4),Wt=Nt%v.width,F=Math.floor(Nt/v.width),pt=Et,gt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Wt),s.pixelStorei(s.UNPACK_SKIP_ROWS,F),e.texSubImage2D(s.TEXTURE_2D,0,Wt,F,pt,gt,L,O,v.data)}y.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ot),s.pixelStorei(s.UNPACK_SKIP_PIXELS,yt),s.pixelStorei(s.UNPACK_SKIP_ROWS,it)}}function nt(y,v,L){let O=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(O=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(O=s.TEXTURE_3D);let tt=le(y,v),q=v.source;e.bindTexture(O,y.__webglTexture,s.TEXTURE0+L);let at=i.get(q);if(q.version!==at.__version||tt===!0){e.activeTexture(s.TEXTURE0+L);let ot=he.getPrimaries(he.workingColorSpace),yt=v.colorSpace===In?null:he.getPrimaries(v.colorSpace),it=v.colorSpace===In||ot===yt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let et=x(v.image,!1,n.maxTextureSize);et=H(v,et);let At=r.convert(v.format,v.colorSpace),Ut=r.convert(v.type),Nt=M(v.internalFormat,At,Ut,v.colorSpace,v.isVideoTexture);Ht(O,v);let Et,Wt=v.mipmaps,F=v.isVideoTexture!==!0,pt=at.__version===void 0||tt===!0,gt=q.dataReady,kt=I(v,et);if(v.isDepthTexture)Nt=_(v.format===cr,v.type),pt&&(F?e.texStorage2D(s.TEXTURE_2D,1,Nt,et.width,et.height):e.texImage2D(s.TEXTURE_2D,0,Nt,et.width,et.height,0,At,Ut,null));else if(v.isDataTexture)if(Wt.length>0){F&&pt&&e.texStorage2D(s.TEXTURE_2D,kt,Nt,Wt[0].width,Wt[0].height);for(let vt=0,ht=Wt.length;vt<ht;vt++)Et=Wt[vt],F?gt&&e.texSubImage2D(s.TEXTURE_2D,vt,0,0,Et.width,Et.height,At,Ut,Et.data):e.texImage2D(s.TEXTURE_2D,vt,Nt,Et.width,Et.height,0,At,Ut,Et.data);v.generateMipmaps=!1}else F?(pt&&e.texStorage2D(s.TEXTURE_2D,kt,Nt,et.width,et.height),gt&&se(v,et,At,Ut)):e.texImage2D(s.TEXTURE_2D,0,Nt,et.width,et.height,0,At,Ut,et.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){F&&pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,kt,Nt,Wt[0].width,Wt[0].height,et.depth);for(let vt=0,ht=Wt.length;vt<ht;vt++)if(Et=Wt[vt],v.format!==Ti)if(At!==null)if(F){if(gt)if(v.layerUpdates.size>0){let zt=Qc(Et.width,Et.height,v.format,v.type);for(let jt of v.layerUpdates){let Ee=Et.data.subarray(jt*zt/Et.data.BYTES_PER_ELEMENT,(jt+1)*zt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,vt,0,0,jt,Et.width,Et.height,1,At,Ee)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,vt,0,0,0,Et.width,Et.height,et.depth,At,Et.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,vt,Nt,Et.width,Et.height,et.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?gt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,vt,0,0,0,Et.width,Et.height,et.depth,At,Ut,Et.data):e.texImage3D(s.TEXTURE_2D_ARRAY,vt,Nt,Et.width,Et.height,et.depth,0,At,Ut,Et.data)}else{F&&pt&&e.texStorage2D(s.TEXTURE_2D,kt,Nt,Wt[0].width,Wt[0].height);for(let vt=0,ht=Wt.length;vt<ht;vt++)Et=Wt[vt],v.format!==Ti?At!==null?F?gt&&e.compressedTexSubImage2D(s.TEXTURE_2D,vt,0,0,Et.width,Et.height,At,Et.data):e.compressedTexImage2D(s.TEXTURE_2D,vt,Nt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?gt&&e.texSubImage2D(s.TEXTURE_2D,vt,0,0,Et.width,Et.height,At,Ut,Et.data):e.texImage2D(s.TEXTURE_2D,vt,Nt,Et.width,Et.height,0,At,Ut,Et.data)}else if(v.isDataArrayTexture)if(F){if(pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,kt,Nt,et.width,et.height,et.depth),gt)if(v.layerUpdates.size>0){let vt=Qc(et.width,et.height,v.format,v.type);for(let ht of v.layerUpdates){let zt=et.data.subarray(ht*vt/et.data.BYTES_PER_ELEMENT,(ht+1)*vt/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ht,et.width,et.height,1,At,Ut,zt)}v.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,At,Ut,et.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Nt,et.width,et.height,et.depth,0,At,Ut,et.data);else if(v.isData3DTexture)F?(pt&&e.texStorage3D(s.TEXTURE_3D,kt,Nt,et.width,et.height,et.depth),gt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,At,Ut,et.data)):e.texImage3D(s.TEXTURE_3D,0,Nt,et.width,et.height,et.depth,0,At,Ut,et.data);else if(v.isFramebufferTexture){if(pt)if(F)e.texStorage2D(s.TEXTURE_2D,kt,Nt,et.width,et.height);else{let vt=et.width,ht=et.height;for(let zt=0;zt<kt;zt++)e.texImage2D(s.TEXTURE_2D,zt,Nt,vt,ht,0,At,Ut,null),vt>>=1,ht>>=1}}else if(Wt.length>0){if(F&&pt){let vt=ct(Wt[0]);e.texStorage2D(s.TEXTURE_2D,kt,Nt,vt.width,vt.height)}for(let vt=0,ht=Wt.length;vt<ht;vt++)Et=Wt[vt],F?gt&&e.texSubImage2D(s.TEXTURE_2D,vt,0,0,At,Ut,Et):e.texImage2D(s.TEXTURE_2D,vt,Nt,At,Ut,Et);v.generateMipmaps=!1}else if(F){if(pt){let vt=ct(et);e.texStorage2D(s.TEXTURE_2D,kt,Nt,vt.width,vt.height)}gt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,At,Ut,et)}else e.texImage2D(s.TEXTURE_2D,0,Nt,At,Ut,et);g(v)&&p(O),at.__version=q.version,v.onUpdate&&v.onUpdate(v)}y.__version=v.version}function ft(y,v,L){if(v.image.length!==6)return;let O=le(y,v),tt=v.source;e.bindTexture(s.TEXTURE_CUBE_MAP,y.__webglTexture,s.TEXTURE0+L);let q=i.get(tt);if(tt.version!==q.__version||O===!0){e.activeTexture(s.TEXTURE0+L);let at=he.getPrimaries(he.workingColorSpace),ot=v.colorSpace===In?null:he.getPrimaries(v.colorSpace),yt=v.colorSpace===In||at===ot?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let it=v.isCompressedTexture||v.image[0].isCompressedTexture,et=v.image[0]&&v.image[0].isDataTexture,At=[];for(let ht=0;ht<6;ht++)!it&&!et?At[ht]=x(v.image[ht],!0,n.maxCubemapSize):At[ht]=et?v.image[ht].image:v.image[ht],At[ht]=H(v,At[ht]);let Ut=At[0],Nt=r.convert(v.format,v.colorSpace),Et=r.convert(v.type),Wt=M(v.internalFormat,Nt,Et,v.colorSpace),F=v.isVideoTexture!==!0,pt=q.__version===void 0||O===!0,gt=tt.dataReady,kt=I(v,Ut);Ht(s.TEXTURE_CUBE_MAP,v);let vt;if(it){F&&pt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,kt,Wt,Ut.width,Ut.height);for(let ht=0;ht<6;ht++){vt=At[ht].mipmaps;for(let zt=0;zt<vt.length;zt++){let jt=vt[zt];v.format!==Ti?Nt!==null?F?gt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,zt,0,0,jt.width,jt.height,Nt,jt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,zt,Wt,jt.width,jt.height,0,jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,zt,0,0,jt.width,jt.height,Nt,Et,jt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,zt,Wt,jt.width,jt.height,0,Nt,Et,jt.data)}}}else{if(vt=v.mipmaps,F&&pt){vt.length>0&&kt++;let ht=ct(At[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,kt,Wt,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(et){F?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,At[ht].width,At[ht].height,Nt,Et,At[ht].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Wt,At[ht].width,At[ht].height,0,Nt,Et,At[ht].data);for(let zt=0;zt<vt.length;zt++){let Ee=vt[zt].image[ht].image;F?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,zt+1,0,0,Ee.width,Ee.height,Nt,Et,Ee.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,zt+1,Wt,Ee.width,Ee.height,0,Nt,Et,Ee.data)}}else{F?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Nt,Et,At[ht]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Wt,Nt,Et,At[ht]);for(let zt=0;zt<vt.length;zt++){let jt=vt[zt];F?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,zt+1,0,0,Nt,Et,jt.image[ht]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,zt+1,Wt,Nt,Et,jt.image[ht])}}}g(v)&&p(s.TEXTURE_CUBE_MAP),q.__version=tt.version,v.onUpdate&&v.onUpdate(v)}y.__version=v.version}function T(y,v,L,O,tt,q){let at=r.convert(L.format,L.colorSpace),ot=r.convert(L.type),yt=M(L.internalFormat,at,ot,L.colorSpace),it=i.get(v),et=i.get(L);if(et.__renderTarget=v,!it.__hasExternalTextures){let At=Math.max(1,v.width>>q),Ut=Math.max(1,v.height>>q);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,q,yt,At,Ut,v.depth,0,at,ot,null):e.texImage2D(tt,q,yt,At,Ut,0,at,ot,null)}e.bindFramebuffer(s.FRAMEBUFFER,y),B(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,O,tt,et.__webglTexture,0,D(v)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,O,tt,et.__webglTexture,q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function j(y,v,L){if(s.bindRenderbuffer(s.RENDERBUFFER,y),v.depthBuffer){let O=v.depthTexture,tt=O&&O.isDepthTexture?O.type:null,q=_(v.stencilBuffer,tt),at=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=D(v);B(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ot,q,v.width,v.height):L?s.renderbufferStorageMultisample(s.RENDERBUFFER,ot,q,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,q,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,y)}else{let O=v.textures;for(let tt=0;tt<O.length;tt++){let q=O[tt],at=r.convert(q.format,q.colorSpace),ot=r.convert(q.type),yt=M(q.internalFormat,at,ot,q.colorSpace),it=D(v);L&&B(v)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,it,yt,v.width,v.height):B(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,it,yt,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,yt,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function J(y,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,y),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let O=i.get(v.depthTexture);O.__renderTarget=v,(!O.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Q(v.depthTexture,0);let tt=O.__webglTexture,q=D(v);if(v.depthTexture.format===Ks)B(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0);else if(v.depthTexture.format===cr)B(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function rt(y){let v=i.get(y),L=y.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==y.depthTexture){let O=y.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),O){let tt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,O.removeEventListener("dispose",tt)};O.addEventListener("dispose",tt),v.__depthDisposeCallback=tt}v.__boundDepthTexture=O}if(y.depthTexture&&!v.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");let O=y.texture.mipmaps;O&&O.length>0?J(v.__webglFramebuffer[0],y):J(v.__webglFramebuffer,y)}else if(L){v.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[O]),v.__webglDepthbuffer[O]===void 0)v.__webglDepthbuffer[O]=s.createRenderbuffer(),j(v.__webglDepthbuffer[O],y,!1);else{let tt=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=v.__webglDepthbuffer[O];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,q)}}else{let O=y.texture.mipmaps;if(O&&O.length>0?e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),j(v.__webglDepthbuffer,y,!1);else{let tt=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,q)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function st(y,v,L){let O=i.get(y);v!==void 0&&T(O.__webglFramebuffer,y,y.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),L!==void 0&&rt(y)}function w(y){let v=y.texture,L=i.get(y),O=i.get(v);y.addEventListener("dispose",P);let tt=y.textures,q=y.isWebGLCubeRenderTarget===!0,at=tt.length>1;if(at||(O.__webglTexture===void 0&&(O.__webglTexture=s.createTexture()),O.__version=v.version,a.memory.textures++),q){L.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(v.mipmaps&&v.mipmaps.length>0){L.__webglFramebuffer[ot]=[];for(let yt=0;yt<v.mipmaps.length;yt++)L.__webglFramebuffer[ot][yt]=s.createFramebuffer()}else L.__webglFramebuffer[ot]=s.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){L.__webglFramebuffer=[];for(let ot=0;ot<v.mipmaps.length;ot++)L.__webglFramebuffer[ot]=s.createFramebuffer()}else L.__webglFramebuffer=s.createFramebuffer();if(at)for(let ot=0,yt=tt.length;ot<yt;ot++){let it=i.get(tt[ot]);it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture(),a.memory.textures++)}if(y.samples>0&&B(y)===!1){L.__webglMultisampledFramebuffer=s.createFramebuffer(),L.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let ot=0;ot<tt.length;ot++){let yt=tt[ot];L.__webglColorRenderbuffer[ot]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,L.__webglColorRenderbuffer[ot]);let it=r.convert(yt.format,yt.colorSpace),et=r.convert(yt.type),At=M(yt.internalFormat,it,et,yt.colorSpace,y.isXRRenderTarget===!0),Ut=D(y);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ut,At,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,L.__webglColorRenderbuffer[ot])}s.bindRenderbuffer(s.RENDERBUFFER,null),y.depthBuffer&&(L.__webglDepthRenderbuffer=s.createRenderbuffer(),j(L.__webglDepthRenderbuffer,y,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture),Ht(s.TEXTURE_CUBE_MAP,v);for(let ot=0;ot<6;ot++)if(v.mipmaps&&v.mipmaps.length>0)for(let yt=0;yt<v.mipmaps.length;yt++)T(L.__webglFramebuffer[ot][yt],y,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,yt);else T(L.__webglFramebuffer[ot],y,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);g(v)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(at){for(let ot=0,yt=tt.length;ot<yt;ot++){let it=tt[ot],et=i.get(it),At=s.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(At=y.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(At,et.__webglTexture),Ht(At,it),T(L.__webglFramebuffer,y,it,s.COLOR_ATTACHMENT0+ot,At,0),g(it)&&p(At)}e.unbindTexture()}else{let ot=s.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(ot=y.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ot,O.__webglTexture),Ht(ot,v),v.mipmaps&&v.mipmaps.length>0)for(let yt=0;yt<v.mipmaps.length;yt++)T(L.__webglFramebuffer[yt],y,v,s.COLOR_ATTACHMENT0,ot,yt);else T(L.__webglFramebuffer,y,v,s.COLOR_ATTACHMENT0,ot,0);g(v)&&p(ot),e.unbindTexture()}y.depthBuffer&&rt(y)}function xt(y){let v=y.textures;for(let L=0,O=v.length;L<O;L++){let tt=v[L];if(g(tt)){let q=E(y),at=i.get(tt).__webglTexture;e.bindTexture(q,at),p(q),e.unbindTexture()}}}let wt=[],mt=[];function lt(y){if(y.samples>0){if(B(y)===!1){let v=y.textures,L=y.width,O=y.height,tt=s.COLOR_BUFFER_BIT,q=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=i.get(y),ot=v.length>1;if(ot)for(let it=0;it<v.length;it++)e.bindFramebuffer(s.FRAMEBUFFER,at.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+it,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,at.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+it,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer);let yt=y.texture.mipmaps;yt&&yt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,at.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let it=0;it<v.length;it++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),ot){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,at.__webglColorRenderbuffer[it]);let et=i.get(v[it]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,et,0)}s.blitFramebuffer(0,0,L,O,0,0,L,O,tt,s.NEAREST),l===!0&&(wt.length=0,mt.length=0,wt.push(s.COLOR_ATTACHMENT0+it),y.depthBuffer&&y.resolveDepthBuffer===!1&&(wt.push(q),mt.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,mt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,wt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ot)for(let it=0;it<v.length;it++){e.bindFramebuffer(s.FRAMEBUFFER,at.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+it,s.RENDERBUFFER,at.__webglColorRenderbuffer[it]);let et=i.get(v[it]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,at.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+it,s.TEXTURE_2D,et,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&l){let v=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function D(y){return Math.min(n.maxSamples,y.samples)}function B(y){let v=i.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function X(y){let v=a.render.frame;d.get(y)!==v&&(d.set(y,v),y.update())}function H(y,v){let L=y.colorSpace,O=y.format,tt=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||L!==xs&&L!==In&&(he.getTransfer(L)===ye?(O!==Ti||tt!==zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),v}function ct(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(h.width=y.naturalWidth||y.width,h.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(h.width=y.displayWidth,h.height=y.displayHeight):(h.width=y.width,h.height=y.height),h}this.allocateTextureUnit=z,this.resetTextureUnits=U,this.setTexture2D=Q,this.setTexture2DArray=Z,this.setTexture3D=ut,this.setTextureCube=Y,this.rebindTextures=st,this.setupRenderTarget=w,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=T,this.useMultisampledRTT=B}function Lx(s,t){function e(i,n=In){let r,a=he.getTransfer(n);if(i===zi)return s.UNSIGNED_BYTE;if(i===Oo)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Bo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===zc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Vc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Oc)return s.BYTE;if(i===Bc)return s.SHORT;if(i===or)return s.UNSIGNED_SHORT;if(i===ko)return s.INT;if(i===$i)return s.UNSIGNED_INT;if(i===Ki)return s.FLOAT;if(i===Yn)return s.HALF_FLOAT;if(i===Hc)return s.ALPHA;if(i===Gc)return s.RGB;if(i===Ti)return s.RGBA;if(i===Ks)return s.DEPTH_COMPONENT;if(i===cr)return s.DEPTH_STENCIL;if(i===zo)return s.RED;if(i===Vo)return s.RED_INTEGER;if(i===Wc)return s.RG;if(i===Ho)return s.RG_INTEGER;if(i===Go)return s.RGBA_INTEGER;if(i===fa||i===pa||i===ma||i===ga)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wo||i===Xo||i===qo||i===Yo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Zo||i===Jo||i===$o)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Zo||i===Jo)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===$o)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ko||i===jo||i===Qo||i===tl||i===el||i===il||i===nl||i===sl||i===rl||i===al||i===ol||i===ll||i===cl||i===hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ko)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===el)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===il)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===al)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ol)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ll)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ul||i===dl||i===fl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ul)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pl||i===ml||i===gl||i===xl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===pl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===gl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===lr?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var Ux=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new aa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new We({vertexShader:Ux,fragmentShader:Fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ue(new hn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fh=class extends Tn{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,h=null,d=null,u=null,c=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new dh,p={},E=e.getContextAttributes(),M=null,_=null,I=[],R=[],P=new ue,N=null,A=new ui;A.viewport=new be;let S=new ui;S.viewport=new be;let C=[A,S],U=new Ao,z=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let ft=I[nt];return ft===void 0&&(ft=new sr,I[nt]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(nt){let ft=I[nt];return ft===void 0&&(ft=new sr,I[nt]=ft),ft.getGripSpace()},this.getHand=function(nt){let ft=I[nt];return ft===void 0&&(ft=new sr,I[nt]=ft),ft.getHandSpace()};function Q(nt){let ft=R.indexOf(nt.inputSource);if(ft===-1)return;let T=I[ft];T!==void 0&&(T.update(nt.inputSource,nt.frame,h||a),T.dispatchEvent({type:nt.type,data:nt.inputSource}))}function Z(){n.removeEventListener("select",Q),n.removeEventListener("selectstart",Q),n.removeEventListener("selectend",Q),n.removeEventListener("squeeze",Q),n.removeEventListener("squeezestart",Q),n.removeEventListener("squeezeend",Q),n.removeEventListener("end",Z),n.removeEventListener("inputsourceschange",ut);for(let nt=0;nt<I.length;nt++){let ft=R[nt];ft!==null&&(R[nt]=null,I[nt].disconnect(ft))}z=null,W=null,g.reset();for(let nt in p)delete p[nt];t.setRenderTarget(M),f=null,c=null,u=null,n=null,_=null,se.stop(),i.isPresenting=!1,t.setPixelRatio(N),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(nt){h=nt},this.getBaseLayer=function(){return c!==null?c:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(nt){if(n=nt,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",Q),n.addEventListener("selectstart",Q),n.addEventListener("selectend",Q),n.addEventListener("squeeze",Q),n.addEventListener("squeezestart",Q),n.addEventListener("squeezeend",Q),n.addEventListener("end",Z),n.addEventListener("inputsourceschange",ut),E.xrCompatible!==!0&&await e.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(P),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let T=null,j=null,J=null;E.depth&&(J=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,T=E.stencil?cr:Ks,j=E.stencil?lr:$i);let rt={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:r};u=this.getBinding(),c=u.createProjectionLayer(rt),n.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),_=new Di(c.textureWidth,c.textureHeight,{format:Ti,type:zi,depthTexture:new Wn(c.textureWidth,c.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,T),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}else{let T={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,T),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Di(f.framebufferWidth,f.framebufferHeight,{format:Ti,type:zi,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await n.requestReferenceSpace(o),se.setContext(n),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ut(nt){for(let ft=0;ft<nt.removed.length;ft++){let T=nt.removed[ft],j=R.indexOf(T);j>=0&&(R[j]=null,I[j].disconnect(T))}for(let ft=0;ft<nt.added.length;ft++){let T=nt.added[ft],j=R.indexOf(T);if(j===-1){for(let rt=0;rt<I.length;rt++)if(rt>=R.length){R.push(T),j=rt;break}else if(R[rt]===null){R[rt]=T,j=rt;break}if(j===-1)break}let J=I[j];J&&J.connect(T)}}let Y=new k,Mt=new k;function Tt(nt,ft,T){Y.setFromMatrixPosition(ft.matrixWorld),Mt.setFromMatrixPosition(T.matrixWorld);let j=Y.distanceTo(Mt),J=ft.projectionMatrix.elements,rt=T.projectionMatrix.elements,st=J[14]/(J[10]-1),w=J[14]/(J[10]+1),xt=(J[9]+1)/J[5],wt=(J[9]-1)/J[5],mt=(J[8]-1)/J[0],lt=(rt[8]+1)/rt[0],D=st*mt,B=st*lt,X=j/(-mt+lt),H=X*-mt;if(ft.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(H),nt.translateZ(X),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),J[10]===-1)nt.projectionMatrix.copy(ft.projectionMatrix),nt.projectionMatrixInverse.copy(ft.projectionMatrixInverse);else{let ct=st+X,y=w+X,v=D-H,L=B+(j-H),O=xt*w/y*ct,tt=wt*w/y*ct;nt.projectionMatrix.makePerspective(v,L,O,tt,ct,y),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function Pt(nt,ft){ft===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(ft.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(n===null)return;let ft=nt.near,T=nt.far;g.texture!==null&&(g.depthNear>0&&(ft=g.depthNear),g.depthFar>0&&(T=g.depthFar)),U.near=S.near=A.near=ft,U.far=S.far=A.far=T,(z!==U.near||W!==U.far)&&(n.updateRenderState({depthNear:U.near,depthFar:U.far}),z=U.near,W=U.far),U.layers.mask=nt.layers.mask|6,A.layers.mask=U.layers.mask&3,S.layers.mask=U.layers.mask&5;let j=nt.parent,J=U.cameras;Pt(U,j);for(let rt=0;rt<J.length;rt++)Pt(J[rt],j);J.length===2?Tt(U,A,S):U.projectionMatrix.copy(A.projectionMatrix),Ht(nt,U,j)};function Ht(nt,ft,T){T===null?nt.matrix.copy(ft.matrixWorld):(nt.matrix.copy(T.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(ft.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(ft.projectionMatrix),nt.projectionMatrixInverse.copy(ft.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=js*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(c===null&&f===null))return l},this.setFoveation=function(nt){l=nt,c!==null&&(c.fixedFoveation=nt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=nt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(nt){return p[nt]};let le=null;function Me(nt,ft){if(d=ft.getViewerPose(h||a),m=ft,d!==null){let T=d.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let j=!1;T.length!==U.cameras.length&&(U.cameras.length=0,j=!0);for(let w=0;w<T.length;w++){let xt=T[w],wt=null;if(f!==null)wt=f.getViewport(xt);else{let lt=u.getViewSubImage(c,xt);wt=lt.viewport,w===0&&(t.setRenderTargetTextures(_,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(_))}let mt=C[w];mt===void 0&&(mt=new ui,mt.layers.enable(w),mt.viewport=new be,C[w]=mt),mt.matrix.fromArray(xt.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(xt.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(wt.x,wt.y,wt.width,wt.height),w===0&&(U.matrix.copy(mt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),j===!0&&U.cameras.push(mt)}let J=n.enabledFeatures;if(J&&J.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let w=u.getDepthInformation(T[0]);w&&w.isValid&&w.texture&&g.init(w,n.renderState)}if(J&&J.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let w=0;w<T.length;w++){let xt=T[w].camera;if(xt){let wt=p[xt];wt||(wt=new aa,p[xt]=wt);let mt=u.getCameraImage(xt);wt.sourceTexture=mt}}}}for(let T=0;T<I.length;T++){let j=R[T],J=I[T];j!==null&&J!==void 0&&J.update(j,ft,h||a)}le&&le(nt,ft),ft.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ft}),m=null}let se=new tf;se.setAnimationLoop(Me),this.setAnimationLoop=function(nt){le=nt},this.dispose=function(){}}},As=new wi,Nx=new Ce;function kx(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,$c(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function n(g,p,E,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),d(g,p)):p.isMeshStandardMaterial?(r(g,p),c(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,E,M):p.isSpriteMaterial?h(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===yi&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===yi&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let E=t.get(p),M=E.envMap,_=E.envMapRotation;M&&(g.envMap.value=M,As.copy(_),As.x*=-1,As.y*=-1,As.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),g.envMapRotation.value.setFromMatrix4(Nx.makeRotationFromEuler(As)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,E,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*E,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function c(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,E){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yi&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let E=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Ox(s,t,e,i){let n={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,M){let _=M.program;i.uniformBlockBinding(E,_)}function h(E,M){let _=n[E.id];_===void 0&&(m(E),_=d(E),n[E.id]=_,E.addEventListener("dispose",g));let I=M.program;i.updateUBOMapping(E,I);let R=t.render.frame;r[E.id]!==R&&(c(E),r[E.id]=R)}function d(E){let M=u();E.__bindingPointIndex=M;let _=s.createBuffer(),I=E.__size,R=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,I,R),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,_),_}function u(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(E){let M=n[E.id],_=E.uniforms,I=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let R=0,P=_.length;R<P;R++){let N=Array.isArray(_[R])?_[R]:[_[R]];for(let A=0,S=N.length;A<S;A++){let C=N[A];if(f(C,R,A,I)===!0){let U=C.__offset,z=Array.isArray(C.value)?C.value:[C.value],W=0;for(let Q=0;Q<z.length;Q++){let Z=z[Q],ut=x(Z);typeof Z=="number"||typeof Z=="boolean"?(C.__data[0]=Z,s.bufferSubData(s.UNIFORM_BUFFER,U+W,C.__data)):Z.isMatrix3?(C.__data[0]=Z.elements[0],C.__data[1]=Z.elements[1],C.__data[2]=Z.elements[2],C.__data[3]=0,C.__data[4]=Z.elements[3],C.__data[5]=Z.elements[4],C.__data[6]=Z.elements[5],C.__data[7]=0,C.__data[8]=Z.elements[6],C.__data[9]=Z.elements[7],C.__data[10]=Z.elements[8],C.__data[11]=0):(Z.toArray(C.__data,W),W+=ut.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(E,M,_,I){let R=E.value,P=M+"_"+_;if(I[P]===void 0)return typeof R=="number"||typeof R=="boolean"?I[P]=R:I[P]=R.clone(),!0;{let N=I[P];if(typeof R=="number"||typeof R=="boolean"){if(N!==R)return I[P]=R,!0}else if(N.equals(R)===!1)return N.copy(R),!0}return!1}function m(E){let M=E.uniforms,_=0,I=16;for(let P=0,N=M.length;P<N;P++){let A=Array.isArray(M[P])?M[P]:[M[P]];for(let S=0,C=A.length;S<C;S++){let U=A[S],z=Array.isArray(U.value)?U.value:[U.value];for(let W=0,Q=z.length;W<Q;W++){let Z=z[W],ut=x(Z),Y=_%I,Mt=Y%ut.boundary,Tt=Y+Mt;_+=Mt,Tt!==0&&I-Tt<ut.storage&&(_+=I-Tt),U.__data=new Float32Array(ut.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=ut.storage}}}let R=_%I;return R>0&&(_+=I-R),E.__size=_,E.__cache={},this}function x(E){let M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=48,M.storage=48):E.isMatrix4?(M.boundary=64,M.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),M}function g(E){let M=E.target;M.removeEventListener("dispose",g);let _=a.indexOf(M.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(n[M.id]),delete n[M.id],delete r[M.id]}function p(){for(let E in n)s.deleteBuffer(n[E]);a=[],n={},r={}}return{bind:l,update:h,dispose:p}}var Ml=class{constructor(t={}){let{canvas:e=Ad(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:c=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,E=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,I=!1;this._outputColorSpace=Pi;let R=0,P=0,N=null,A=-1,S=null,C=new be,U=new be,z=null,W=new ge(0),Q=0,Z=e.width,ut=e.height,Y=1,Mt=null,Tt=null,Pt=new be(0,0,Z,ut),Ht=new be(0,0,Z,ut),le=!1,Me=new ys,se=!1,nt=!1,ft=new Ce,T=new k,j=new be,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function st(){return N===null?Y:1}let w=i;function xt(b,V){return e.getContext(b,V)}try{let b={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),w===null){let V="webgl2";if(w=xt(V,b),w===null)throw xt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let wt,mt,lt,D,B,X,H,ct,y,v,L,O,tt,q,at,ot,yt,it,et,At,Ut,Nt,Et,Wt;function F(){wt=new ig(w),wt.init(),Nt=new Lx(w,wt),mt=new J1(w,wt,t,Nt),lt=new Px(w,wt),mt.reversedDepthBuffer&&c&&lt.buffers.depth.setReversed(!0),D=new rg(w),B=new vx,X=new Dx(w,wt,lt,B,mt,Nt,D),H=new K1(_),ct=new eg(_),y=new um(w),Et=new Y1(w,y),v=new ng(w,y,D,Et),L=new og(w,v,y,D),et=new ag(w,mt,X),ot=new $1(B),O=new xx(_,H,ct,wt,mt,Et,ot),tt=new kx(_,B),q=new _x,at=new Ax(wt),it=new q1(_,H,ct,lt,L,f,l),yt=new Rx(_,L,mt),Wt=new Ox(w,D,mt,lt),At=new Z1(w,wt,D),Ut=new sg(w,wt,D),D.programs=O.programs,_.capabilities=mt,_.extensions=wt,_.properties=B,_.renderLists=q,_.shadowMap=yt,_.state=lt,_.info=D}F();let pt=new fh(_,w);this.xr=pt,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let b=wt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=wt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(b){b!==void 0&&(Y=b,this.setSize(Z,ut,!1))},this.getSize=function(b){return b.set(Z,ut)},this.setSize=function(b,V,$=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=b,ut=V,e.width=Math.floor(b*Y),e.height=Math.floor(V*Y),$===!0&&(e.style.width=b+"px",e.style.height=V+"px"),this.setViewport(0,0,b,V)},this.getDrawingBufferSize=function(b){return b.set(Z*Y,ut*Y).floor()},this.setDrawingBufferSize=function(b,V,$){Z=b,ut=V,Y=$,e.width=Math.floor(b*$),e.height=Math.floor(V*$),this.setViewport(0,0,b,V)},this.getCurrentViewport=function(b){return b.copy(C)},this.getViewport=function(b){return b.copy(Pt)},this.setViewport=function(b,V,$,K){b.isVector4?Pt.set(b.x,b.y,b.z,b.w):Pt.set(b,V,$,K),lt.viewport(C.copy(Pt).multiplyScalar(Y).round())},this.getScissor=function(b){return b.copy(Ht)},this.setScissor=function(b,V,$,K){b.isVector4?Ht.set(b.x,b.y,b.z,b.w):Ht.set(b,V,$,K),lt.scissor(U.copy(Ht).multiplyScalar(Y).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(b){lt.setScissorTest(le=b)},this.setOpaqueSort=function(b){Mt=b},this.setTransparentSort=function(b){Tt=b},this.getClearColor=function(b){return b.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(b=!0,V=!0,$=!0){let K=0;if(b){let G=!1;if(N!==null){let bt=N.texture.format;G=bt===Go||bt===Ho||bt===Vo}if(G){let bt=N.texture.type,Dt=bt===zi||bt===$i||bt===or||bt===lr||bt===Oo||bt===Bo,Bt=it.getClearColor(),Ot=it.getClearAlpha(),Jt=Bt.r,$t=Bt.g,Xt=Bt.b;Dt?(m[0]=Jt,m[1]=$t,m[2]=Xt,m[3]=Ot,w.clearBufferuiv(w.COLOR,0,m)):(x[0]=Jt,x[1]=$t,x[2]=Xt,x[3]=Ot,w.clearBufferiv(w.COLOR,0,x))}else K|=w.COLOR_BUFFER_BIT}V&&(K|=w.DEPTH_BUFFER_BIT),$&&(K|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),it.dispose(),q.dispose(),at.dispose(),B.dispose(),H.dispose(),ct.dispose(),L.dispose(),Et.dispose(),Wt.dispose(),O.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",nn),pt.removeEventListener("sessionend",jh),ls.stop()};function gt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function kt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let b=D.autoReset,V=yt.enabled,$=yt.autoUpdate,K=yt.needsUpdate,G=yt.type;F(),D.autoReset=b,yt.enabled=V,yt.autoUpdate=$,yt.needsUpdate=K,yt.type=G}function vt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ht(b){let V=b.target;V.removeEventListener("dispose",ht),zt(V)}function zt(b){jt(b),B.remove(b)}function jt(b){let V=B.get(b).programs;V!==void 0&&(V.forEach(function($){O.releaseProgram($)}),b.isShaderMaterial&&O.releaseShaderCache(b))}this.renderBufferDirect=function(b,V,$,K,G,bt){V===null&&(V=J);let Dt=G.isMesh&&G.matrixWorld.determinant()<0,Bt=op(b,V,$,K,G);lt.setMaterial(K,Dt);let Ot=$.index,Jt=1;if(K.wireframe===!0){if(Ot=v.getWireframeAttribute($),Ot===void 0)return;Jt=2}let $t=$.drawRange,Xt=$.attributes.position,re=$t.start*Jt,_e=($t.start+$t.count)*Jt;bt!==null&&(re=Math.max(re,bt.start*Jt),_e=Math.min(_e,(bt.start+bt.count)*Jt)),Ot!==null?(re=Math.max(re,0),_e=Math.min(_e,Ot.count)):Xt!=null&&(re=Math.max(re,0),_e=Math.min(_e,Xt.count));let Ve=_e-re;if(Ve<0||Ve===1/0)return;Et.setup(G,K,Bt,$,Ot);let De,Se=At;if(Ot!==null&&(De=y.get(Ot),Se=Ut,Se.setIndex(De)),G.isMesh)K.wireframe===!0?(lt.setLineWidth(K.wireframeLinewidth*st()),Se.setMode(w.LINES)):Se.setMode(w.TRIANGLES);else if(G.isLine){let Yt=K.linewidth;Yt===void 0&&(Yt=1),lt.setLineWidth(Yt*st()),G.isLineSegments?Se.setMode(w.LINES):G.isLineLoop?Se.setMode(w.LINE_LOOP):Se.setMode(w.LINE_STRIP)}else G.isPoints?Se.setMode(w.POINTS):G.isSprite&&Se.setMode(w.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Qs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Se.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(wt.get("WEBGL_multi_draw"))Se.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Yt=G._multiDrawStarts,Ne=G._multiDrawCounts,me=G._multiDrawCount,Ei=Ot?y.get(Ot).bytesPerElement:1,Us=B.get(K).currentProgram.getUniforms();for(let Ci=0;Ci<me;Ci++)Us.setValue(w,"_gl_DrawID",Ci),Se.render(Yt[Ci]/Ei,Ne[Ci])}else if(G.isInstancedMesh)Se.renderInstances(re,Ve,G.count);else if($.isInstancedBufferGeometry){let Yt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ne=Math.min($.instanceCount,Yt);Se.renderInstances(re,Ve,Ne)}else Se.render(re,Ve)};function Ee(b,V,$){b.transparent===!0&&b.side===Ke&&b.forceSinglePass===!1?(b.side=yi,b.needsUpdate=!0,Ua(b,V,$),b.side=Sn,b.needsUpdate=!0,Ua(b,V,$),b.side=Ke):Ua(b,V,$)}this.compile=function(b,V,$=null){$===null&&($=b),p=at.get($),p.init(V),M.push(p),$.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),b!==$&&b.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();let K=new Set;return b.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let bt=G.material;if(bt)if(Array.isArray(bt))for(let Dt=0;Dt<bt.length;Dt++){let Bt=bt[Dt];Ee(Bt,$,G),K.add(Bt)}else Ee(bt,$,G),K.add(bt)}),p=M.pop(),K},this.compileAsync=function(b,V,$=null){let K=this.compile(b,V,$);return new Promise(G=>{function bt(){if(K.forEach(function(Dt){B.get(Dt).currentProgram.isReady()&&K.delete(Dt)}),K.size===0){G(b);return}setTimeout(bt,10)}wt.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let xe=null;function pn(b){xe&&xe(b)}function nn(){ls.stop()}function jh(){ls.start()}let ls=new tf;ls.setAnimationLoop(pn),typeof self<"u"&&ls.setContext(self),this.setAnimationLoop=function(b){xe=b,pt.setAnimationLoop(b),b===null?ls.stop():ls.start()},pt.addEventListener("sessionstart",nn),pt.addEventListener("sessionend",jh),this.render=function(b,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(V),V=pt.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,V,N),p=at.get(b,M.length),p.init(V),M.push(p),ft.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Me.setFromProjectionMatrix(ft,Zi,V.reversedDepth),nt=this.localClippingEnabled,se=ot.init(this.clippingPlanes,nt),g=q.get(b,E.length),g.init(),E.push(g),pt.enabled===!0&&pt.isPresenting===!0){let bt=_.xr.getDepthSensingMesh();bt!==null&&Zl(bt,V,-1/0,_.sortObjects)}Zl(b,V,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Mt,Tt),rt=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,rt&&it.addToRenderList(g,b),this.info.render.frame++,se===!0&&ot.beginShadows();let $=p.state.shadowsArray;yt.render($,b,V),se===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=g.opaque,G=g.transmissive;if(p.setupLights(),V.isArrayCamera){let bt=V.cameras;if(G.length>0)for(let Dt=0,Bt=bt.length;Dt<Bt;Dt++){let Ot=bt[Dt];tu(K,G,b,Ot)}rt&&it.render(b);for(let Dt=0,Bt=bt.length;Dt<Bt;Dt++){let Ot=bt[Dt];Qh(g,b,Ot,Ot.viewport)}}else G.length>0&&tu(K,G,b,V),rt&&it.render(b),Qh(g,b,V);N!==null&&P===0&&(X.updateMultisampleRenderTarget(N),X.updateRenderTargetMipmap(N)),b.isScene===!0&&b.onAfterRender(_,b,V),Et.resetDefaultState(),A=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],se===!0&&ot.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function Zl(b,V,$,K){if(b.visible===!1)return;if(b.layers.test(V.layers)){if(b.isGroup)$=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(V);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Me.intersectsSprite(b)){K&&j.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ft);let Dt=L.update(b),Bt=b.material;Bt.visible&&g.push(b,Dt,Bt,$,j.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Me.intersectsObject(b))){let Dt=L.update(b),Bt=b.material;if(K&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),j.copy(b.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),j.copy(Dt.boundingSphere.center)),j.applyMatrix4(b.matrixWorld).applyMatrix4(ft)),Array.isArray(Bt)){let Ot=Dt.groups;for(let Jt=0,$t=Ot.length;Jt<$t;Jt++){let Xt=Ot[Jt],re=Bt[Xt.materialIndex];re&&re.visible&&g.push(b,Dt,re,$,j.z,Xt)}}else Bt.visible&&g.push(b,Dt,Bt,$,j.z,null)}}let bt=b.children;for(let Dt=0,Bt=bt.length;Dt<Bt;Dt++)Zl(bt[Dt],V,$,K)}function Qh(b,V,$,K){let G=b.opaque,bt=b.transmissive,Dt=b.transparent;p.setupLightsView($),se===!0&&ot.setGlobalState(_.clippingPlanes,$),K&&lt.viewport(C.copy(K)),G.length>0&&La(G,V,$),bt.length>0&&La(bt,V,$),Dt.length>0&&La(Dt,V,$),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function tu(b,V,$,K){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new Di(1,1,{generateMipmaps:!0,type:wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float")?Yn:zi,minFilter:Ji,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));let bt=p.state.transmissionRenderTarget[K.id],Dt=K.viewport||C;bt.setSize(Dt.z*_.transmissionResolutionScale,Dt.w*_.transmissionResolutionScale);let Bt=_.getRenderTarget(),Ot=_.getActiveCubeFace(),Jt=_.getActiveMipmapLevel();_.setRenderTarget(bt),_.getClearColor(W),Q=_.getClearAlpha(),Q<1&&_.setClearColor(16777215,.5),_.clear(),rt&&it.render($);let $t=_.toneMapping;_.toneMapping=Rn;let Xt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),se===!0&&ot.setGlobalState(_.clippingPlanes,K),La(b,$,K),X.updateMultisampleRenderTarget(bt),X.updateRenderTargetMipmap(bt),wt.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let _e=0,Ve=V.length;_e<Ve;_e++){let De=V[_e],Se=De.object,Yt=De.geometry,Ne=De.material,me=De.group;if(Ne.side===Ke&&Se.layers.test(K.layers)){let Ei=Ne.side;Ne.side=yi,Ne.needsUpdate=!0,eu(Se,$,K,Yt,Ne,me),Ne.side=Ei,Ne.needsUpdate=!0,re=!0}}re===!0&&(X.updateMultisampleRenderTarget(bt),X.updateRenderTargetMipmap(bt))}_.setRenderTarget(Bt,Ot,Jt),_.setClearColor(W,Q),Xt!==void 0&&(K.viewport=Xt),_.toneMapping=$t}function La(b,V,$){let K=V.isScene===!0?V.overrideMaterial:null;for(let G=0,bt=b.length;G<bt;G++){let Dt=b[G],Bt=Dt.object,Ot=Dt.geometry,Jt=Dt.group,$t=Dt.material;$t.allowOverride===!0&&K!==null&&($t=K),Bt.layers.test($.layers)&&eu(Bt,V,$,Ot,$t,Jt)}}function eu(b,V,$,K,G,bt){b.onBeforeRender(_,V,$,K,G,bt),b.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),G.onBeforeRender(_,V,$,K,b,bt),G.transparent===!0&&G.side===Ke&&G.forceSinglePass===!1?(G.side=yi,G.needsUpdate=!0,_.renderBufferDirect($,V,K,G,b,bt),G.side=Sn,G.needsUpdate=!0,_.renderBufferDirect($,V,K,G,b,bt),G.side=Ke):_.renderBufferDirect($,V,K,G,b,bt),b.onAfterRender(_,V,$,K,G,bt)}function Ua(b,V,$){V.isScene!==!0&&(V=J);let K=B.get(b),G=p.state.lights,bt=p.state.shadowsArray,Dt=G.state.version,Bt=O.getParameters(b,G.state,bt,V,$),Ot=O.getProgramCacheKey(Bt),Jt=K.programs;K.environment=b.isMeshStandardMaterial?V.environment:null,K.fog=V.fog,K.envMap=(b.isMeshStandardMaterial?ct:H).get(b.envMap||K.environment),K.envMapRotation=K.environment!==null&&b.envMap===null?V.environmentRotation:b.envMapRotation,Jt===void 0&&(b.addEventListener("dispose",ht),Jt=new Map,K.programs=Jt);let $t=Jt.get(Ot);if($t!==void 0){if(K.currentProgram===$t&&K.lightsStateVersion===Dt)return nu(b,Bt),$t}else Bt.uniforms=O.getUniforms(b),b.onBeforeCompile(Bt,_),$t=O.acquireProgram(Bt,Ot),Jt.set(Ot,$t),K.uniforms=Bt.uniforms;let Xt=K.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Xt.clippingPlanes=ot.uniform),nu(b,Bt),K.needsLights=cp(b),K.lightsStateVersion=Dt,K.needsLights&&(Xt.ambientLightColor.value=G.state.ambient,Xt.lightProbe.value=G.state.probe,Xt.directionalLights.value=G.state.directional,Xt.directionalLightShadows.value=G.state.directionalShadow,Xt.spotLights.value=G.state.spot,Xt.spotLightShadows.value=G.state.spotShadow,Xt.rectAreaLights.value=G.state.rectArea,Xt.ltc_1.value=G.state.rectAreaLTC1,Xt.ltc_2.value=G.state.rectAreaLTC2,Xt.pointLights.value=G.state.point,Xt.pointLightShadows.value=G.state.pointShadow,Xt.hemisphereLights.value=G.state.hemi,Xt.directionalShadowMap.value=G.state.directionalShadowMap,Xt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Xt.spotShadowMap.value=G.state.spotShadowMap,Xt.spotLightMatrix.value=G.state.spotLightMatrix,Xt.spotLightMap.value=G.state.spotLightMap,Xt.pointShadowMap.value=G.state.pointShadowMap,Xt.pointShadowMatrix.value=G.state.pointShadowMatrix),K.currentProgram=$t,K.uniformsList=null,$t}function iu(b){if(b.uniformsList===null){let V=b.currentProgram.getUniforms();b.uniformsList=pr.seqWithValue(V.seq,b.uniforms)}return b.uniformsList}function nu(b,V){let $=B.get(b);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function op(b,V,$,K,G){V.isScene!==!0&&(V=J),X.resetTextureUnits();let bt=V.fog,Dt=K.isMeshStandardMaterial?V.environment:null,Bt=N===null?_.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:xs,Ot=(K.isMeshStandardMaterial?ct:H).get(K.envMap||Dt),Jt=K.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,$t=!!$.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Xt=!!$.morphAttributes.position,re=!!$.morphAttributes.normal,_e=!!$.morphAttributes.color,Ve=Rn;K.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Ve=_.toneMapping);let De=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Se=De!==void 0?De.length:0,Yt=B.get(K),Ne=p.state.lights;if(se===!0&&(nt===!0||b!==S)){let xi=b===S&&K.id===A;ot.setState(K,b,xi)}let me=!1;K.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Ne.state.version||Yt.outputColorSpace!==Bt||G.isBatchedMesh&&Yt.batching===!1||!G.isBatchedMesh&&Yt.batching===!0||G.isBatchedMesh&&Yt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Yt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Yt.instancing===!1||!G.isInstancedMesh&&Yt.instancing===!0||G.isSkinnedMesh&&Yt.skinning===!1||!G.isSkinnedMesh&&Yt.skinning===!0||G.isInstancedMesh&&Yt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Yt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Yt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Yt.instancingMorph===!1&&G.morphTexture!==null||Yt.envMap!==Ot||K.fog===!0&&Yt.fog!==bt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==ot.numPlanes||Yt.numIntersection!==ot.numIntersection)||Yt.vertexAlphas!==Jt||Yt.vertexTangents!==$t||Yt.morphTargets!==Xt||Yt.morphNormals!==re||Yt.morphColors!==_e||Yt.toneMapping!==Ve||Yt.morphTargetsCount!==Se)&&(me=!0):(me=!0,Yt.__version=K.version);let Ei=Yt.currentProgram;me===!0&&(Ei=Ua(K,V,G));let Us=!1,Ci=!1,Ur=!1,ke=Ei.getUniforms(),Fi=Yt.uniforms;if(lt.useProgram(Ei.program)&&(Us=!0,Ci=!0,Ur=!0),K.id!==A&&(A=K.id,Ci=!0),Us||S!==b){lt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ke.setValue(w,"projectionMatrix",b.projectionMatrix),ke.setValue(w,"viewMatrix",b.matrixWorldInverse);let Mi=ke.map.cameraPosition;Mi!==void 0&&Mi.setValue(w,T.setFromMatrixPosition(b.matrixWorld)),mt.logarithmicDepthBuffer&&ke.setValue(w,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&ke.setValue(w,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,Ci=!0,Ur=!0)}if(G.isSkinnedMesh){ke.setOptional(w,G,"bindMatrix"),ke.setOptional(w,G,"bindMatrixInverse");let xi=G.skeleton;xi&&(xi.boneTexture===null&&xi.computeBoneTexture(),ke.setValue(w,"boneTexture",xi.boneTexture,X))}G.isBatchedMesh&&(ke.setOptional(w,G,"batchingTexture"),ke.setValue(w,"batchingTexture",G._matricesTexture,X),ke.setOptional(w,G,"batchingIdTexture"),ke.setValue(w,"batchingIdTexture",G._indirectTexture,X),ke.setOptional(w,G,"batchingColorTexture"),G._colorsTexture!==null&&ke.setValue(w,"batchingColorTexture",G._colorsTexture,X));let Ni=$.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&et.update(G,$,Ei),(Ci||Yt.receiveShadow!==G.receiveShadow)&&(Yt.receiveShadow=G.receiveShadow,ke.setValue(w,"receiveShadow",G.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Fi.envMap.value=Ot,Fi.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&V.environment!==null&&(Fi.envMapIntensity.value=V.environmentIntensity),Ci&&(ke.setValue(w,"toneMappingExposure",_.toneMappingExposure),Yt.needsLights&&lp(Fi,Ur),bt&&K.fog===!0&&tt.refreshFogUniforms(Fi,bt),tt.refreshMaterialUniforms(Fi,K,Y,ut,p.state.transmissionRenderTarget[b.id]),pr.upload(w,iu(Yt),Fi,X)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(pr.upload(w,iu(Yt),Fi,X),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&ke.setValue(w,"center",G.center),ke.setValue(w,"modelViewMatrix",G.modelViewMatrix),ke.setValue(w,"normalMatrix",G.normalMatrix),ke.setValue(w,"modelMatrix",G.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let xi=K.uniformsGroups;for(let Mi=0,Jl=xi.length;Mi<Jl;Mi++){let cs=xi[Mi];Wt.update(cs,Ei),Wt.bind(cs,Ei)}}return Ei}function lp(b,V){b.ambientLightColor.needsUpdate=V,b.lightProbe.needsUpdate=V,b.directionalLights.needsUpdate=V,b.directionalLightShadows.needsUpdate=V,b.pointLights.needsUpdate=V,b.pointLightShadows.needsUpdate=V,b.spotLights.needsUpdate=V,b.spotLightShadows.needsUpdate=V,b.rectAreaLights.needsUpdate=V,b.hemisphereLights.needsUpdate=V}function cp(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(b,V,$){let K=B.get(b);K.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),B.get(b.texture).__webglTexture=V,B.get(b.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:$,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,V){let $=B.get(b);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0};let hp=w.createFramebuffer();this.setRenderTarget=function(b,V=0,$=0){N=b,R=V,P=$;let K=!0,G=null,bt=!1,Dt=!1;if(b){let Ot=B.get(b);if(Ot.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(w.FRAMEBUFFER,null),K=!1;else if(Ot.__webglFramebuffer===void 0)X.setupRenderTarget(b);else if(Ot.__hasExternalTextures)X.rebindTextures(b,B.get(b.texture).__webglTexture,B.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Xt=b.depthTexture;if(Ot.__boundDepthTexture!==Xt){if(Xt!==null&&B.has(Xt)&&(b.width!==Xt.image.width||b.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(b)}}let Jt=b.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Dt=!0);let $t=B.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray($t[V])?G=$t[V][$]:G=$t[V],bt=!0):b.samples>0&&X.useMultisampledRTT(b)===!1?G=B.get(b).__webglMultisampledFramebuffer:Array.isArray($t)?G=$t[$]:G=$t,C.copy(b.viewport),U.copy(b.scissor),z=b.scissorTest}else C.copy(Pt).multiplyScalar(Y).floor(),U.copy(Ht).multiplyScalar(Y).floor(),z=le;if($!==0&&(G=hp),lt.bindFramebuffer(w.FRAMEBUFFER,G)&&K&&lt.drawBuffers(b,G),lt.viewport(C),lt.scissor(U),lt.setScissorTest(z),bt){let Ot=B.get(b.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ot.__webglTexture,$)}else if(Dt){let Ot=V;for(let Jt=0;Jt<b.textures.length;Jt++){let $t=B.get(b.textures[Jt]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+Jt,$t.__webglTexture,$,Ot)}}else if(b!==null&&$!==0){let Ot=B.get(b.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Ot.__webglTexture,$)}A=-1},this.readRenderTargetPixels=function(b,V,$,K,G,bt,Dt,Bt=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=B.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ot=Ot[Dt]),Ot){lt.bindFramebuffer(w.FRAMEBUFFER,Ot);try{let Jt=b.textures[Bt],$t=Jt.format,Xt=Jt.type;if(!mt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!mt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=b.width-K&&$>=0&&$<=b.height-G&&(b.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Bt),w.readPixels(V,$,K,G,Nt.convert($t),Nt.convert(Xt),bt))}finally{let Jt=N!==null?B.get(N).__webglFramebuffer:null;lt.bindFramebuffer(w.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(b,V,$,K,G,bt,Dt,Bt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=B.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ot=Ot[Dt]),Ot)if(V>=0&&V<=b.width-K&&$>=0&&$<=b.height-G){lt.bindFramebuffer(w.FRAMEBUFFER,Ot);let Jt=b.textures[Bt],$t=Jt.format,Xt=Jt.type;if(!mt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!mt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let re=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,re),w.bufferData(w.PIXEL_PACK_BUFFER,bt.byteLength,w.STREAM_READ),b.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Bt),w.readPixels(V,$,K,G,Nt.convert($t),Nt.convert(Xt),0);let _e=N!==null?B.get(N).__webglFramebuffer:null;lt.bindFramebuffer(w.FRAMEBUFFER,_e);let Ve=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await Ed(w,Ve,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,re),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,bt),w.deleteBuffer(re),w.deleteSync(Ve),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,V=null,$=0){let K=Math.pow(2,-$),G=Math.floor(b.image.width*K),bt=Math.floor(b.image.height*K),Dt=V!==null?V.x:0,Bt=V!==null?V.y:0;X.setTexture2D(b,0),w.copyTexSubImage2D(w.TEXTURE_2D,$,0,0,Dt,Bt,G,bt),lt.unbindTexture()};let up=w.createFramebuffer(),dp=w.createFramebuffer();this.copyTextureToTexture=function(b,V,$=null,K=null,G=0,bt=null){bt===null&&(G!==0?(Qs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=G,G=0):bt=0);let Dt,Bt,Ot,Jt,$t,Xt,re,_e,Ve,De=b.isCompressedTexture?b.mipmaps[bt]:b.image;if($!==null)Dt=$.max.x-$.min.x,Bt=$.max.y-$.min.y,Ot=$.isBox3?$.max.z-$.min.z:1,Jt=$.min.x,$t=$.min.y,Xt=$.isBox3?$.min.z:0;else{let Ni=Math.pow(2,-G);Dt=Math.floor(De.width*Ni),Bt=Math.floor(De.height*Ni),b.isDataArrayTexture?Ot=De.depth:b.isData3DTexture?Ot=Math.floor(De.depth*Ni):Ot=1,Jt=0,$t=0,Xt=0}K!==null?(re=K.x,_e=K.y,Ve=K.z):(re=0,_e=0,Ve=0);let Se=Nt.convert(V.format),Yt=Nt.convert(V.type),Ne;V.isData3DTexture?(X.setTexture3D(V,0),Ne=w.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(X.setTexture2DArray(V,0),Ne=w.TEXTURE_2D_ARRAY):(X.setTexture2D(V,0),Ne=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,V.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,V.unpackAlignment);let me=w.getParameter(w.UNPACK_ROW_LENGTH),Ei=w.getParameter(w.UNPACK_IMAGE_HEIGHT),Us=w.getParameter(w.UNPACK_SKIP_PIXELS),Ci=w.getParameter(w.UNPACK_SKIP_ROWS),Ur=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,De.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,De.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Jt),w.pixelStorei(w.UNPACK_SKIP_ROWS,$t),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Xt);let ke=b.isDataArrayTexture||b.isData3DTexture,Fi=V.isDataArrayTexture||V.isData3DTexture;if(b.isDepthTexture){let Ni=B.get(b),xi=B.get(V),Mi=B.get(Ni.__renderTarget),Jl=B.get(xi.__renderTarget);lt.bindFramebuffer(w.READ_FRAMEBUFFER,Mi.__webglFramebuffer),lt.bindFramebuffer(w.DRAW_FRAMEBUFFER,Jl.__webglFramebuffer);for(let cs=0;cs<Ot;cs++)ke&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,B.get(b).__webglTexture,G,Xt+cs),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,B.get(V).__webglTexture,bt,Ve+cs)),w.blitFramebuffer(Jt,$t,Dt,Bt,re,_e,Dt,Bt,w.DEPTH_BUFFER_BIT,w.NEAREST);lt.bindFramebuffer(w.READ_FRAMEBUFFER,null),lt.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(G!==0||b.isRenderTargetTexture||B.has(b)){let Ni=B.get(b),xi=B.get(V);lt.bindFramebuffer(w.READ_FRAMEBUFFER,up),lt.bindFramebuffer(w.DRAW_FRAMEBUFFER,dp);for(let Mi=0;Mi<Ot;Mi++)ke?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ni.__webglTexture,G,Xt+Mi):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Ni.__webglTexture,G),Fi?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,xi.__webglTexture,bt,Ve+Mi):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,xi.__webglTexture,bt),G!==0?w.blitFramebuffer(Jt,$t,Dt,Bt,re,_e,Dt,Bt,w.COLOR_BUFFER_BIT,w.NEAREST):Fi?w.copyTexSubImage3D(Ne,bt,re,_e,Ve+Mi,Jt,$t,Dt,Bt):w.copyTexSubImage2D(Ne,bt,re,_e,Jt,$t,Dt,Bt);lt.bindFramebuffer(w.READ_FRAMEBUFFER,null),lt.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else Fi?b.isDataTexture||b.isData3DTexture?w.texSubImage3D(Ne,bt,re,_e,Ve,Dt,Bt,Ot,Se,Yt,De.data):V.isCompressedArrayTexture?w.compressedTexSubImage3D(Ne,bt,re,_e,Ve,Dt,Bt,Ot,Se,De.data):w.texSubImage3D(Ne,bt,re,_e,Ve,Dt,Bt,Ot,Se,Yt,De):b.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,bt,re,_e,Dt,Bt,Se,Yt,De.data):b.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,bt,re,_e,De.width,De.height,Se,De.data):w.texSubImage2D(w.TEXTURE_2D,bt,re,_e,Dt,Bt,Se,Yt,De);w.pixelStorei(w.UNPACK_ROW_LENGTH,me),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Ei),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Us),w.pixelStorei(w.UNPACK_SKIP_ROWS,Ci),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Ur),bt===0&&V.generateMipmaps&&w.generateMipmap(Ne),lt.unbindTexture()},this.initRenderTarget=function(b){B.get(b).__webglFramebuffer===void 0&&X.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?X.setTextureCube(b,0):b.isData3DTexture?X.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?X.setTexture2DArray(b,0):X.setTexture2D(b,0),lt.unbindTexture()},this.resetState=function(){R=0,P=0,N=null,lt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var Be=[{model:"dragon",name:"\u5E94\u9F99",role:"\u7A81\u51FB",accent:"#98eaff",skill:"\u5929\u7A79\u65AD\u88C2",duration:0,cool:12,wind:.71,delay:.42,shield:340,regen:7,speed:53,boost:111,side:29,accel:2.26,coast:1.68,turn:10.6,bank:.33,dash:3.2,ports:[[-1.82,.61,-5.73],[1.82,.61,-5.73]],vents:[[6.25,-.38,4.08],[7.76,-.26,4.94]],drift:.32,mass:1,cadence:.255,power:1,voice:"shot",tone:1,nose:14.19,light:[.36,1.83,4.21]},{model:"swift",name:"\u6731\u96C0",role:"\u622A\u51FB",accent:"#ffab89",skill:"\u8D64\u7FBD\u8D85\u9891",duration:5,cool:16,wind:.53,delay:.32,shield:255,regen:8,speed:71,boost:141,side:42,accel:3.5,coast:2.35,turn:15.7,bank:.49,dash:2.35,ports:[[-3.34,.42,-5.12],[3.34,.42,-5.12]],vents:[[5.52,-.62,4.46],[6.94,-.54,5.41]],drift:.215,mass:.82,cadence:.202,power:1,voice:"swift",tone:1.38,nose:11.8,light:[4.8,1.18,.34],jets:[[-1.43,0,6.46,.86],[1.43,0,6.46,.86]]},{model:"bastion",name:"\u7384\u6B66",role:"\u91CD\u88C5",accent:"#f6ce86",skill:"\u7384\u7532\u58C1\u5792",duration:5.5,cool:19,wind:.89,delay:.58,shield:485,regen:6,speed:41,boost:81,side:21,accel:1.45,coast:1.13,turn:6.35,bank:.19,dash:4.5,ports:[[-3.68,.27,-11.72],[3.68,.27,-11.72]],vents:[[6.17,-.82,3.92],[7.57,-.61,3.41]],drift:.49,mass:1.47,cadence:.49,power:2,voice:"heavy",tone:.72,nose:12.35,light:[4.9,2.94,.78],jets:[-1,1].flatMap(s=>[[s*3.68,0,7.2,1.26],[s*6.07,0,6.23,.79]])},{model:"oracle",name:"\u767D\u6CFD",role:"\u652F\u63F4",accent:"#91f5cd",skill:"\u661F\u9716\u4FEE\u590D",duration:5,cool:22,wind:.77,delay:.44,shield:385,regen:9,speed:49,boost:99,side:34,accel:1.95,coast:1.37,turn:8.5,bank:.29,dash:3.5,ports:[[-9.31,.05,-6.26],[9.31,.05,-6.26]],vents:[[5.45,-.72,3.56],[7.61,-.04,2.08]],drift:.372,mass:1.13,cadence:.32,power:1,voice:"arc",tone:1.13,nose:13.1,light:[.31,3.9,2.44],jets:[[0,0,5.55,1.13],[-5.05,.32,4.88,.73],[5.05,.32,4.88,.73]]}],gr=[["\u62A4\u4F4F\u6606\u4ED1","\u62E6\u622A\u5148\u5934\u90E8\u961F\uFF0C\u63A9\u62A4\u5DF1\u65B9\u6BCD\u8230"],["\u7A81\u5165\u654C\u9635","\u8DDF\u968F\u7A81\u51FB\u7F16\u961F\uFF0C\u5411\u65AD\u73AF\u6BCD\u8230\u63A8\u8FDB"],["\u74E6\u89E3\u62A4\u76FE","\u5206\u522B\u51FB\u7834\u4E09\u5904\u91D1\u8272\u8282\u70B9\uFF0C\u6467\u6BC1\u62A4\u76FE"],["\u6467\u6BC1\u6BCD\u8230","\u62A4\u76FE\u5DF2\u7834\uFF0C\u653B\u51FB\u4EFB\u610F\u8230\u4F53\u3002\u5269\u4F59 10% \u65F6\u53CD\u5E94\u5806\u66B4\u9732"]],gh={alien:{range:160,pace:1.2,drift:12,speed:502,hit:48,gap:1,voice:"foe",color:[1.43,.64,3.18]},sickle:{range:75,pace:2.25,drift:36,speed:620,hit:27,gap:.75,voice:"slash",color:[3.1,.34,1.56]},spire:{range:395,pace:.69,drift:6,speed:375,hit:94,gap:1.31,voice:"pierce",color:[2.65,1.52,4.55]},halo:{range:234,pace:1.4,drift:21,speed:454,hit:54,gap:1.16,voice:"drain",color:[.65,1.36,4.85]}};var Ze=new k,Zn=Ze.clone(),xr=Ze.clone(),Jn=Ze.clone(),wl=Ze.clone(),af=Ze.clone(),xh=Ze.clone(),{sin:va,cos:ya}=Math;function of(s,t,e,i,n,r,a){let o=wl.subVectors(e,t).length();wl.normalize(),xh.set(0,1,0).cross(wl).normalize(),af.crossVectors(wl,xh);let l=Math.min(o*.045,24);xr.copy(t);for(let h=1;h<=a;h++){let d=h/a,u=l*va(d*Math.PI),c=h*7.13+i;Jn.lerpVectors(t,e,d).addScaledVector(xh,u*(.61*va(c*.39+n*12)+.34*va(c*2.74+n*41))).addScaledVector(af,u*(.63*ya(c*.61+i)+.38*ya(c*3.8+n*27))),s.fx(xr,Jn,1.19,0,.43*r,4.41*r,3.17*r),s.fx(xr,Jn,.44,0,2.54*r,4.29*r,3.72*r),s.fx(Jn,null,1.09,1,.16*r,1.48*r,.98*r),xr.copy(Jn)}}function lf(s,t,e,i){let n=i-e.born,r=e.slot;if(n<0||n>.34)return;let a=e.port>=0&&s.slot===r&&s.alive&&i>=s.switchedAt,o=e.miss?.313:[.142,.139,.249,.213][r],l=n/o;if(l>=1)return;let[h,d,u]=Be[r].light,c=e.intensity*(1-l)**1.4;if(a&&(!e.miss||n<.043)?s.port(Ze,e.port):Ze.copy(e.start),n<.133&&!s.inSeat){let f=(1-n/.133)**2;t.fx(Ze,null,r===2?6.7:3.7,1,h*f,d*f,u*f),t.fx(Ze,null,r===2?13:7,4,h*.43*f,d*.43*f,u*.43*f)}if(r===1||e.miss)for(let f=0;f<(r===1?3:1);f++){let m=l*1.29-f*.149;m<=0||m>1.09||(xr.lerpVectors(Ze,e.end,Math.max(0,m-(r===1?.081:.13))),Jn.lerpVectors(Ze,e.end,Math.min(1,m)),t.fx(xr,Jn,r===2?3.4:1.48,0,h*c,d*c,u*c,0,1),t.fx(Jn,null,r===2?5:2.5,1,h*c,d*c,u*c))}else if(r===3)of(t,Ze,e.end,e.seed,i,c,e.port<0?8:21);else{let f=r===2;if(t.fx(Ze,e.end,f?4.12:1.37,0,h*c,d*c,u*c),t.fx(Ze,e.end,f?1.28:.39,0,4.6*c,5.4*c,5.9*c),f){let m=Math.min(1,l*2.9);Zn.lerpVectors(Ze,e.end,m),t.fx(Zn,null,9,1,3.14*c,1.63*c,.35*c),t.fx(Zn,null,11+l*26,3,1.2*c,.71*c,.18*c,l)}}e.miss||t.fx(e.end,null,r===2?24:11,1,h*c*.68,d*c*.68,u*c*.68)}function cf(s,t,e){let i=t.scale,n=(1-e/2.1)**2;if(Zn.copy(t.p).addScaledVector(t.v,e*.76),t.style===2)for(let r=0;r<2;r++)s.fx(Zn,null,i*(9+e*(36+r*16)),3,1.7*n,.72*n,.21*n,Math.min(.91,e*.44+r*.11));else if(t.style===3){let r=t.tilt*28+e;for(let a=0;a<4;a++)Ze.set(9*va(a*2+r),5*ya(r*5+a),9*ya(a+r)).multiplyScalar(i).applyQuaternion(t.rot).add(Zn),of(s,Zn,Ze,r+a,e,n,8)}else if(t.style===1)for(let r=0;r<7;r++)Ze.set((r-3)*(2.93+e*4),va(r*8+e)*3,ya(r*4)*2).multiplyScalar(i).applyQuaternion(t.rot).add(Zn),s.fx(Ze,null,4.55*i,1,3.5*n,1.3*n,.12*n)}var $n=220,vh=2400,Tl=1.6,Bx=23,zx=new Ge,Al=new k,vr=new k,hf=new k,El=class{constructor(){this.origin=new k,this.local=new k,this.target=new k,this.axis=new k,this.right=new k,this.up=new k,this.offset=new k,this.reset()}reset(){this.next=0,this.cancel()}cancel(){this.active=this.warn=this.hit=!1,this.shock=this.loss=0,this.part=null}arm(t,e){if(e<this.next||t.phase<1||!t.alive||t.returning||t.docked||t.transferAt||t.ray.until>-1.4||t.nextPulse-e<Tl+1||t.ray.light.live||t.fleet.rift.open||t.incoming?.end>e||e<t.jamUntil||e<t.coverUntil)return;this.next=e+2.5+Math.random()*2;let i=t.field.distance(t.pos,vh);i>=vh||i<=$n||!t.field.nearPart||(this.part=t.field.nearPart,this.local.subVectors(t.field.nearest,this.part.p).applyQuaternion(zx.copy(this.part.rot).invert()).multiplyScalar(1/this.part.scale),this.target.copy(t.pos).addScaledVector(t.velocity,Tl),this.active=this.warn=!0,this.slot=t.slot,this.at=e,this.fire=e+Tl,this.next=this.fire+20+Math.random()*12,t.s.sound("arcWarn",.67))}step(t,e){if(this.active||this.arm(t,e),!this.active)return;let i=e-this.fire;if(i>.86||!t.alive||t.slot!==this.slot||!t.boss.active||this.part.active===!1||t.ray.until>0||e<t.jamUntil||t.transferAt){this.cancel();return}this.origin.copy(this.local).multiplyScalar(this.part.scale).applyQuaternion(this.part.rot).add(this.part.p),this.axis.subVectors(this.target,this.origin),this.length=this.axis.length(),this.axis.normalize();let n=this.offset.subVectors(t.pos,this.origin).dot(this.axis),r=this.offset.addScaledVector(this.axis,-n).length();if(this.safe=r>=Bx||n<=0||n>vh||n>this.length+115,this.warn&&i>=0){if(this.warn=!1,i>.2){this.cancel();return}if(this.hit=!this.safe&&e-t.lastDash>=.57&&e>=t.coverUntil&&!(t.slot===2&&t.skillEnd>e),this.hit){let a=t.barrier;a>0&&t.damage(32,!1,this.origin,!0),this.loss=a-t.barrier,t.s.sound("static",.79)}else t.evadedAt=e;t.s.sound("arcSnap",this.hit?.88:.46)}this.shock=this.hit?Math.max(0,1-i/.86)**2:0}draw(t,e){if(!this.active)return;let i=t.t-this.fire;if(i>.52)return;let n=Math.min(1,1+i/Tl),r=i<0?.25+.75*n:Math.max(0,1-i/.52),a=Math.min(245,63+this.length*.095);e.fx(this.origin,null,a,1,.5*r,1.55*r,2.5*r),e.fx(this.origin,null,a*1.82,4,.23*r,.83*r,1.51*r),this.warn&&e.fx(this.origin,null,a*(1.4-n),3,.43,1.35,1.84,n),this.right.set(0,1,0),Math.abs(this.axis.y)>.95&&this.right.set(1,0,0),this.right.cross(this.axis).normalize(),this.up.crossVectors(this.axis,this.right);let o=Math.floor(t.t*19),l=this.warn?12:32,h=this.warn?.06+.22*n:1,d=Math.min(134,this.length*.13)*(this.warn?.43:1);Al.copy(this.origin);for(let u=1;u<=l;u++){let c=u/l,f=c*h,m=d*Math.sin(c*Math.PI),x=.5*Math.sin(c*11+o*.6)+.17*Math.sin(u*4.71+o),g=.36*Math.cos(c*16-o*.36)+.21*Math.cos(u*8.19+o*.82);vr.lerpVectors(this.origin,this.target,f).addScaledVector(this.right,m*x).addScaledVector(this.up,m*g);let p=(1-f)*Math.min(11,2+this.length*.004)+.95;e.fx(Al,vr,p,0,2.4*r,4.3*r,5.4*r),e.fx(Al,vr,p*4.2,0,.09*r,.43*r,1.4*r),u%5===2&&(hf.copy(vr).addScaledVector(this.right,m*Math.sin(u)*.52).addScaledVector(this.axis,m*.55),e.fx(vr,hf,p*.73,0,.51*r,1.43*r,2.25*r)),Al.copy(vr)}}};var _a=s=>Math.min(1,Math.max(0,s)),Cl=new k,uf=new k,Rl=class{constructor(t=Math.random){this.random=t,this.light=new yh,this.arc=new El,this.source=new k,this.direction=new k(0,0,1),this.target=new k,this.offset=new k,this.reset()}reset(){this.power=this.charge=0,this.radius=44,this.locked=this.hit=this.passed=!1,this.until=-10,this.range=0,this.duration=2.82,this.freeze=1.21,this.offset.setScalar(0),this.safe=!0,this.reach=8200,this.pair=this.second=this.followup=!1,this.light.reset(),this.arc.reset()}firstWarning(t){return this.light.next=t+4.2,t+13.3+this.random()*3.6}begin(t,e){this.second=this.followup,this.pair=this.second||this.random()<.5,this.followup=this.pair&&!this.second,this.hit=this.locked=this.passed=!1,this.freeze=[1.26,1.14,1.51,1.3][t.slot],this.radius=[43,50,35,46][t.slot],this.duration=this.second?this.freeze+.61:2.82,this.charge=this.power=0,t.lastPulse=e;let i=this.followup?.26:(10+this.random()*10)*(t.bossOpen?.5:1);t.nextPulse=e+this.duration+1.55+i,t.s.sound("track",this.second?.82:.73)}get dangerRadius(){return this.radius+3}measure(t){this.offset.subVectors(t,this.source);let e=this.offset.dot(this.direction);this.range=this.offset.addScaledVector(this.direction,-e).length(),this.safe=e<=0||e>=this.reach||this.range>=this.dangerRadius}step(t,e,i){e>=t.nextPulse&&t.alive&&!t.transferAt&&t.boss.active&&this.begin(t,e),this.until=this.duration-(e-t.lastPulse),this.arc.step(t,e),this.arc.active||this.light.step(t,e,i);let n=-this.until;if(n>1.55||n<-this.duration-.001){this.power=this.charge=0;return}if(this.locked||(this.source.set(0,0,t.bossOpen?684:568).applyQuaternion(i).add(t.boss.p),this.target.copy(t.pos),this.direction.subVectors(this.target,this.source),this.reach=Math.max(8200,this.direction.length()+2200),this.direction.normalize(),this.until<=this.freeze&&(this.locked=!0,t.s.sound("fixed",.81))),this.charge=_a((this.duration-this.until)/this.duration)*(1-_a((n-.83)/.69)),this.measure(t.pos),n<0){this.power=0;return}!this.power&&n<.25&&(t.s.sound("sweep",.95),t.kick=Math.max(t.kick,.27),t.ripple=.39),this.power=(.17+.83*_a(n/.08))*(1-_a((n-1.06)/.49))**2,!this.hit&&!this.safe&&n<1.26&&t.alive&&this.range<this.dangerRadius-this.radius*.48*(1-this.power)&&(this.hit=!0,e>=t.coverUntil&&!(t.slot===2&&t.skillEnd>e)&&(t.damage(t.bossOpen?74:119,!1,this.source,!0),t.kick=.65,t.ripple=.94,t.s.sound("rend",.42))),!this.hit&&!this.passed&&n>=1.26&&t.alive&&(this.passed=!0,t.evadedAt=e,t.s.sound("pass",.37))}draw(t,e){this.arc.draw(t,e),this.light.draw(t,e);let i=t.t,n=this.charge;if(n<=0)return;e.fx(this.source,null,114+215*n,1,1.2*n,.29*n,2.65*n),e.fx(this.source,null,260+394*n,4,.91*n,.39*n,1.61*n);let r=this.until>0?this.until/this.duration:0;for(let a=0;a<3;a++)e.fx(this.source,null,71+(r+a*.052)*386,3,.64*n,.22*n,1.5*n,(i*.38+a/3)%1);if(this.until>0)for(let a=0;a<32;a++){let o=(a*.618+i*.89)%1,l=a*2.4+i*.57;Cl.set(Math.cos(l),Math.sin(l),.46*Math.sin(a*8)).applyQuaternion(t.field.crown.rot),uf.copy(this.source).addScaledVector(Cl,231*o*o+9),Cl.multiplyScalar(231*o*o+29).add(this.source),e.fx(Cl,uf,3.8,0,.68*n,.28*n,1.59*n)}}},yh=class{constructor(){this.shots=Array.from({length:3},()=>({src:new k,end:new k,dir:new k})),this.lead=new k,this.across=new k,this.delta=new k}reset(){this.next=1/0,this.live=this.warn=!1,this.side=-1}step(t,e,i){if(this.live&&(!t.alive||t.slot!==this.slot||t.ray.until>0||e<t.jamUntil)&&(this.live=this.warn=!1),!this.live){if(e<this.next||!t.alive||t.transferAt||e<t.jamUntil||t.incoming?.end>e||t.ray.until>-1.38||t.nextPulse-e<1.9)return;this.next=e+(t.bossOpen?2.4:3.25)+Math.random()*1.24,this.live=!0,this.hit=!1,this.slot=t.slot,this.side*=-1,this.at=e,this.fire=e+(t.phase<2?1.04:.87),this.lead.copy(t.pos).addScaledVector(t.velocity,(this.fire-e)*.67),this.across.set(1,0,0).applyQuaternion(t.control);for(let n=0;n<3;n++){let r=this.shots[n],a=n-1;r.src.set(this.side*(670+93*a),-68+67*a,588).applyQuaternion(i).add(t.boss.p),r.end.copy(this.lead).addScaledVector(this.across,a*22),r.dir.subVectors(r.end,r.src),r.length=r.dir.length(),r.dir.normalize(),r.end.addScaledVector(r.dir,115),r.fired=!1}t.s.sound("auxWarn",.39,this.side*.32)}this.warn=e<this.fire;for(let n=0;n<3;n++){let r=this.shots[n],a=e-this.fire-n*.155;if(a<0||r.fired||(r.fired=!0,a>.18))continue;t.s.sound("auxBeam",.47,this.side*.37),this.delta.subVectors(t.pos,r.src);let o=this.delta.dot(r.dir);!this.hit&&o>0&&o<r.length+115&&this.delta.addScaledVector(r.dir,-o).lengthSq()<9**2&&(this.hit=!0,t.damage(t.phase<2?6:10,!1,r.src))}e>this.fire+.56&&(this.live=this.warn=!1)}draw(t,e){if(!(!this.live||!t.alive))for(let i=0;i<3;i++){let n=this.shots[i],r=t.t-this.fire-i*.155;if(r>.24)continue;let a=r<0?_a(1+r)*.72:1-r/.24,o=Math.min(91,22+n.length*.013);if(e.fx(n.src,null,o,1,2.3*a,.46*a,1.18*a),r<0)continue;let l=a*a;e.fx(n.src,n.end,1.48,0,4.9*l,.62*l,1.82*l),e.fx(n.src,n.end,4.8,0,.66*l,.054*l,.33*l)}}};var Ft=0,_i=1,Lt=2,ti=3;var _h=7,Kn=9;var bh=11,df=12,Vx=Math.PI*2;var ff=Math.sin,jn=[];for(let s of[-1,1])for(let[t,e,i,n]of[[1.02,.01,7.82,.936],[2.78,-.038,7.45,.677],[4.04,-.17,7.03,.486]])jn.push([s*t,e,i,n]);function pf(s){let t=new s(1946),e=t.rand;function i(a,o){t.skin(a,o)}function n(a,o,l,h,d,u,c,f=36){t.ring(a,o,l,h,d,u,c,f)}function r(a,o,l,h){let d=(u,c,f,m,x,g=!1,p=40)=>t.tube([a,o,l+h*u],[a,o,l+h*c],f*h,m*h,x,p,g);d(-4.4,-2.17,.83,1.14,Lt,!0,16),d(-2.18,-1.37,1.13,1.11,Ft),d(-1.38,-.12,1.08,1,Lt),d(-.12,0,1,.94,Ft),d(0,-.21,.94,.86,Lt),d(-.21,-.49,.85,.66,Ft),d(-.49,-.74,.66,.57,Lt),d(-.74,-.72,.57,.57,_h,!0),d(-.68,-.67,.365,.365,bh,!0),d(-.713,-.643,.398,.374,Lt);for(let[u,c,f,m,x]of[[-2.13,1.16,1.08,.11,Lt],[-1.47,1.14,1.07,.09,Ft],[-1.32,1.14,1.05,.064,ti],[-1.22,1.13,1.04,.117,Lt],[-.98,1.09,1.01,.021,Ft],[-.18,1.03,.95,.038,Ft],[-.04,.992,.94,.039,Lt],[-.27,.83,.786,.028,Ft],[-.46,.663,.628,.026,_h],[-.57,.599,.55,.027,Ft],[-.62,.53,.474,.038,Lt],[-.65,.367,.319,.021,bh]])n(a,o,l+u*h,c*h,f*h,m*h,x,40);for(let u=0;u<40;u++){t.orient(a,o,l,u*Vx/40);let c=(f,m,x,g,p,E,M=0)=>t.box(h*m,h*M,h*f,h*g,h*p,h*x,E);c(-.84,1.064,.73,.072,.172,u%4?Ft:Lt),c(-.67,1.104,.23,.03,.09,Lt),c(-1.85,1.139,.42,.05,.082,Lt),c(-.33,.757,.16,.088,.047,Lt),c(-.11,.895,.17,.04,.035,Ft),c(-.31,.743,.03,.014,.038,u%3?Ft:Lt),c(-.78,1.119,.161,.024,.041,Ft,.042),c(-1.71,1.196,.23,.082,.083,Lt),c(-1.76,1.248,.061,.04,.084,u%7?Ft:ti),c(-.028,.932,.081,.087,.02,Lt),c(-.044,.914,.016,.036,.082,Ft),c(-.413,.701,.061,.073,.019,Ft,.012),c(-.492,.609,.083,.051,.023,Lt),c(-.569,.552,.082,.028,.012,u%2?Ft:Lt),c(-.448,.653,.055,.068,.016,u%5?Lt:Ft),c(-1.81,1.249,.057,.047,.041,Lt,-.033),c(-.74,1.122,.158,.031,.021,u%8?Lt:ti,-.076),c(-.193,1.081,.13,.022,.012,Ft,-.036),u%2===0&&(c(-.39,1.067,.61,.062,.147,Lt),c(-.33,1.102,.253,.026,.087,Ft),c(-.16,1.119,.015,.005,.046,u%4?ti:Kn),c(-.031,.99,.037,.044,.015,Ft))}t.orient()}t.body([[-11.4,0,-.13,.18,.12],[-7,0,-.15,.83,.42],[-3.1,0,-.14,1.63,.68],[1,0,-.17,2.84,1.06],[4.7,0,-.12,3.2,1.03],[6.52,0,-.09,2.18,.74]],[Lt,Ft,Lt,Lt,Ft,Lt,Lt,Ft]),t.body([[-7,0,.17,.191,.074],[-1.3,0,.72,.61,.33],[2.87,0,1.01,.79,.42],[5.6,0,.84,.68,.25]],[Ft,Lt,Lt,Lt]);for(let a of[-1,1]){let h=function(u,c,f,m,x,g){for(let p=0;p<g;p++){let E=u+(e()-.5)*m,M=f+(e()-.5)*x,_=.017+e()**2*.149,I=.021+e()*.105,R=.036+e()*.293;t.box(a*E,c+_/2,M,I,_,R,e()>.45?Lt:Ft),p%3===0&&t.box(a*E,c+_+.004,M,I*.7,.024,R*.74,p%17===0?ti:Lt),p%12===0&&t.box(a*E,c+_+.018,M+.09,.027,.011,.031,p%48?Kn:_h)}},o=(u,c,f,m,x=-.046,g=0,p=.043)=>{let E=0,M=0;for(let R of u)E+=R[0]/u.length,M+=R[1]/u.length;let _=u.map(([R,P])=>[a*R,c+R*x+P*g,P]),I=u.map(([R,P])=>[a*(R+(E-R)*p),c+f+R*x+P*g,P+(M-P)*p]);for(let R=0;R<u.length;R++){let P=(R+1)%u.length;t.face([_[R],_[P],I[P],I[R]],m,R%2?.63:.8)}t.face(I,m,1),t.face(_,Lt,.38)},l=(u,c,f,m,x=f,g=6)=>t.tube([u[0]*a,u[1],u[2]],[c[0]*a,c[1],c[2]],f,x,m,g);t.body([[-7.42,a*.91,0,.114,.07],[-2.12,a*2.21,-.11,1.05,.58],[2.8,a*3.99,-.2,2.42,.51],[5.1,a*6.13,-.313,2.46,.326],[5.61,a*6.78,-.42,1.81,.22]],[Ft,Lt,Lt,Ft,Ft,Lt]),t.body([[-8.61,a*.68,.02,.26,.18],[-2.16,1.61*a,.18,.75,.56],[.92,2.43*a,.132,1.24,.71],[4.97,a*2.81,.06,1.57,.79],[6.21,a*2.56,.04,1.23,.57]],[Lt,Ft,Lt,Ft,Lt]);for(let u=0;u<6;u++){let c=2.39+u*.61;l([c-.84,.067,-3.97+u*1.14],[c+1.96,-.09,4.95+u*.075],.17,Ft,.12)}for(let u=0;u<5;u++){let c=-7.82+u*1.97,f=1.21+u*.69,m=4.24+u*1.69,x=-2.08+u*2.129,g=[[f,c],[f+.76,c+.58],[m-.68,x-1.06],[m,x],[m-1.62,x-.545],[f+.17,c+2.56]],p=.394+.03*u;o(g,p-.39,.28,Lt,-.058),o(g,p-.097,.084,Ft,-.058),o([[f+.08,c+.014],[f+.71,c+.61],[m-.66,x-1.018],[m-.08,x-.068],[m-1.57,x-.634],[f+.256,c+2.04]],p,.091,_i,-.058,0,.028);let E=[f+.57,p+.119-.058*(f+.57),c+.654],M=[m-.5,p+.119-.058*(m-.5),x-.598];l(E,M,.046,ti,.017,5);for(let _=0;_<7;_++){let I=(_+.6)/8.5,R=(f+.29)*(1-I)+(m-1.564)*I,P=(c+2.12)*(1-I)+(x-.49)*I;t.box(a*R,p-.058*R-.033,P,.146,.081,.204,_%3?Ft:Lt),_%3===0&&t.box(a*R,p-.058*R+.012,P+.09,.069,.026,.049,Kn)}}for(let u=0;u<4;u++){let c=2.11+u*.641,f=-5.98+u*2.053,m=5.37+u*1.63,x=-.552+u*2.173,g=.87+.073*u,p=[[c,f],[c+.583,f+.527],[m-.394,x-.707],[m,x],[m-1.254,x-.468],[c+.36,f+2.41]];o(p,g-.197,.167,Lt,-.086,.013,.018),o(p,g-.025,.023,Ft,-.086,.013,.042),o([[c+.102,f+.141],[c+.55,f+.581],[m-.444,x-.711],[m-.145,x-.117],[m-1.242,x-.546],[c+.442,f+2.18]],g+.011,.053,_i,-.086,.013,.032);let E=(M,_)=>g+.074-.086*M+_*.013;l([c+.549,E(c+.549,f+.686),f+.686],[m-.541,E(m-.541,x-.731),x-.731],.014,ti,.011);for(let M=0;M<7;M++){let _=c+.49+(m-c-1.86)*M/7,I=f+2.29+(x-f-2.8)*M/7;t.box(a*_,E(_,I)-.124,I,.125,.071,.101,Ft),M%3===0&&t.box(a*_,E(_,I)-.112,I+.056,.066,.014,.014,Kn)}}o([[2.15,-4.46],[3.08,-3.28],[6.93,2.92],[7.81,4.86],[5.26,4.5],[3.24,1.42]],.397,.21,Ft,-.074);for(let u=0;u<6;u++){let c=4.53+u*.797,f=5.26+u*.126,m=[[c-.67,1.56+u*.615],[c+.18,2.15+u*.531],[c+.76,f+.44],[c-.05,f-.19]];o(m,.026,.22,Lt,-.047),o(m,.25,.086,u===0?Ft:_i,-.047,0,.065),l([c+.04,.217-.047*c,f-.14],[c+.57,.18-.047*c,f+.28],.039,Ft);for(let x=0;x<4;x++)t.box(a*(c+.046+x*.128),.128-.047*c,f+.105*x-.114,.068,.07,.076,Lt)}o([[3.71,-.14],[5.62,1.77],[9.66,5.705],[7.7,5.37],[4.54,3.06]],.704,.112,Ft,-.071),o([[3.83,.042],[5.76,2.11],[8.98,5.25],[7.54,4.78],[4.82,3.03]],.822,.065,_i,-.071),l([4.3,.531,1.2],[7.93,.329,4.85],.036,ti,.014),l([4.86,.396,3.64],[7.89,.12,5.59],.054,Lt,.024);for(let[u,c,f,m,x,g]of[[.72,1.01,2.72,.52,5.38,251],[1.93,.88,2.45,.54,5.91,202],[2.99,.691,3.71,.93,4.62,243],[3.89,.463,4.74,.67,3.08,157],[4.79,.241,3.79,.7,1.61,71],[.83,.614,-4.37,.52,3.87,146]]){t.box(a*u,c-.086,f,m+.01,.166,x,Lt),h(u,c,f,m,x,g);for(let p=0;p<4;p++){let E=u+(.2-.125*p)*m;l([E,c+.14,f-.46*x],[E,c+.141,f+.47*x],.018,p===1?Ft:Lt)}}for(let[u,c,f,m,x]of[[.49,1.452,2.96,.18,2.24],[1.02,1.046,5.08,.45,.94],[2.8,.77,1.59,.31,3.05],[3.62,.536,3.84,.42,1.46],[.51,.94,-3.341,.218,1.96],[.478,.623,-6.894,.172,1.11]])t.box(a*u,c-.082,f,m,.165,x,Lt),h(u,c,f,m,x,82);for(let u=0;u<3;u++){let c=1.326+.647*u,f=-3.58+u*1.69;l([c,.693,f],[c+.657,.732,f+2.49],.046,Ft,.047);for(let m=1;m<12;m++){let x=m/12,g=c+.657*x;t.box(a*g,.764,f+2.49*x,.154,.061,.079,Lt),t.box(a*g,.796,f+2.49*x,.078,.014,.046,m%4?Ft:ti)}}for(let u=0;u<19;u++){let c=2.137+u*.008,f=-.93+.341*u;l([c-.117,.913,f],[c+.53,.774,f+.61],.068,u%4?Ft:Lt),l([c-.117,.967,f],[c+.52,.844,f+.61],.024,u%6?Lt:ti)}t.body([[-14.25,a*.204,-.132,.047,.067],[-10,a*.514,.04,.362,.307],[-5.6,a*.964,.27,.628,.496],[-.94,a*1.384,.507,.793,.652],[2.35,a*1.419,.52,.72,.678],[5.71,a*1.35,.187,.748,.83]],[_i,_i,Ft,Lt,Ft,Lt,Ft,_i]),l([.159,-.093,-13.8],[.326,.551,-7.62],.021,Ft,.028),l([.198,-.084,-14.03],[1.89,.83,-3.16],.021,ti,.048),o([[.46,-11.28],[.94,-8.81],[1.18,-6.72],[.58,-7.25]],1.136,.052,_i,0,.088),o([[.57,-7.16],[1.25,-6.67],[1.91,-2.71],[1.27,-1.99],[.84,-2.32]],1.198,.074,_i,0,.062),o([[.835,-2.27],[1.19,-1.932],[1.74,-2.46],[1.83,1.43],[1.05,1.12]],1.219,.091,_i),o([[1.072,1.22],[1.87,1.54],[1.943,4.815],[1.36,5.43],[.89,4.6]],1.235,.081,_i,-.03,-.023),l([1.42,.967,-3.72],[1.61,1.248,1.16],.041,ti,.032),t.body([[-5.67,a*1.84,.408,.052,.088],[-2.27,a*2.421,.656,.393,.305],[.21,a*3.11,.632,.49,.349],[2.71,a*3.91,.423,.313,.291],[3.94,a*4.433,.236,.036,.035]],[_i,_i,Ft,Lt,Lt,Ft,Ft,_i]),l([2,.65,-4.84],[4.332,.573,2.96],.053,Ft,.027),l([2.36,.998,-1.53],[3.54,.955,.795],.031,ti);let d=(u,c,f=.081)=>i([-f,f].map(m=>u.map(([x,g])=>[a*(2.16+x*.589+m),x,g])),c);d([[.63,-.28],[2.57,3.02],[3.22,4.87],[3.05,5.6],[.66,4.9]],Lt),d([[.88,.35],[2.51,3.06],[3.16,4.86],[2.74,4.98],[.94,3.96]],_i,.109),d([[1.11,1.08],[1.352,1.67],[2.813,4.59],[2.64,4.52]],ti,.122),l([2.67,.867,.039],[4.041,3.23,4.93],.041,Ft),l([2.79,.75,2.06],[3.861,2.7,4.82],.115,Lt,.055,7);for(let u=0;u<16;u++){let c=1.99+.256*u;t.box(1.89*a,1.11,c,.42,.071,.129,u%4===0?ti:Lt)}for(let u=0;u<5;u++){let c=4.24+u*1.69,f=-2.08+u*2.129,m=1.39+.91*u,x=.502+.03*u,g=c-.69,p=g-.87;o([[p,f-.911],[p+.18,f-.867],[g,f-.203],[g-.24,f-.301]],x,.018,Ft,-.058);for(let E=0;E<5;E++){let M=p+.213+E*.121;t.box(M*a,x-M*.058+.025,f-.815+E*.099,.093,.008,.061,E%3?Lt:ti)}l([c-.28,x-c*.058-.199,f-.174],[m,x-m*.058-.245,f-(2.6+.57*u)],.035,Ft)}for(let u=0;u<3;u++){let[c,f,m,x]=jn[u+(a===1?3:0)];for(let g=0;g<9;g++){let p=m-(3.63-.201*g)*x;t.box(c,f+x*1.044,p,x*1.319,.11,x*.15,Lt),t.box(c,f+x*1.141,p,x*1.226,.091,x*.1,g===7?ti:Ft)}}t.orb(a*10.83,-.156,6.25,.038,.045,.066,a===1?bh:Kn,8)}t.body([[-7.24,0,.59,.116,.067],[-3.26,0,1.025,.355,.187],[-.32,0,1.228,.431,.201],[2.69,0,1.334,.512,.214],[5.96,0,1.01,.33,.163]],[Ft,Ft,Lt,Lt,Ft]),t.body([[-2.94,0,1.227,.102,.049],[-.652,0,1.473,.362,.186],[.41,0,1.559,.346,.156],[1.46,0,1.481,.34,.06]],[df,df,Ft,Lt]);for(let a=0;a<13;a++){let o=1.69+a*.28,l=1.57-Math.max(0,o-2.67)*.104;t.box(0,l,o,.82,.054,.165,Lt),t.box(0,l+.037,o+.067,.29,.031,.042,a%3?Ft:ti)}for(let a of[-1,1]){let o=(l,h,d,u,c,f,m,x)=>t.tube([l*a,h,d],[u*a,c,f],m,m*.8,x,6);for(let l=0;l<20;l++){let h=-2.66+l*.246,d=1.39+Math.min(.2,(h+2.9)*.091),u=.37+.05*ff(l*.256),c=.056+.138*e();t.box(u*a,d-.07,h,c,.22,.237,l%4?Lt:Ft),l%6<3&&t.box(u*a,d+.026,h,.068,.018,.055,Kn)}for(let l=0;l<3;l++)o(.338+.055*l,1.24,-2.86,.33+.055*l,1.57,1.77,.023,l==1?ti:Ft);for(let l=0;l<6;l++){let h=.44+.031*l;o(h,1.28,3.2,h,1.11,5.52,.019,l%2?Ft:Lt)}for(let l=0;l<3;l++){let[h,d,u,c]=jn[3+l],f=d+c*1.16;for(let m=0;m<8;m++){let x=h+(.12*m-.43)*c;t.box(x*a,f,u-c*1.49,.095*c,.096*c,.234*c,m%3?Lt:Ft),m%3&&t.box(x*a,f,u-c*1.36,.035*c,.024*c,.014*c,Kn)}o(h-.47*c,f+.042,u-c*1.59,h+.49*c,f+.042,u-c*1.59,.025*c,Ft)}for(let l=0;l<5;l++){let h=2.84+.065*l;o(h,1.03,2.49,h+.16,1.655,3.73,.021,Ft),o(h+.16,1.655,3.73,h+.22,1.542,4.81,.015,Lt)}}t.body([[-1.94,0,1.47,.09,.031],[-.55,0,1.71,.38,.168],[.54,0,1.732,.47,.244],[1.67,0,1.548,.28,.08]],[Ft,Lt,Ft,Lt]);for(let a=0;a<3;a++){let o=1.817+a*.127;t.box(0,o,.08,.985-.13*a,.118,.61,Lt),t.box(0,o+.049,.08,1.09-.13*a,.037,.711,Ft);for(let l of[-1,1])for(let h=0;h<9;h++)e()>.31&&t.box(l*(.494-.065*a),o,.06+(h-4)*.061,.015,.018,.045,Kn)}for(let a=0;a<8;a++){let o=.085*(a-4),l=.13+.22*ff(a*2.1),h=2.27+.42*e()+(a===4?.471:0);t.tube([o,1.93,l],[o,h,l+.062],.027,.008,Ft,7),a%3||t.box(o,h,l+.061,.122,.029,.03,Lt)}for(let a of jn)r(...a);return t.end()}var Re=Math.PI*2;function Hi(s=1761){return()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296)}var Pn=Math.cos,ji=Math.sin,Qn=Math.PI,yr=s=>new k(...s),St=0,de=1,_t=2,ts=3,_r=4,Rt=5,Zt=6,Vi=7,we=8,Je=9,Rs=10,wh=11,fn=12,Hx=[[.27,.314,.36,0],[.73,.758,.781,0],[.072,.088,.107,0],[.7,.415,.146,0],[.45,.066,.035,1],[.052,.048,.088,0],[.173,.168,.244,0],[.2,1.95,6.7,2],[1.95,.37,5.8,2],[3.1,1.13,.32,2],[.48,.079,.041,0],[2.4,5.8,9,2],[.048,.124,.154,3]],$e=class{constructor(t=999){this.p=[],this.n=[],this.m=[],this.rand=Hi(t),this.origin=[0,0,0],this.angle=0}orient(t=0,e=0,i=0,n=0){this.origin=[t,e,i],this.angle=n}point([t,e,i]){let n=Pn(this.angle),r=ji(this.angle),[a,o,l]=this.origin;return[a+t*n-e*r,o+t*r+e*n,l+i]}face(t,e,i=1){let n=yr(t[0]),r=yr(t[1]).sub(n),a=yr(t[2]).sub(n),o=r.cross(a).normalize(),[l,h,d,u]=Hx[e];u==2&&(i=1);for(let c=2;c<t.length;c++)for(let f of[t[0],t[c-1],t[c]])this.p.push(...f),this.n.push(o.x,o.y,o.z),this.m.push(l*i,h*i,d*i,u)}skin(t,e,i=!0){let n=t.map(a=>a.map(o=>this.point(o))),r=n[0].length;for(let a=1;a<n.length;a++)for(let o=0;o<r;o++){let l=(o+1)%r;this.face([n[a-1][o],n[a-1][l],n[a][l],n[a][o]],Array.isArray(e)?e[o%e.length]:e,.85+this.rand()*.25)}if(i)for(let a of[n[0],n[n.length-1]])this.face(a,Array.isArray(e)?e[0]:e)}box(t,e,i,n,r,a,o=St){let l=n/2,h=r/2;this.skin([i-a/2,i+a/2].map(d=>[[t-l,e-h,d],[t+l,e-h,d],[t+l,e+h,d],[t-l,e+h,d]]),o)}body(t,e){this.skin(t.map(([i,n,r,a,o])=>[[-.65,1],[.65,1],[1,.32],[1,-.4],[.62,-1],[-.62,-1],[-1,-.4],[-1,.32]].map(([l,h])=>[n+l*a,r+h*o,i])),e)}plate(t,e,i,n,r=0){this.skin([-.5,.5].map(a=>t.map(([o,l])=>[o,e+a*i+Math.abs(o)*r,l])),n)}tube(t,e,i,n,r,a=12,o=!0){let l=yr(e).sub(yr(t)).normalize(),h=new k(Math.abs(l.y)>.85?1:0,Math.abs(l.y)>.85?0:1,0).cross(l).normalize(),d=l.clone().cross(h);this.skin([t,e].map((u,c)=>Array.from({length:a},(f,m)=>{let x=m/a*Re,g=c?n:i;return yr(u).addScaledVector(h,g*Pn(x)).addScaledVector(d,g*ji(x)).toArray()})),r,o)}ring(t,e,i,n,r,a,o,l=40,h=0,d=Re){let u=[];for(let c=0;c<=l;c++){let f=h+(d-h)*c/l;u.push([[n,i-a/2],[n,i+a/2],[r,i+a/2],[r,i-a/2]].map(([m,x])=>[t+m*Pn(f),e+m*ji(f),x]))}this.skin(u,o,d-h<Re-.001)}orb(t,e,i,n,r,a,o,l=12){let h=[];for(let d=0;d<=l/2;d++){let u=Math.max(.01,Math.min(Qn-.01,Re*d/l));h.push(Array.from({length:l},(c,f)=>[t+n*ji(u)*Pn(f*Re/l),e+r*Pn(u),i+a*ji(u)*ji(f*Re/l)]))}this.skin(h,o)}details(t,e,i,n,r,a,o,l=[St,_t,St,_t,de]){let h=this.rand;for(let d=0;d<o;d++)this.box(t+(h()-.5)*n,e+(h()-.5)*r,i+(h()-.5)*a,n*(.025+h()*.15),.03+r*h()*.36,a*(.008+h()*.11),l[h()*l.length|0])}end(){let t=new di;for(let[e,i,n]of[["position",this.p,3],["normal",this.n,3],["paint",this.m,4]])t.setAttribute(e,new Oe(i,n));return t.computeBoundingSphere(),t}},Th=jn;function ba(s,t,e,i,n,r=20){let a=(o,l,h,d,u,c=!0)=>s.tube([t,e,i+o*n],[t,e,i+l*n],h*n,d*n,u,r,c);if(a(-4,-1,1.12,1.14,_t),a(-1,-.66,1.14,1,St),a(-.66,-.15,1,1.02,_t),a(-.14,-.03,1.02,.94,St,!1),a(-.035,-.24,.94,.73,_t,!1),a(-.245,-.235,.76,.76,Vi),a(-.235,-.219,.54,.54,wh),s.ring(t,e,i-n*.16,.815*n,.775*n,.036*n,Vi,r),r>11)for(let o=0;o<r;o++){let l=Re*o/r;s.orient(t,e,i,l),s.box(n*1.022,0,-.58*n,n*.105,n*.22,n*.79,o%3?St:_t)}s.orient()}function Gx(){return pf($e)}function Wx(s){let t=new $e(308+s.shield),e=s.model==="bastion",i=s.model==="swift",n=i?_r:e?ts:fn,r=i?St:e?_t:de,a=[r,St,_t,St,_t,_t,St,r],o=e?2.57:i?1.54:1.39;t.body([[-s.nose,0,0,.1,.08],[-7,0,0,o*.68,.66],[-2,0,0,o,1.12],[3,0,0,o,1.06],[5,0,0,o*.66,.74]],a),t.body([[-8,0,.48,.22,.1],[-5,0,.81,.77,.59],[-3.3,0,.91,.83,.67],[-1,0,1.03,.43,.23]],[fn,fn,St,_t]),t.body([[-3.7,0,1.4,.82,.04],[-2.9,0,1.25,.96,.35],[-.23,0,1.03,.76,.42],[3.91,0,1,.44,.16]],[r,n,_t]),t.details(0,1.06,2.31,.93,.34,4,104);for(let l of[-1,1]){let h=(u,c,f,m,x=0)=>t.plate(u.map(([g,p])=>[g*l,p]),c,f,m,x),d=(u,c,f,m,x,g,p)=>t.box(l*u,c,f,m,x,g,p);if(i){h([[.8,-7.2],[2.4,-4.3],[10,6.6],[5.4,5.24],[1,2]],.01,.43,_t,.055),h([[1.3,-6.1],[2.23,-4.2],[9.8,6.23],[5,3.47],[2,-.04]],.28,.24,de,.055),h([[2,-4.21],[3.5,-1.62],[9.77,6.27],[8.64,5.63]],.416,.066,_r,.056),h([[1.4,-2.1],[4.9,2.53],[7.36,7.95],[2.2,4.12]],-.59,.24,_r,-.045),h([[1,-9.24],[4,-4.8],[1,-5.9]],.18,.21,_r),t.body([[-5.61,1.25*l,.13,.3,.25],[-.35,1.46*l,.1,.98,.94],[4.96,1.43*l,0,1,1]],a),t.body([[.13,1.85*l,.68,.16,.1],[3.98,2.88*l,1.73,.17,1.65],[6.32,3.58*l,3.1,.053,.4]],[de,_r,_t]);for(let u=0;u<9;u++)d(1.46,.98,.29+u*.39,.87,.082,.219,u===7?Je:_t)}else if(e){h([[0,-5.9],[4,-8],[8.35,-1.57],[8.55,3.8],[5.16,5.29],[0,4]],-.18,1.42,_t);for(let u=0;u<2;u++){let c=u?6.07:3.68,f=u?4.57:5.25,m=u?1:1.6;t.body([[-10.6+3.8*u,c*l,0,m*.58,.51],[-4,c*l,0,m,1.19],[1.55,c*l,0,m,1.54],[f,c*l,0,m*.89,1.04]],a);for(let x=0;x<6;x++){let g=-5+u*1.1+x*1.54;t.body([[g,c*l,1.19,m*.7,.15],[g+.34,c*l,1.42,m*.85,.22],[g+1.43,c*l,1.36,m*.84,.23]],[x===1?n:x%2?St:_t,St,_t]),d(c,1.657,g+.54,1.24*m,.057,.084,x===4?Je:_t)}t.details(c*l,1.09,f-.27,1.45*m,.55,1.55,87);for(let x of[-.32,.32])t.tube([(c+x)*l,.27,-11.7+u*3],[(c+x)*l,.27,-6],.22,.3,St,10)}t.body([[-3,7.27*l,.32,.6,.41],[1.48,7.82*l,.32,.78,1.03],[4,7.85*l,.75,.41,1.39]],[ts,_t,St]),d(1.46,1.3,.25,.57,.52,7.7,St),t.details(1.46*l,1.65,.24,.64,.34,6.64,122)}else{h([[1,-4.7],[5.35,-.4],[8.86,-5.83],[7.87,2.68],[1,3.67]],.13,.53,St),h([[1,-3.16],[4.8,-.11],[7.86,2.38],[1.1,2.8]],.44,.22,de),t.body([[-10.67,l*3.41,0,.051,.12],[-4,l*4.59,.24,.83,.65],[.4,l*5.05,.32,1.17,1.14],[3.61,l*5.05,.32,.81,.77]],[de,fn,St,_t]),t.body([[-6.25,l*9.31,.05,.058,.06],[-1.14,l*8.22,.34,.55,.58],[2.79,l*7.84,.67,.59,.72],[5.75,l*6.45,1.36,.18,.16]],[de,ts,_t]);for(let u=0;u<7;u++)d(5.03,1.42-u*.045,.32+u*.39,1.18,.073,.13,u===3?Vi:fn);for(let u=0;u<13;u++){let c=u*.191-.98,f=c+.177,m=x=>[l*(2.46+1.26*Pn(x)),1.07+.75*Pn(x),2.37+3.03*ji(x)];t.tube(m(c),m(f),.235,.229,u%4?St:ts,8),t.tube([l*1.28,1,2.4],m(c),.047,.022,u%3?fn:Vi,6)}}for(let u=0;u<16;u++)d(.68,.99,-3.19+u*.43,.088,.089,.27,u%4===0?wh:St);for(let u=0;u<5;u++)d(.23,.55,-10+u*.36,.09,.09,.28,u%2?n:de)}for(let[l,h,d,u]of s.jets){ba(t,l,h,d,u,28);for(let c=0;c<22;c++)t.orient(l,h,d,Re*c/22),t.box(1.135*u,0,-1.94*u,.107*u,.246*u,1.82*u,c%5===0?n:St),t.box(1.174*u,0,-1.52*u,.066*u,.195*u,.31*u,c%3?_t:ts);t.orient()}return t.end()}function Mh(s){let t=new $e(871),e=s===2;t.body([[-11,0,.1,.28,.18],[-7,0,.06,1.15,.6],[-2,0,0,1.82,.92],[4,0,.06,1.92,1.07],[8,0,0,1.43,.77]],[St,de,_t,St,_t]);for(let i of[-1,1])if(t.body([[-8,i*.53,.18,.11,.17],[-2,i*1.7,.13,.47,.41],[4,i*1.96,.12,.57,.65],[6,i*2.1,.14,.45,.55]],[de,St,St,_t,_t]),t.box(i*1.38,.11,-1.5,.24,.09,9.9,Je),s>0){for(let n=0;n<10;n++){let r=(1.25+Math.min(1,n/5)*1.09)*i;t.box(r,.32,-6.7+1.27*n,.25,.28,1.1,n===6?Rs:St),t.box(r*1.06,.078,-6.6+1.27*n,.041,.067,.41,Je)}for(let n of[-1,1])e?ba(t,i*.83,n*.56,8.7,.572,12):t.tube([i*.81,n*.51,7.3],[i*.81,n*.51,8.32],.64,.52,Vi,7);if(t.box(i*1.21,1.3,1.9,.22,.26,2.4,_t),e){t.details(i*1.48,.98,1.3,.74,.4,9.4,96);for(let n=0;n<14;n++){let r=-5.96+n*.804,a=r<-2?1.38+(r+6)*.2:2.2+.046*(r+2),o=(.78+t.rand()*.31)*Math.min(1,(r+9)/6);t.box(i*a,-.125,r,.42,o,.765,_t),t.box(i*(a+.216),-.33,r,.092,o*.62,.72,n===10||n===11?Rs:St);for(let l=0;l<5;l++){let h=r-.302+l*.15;t.box(i*(a+.28),-.32,h,.06,.31+.196*t.rand(),.071,_t),t.rand()>.33&&t.box(i*(a+.278),-.11,h,.094,.014,.057,Je)}t.box(i*(a+.23),.06,r,.15,.04,.812,St),t.box(i*(a+.11),.29,r,.29,.29,.066,de),n%3===0&&t.box(i*a,-.55,r,.25,.43,.432,St),t.details(i*(a-.13),-.53,r,.35,.41,.64,8)}for(let n=0;n<4;n++){let r=1.33*n-1.05;t.body([[r-1,1.15*i,-.51,.24,.01],[r,1.2*i,-.91,.3,.31],[r+.57,1.2*i,-.94,.28,.26]],[St,de,_t,St]),t.tube([i*1.3,-.89,r+.4],[i*1.3,-1.53-t.rand()*.65,r+.66],.036,.013,St,5)}}}else t.box(i*.77,.02,8.01,.93,.83,.015,Vi);if(t.body([[-6,0,.74,.42,.12],[-.4,0,.98,.79,.53],[5.5,0,1.14,.93,.51],[7,0,1,.75,.12]],[St,St,_t]),t.box(0,1.79,2.62,1.15,.95,1.84,St),t.box(0,2.22,2.44,1.59,.2,1.57,_t),t.box(0,2.245,2.4,1.64,.055,1.58,Je),t.box(0,2.4,2.46,1.55,.16,1.41,de),s>0){for(let i=0;i<5;i++){let n=t.rand()-.5;t.box(n,2.81,2.3+t.rand(),.053,.75+t.rand()*1.57,.055,St)}e&&(t.details(0,1.57,2.5,1.87,.3,5.9,124),t.details(0,-.82,.8,2.44,.31,9.8,88))}return t.end()}function Xx(){let s=new $e(8271),t=s.rand,e=i=>t()<i?Je:_t;for(let i of[-1,1]){for(let n=0;n<9;n++){let r=1+n,a=-2.7+i*r,o=i<0?1-.047*r:1+.014*r,l=o*1.375,h=o*.977;if(n!==0){s.body([[a-.55,0,0,l,h],[a+.56,0,0,l,h]],[_t,St,_t,_t,St]);for(let d of[-1,1]){for(let c=0;c<3;c++){let f=d*l*(c===1?1.14:1.022),m=(c-1)*h*.646,x=t()<.24?_t:t()<.24?de:St;if(s.box(f*.97,m,a,.311,.493*o,.989,_t),(n!==1||t()>.45)&&(s.box(f,m+.027,a+.028,.32,.381*o,.947,x),s.box(f*1.13,m+.039,a+.029,.031,.336*o,.843,x),s.box(f*1.148,m+.118,a-.032,.024,.014,.547,_t)),c!==2)for(let g=0;g<13;g++){let p=a-.48+g*.078;s.box(f*1.097,m+.295*o,p,.08,.069,.066,_t),t()<.66&&s.box(f*1.13,m+.293*o,p,.031,.027,.052,e(.81))}for(let g=0;g<7;g++)s.box(f*1.16,m+(t()-.52)*.346,a+(t()-.5)*.92,.017,.017+.031*t(),t()*.173+.046,t()<.67?_t:St)}for(let c=0;c<5;c++){let f=a+(t()-.5)*.91,m=d*(h+.054);s.box((t()-.5)*l,m,f,t()*.83+.08,.13+.24*t(),.07+.26*t(),t()>.49?St:_t)}if(n===3||n===5||n===7||n===9){let c=1.37*l*d,f=i>0?1:-1;s.body([[a-.87*f,c*.87,.006,.126,.51*o],[a-.54*f,c,.103,.181,.764*o],[a+.89*f,c,.087,.206,.71*o],[a+.98*f,c,.166,.167,.61*o]],[St,de,St,St,_t]);for(let m=0;m<4;m++){let x=a-.52+m*.385;s.box(c+d*.207,.14,x,.052,.49*o,.361,n===7&&m===1?Rs:St),m===2&&s.box(c+d*.247,.13,x,.047,.216*o,.102,_t)}s.box(c+d*.184,-.362*o,a,.029,.094,.764,_t);for(let m=0;m<11;m++)t()<.77&&s.box(c+d*.208,-.356*o,a+.06*m-.31,.024,.053,.041,Je)}if(n===5||n===8){let c=d*h;s.box(0,c*1.32,a,l*1.9,h*.91,1.85,St),s.box(0,c*1.74,a,l*1.48,.27,1.41,_t),s.details(0,c*1.89,a,l*1.3,.45,1.33,20)}let u=n%4===3?Rs:St;if(s.box(d*l*1.037,-.013,a-.471,.56,1.43*o,.092,u),n%4===1){s.box(0,1.4*h,a,1.074,h*.716,.84,_t),s.box(0,1.805*h,a,1.242,.054,.91,St);for(let c=0;c<15;c++)s.box(.603*d,1.75*h,a-.39+c*.055,.04,.026,.03,e(.66));for(let c=0;c<3;c++)s.tube([.25*d,1.68*h,a+.23*c],[.26*d,1.98*h+.75*t(),a+.23*c],.025,.008,St,5)}}}}if(i<0)for(let n=0;n<14;n++){let r=t()-.5,a=(t()-.5)*1.34,o=-11.98-t()*1.54;s.box(a,r,o,.045+t()*.17,.13+t()*.21,1.5+t()*2.89,n%3?St:_t)}for(let n=0;n<202;n++){let r=(t()-.5)*2.77,a=(t()-.5)*1.94,o=-2.7+i*(.89+t()*1.33),l=.125+t()**2*1.2;s.box(r,a,o,.09+t()*.213,.067+t()*.226,l,t()<.5?St:_t),t()<.14&&s.box(r,a,o-i*l*.5,.106,.054,.067,Je),n%3===0&&s.tube([r,a,o],[r*1.3,a*1.23,o-i*(.33+t()*.81)],.033,.017,_t,5)}}for(let i=0;i<12;i++){let n=(t()-.5)*1.46,r=(t()-.5)*1.45;s.tube([n,r,-4.81],[n-.16,r+.19,-.38],.064,.09,_t,6)}return s.end()}function Sh(s){let t=new $e(556),e=s==2;t.body([[-11.4,0,.11,.027,.028],[-3,0,.18,1.44,.57],[1,0,.08,2.31,.93],[4.3,0,.04,1.47,.77],[6,0,0,.24,.15]],[Zt,Rt,Rt,Zt,Rt]);for(let i of[-1,1]){let n=(r,a,o,l,h)=>t.plate(r.map(([d,u])=>[d*i,u]),a,o,l,h);if(n([[.22,-8],[3.8,-.88],[6.2,6.17],[1.14,2.1]],.035,.34,Rt,.016),n([[.48,-7.36],[2.43,-2.52],[5.91,5.65],[1.88,2.3]],.48,.24,Zt,-.034),n([[.66,-4.5],[2.69,-1.02],[3.34,3.2],[1.13,2.32]],.75,.15,Rt,-.018),t.tube([i*.47,.56,-6],[i*4.8,.48,3.35],.019,.062,we,4),t.tube([i*.59,-.32,-6],[i*4.2,-.15,2.74],.014,.048,we,4),s){for(let r=0;r<5;r++){let a=.6+.34*r;n([[a,-3.6+r*.79],[a+.49,-1.8+r*.6],[a+.93,4+r*.57],[a-.08,2.4+r*.4]],.97-r*.066,.118,r%2?Zt:Rt,-.045)}t.tube([i*.6,.3,2.4],[i*1.97,2.55,5.83],.39,.009,Rt,5),e&&t.details(i*1.7,.77,1.04,1.14,.28,4.8,88,[Rt,Rt,Zt,Rt,Zt,_t])}}return t.orb(0,1,1,.46,.19,.61,we,s?12:6),t.orb(0,-.63,1,.72,.43,1.16,we,s?10:6),t.end()}function qx(){let s=new $e(805);for(let t=0;t<8;t++){let e=Re*t/8;s.orient(0,0,0,e),s.box(7.2,0,-.28,10.8,.5,.55,_t),s.box(6.45,0,.16,8.35,.178,.205,de);for(let i of[-1,1]){let n=[[3.92,.33],[5.3,1.82],[11.41,3.52],[12.9,2.18],[12.9,.33]].map(([r,a])=>[r,a*i]);s.skin([-.22,-.11].map(r=>n.map(([a,o])=>[a,o,r])),_r);for(let r=0;r<n.length;r++)s.tube([...n[r],-.09],[...n[(r+1)%5],-.09],.102,.098,St,6);for(let r=0;r<6;r++){let a=5.3+r*1.205,o=1.82+r*.34;s.tube([a,.19*i,-.085],[a,o*i,-.085],.041,.041,_t,4),s.tube([a,.19*i,-.069],[a+.96,(o+.19)*i,-.069],.024,.024,St,4)}s.tube([2.08,i*.81,5],[12,i*.19,.1],.016,.016,St,4);for(let r=0;r<8;r++)s.tube([3.11+r*1.09,i*.35,-.35],[3.61+r*1.09,i*.35,.31],.054,.054,de,6)}s.details(2.91,0,.36,1.95,2.26,.62,36),s.box(3.21,0,.44,1.28,.43,.59,St)}s.orient(),s.tube([0,0,-5.4],[0,0,6.56],1.85,1.04,_t,26);for(let[t,e,i]of[[.22,3.56,1.13],[2,2.91,.94],[-2,3.17,1.06],[4.46,2.1,.59],[-4.1,2.28,.57],[6.3,1.3,.51]]){s.ring(0,0,t,e,e*.48,i,St,48);for(let n of[-1,1])s.ring(0,0,t+i*.56*n,e*1.012,e*.78,.106,de,48);for(let n=0;n<32;n++)s.orient(0,0,t,Re*n/32),s.box(e,0,0,.14,.079*e,i*.68,_t),n%3&&s.box(e+.072,0,0,.02,.072*e,.034,n%5?Je:wh);s.orient()}for(let t=0;t<10;t++)s.orient(0,0,0,Re*t/10),s.box(.84,0,7.15,.32,.46,1+s.rand()*3.9,St),s.box(.84,0,9.14,.06,.06,3.35,_t);return s.end()}function Yx(){let s=new $e(47);for(let t=0;t<2;t++)for(let e=0;e<3;e++){let i=e*1.65-1.2,n=11.24-e*.58,r=Qn-.39-e*.245,a=(o,l=1)=>{let h=.018+(.68-e*.135)*Math.pow(ji(Qn*o),.72)*l,d=Qn*t+.16+r*o,u=n+.62*ji(o*Qn*2.1),c=i+1.65*Pn(o*Qn)-.93*ji(o*Qn);return[[1,.12],[.27,1.18],[-.48,.83],[-1,-.2],[-.43,-1.07],[.55,-.9]].map(([f,m])=>[(u+f*h)*Pn(d),(u+f*h)*ji(d),c+m*h])};s.skin(Array.from({length:65},(o,l)=>a(l/64)),[Zt,Rt,Rt,Zt,Rt,Rt]);for(let o=1;o<36;o++){let l=o/38,h=[a(l,1.05),a(l+.009,1.151),a(l+.024,1.04)];s.skin(h,[Rt,Zt,Rt,Rt,Zt,Rt]),o%4&&s.tube(h[0][2],h[2][2],.034,.009,we,4)}}return s.end()}function Zx(){let s=new $e(1135);s.body([[-11.6,0,.12,.025,.012],[-5,0,.15,1.31,.37],[-1,0,.2,2.63,.82],[2.8,0,.23,2.55,.91],[5.6,0,.43,1,.51],[7,0,.51,.28,.07]],[Zt,Rt,Rt,Zt,Rt]);for(let t of[-1,1]){let e=(i,n,r,a,o=0)=>s.plate(i.map(([l,h])=>[l*t,h]),n,r,a,o);for(let i=0;i<4;i++){let n=1.72+i*.87;s.body([[-9.5+i*2.45,.16*t,.13,.012,.02],[-1.3+i*1.38,t*n,.1,.85,.43],[3+i*.43,(n+.16)*t,.25,.64,.31],[6.7+i*.31,t*(n+.95),.88,.011,.016]],[Zt,Rt,Zt,Rt,Rt]),s.tube([t*.14,.19,-9+i*2.45],[t*n,.26,-1+i*1.38],.014,.026,we,5),e([[.3,-8+i*1.93],[n+.08,-.74+i*1.16],[n+.78,6+i*.22],[n-.27,3.44]],.69-.067*i,.11,i%2?Rt:Zt,-.017),s.details(t*n,.51,i*1.4,.76,.28,3.41,35,[Zt,Rt,Rt])}for(let i of[-1,1])for(let n=0;n<3;n++){let r=1.76+n*1.02,a=4.22-.87*n;s.body([[r-1.78,t*1.14,0,.18,.12],[r-.2,t*1.51,i*.68,.52,.91],[r+.82,t*1.56,i*a*.62,.28,.73],[r+2,t*1.33,i*a*.92,.079,.27],[r+2.79,t*1.24,i*a,.006,.035]],[Zt,Rt,Rt,Zt,Rt]),s.tube([t*2,i*.53,r-.17],[t*1.805,i*a*.66,r+.93],.043,.013,we,4)}s.body([[-10.7,.04*t,.125,.036,.029],[-3,.59*t,.7,.34,.17],[.2,.74*t,1.08,.52,.38],[4,.49*t,1.27,.23,.26],[6,.25*t,1.47,.02,.01]],[Rt,Zt,Rt,Rt])}for(let t of[-1,1]){for(let e=0;e<27;e++){let i=e*.292-4.47,n=(.95+.185*(i+4.47))*t;s.body([[i-.32,n,.49,.08,.042],[i,n,.57,.42,.21],[i+.38,n,.63,.26,.16],[i+.8,n,.59,.036,.022]],[Rt,Zt,Rt,Rt]),e%4===0&&s.tube([n,.61,i],[n+.46*t,.72,i+1.6],.034,.004,we,4)}s.body([[-7,.22*t,.11,.013,.04],[-1,1.78*t,-.33,.28,.34],[2,2*t,-.84,.41,.47],[4.81,1.69*t,-1.42,.018,.022]],[Rt,Zt,Rt,Rt]);for(let e=0;e<6;e++)s.tube([t*(.25+e*.21),-.85,.1+e*.26],[t*(.21+e*.16),-2.7+e*.23,1.3+e*.51],.13,.009,Rt,6)}for(let t of[-1,1])for(let e=0;e<30;e++){let i=e*.32-6.6,n=Math.min(2.43,1.61+.231*i+.47),r=-Math.min(.58,.43+.061*i);s.body([[i-.219,n*t,r,.05,.027],[i,n*t,r,.23,.139],[i+.42,(n+.086)*t,r+.032,.128,.092]],[Rt,Zt,Rt,Rt]),e%3!==1&&s.tube([(n+.192)*t,r-.048,i-.032],[(n+.182)*t,r-.059,i+.133],.011,.006,we,4);for(let a=0;a<5;a++){let o=s.rand()*.237,l=(n-.513+s.rand()*.35)*t;s.box(l,r-.047,i-.132+a*.054,.116,.066+o,.039,Rt)}}return s.orb(0,-.46,.52,.81,.65,.86,we,22),s.orb(0,.9,.79,.41,.53,1.17,we,18),s.end()}function Jx(){let s=new $e(62);for(let t=0;t<6;t++){s.orient(0,0,0,Re*t/6);let e=7.48;s.body([[.27,8.97,1.33,.41,.36],[1.87,8.07,.58,.73,.32],[5.08,e,0,.52,.49],[5.45,e,0,.37,.32]],[Rt,Zt,Rt,Zt]);for(let i of[-1,1]){s.tube([8.95,1.29+i*.28,.31],[e+.26,i*.31,5.27],.08,.031,Zt,7),s.tube([8.95,1.28+i*.31,.39],[e+.26,i*.33,5.27],.024,.02,we,5);for(let n=0;n<10;n++){let r=n/11;s.box(8.7-1.17*r,1.2-r*1.24+i*.42,.83+4.31*r,.34,.11,.15,Zt)}}s.ring(e,0,5.27,.78,.48,.22,Rt,24),s.ring(e,0,5.39,.65,.6,.031,we,24),s.ring(0,0,5.13,1.84,1.16,.41,Rt,17,.018,.991),s.ring(0,0,5.35,1.73,1.69,.09,we,18,.12,.93);for(let i=0;i<7;i++)s.box(1.58-i*.119,.19+.153*i,5.37,.31,.145,.31-i*.014,Zt)}s.orient(),s.tube([0,0,.4],[0,0,5.2],2.32,1.44,Rt,24),s.orb(0,0,5.19,.31,.31,.53,we,28);for(let t=0;t<6;t++){let e=1.38-t*.189,i=5.27+.062*t;s.ring(0,0,i,e,e-.171,.134,Zt,60),s.ring(0,0,i+.073,e-.028,e-.051,.018,t%2?Rt:we,60)}for(let t=0;t<36;t++){s.orient(0,0,0,Re*t/36);let e=t%3===0;s.body([[5.18,1.39,0,.28,.068],[5.42,1.26,.15,.27,.096],[5.65,.71,.27,.083,.045],[5.72,.34,.14,.022,.014]],[Rt,Zt,Rt,St]),s.box(1.36,.09,5.48,.32,.092,.152,Zt),e&&(s.tube([1.49,.07,5.61],[.72,.24,5.73],.038,.013,we,5),s.body([[5.13,1.52,0,.26,.21],[5.57,1.48,0,.219,.152],[5.92,1.23,.14,.02,.021]],[Rt,Zt,Rt]))}return s.orient(),s.ring(0,0,.49,9.38,8.92,.42,Rt,96),s.ring(0,0,.72,9.16,9.12,.12,we,96),s.end()}function $x(){let s=new $e(397);s.tube([0,0,-3.9],[0,0,-.14],.48,1.05,Rt,40);for(let t=0;t<9;t++)s.ring(0,0,-.16-t*.29,1.13-t*.063,.69-t*.031,.19,t%3?Zt:we,40);s.tube([0,0,-.23],[0,0,.09],1.34,1.26,_t,52),s.ring(0,0,.115,1.33,1.26,.115,ts,72),s.ring(0,0,.18,1.152,1.13,.078,Je,72),s.ring(0,0,.246,.76,.55,.32,Rt,60),s.ring(0,0,.424,.69,.626,.039,Je,60),s.orb(0,0,.204,.54,.54,.52,we,36);for(let t=0;t<24;t++){let e=t*Re/24;s.orient(0,0,0,e),s.box(.978,0,.212,.38,.165,.198,t%3?St:Zt);for(let i=0;i<4;i++)s.box(.861+i*.077,0,.328,.045,.13,.052,i===0&&!(t%2)?Je:_t);s.box(.72,0,.425,.126,.079,.132,t%3?St:ts),s.tube([.58,.013,.445],[.241,.017,.665],.033,.018,Zt,6),t%3===0&&(s.body([[-1.24,1.37,0,.08,.06],[-.12,1.4,0,.288,.22],[.53,1.31,0,.156,.147],[.94,1.13,0,.025,.023]],[Rt,Zt,St,_t]),s.box(1.59,0,.035,.078,.12,.56,we),s.details(1.37,0,.27,.37,.39,.27,25,[_t,St,ts,Rt]))}return s.end()}function Kx(){let s=new $e;s.orb(0,0,0,.56,.56,.56,we);for(let t=0;t<4;t++)s.orient(0,0,0,Qn*.5*t),s.body([[-1.25,.23,0,.02,.01],[0,.76,0,.28,.33],[1.24,.48,0,.17,.21],[1.85,.31,0,.035,.041]],[Zt,Rt,Zt]);s.orient(),s.ring(0,0,0,1.52,1.37,.19,Zt,36),s.ring(0,0,.21,.89,.62,.16,Zt,36);for(let t=0;t<24;t++)s.orient(0,0,0,Re*t/24),s.box(1.39,0,.08,.21,.25,.16,Rt),s.box(1.37,0,.16,.104,.24,.025,t%4?St:we),s.tube([1.32,0,.04],[.72,.13,.37],.083,.037,Zt,5);return s.end()}function jx(){let s=new $e(67);s.orb(0,1.63,0,.226,.244,.235,de,20),s.orb(0,1.651,-.11,.214,.187,.184,fn,18),s.tube([0,1.32,0],[0,1.47,0],.205,.197,_t),s.orb(0,1.112,0,.254,.34,.211,St),s.box(0,1.125,.19,.412,.578,.207,_t),s.box(0,1.17,.291,.385,.43,.091,de),s.box(0,1.223,.344,.24,.09,.008,_t),s.box(0,1.241,.352,.125,.012,.008,Vi),s.orb(0,.795,0,.241,.205,.18,_t);for(let t of[-1,1])s.orb(t*.237,1.279,0,.092,.139,.142,de),s.tube([t*.239,1.253,0],[t*.332,.98,.033],.099,.085,St),s.tube([t*.332,.992,.033],[t*.32,.756,-.017],.074,.091,de),s.orb(t*.323,.695,-.054,.069,.128,.087,_t),s.tube([t*.115,.777,0],[t*.15,.416,t*.064],.118,.095,St),s.orb(t*.15,.436,t*.064,.101,.099,.112,_t),s.tube([t*.155,.394,t*.064],[t*.204,.105,t*.131],.107,.096,de),s.box(t*.204,.084,t*.132-.042,.19,.156,.279,_t),s.box(t*.116,.644,t*.077+.066,.151,.146,.128,_t);return s.end()}function Qx(){let s=new $e(113);s.box(0,-.13,1.8,16,.24,5.8,_t);for(let t=-10;t<11;t++)s.box(t*.775,-.027,1.8,.75,.048,5.75,t%3?St:_t),s.tube([t*.8,0,-.84],[t*.8,.73,-.84],.029,.029,St,6),t%4===0&&s.box(t*.8,.045,-.73,.25,.08,.12,Je);for(let t of[.73,.273])s.box(0,t,-.84,16,.051,.054,St);return s.box(-3,1.9,.6,1.35,9.65,2.4,St),s.details(-2.31,1.83,0,.66,5.5,2.56,92),s.end()}function tv(){let s=new $e;return s.body([[-.9,0,0,.12,.03],[0,.21,0,.66,.29],[1,.09,.13,.23,.06]],[St,_t,St,de]),s.end()}function ev(s){let t=new $e(139);t.body([[-7,0,-.15,.42,.38],[-3,0,0,1.3,.82],[5,0,0,1.54,1.14],[9,0,-.2,1.12,.66]],[St,_t,de,_t,St]);for(let e of[-1,1]){let i=e*3.16;if(t.body([[-12.7,i*.9,.04,.32,.27],[-10.3,i,.1,1.04,.75],[-4.5,i,.15,1.31,1.19],[5,i,.2,1.45,1.33],[8.5,i*.94,.22,1.15,.98]],[St,de,St,_t,_t,St]),t.box(i,.46,-3.2,2.58,1.72,1.28,Rs),t.box(1.66*e,-.2,3.6,3.4,.98,6.72,_t),t.box(1.72*e,.14,-2.14,2.67,.69,1.6,St),t.box(i*1.44,.2,.82,.12,.31,8.3,_t),t.box(i*1.47,.24,.78,.04,.068,6.8,Je),s){for(let n of[-.42,.63])ba(t,i*.957,n,9.27,.486,10);for(let n=0;n<13;n++){let r=-7.1+n*1.12;t.box(i,1.31-Math.max(0,-r-4)*.08,r,1.84,.23,1.01,n===3?Rs:n%4===0?_t:St),t.box(i-.62*e,1.45,r,.051,.018,.55,n%4?de:Je),t.box(i+e*1.18,-.32,r,.31,.63,.84,n%3?St:_t),t.box(i+e*1.355,-.25,r,.04,.053,.37,n%3?Je:de)}t.details(i,1.48,3,1.65,.54,6,55),t.details(i*.61,.18,2.27,1.4,1.16,7.9,46),t.box(i,.55,-10.44,1.56,.14,.14,fn),t.box(i,.58,-10.54,1.07,.035,.04,Je),t.tube([i,1.26,5.1],[i,3,5.38],.13,.024,_t,6)}else t.box(i,.14,8.58,1.42,.58,.1,Vi)}if(t.body([[-.45,0,.94,.6,.45],[1.7,0,1.67,1,1.13],[4.2,0,1.72,.87,1.09],[6,0,1.07,.4,.36]],[St,de,_t]),t.box(0,2.82,2.72,2.73,.49,1.55,St),t.box(0,2.8,1.93,2.21,.109,.12,Je),t.box(0,3.51,3.15,.46,1.39,.8,_t),s){t.details(0,1.34,-1.13,2.21,.45,5.24,54);for(let e=-2;e<=2;e++)t.tube([e*.28,2.87,3.22],[e*.31,4.98-Math.abs(e)*.59,3.45],.053,.016,St,5);for(let e of[-1,1])ba(t,.58*e,-.17,9.52,.45,10)}return t.end()}function iv(s){let t=new $e(429);t.body([[-9,0,0,.13,.1],[-3,0,0,.88,.53],[2,0,.18,1.4,.93],[7,0,.17,.62,.45]],[de,_t,St,_t]);for(let e of[-1,1]){let i=(n,r,a,o,l)=>t.plate(n.map(([h,d])=>[h*e,d]),r,a,o,l);i([[.58,-3.99],[6.91,4.48],[6.39,5.41],[1.14,3.63]],.21,.31,St,-.08),i([[1,-2.5],[5.88,4.12],[3.91,3.6],[1,1.5]],.43,.13,de,-.08),i([[3.89,1.1],[4.41,1.8],[4.41,4.18],[3.89,4.04]],.5,.12,Rs,-.08),t.body([[-3.9,1.54*e,0,.14,.15],[1,2.12*e,.02,.58,.71],[6.4,2.26*e,.13,.58,.51]],[_t,St,de]),s?(ba(t,e*2.26,.08,7,.5,10),t.body([[1.1,2.22*e,.16,.14,.18],[4.2,2.42*e,1,.12,1.11],[5.7,2.82*e,2.07,.05,.25]],[St,de,_t]),t.details(1.89*e,.62,2.9,.97,.36,5.63,25),t.box(6.51*e,-.25,4.42,.17,.1,.61,Vi)):t.box(2.26*e,.04,6.4,.72,.57,.17,Vi)}return t.body([[-4.17,0,.37,.21,.21],[-1.21,0,.72,.61,.63],[1.27,0,.67,.59,.36]],[fn,_t,fn]),t.end()}function nv(s,t){let e=new $e(981);if(e.body([[-7,0,0,.018,.05],[-2,0,.03,1.11,.71],[1,0,0,1.62,1.39],[5,0,.04,.52,.74],[6.52,0,0,.02,.13]],[Zt,Rt,Rt,Zt,Rt]),s==="sickle")for(let i of[-1,1])for(let n=0;n<2;n++){let r=t?13:5,a=(o,l)=>[1.9-1.1*o*o-7.95*o**3+n*(1.6+3*o),i*(.48+(8.35-2.1*n)*Math.sin(1.39*o)),n*.86+.81*o*o-.45*Math.sin(3.6*o),l*(1-o**3+.012),l*(.47-.458*o)];e.body(Array.from({length:r+1},(o,l)=>a(l/r,1.48-n*.41)),[Rt,Zt,Rt,Rt,Zt]);for(let o=0;o<r;o++){let l=h=>{let[d,u,c,f,m]=a(h,1.48-n*.41);return[u+i*f*.62,c+m,d]};(t||!n)&&e.tube(l(o/r),l((o+1)/r),.043,.024,we,4)}}else if(s==="halo")for(let i=0;i<3;i++){let n=i*Re/3;e.ring(0,0,1.77,5.65,4.36,1.28,[Zt,Rt,Zt,Rt],t?19:7,n+.063,n+Re/3-.14),e.ring(0,0,1.11,4.68,4.55,.05,we,t?19:7,n+.23,n+Re/3-.33),e.orient(0,0,0,n),e.body([[-8.48,4.96,0,.034,.016],[-1,4.5,0,.69,.43],[2,4.22,0,.83,.89],[5.46,2,0,.43,.29],[6.18,.17,0,.16,.15]],[Zt,Rt,Rt]),e.orient()}else for(let i of[-1,1]){e.body([[-12,i*1.61,0,.021,.014],[-2,i*1.94,0,.6,.7],[3,i*2.82,0,.56,1.13],[8,i*3.41,.14,.02,.05]],[Rt,Zt,Rt]),e.tube([i*1.61,.036,-11],[i*2,.68,-2],.016,.052,we,4);for(let n of[-1,1])e.body([[-3,i*.96,0,.062,.11],[1,i*1.4,n*.66,1,.63],[4,i*1.65,n*2,.58,.72],[6.21,i*1.32,n*4.31,.02,.06]],[Zt,Rt,Rt])}if(t){for(let i=0;i<4;i++)e.ring(0,0,2.98+i*.46,1.63-i*.16,1.47-i*.17,.19,Rt,14);e.details(0,1.17,.35,1.6,.31,3.1,36,[Rt,Zt,Rt])}return e.orb(0,.05,1.01,.56,1.49,.89,we,t?12:6),e.end()}var Il=["carrier","kestrel","sickle","halo","spire"];function mf(){let s={dragon:Gx(),station:qx(),wreck:Xx(),arch:Yx(),crown:Jx(),reactor:$x(),sovereign:Zx(),anchor:Kx(),deck:Qx(),eva:jx(),shard:tv(),human2:Mh(2),human1:Mh(1),human0:Mh(0),alien2:Sh(2),alien1:Sh(1),alien0:Sh(0)};s.sovereign.scale(.49,.69,1);for(let t of Be){let e=s[t.model]||Wx(t),i=new $e(581);for(let r of[-1,1])for(let[a,o,l]of t.vents){let h=[a*r,o+.31,l-.36],d=[(a+.27)*r,o-.06,l+.12];i.tube(h,d,.43,.31,_t,12),i.tube(d,[(a+.31)*r,o-.11,l+.2],.32,.29,St,12),i.tube([(a+.31)*r,o-.11,l+.2],[(a+.32)*r,o-.12,l+.21],.185,.18,Vi,12)}for(let[r,a,o]of t.ports)i.tube([r,a,o+1.32],[r,a,o+.13],.24,.18,_t,10),i.tube([r,a,o+.14],[r,a,o+.02],.2,.2,St,10),i.tube([r,a,o+.02],[r,a,o],.13,.15,t.model==="swift"?Je:Vi,10);let n=i.end();for(let r of["position","paint","normal"]){let a=e.attributes[r],o=n.attributes[r],l=new Float32Array(a.array.length+o.array.length);l.set(a.array),l.set(o.array,a.array.length),e.setAttribute(r,new Oe(l,a.itemSize))}e.computeBoundingSphere(),s[t.model]=e}for(let t of Il)for(let e=0;e<2;e++)s[t+e]=t==="carrier"?ev(e):t==="kestrel"?iv(e):nv(t,e);return s}var sv=new wi,{sin:Qi,cos:Is}=Math,rv={sickle:"\u6708\u9570\u7A81\u88AD\u8230",halo:"\u68F1\u73AF\u62A4\u536B\u8230",spire:"\u957F\u68D8\u5DE1\u6D0B\u8230",alien:"\u65AD\u73AF\u622A\u51FB\u8230",human:"\u5DE1\u6D0B\u8230",carrier:"\u53CC\u4F53\u822A\u6BCD",kestrel:"\u6E38\u96BC\u62A4\u822A\u673A"},av=["alien","sickle","spire","halo"],ov=["human","kestrel","carrier"],yf=11.55,Ah=200*22.08/19.23,Eh=Ah/(16.1*6.24),ei=new k,gf=new Ge,xf=new k(0,0,-1),vf=(s,t,e)=>Math.max(t,Math.min(e,s)),Dl=class{constructor(){this.rnd=Hi(571),this.ships=[],this.hostiles=[],this.allies=[],this.rift={p:new k,rot:new Ge,born:-100,flash:-100,open:!1,next:8.6,side:1,queue:[]};for(let t=0;t<28;t++)for(let e of[!1,!0]){if(t>=22&&!e)continue;let i={id:t,screen:t>=10&&t<22,jumper:t>=22,alien:e,kind:e?"alien":"support",formation:!0,active:!1,wing:t%3,p:new k,v:new k,rot:new Ge,aim:new k,phase:this.rnd()*6.28,ready:0,until:-100,depart:-100,born:-100,attackedAt:-100,serial:0};this.ships.push(i),(e?this.hostiles:this.allies).push(i)}}spawn(t,e,i){let n=t.id,r=t.alien?1:-1,a=n%2?-1:1,o=t.alien?e.boss:e.home;if(t.serial++,t.active=!0,t.born=e.t,t.depart=e.t,t.attackedAt=-100,t.enemy=null,t.wounds=[],t.fxAt=-10,t.hull=t.alien?av[(n+t.serial-1)%4]:ov[(n+t.serial-1)%3],t.screen&&(t.wing=(n-10)%4,t.group=Math.floor((n-10)/4),t.hull=t.wing===0?t.alien?["spire","halo","spire"][t.group]:["human","carrier","human"][t.group]:t.alien?["alien","sickle","halo","alien"][(n+t.serial)%4]:n%2?"human":"kestrel"),t.name=rv[t.hull],t.scale={human:1.56,kestrel:1.04,carrier:2.46,sickle:1.04,halo:1.45,alien:1.17,spire:1.89}[t.hull]*(1+this.rnd()*.19),t.screen&&(t.scale=t.wing===0?[3.84,5.59,6.95][t.group]:1.37+this.rnd()*.94),t.hit=t.scale*(t.hull==="sickle"?6:5.3),t.hp=t.max=t.scale>2?4:t.hull==="halo"?3:t.hull==="sickle"?1:2,t.lane=t.alien?t.jumper||n<2?"hunter":n===9?"guard":n===2||n===5?"attack":"sweep":n%3===1?"guard":"attack",t.screen&&(t.lane="screen"),t.next=e.t+(t.screen?.05+this.rnd()*1.82:(i?1.3:.7)+this.rnd()*1.64+n*.12),t.until=-100,t.p.copy(o.p).add(ei.set(r*(74+23*n),a*(53+n*9),t.alien?-865:115)),i&&t.screen)this.position(t,e,e.t-e.startAt),t.p.copy(ei);else if(i)if(t.alien){let l=[382,640,956,1320,1810,2450,3010][n];t.p.set(.32*l+a*(72+n*31),.1*l+a*(48+n*19),-l)}else t.p.set(-64-n*45,17+a*25*(n+1),-126-n*105);t.v.set(-r*14,a*3,r*28),t.rot.setFromUnitVectors(xf,ei.copy(t.v).normalize())}incursions(t,e){let i=this.rift,n=t.t;if(!i.open&&e>=i.next&&t.alive&&!t.returning&&!t.docked&&!t.ray.arc.active&&t.ray.until<=-1.26&&t.nextPulse-n>4.3){let a=this.hostiles.filter(l=>l.jumper&&!l.active&&e>=l.ready);if(i.next=e+4,!a.length)return;let o=Math.min(538+this.rnd()*173,Math.max(368,t.pos.distanceTo(t.boss.p)-1300));if(i.side*=-1,i.rot.copy(t.control),i.p.set(i.side*o*(.24+.19*this.rnd()),o*(this.rnd()*.18-.123),-o).applyQuaternion(i.rot).add(t.pos),t.field.distance(i.p,146)<146)return;i.born=n,i.open=!0,i.size=o*.117,i.queue=a.slice(0,t.phase===0?2:3),i.next=e+17+this.rnd()*10,t.s.sound("rift",.68,i.side*.59)}if(!i.open)return;let r=n-i.born;for(let a=0;a<i.queue.length;a++){let o=i.queue[a];if(!o||r<1.23+a*.41)continue;this.spawn(o,t,!1);let l=[0,-1,1][a];o.p.copy(i.p).add(ei.set(l*i.size*.26,(a-1)*i.size*.14,6).applyQuaternion(i.rot)),o.v.set(l*29,(a-1)*11,113).applyQuaternion(i.rot),o.aim.copy(o.p).add(ei.set(l*161,(a-1)*67,305).applyQuaternion(i.rot)),o.rot.setFromUnitVectors(xf,ei.copy(o.v).normalize()),o.next=n+2.15+.23*a,i.queue[a]=null,i.flash=n,t.s.sound("pass",.21,i.side*.52)}r>3.31&&(i.open=!1,i.queue.length=0)}position(t,e,i){let n=t.group,r=t.wing,a=t.alien?1:-1,o=r===0,l=i*(.072+n*.011)+n*1.7+(t.alien?.41:0)+r*.09,h=[434,1030,1750][n],d=[46,44,40][n],u=26*Math.min(24,i)+Math.max(0,i-24)*d,c=u<2460?u:2460+860*(1-Math.exp(-(u-2460)/860)),f=h+c+Qi(l*.94)*91*a+(o?0:[0,-69,94,41][r])+a*[136,228,311][n],m=[164,293,512][n]+[0,74,42,-58][r]+65*Qi(l)+a*19*Is(l*1.73),x=[-25,-104,151][n]+[0,29,-49,51][r]+43*Is(l)+39*a;ei.set(c*.46+h*.13+a*m,x+c*.155,-f)}step(t,e,i){this.incursions(t,i);let n=i<18?7:t.phase<2?9:10;for(let r of this.ships){let a=r.id,o=r.alien?1:-1,l=a%2?-1:1;if(!r.active){if(r.jumper||!r.screen&&a>=(r.alien?n:8)||i<r.ready)continue;this.spawn(r,t,!r.serial&&(r.screen||a<7)&&i<6)}let h=r.phase+i*(r.hull==="sickle"?.57:.24+a*.013),d=r.alien?t.home:t.boss,u=r.alien?t.boss:t.home,c=r.lane==="hunter",f=r.lane==="guard",m={human:65,kestrel:97,carrier:51,alien:75,sickle:110,spire:60,halo:73}[r.hull],x=r.p.distanceTo(u.p);if(r.jumper&&t.t-r.born<2.82)ei.copy(r.aim);else if(!r.jumper&&r.born>t.startAt+5&&t.t-r.born<3.6)ei.copy(u.p).add(Pl(250*o+14*a,l*(r.alien?605:163),525*o));else if(r.screen)this.position(r,t,i);else if(r.lane==="sweep"){let p=vf(-t.pos.z+630+135*(a%3)+187*Qi(h*.66),670,4100);ei.set(p*.46+l*(192+121*Is(h)),p*.15+l*(90+85*Qi(h*.83)),-p)}else if(c&&!t.docked&&(!r.jumper||t.t-r.born<18)){let p=r.hull==="sickle"?111:r.hull==="spire"?391:189;ei.copy(t.pos).add(Pl(p*Is(h),l*55+57*Qi(h*1.43),p*Qi(h)))}else if(f)ei.copy(u.p).add(Pl(-o*(178+126*Is(h)),l*123+93*Qi(h*1.2),o*(r.alien?1070:350)+128*Qi(h)));else{let p=175+37*a+104*Qi(h*.61);ei.copy(d.p).add(Pl(o*p+107*Is(h),l*(68+a*13)+84*Qi(h),-o*((r.alien?209:994)+83*Is(h)))),!r.alien&&r.p.distanceToSquared(d.p)>1500**2&&(ei.x-=340)}x<315&&r.hp<r.max&&t.t-r.fxAt>2.2&&(r.hp=Math.min(r.max,r.hp+e*.61)),ei.sub(r.p).multiplyScalar(.79);let g=ei.lengthSq()>1650**2&&r.serial>0&&r.born>t.startAt+5&&!r.jumper;if(ei.clampLength(0,g?m*2.08:r.screen?Math.max(72,m):m),r.v.lerp(ei,1-Math.exp(-e*(r.hull==="sickle"?2.08:1.19))),r.p.addScaledVector(r.v,e),r.v.lengthSq()>.04){let p=ei.copy(r.v).normalize();gf.setFromEuler(sv.set(Math.asin(vf(p.y,-.96,.96)),Math.atan2(-p.x,-p.z),.23*Qi(h),"YXZ")),r.rot.slerp(gf,1-Math.exp(-e*2.25))}}}},lv=new k;function Pl(s,t,e){return lv.set(s,t,e)}var Mr=()=>new k,_f=new k(0,0,1),br=Mr(),Ch=Mr(),bf=Mr(),cv=new Ge,Mf=new an;function Sf(s){let t={};for(let e of["sovereign","arch","crown","anchor","reactor","carrier1"]){let i=s[e],n=i.attributes.position,r=[];i.computeBoundingBox();for(let a=0;a<n.count;a+=72){let o=new Oi,l=Math.min(a+72,n.count);for(let h=a;h<l;h++)o.expandByPoint(br.fromBufferAttribute(n,h));r.push({bounds:o,i:a,end:l})}t[e]={vertices:n,boxes:r,box:i.boundingBox}}return(e,i,n,r)=>{let{vertices:a,boxes:o,box:l}=t[e.hull],h=n/e.scale;if(br.subVectors(i,e.p).applyQuaternion(cv.copy(e.rot).invert()).multiplyScalar(1/e.scale),l.distanceToPoint(br)>h)return n;for(let{bounds:u,i:c,end:f}of o)if(!(u.distanceToPoint(br)>h))for(let m=c;m<f;m+=3){Mf.setFromAttributeAndIndices(a,m,m+1,m+2),Mf.closestPointToPoint(br,Ch);let x=Ch.distanceTo(br);x<h&&(h=x,bf.copy(Ch))}let d=h*e.scale;return d<n-1e-6?(r.copy(bf).multiplyScalar(e.scale).applyQuaternion(e.rot).add(e.p),d):n}}var Ll=class{constructor(t){this.r=t,this.waves=Array.from({length:5},()=>new be),this.contact=Mr(),this.nearest=Mr(),this.tmp=Mr(),this.rim={hull:"arch",rot:new Ge,scale:101.6},this.crown={hull:"crown",rot:new Ge,scale:100},this.reset()}reset(){this.broken=this.last=-10,this.next=0,this.crown.wounds=[],this.rim.wounds=[],this.hitPart=null;for(let t of this.waves)t.set(0,0,0,-10)}bind(t){this.g=t,this.rim.p=this.crown.p=t.boss.p,this.parts=[t.boss,this.crown,this.rim,...t.nodes,t.reactor]}center(t,e){let i=this.g;this.rim.rot.setFromAxisAngle(_f,.32+i.t*.013).premultiply(e),this.crown.rot.setFromAxisAngle(_f,.21+i.t*.008).premultiply(e),i.boss.rot.copy(e).multiply(i.hullTilt),i.boss.scale=Ah}distance(t,e=$n){if(this.nearPart=null,!this.r.closest||this.g.boss.p.distanceToSquared(t)>(2400+e)**2)return e;for(let i of this.parts)if(i.active!==!1){let n=this.r.closest(i,t,e,this.nearest);n<e&&(this.nearPart=i,e=n)}return e}intersect(t,e,i){if(this.hitPart=null,!this.r.trace||!this.g.boss.active)return null;let n=t.distanceTo(e)+6,r=null;for(let a of i?[i]:this.parts){if(a.active===!1)continue;let o=this.r.trace(a.hull,a.p,a.rot,a.scale,t,e,!0);if(!o)continue;o.multiplyScalar(a.scale).applyQuaternion(a.rot).add(a.p);let l=t.distanceTo(o);l<n&&(n=l,r=this.contact.copy(o),this.hitPart=a)}return r}ripple(t,e){this.waves[this.next].set(t.x,t.y,t.z,e),this.next=(this.next+1)%this.waves.length,this.last=e}};var hv=new k(0,1,0),uv=`
varying vec2 st;
varying vec3 viewDir,wall;
void main(){
 st=uv;
 vec4 p=modelMatrix*vec4(position,1.);
 viewDir=cameraPosition-p.xyz;
 wall=mat3(modelMatrix)*normal;
 gl_Position=projectionMatrix*viewMatrix*p;
}`,dv=`
varying vec2 st;
varying vec3 viewDir,wall;
uniform float t,fixedAxis,beamLength;
void main(){
 float z=st.y*beamLength;
 float edge=1.-abs(dot(normalize(viewDir),normalize(wall)));
 float phase=z/173.-t*(1.1+fixedAxis*.82);
 float d=abs(fract(phase)-.5);
 float aa=max(.0025,fwidth(phase));
 float band=(1.-smoothstep(.003,.008+aa,d))*min(1.,.021/aa);
 float seam=abs(fract(st.x*12.+.5)-.5);
 float thin=1.-smoothstep(.005,.012+fwidth(st.x)*12.,seam);
 float fade=1.-smoothstep(2100.,5300.,length(viewDir));
 float l=.025+.19*pow(edge,7.)+.49*band+.11*thin;
 vec3 colour=mix(vec3(1.,.18,.032),vec3(1.,.048,.021),fixedAxis);
 gl_FragColor=vec4(colour*l*fade*(.67+.44*fixedAxis),1.);
}`,fv=`
varying vec2 st;
uniform float t,age,burst;
uniform sampler2D noiseMap;
float clouds(vec2 p){return texture2D(noiseMap,p).g;}
void main(){
 vec2 p=(st*2.-1.)*1.72;
 p=mat2(.988,.154,-.154,.988)*p;
 float r=length(p);
 if(r>1.7)discard;
 vec2 n=p/max(.001,r);
 float a=atan(p.y,p.x);
 float spin=t*1.28+r*5.3;
 vec2 s=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*n;
 float f=clouds(s*.39+r*.34+t*.041);
 float v=clouds(s*.85+f*.31+t*.09);
 float curl=.6*f+.4*v;
 float lens=abs(r-.69-.046*(curl-.5));
 float ring=exp(-lens*25.)+.84*exp(-lens*65.);
 float glow=exp(-lens*5.9);
 float wisp=pow(.5+.5*cos(r*89.+11.*curl+5.*a+4.*t),4.);
 float dust=pow(max(0.,curl),2.8)*(.67+wisp)*smoothstep(.57,.84,r)*(1.-smoothstep(.8,1.53,r));
 float horizon=1.-smoothstep(.636,.707,r);
 float chord=abs(p.y-.107*sin(p.x*2.)-.08*curl+.046);
 float disk=exp(-chord*(32.-18.*curl))*(1.-smoothstep(.75,1.63,r))*(1.-horizon);
 float lensed=abs(p.y+.16*sqrt(max(0.,1.-p.x*p.x*1.6))-.125*p.x);
 float arc=exp(-lensed*57.)*smoothstep(.15,.75,abs(p.x))*(1.-smoothstep(.74,1.37,r));
 float side=clamp(.68-.49*n.x+.3*n.y,.15,1.2);
 float ray=exp(-abs(p.y+.036)*103.)*(1.-smoothstep(.68,1.68,r))*(1.-horizon);
 float wave=exp(-38.*abs(r-.69-.71*fract(age*.83)))*.2;
 float fade=1.-smoothstep(1.32,1.68,r);
 vec3 light=vec3(.35,.095,.97)*(glow*.77+dust*2.27+disk+wave)
           +vec3(.58,.58,1.3)*(ring*(.29+curl)+ray*.74+disk*.67)
           +vec3(1.5,1.21,2.)*(exp(-lens*117.)+dust*disk)*.94;
 light*=side*(.75+burst*.88)*smoothstep(.38,.724,r);
 light+=vec3(.57,.41,.99)*arc*(.48+curl);
 light+=vec3(.38,.62,1.1)*burst*burst*exp(-r*r*14.)*.26;
 float alpha=max(horizon,clamp((glow+disk+ray+dust*3.+wave)*2.2,0.,1.))*fade;
 gl_FragColor=vec4(vec3(.0009,.0007,.003)+light*fade,alpha);
}`,wf=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s));function Tf(s){let t=new bn,e={t:s.t,noiseMap:s.noiseMap,age:{value:0},burst:{value:0},fixedAxis:{value:0},beamLength:{value:8200}};function i(a,o,l){let h=new We({uniforms:e,vertexShader:uv,fragmentShader:o,transparent:!0,depthWrite:!1,side:Ke});h.forceSinglePass=!0,l&&(h.blending=Cn);let d=new Ue(a,h);return d.renderOrder=1.35,t.add(d),d}let n=i(new oa(1,1,1,64,1,!0),dv,!0),r=i(new hn(2,2),fv,!1);return t.sync=a=>{let o=a.ray,l=a.fleet.rift;if(n.visible=o.until>0&&a.alive,r.visible=l.open,t.visible=(n.visible||r.visible)&&!a.solved&&!a.failed,n.visible&&(n.position.copy(o.source).addScaledVector(o.direction,o.reach*.5),n.quaternion.setFromUnitVectors(hv,o.direction),n.scale.set(o.dangerRadius,o.reach,o.dangerRadius),e.beamLength.value=o.reach,e.fixedAxis.value=o.locked?1:0),r.visible){let h=a.t-l.born;r.position.copy(l.p),r.quaternion.copy(l.rot),r.scale.setScalar(l.size*1.72*wf(h/.88)*wf((3.31-h)/.92)),e.age.value=h,e.burst.value=Math.exp(-Math.max(0,a.t-l.flash)*5.8)+.65*Math.exp(-Math.abs(h-.81)*7)}},t}var Sr={value:.39},wr=`
// Display RGB. Fit from the user's graded film and the corresponding game frame.
// The warm branch keeps amber ground lights and copper sails distinct from the
// neutral shoulder on the blue planet. Intensity is mixed in display space.
uniform float goldAmount;
vec3 goldToe(vec3 x) {
    vec3 a = clamp(x + .055, 0., .11);
    return max(x - .055, vec3(0.)) + a*a*(1./.22);
}
vec3 darkGold(vec3 raw) {
    vec3 c = clamp(raw, 0., 1.);
    float u = .5*(c.r+c.b), d = c.b-c.r;
    float grey = u-.128 + .265*max(u-.240,0.) + .064*max(u-.62,0.) + .076*max(u-.80,0.)
              + d*(.39-1.15*u+.235*d) - .096*(c.g-u);
    float cold = min(goldToe(vec3(grey)).x, .963+.025*u);
    float y = dot(c,vec3(.22,.68,.10)), a = c.r-y, z = c.b-y;
    float w = 1.19*y-.165+.089*max(y-.47,0.);
    vec3 warm = vec3(w) + a*vec3(1.19,-.52+.71*y,-.55+.33*y)
                        + z*vec3(-.50+.88*y,.5-.85*y,.74-.49*y);
    float k = smoothstep(-.004,.064,c.r-c.b)*smoothstep(-.065,.003,c.r-c.g);
    return mix(c,mix(vec3(cold),clamp(goldToe(warm),0.,1.),k),goldAmount);
}
`;function Af(s){let t=[],e=[],i=[],n=[];function r(m,x){let g=-1,p=(E,M,_)=>{t.push((E/836-1)*_,(1-M/470.5)*_,-_),e.push(Math.max(.001,Math.min(.999,E/1672)),Math.max(.001,1-M/941)),n.push(x)};for(let[E,M,_,I,R,P=R]of m){let N=n.length;p(E,M,R),p(_,I,P),g!==-1&&i.push(g,g+1,N,N,g+1,N+1),g=N}}let a=[[-67,-25,354,1.54],[-34,6,410,1.47],[-7,29,460,1.44],[4,48,505,1.4],[31,74,560,1.36],[64,101,615,1.31],[95,126,675,1.24],[119,150,725,1.2],[130,163,755,1.17],[143,176,782,1.13],[150,182,800,1.11],[153,184,815,1.1],[153,185,830,1.08],[148,184,841,1.06],[129,181,865,1.04]];r(a.map(([m,x,g,p])=>[x,g,m,g,p]),1),r(a.map(([m,x,g,p])=>[1672-x,g,1672-m,g,p]),1),r([[-42,920],[0,902],[68,880],[120,855],[156,846],[186,841],[287,847],[330,843],[400,833],[510,817],[605,846],[681,862],[721,859],[775,859],[782,846],[870,846],[882,858],[967,860],[1039,856],[1143,822],[1307,840],[1379,847],[1463,844],[1513,841],[1566,862],[1672,897],[1715,912]].map(([m,x])=>[m,x,m,991,.96+.08*Math.abs(m-836)/836,.62]),2);let l=new di;l.setIndex(i),l.setAttribute("position",new Oe(t,3)),l.setAttribute("uv",new Oe(e,2)),l.setAttribute("zone",new Oe(n,1)),s.wrapS=on;let h=new k,d=new be,u=new k,c=new We({uniforms:{goldAmount:Sr,skin:{value:s},head:{value:h},lamp:{value:d},lightDir:{value:u}},depthTest:!1,depthWrite:!1,side:Ke,vertexShader:`
    attribute float zone;
    varying vec2 tex;varying float rim;
    uniform vec3 head;
    void main(){
      tex=uv;rim=zone;
      vec3 a=position-head;
      gl_Position=vec4(a.xy,0.,-a.z);
    }`,fragmentShader:wr+`
    varying vec2 tex;varying float rim;
    uniform sampler2D skin;
    uniform vec3 lightDir;
    uniform vec4 lamp;
    void main(){
      vec3 base=texture2D(skin,tex).rgb;
      float x=tex.x,y=tex.y,lit=clamp(dot(base,vec3(.3,.5,.2))*2.7,.0,1.);
      float key=clamp(.68+(.5-x)*lightDir.x*-.8+lightDir.y*.27,.36,1.24);
      vec3 steel=base*(.69+.35*key);
      // Glancing light, throttle indicators and damage reflection in the frame.
      if(rim<1.5){
        // The brushed inside of the pillars reflects the sky only at grazing angles.
        float edge=min(x,1.-x);
        float rail=smoothstep(.012,.06,edge);
        steel=mix(steel*.82,vec3(.027,.045,.062)+steel*.43,rail*.76);
      }
      steel+=vec3(.15,.34,.54)*(lamp.y*.26+lamp.x*.44)*(.09+lit);
      steel+=vec3(.52,.12,.038)*lamp.z*(.09+lit);
      if(rim>1.5){
        float blue=smoothstep(.042,.19,base.b-base.r);
        steel+=vec3(.06,.4,.6)*blue*(.3+.24*sin(lamp.w*2.6)+lamp.y*.4);
        steel+=vec3(.09,.28,.5)*blue*(1.-smoothstep(.0,.093,abs(fract(x*2.-lamp.w*.38)-.5)));
      }
      gl_FragColor=vec4(darkGold(steel),1.);
    }`}),f=new Ue(l,c);return f.frustumCulled=!1,f.sync=(m,x)=>{let{t:g,strafe:p,recoil:E,bank:M,shift:_,barrier:I,shipSpec:R}=m;h.set(p*.008+M*.009,.002*Math.sin(g*1.8)+.005*E,.005*E-.021*_),u.copy(m.sun).transformDirection(x.matrixWorldInverse);let P=I<=.4*R.shield;d.set(E,m.drive,Math.min(1,m.hurt+(P?.36+.16*Math.sin(g*5.1):0)),g)},f}function Ef(){let t=new Uint8Array(1048576),e=Hi(338143);for(let n=0;n<3;n++){let r=[6,14,31][n],a=Float32Array.from({length:r**3},e),o=0;for(let l=0;l<64;l++)for(let h=0;h<64;h++)for(let d=0;d<64;d++){let u=d*r/64,c=h*r/64,f=l*r/64,m=u|0,x=c|0,g=f|0;u-=m,c-=x,f-=g,u*=u*(3-2*u),c*=c*(3-2*c),f*=f*(3-2*f);let p=0;for(let E=0;E<8;E++){let M=E&1,_=E>>1&1,I=E>>2;p+=a[(m+M)%r+r*((x+_)%r+r*((g+I)%r))]*(M?u:1-u)*(_?c:1-c)*(I?f:1-f)}t[o+n]=Math.round(p*255),t[o+3]=255,o+=4}}let i=new er(t,64,64,64);return i.format=Ti,i.minFilter=i.magFilter=ai,i.wrapS=i.wrapT=i.wrapR=ln,i.needsUpdate=!0,i}var Cf=`
attribute vec3 startP,energy;
attribute vec4 param;
varying vec3 ray,center;
varying vec4 k;
varying float amp;
void main(){
 k=param; center=startP-cameraPosition; amp=energy.x;
 vec3 eye=(viewMatrix*vec4(startP,1.)).xyz;
 vec3 plane=eye+vec3(position.xy*k.x*2.38,0.);
 ray=transpose(mat3(viewMatrix))*plane;
 gl_Position=projectionMatrix*vec4(plane,1.);
}`,Rf=`
precision highp sampler3D;
uniform sampler3D vapor;
uniform vec3 sun;
uniform mat4 projectionMatrix;
uniform float quality;
varying vec3 ray,center;
varying vec4 k;
varying float amp;
float density(vec3 p){
 vec3 x=texture(vapor,p).rgb;
 vec3 y=texture(vapor,p.zxy*2.34+.14*x).rgb;
 return dot(x,vec3(.412,.178,.12))+dot(y,vec3(.158,.083,.049));
}
void main(){
 vec3 dir=normalize(ray);
 float along=dot(dir,center);
 vec3 side=(along*dir-center)/k.x;
 float h=1.-dot(side,side);
 if(h<=0.||along<0.)discard;
 float alpha=0.,start=-sqrt(h),age=k.z;
 float count=quality>1.5?19.:12.;
 float stepLen=-2.*start/count;
 float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 float depth=along;
 vec3 light=vec3(0.);
 float shift=k.w*17.;
 vec3 shift3=vec3(shift,shift*.573,shift*2.73);
 for(int i=0;i<19;i++){
   if(float(i)>=count||alpha>.989)break;
   float s=start+(float(i)+noise)*stepLen;
   vec3 p=side+dir*s;
   vec3 q=p*(.76-.14*age)+shift3+vec3(.16,-.24,.07)*age;
   float dist=length(p);
   float d=density(q);
   float f=(.664-dist)+(d-.51)*1.63;
   float mass=smoothstep(-.069,.172,f)*(1.-smoothstep(.71,1.,age));
   if(mass<.004)continue;
   float temp=clamp(.806-.914*age-.649*dist+1.93*(d-.512)+.316*f,0.,1.);
   float front=max(.0,d-density(q+sun*.048));
   vec3 coal=vec3(.004,.006,.011)+vec3(.112,.124,.158)*(.09+front*4.)*(.34+d);
   vec3 flame=mix(vec3(.69,.045,.003),vec3(4.6,.762,.047),smoothstep(.28,.784,temp));
   flame=mix(flame,vec3(7.7,4.24,1.63),smoothstep(.785,1.,temp));
   vec3 lit=coal+flame*temp*temp*amp;
   float amount=(1.-exp(-mass*stepLen*10.6))*(1.-alpha);
   if(alpha<.12)depth=along+s*k.x;
   light+=amount*lit;
   alpha+=amount;
 }
 if(alpha<.006)discard;
 vec4 pos=projectionMatrix*vec4(mat3(viewMatrix)*(dir*depth),1.);
 gl_FragDepth=.5+.5*pos.z/pos.w;
 gl_FragColor=vec4(light/max(alpha,.001),alpha);
}`;function If(s,t=jn,e=[]){let i=[],n=[],r=[];function a(u,c,f,m,x,g=0){for(let p=0;p<3;p++){let E=i.length/3;for(let M=0;M<=18;M++)for(let _=0;_<=32;_++)if(i.push(u,c,f),n.push(_/32,M/18,m,x+p*.1),_<32&&M<18){let I=E+M*33+_;r.push(I,I+1,I+33,I+33,I+1,I+34)}}}t.forEach((u,c)=>a(...u,c));for(let u of[-1,1])e.forEach(([c,f,m],x)=>a(u*(c+.31),f-.12,m+.21,.56,(u>0?20:10)+x));let o=new di;o.setAttribute("position",new Oe(i,3)),o.setAttribute("chamber",new Oe(n,4)),o.setIndex(r);let l=`
 attribute vec4 chamber;
 uniform float t,drive,jetSide;
 varying vec4 flow;
 varying vec2 spin;
 void main(){
   float a=chamber.x*6.2831853,q=chamber.y,id=floor(chamber.w+.01),shell=fract(chamber.w+.01)*10.-.1;
   float power=drive*(1.+.024*sin(t*17.1+id)+.033*cos(t*9.+id*2.));
   bool vent=id>=10.;
   float flank=id>=20.?1.:-1.;
   if(vent)power=max(0.,-flank*jetSide)*(.97+.06*cos(t*28.+id*4.));
   float len=vent?power*13.94:-.379+power*2.43;
   float f=1.-q;
   float rad=(.287+.143*shell)*(.89+.11*sin(q*13.-.72))*pow(max(f,.002),.63);
   float v=sin(9.*a+t*2.35+q*1.5)+sin(4.*a-t*1.87);
   rad*=1.+v*.037*q;
   vec3 loc=vec3(cos(a)*rad,sin(a)*rad,-.615+q*(len+.56));
   if(vent){
    vec3 axis=normalize(vec3(.59*flank,-.86,1.01)),side=normalize(cross(axis,vec3(0,1,0)));
    float edge=1.+.21*sin(24.*q+t*1.85)+.42*q;
    loc=(side*loc.x+cross(axis,side)*loc.y)*edge*(1.+shell*.31)+axis*(q*len);
    loc.z+=q*q*power*3.1;
    loc*=smoothstep(.0,.135,power);
   }
   flow=vec4(q,power,id,shell);spin=vec2(cos(a),sin(a));
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position+loc*chamber.z,1.);
 }`,h=`
 uniform sampler2D noiseMap;uniform float t,shine,back;
 varying vec4 flow;varying vec2 spin;
 void main(){
  float x=flow.x,p=flow.y,layer=flow.w,f=max(.0,1.-x);
  vec2 st=vec2(atan(spin.y,spin.x)/6.2831853,x*.31-t*.73+flow.z*.61);
  vec2 n=texture2D(noiseMap,st*vec2(1.,.89)).rg;
  float den=pow(f,1.92+layer*.25)*(.69+.48*n.y+.18*n.x);
  vec3 col=mix(vec3(2.78,3.57,4.21),vec3(.033,.22,.68),smoothstep(.0,.62,x+layer*.161));
  float power=.011+min(.46,p*p*.47);
  if(flow.z>=10.){
    float diamonds=.61+.39*cos(39.*x-1.3*sin(5.*x+t*2.8));
    den=pow(f,1.45)*(.48+.62*n.x+.17*n.y)*(.68+.55*diamonds);
    power=p*.525;
    col=mix(vec3(2.16,3.71,4.8),vec3(.074,.44,1.92),smoothstep(.0,.45,x+layer*.14));
  }
  gl_FragColor=vec4(col*den*power*(back>.5?shine:1.)*(1.-layer*.271),1.);
 }`,d=new Ue(o,new We({uniforms:s,vertexShader:l,fragmentShader:h,transparent:!0,blending:Cn,side:Ke,depthTest:!0,depthWrite:!1}));return d.material.forceSinglePass=!0,d.frustumCulled=!1,d.renderOrder=3,d}var Pf="varying vec2 screen;void main(){screen=uv;gl_Position=vec4(position.xy,0.,1.);}",Df=`
varying vec2 screen;
uniform float t,timeFlight,ratio,tanFov,drive,gate,fold,back,opening,heat,kick,pulse,fade,bars,quality;
uniform vec3 sun,planet,flare;
uniform mat3 cam;
uniform sampler2D noiseMap;
const float PI=3.141592654;
float sat(float v){return clamp(v,0.,1.);}
float noise(vec2 v){return texture2D(noiseMap,v).r;}
float haze(vec2 v){return texture2D(noiseMap,v).g;}
float hsh(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
`,Lf=Df+`
uniform sampler2D day,night,clouds,stars,moon;
vec2 sphere(vec3 n){
 return vec2(atan(n.x,n.z)*.159154943+.5,asin(clamp(n.y,-1.,1.))*.318309886+.5);
}
vec3 galaxy(vec3 rd){
 vec3 d=rd;d.xy=mat2(.877,-.481,.481,.877)*d.xy;
 vec2 uv=sphere(d.zxy);uv.x+=.16;
 vec3 field=texture2D(stars,uv).rgb;
 float lamp=pow(max(dot(rd,sun),0.),35.);
 float veil=pow(1.-abs(d.y)*.91,5.);
 vec2 n=rd.xy/(1.45+abs(rd.z))*.88+rd.z*.18;
 float dust=haze(n*1.31)*.72+haze(n*.6)*.47;
 float neb=pow(sat(dust-.185),3.)*veil;
 vec3 color=vec3(.00044,.00097,.0017)+field*field*.92+field*vec3(.017,.028,.062)+neb*mix(vec3(.038,.062,.137),vec3(.17,.06,.026),smoothstep(.35,.76,haze(n*2.1)));
 color+=vec3(.006,.009,.012)*pow(1.-abs(rd.y),6.)*dust;
 // Seed little subpixel stars on two angular lattices.
 vec2 f=rd.xy/(1.04+abs(rd.z)) - rd.zz*.22;
 for(int i=0;i<2;i++){
  vec2 g=f*(i==0?380.:183.);
  vec2 id=floor(g);float a=hsh(id);
  vec2 rel=fract(g)-.15-.7*vec2(hsh(id+7.),hsh(id-4.));
  float sz=i==0?.125:.063;
  color+=vec3(.79,.89,1.)*exp(-dot(rel,rel)/(sz*sz))*pow(a,142.)*(i==0?.097:.51);
 }
 vec3 md=normalize(vec3(.141,.333,-1.));vec3 diff=rd-md;
 float m=dot(diff,diff);
 if(m<.00137){
   vec3 v=normalize(diff-md*sqrt(.00137-m));
   color=vec3(.005,.008,.012)+vec3(.55,.6,.69)*texture2D(moon,sphere(v)).r*pow(max(dot(v,sun),0.),.9);
 }
 return color+lamp*vec3(.037,.021,.011);
}
// Low-orbit view. Separate sunward thickness samples for the cloud deck,
// displaced shadow on the surface and a broken reflection on open water.
float cover(vec2 uv){
 float coarse=texture2D(clouds,uv).r;
 float layer=texture2D(clouds,uv*vec2(3.11,4.71)+.19).r;
 float detail=texture2D(clouds,uv*vec2(10.1,13.1)+vec2(.54,.166)).r;
 float billow=haze(uv*47.3)*.68+haze(uv*126.76)*.38;
 float fine=texture2D(clouds,uv*vec2(14.8,21.3)+vec2(.081,.27)).r;
 float e=coarse*.71+layer*.51+detail*.43+fine*.46-.326;
 return sat(e+(.51-billow)*.76*smoothstep(-.095,.28,e));
}
// Ray\u2013sphere intersection of the distant eclipsed world at the departure site.
vec3 nightSide(vec3 r,vec3 sky){
 vec3 cen=normalize(vec3(-1.,.089,-.364));
 float b=dot(cen,r),delta=b*b-.843;
 if(b<.69)return sky;
 vec3 L=normalize(vec3(.73,-.011,.24));
 vec3 limb=normalize(b*r-cen);
 float l=smoothstep(-.63,.56,dot(limb,L));
 vec3 light=mix(vec3(.026,.083,.248),vec3(.77,.571,.406),l);
 vec3 scatter=light*(2.11*exp(-abs(delta)*762.)+.174*exp(-abs(delta)*87.)+.033*exp(-abs(delta)*16.));
 if(delta<0.)return sky+scatter;
 vec3 n=normalize(r*(b-sqrt(delta))-cen);
 vec2 map=sphere(n);
 float flow=haze(map*11.);
 float bands=texture2D(moon,map+flow*.025).r;
 float gas=haze(map*vec2(3.11,26.7)+flow*.029);
 vec3 body=vec3(.0011,.0019,.0043)+vec3(.048,.075,.111)*(.22+gas)*bands*pow(max(.0,dot(n,L)),1.14);
 return body+scatter;
}
vec3 terra(vec3 rd,vec3 sky){
 vec3 ctr=normalize(planet)*1.095;
 float b=dot(rd,ctr),q=b*b-.199025;
 if(b<0.)return sky;
 vec3 key=normalize(vec3(-.931,.22,-.46));
 vec3 limbN=normalize(max(b,0.)*rd-ctr);
 float daylight=dot(limbN,key);
 float fres=exp(-abs(q)*77.);
 vec3 rim=mix(vec3(.018,.103,.34),vec3(.114,.447,1.04),smoothstep(-.19,.24,daylight));
 rim+=vec3(1.51,1.03,.69)*pow(max(0.,dot(rd,sun)),21.);
 vec3 atmo=rim*(.23*fres+.044*exp(-abs(q)*14.)+.84*exp(-abs(q)*492.));
 if(q<0.)return sky+atmo;
 vec3 n=normalize(rd*(b-sqrt(q))-ctr);
 vec3 p=n;p.yz=mat2(.324,.946,-.946,.324)*p.yz;
 vec2 geo=sphere(p);
 vec2 uv=(geo-vec2(.523,.54))*vec2(2.53,2.17)+vec2(.558+t*.000006,.726);
 uv.y=clamp(uv.y,.002,.998);
 vec2 cuv=(geo-vec2(.523,.54))*vec2(2.196,1.721)+vec2(.281+t*.000012,.675);
 float mu=dot(n,key),ndv=clamp(-dot(n,rd),.001,1.);
 float df=smoothstep(-.087,.149,mu);
 float elev=smoothstep(-.03,.49,mu);
 float rimlight=pow(sat(1.-ndv),3.16);
 float cl=cover(cuv),sunward=cover(cuv-vec2(.00064,-.000136));
 float shadow=cover(cuv-vec2(.00287,-.00079));
 float upper=texture2D(clouds,cuv*.64+vec2(.384,-.139)).r;
 vec3 base=texture2D(day,uv).rgb;
 float water=smoothstep(.006,.108,base.b-base.r);
 vec3 land=mix(base*base*vec3(.36,.48,.74),vec3(.003,.029,.094),water*.94);
 land*=vec3(.48,.74,1.)*(.48+1.05*elev);
 float waterRough=haze(geo*63.)*.71+haze(geo*217.)*.45;
 vec3 lobe=normalize(vec3(-.542,.542,-.674));
 float g=sat(dot(reflect(rd,n),lobe));
 float spec=pow(g,136.)*(.87+.43*waterRough)+pow(g,590.)*(1.8+waterRough*1.53);
 land+=vec3(1.23,1.07,.827)*spec*(.017+.983*water);
 land*=.99-.917*shadow;
 float facing=sat((cl-sunward)*1.27+.43);
 float outcrop=cl+1.3*(cl-sunward);
 vec3 direct=mix(vec3(.153,.16,.211),vec3(1.48,1.313,1.04),facing);
 vec3 lit=vec3(.045,.093,.177)+direct*(.24+elev*2.2+cl*.34)*sat(.65+outcrop);
 vec3 surf=mix(land,lit,smoothstep(.033,.817,cl));
 surf=mix(surf,vec3(.64,.72,.87),upper*upper*.39);
 vec3 lights=texture2D(night,uv).rgb;
 float lum=dot(lights,vec3(.68,.38,.16));
 float points=textureLod(noiseMap,geo*166.7,.12).r;
 lum*=.18+1.41*smoothstep(.54,.889,points);
 lum*=.69+1.17*haze(geo*196.);
 vec3 cityGlow=vec3(1.,.48,.165)*(lum*lum*3.61+lum*.157)*(1.-cl*.92);
 vec3 noct=vec3(.0024,.0043,.0086)+cityGlow+vec3(.116,.168,.252)*cl*cl*(.26+.99*facing);
 vec3 col=mix(noct,surf,df);
 col=mix(col,vec3(.123,.34,.67)*(.077+.52*df),sat(rimlight*.829+.019));
 col+=vec3(.001,.007,.014)*df*ndv;
 return mix(sky,col,smoothstep(.0,.001,q))+atmo;
}
void main(){
 vec2 xy=(screen-.5)*2.*vec2(ratio,1.);
 vec3 r=normalize(cam*vec3(xy*tanFov,-1.));
 vec3 c=galaxy(r);
 if(back<.5)c=terra(r,c);
 if(back>.5){
  c=nightSide(r,c);
  if(gate>.001){
   // Map the near sky and the destination onto opposite sides of a curved throat.
   vec2 v=xy-vec2(.018*(1.-gate),.058);
   float a=.147*(1.-fold),cs=cos(a),sn=sin(a);
   vec2 p=mat2(cs,-sn,sn,cs)*v;
   p.x*=1.+.069*(1.-fold);
   float rad=length(p),R=.002+gate*(.555+fold*(.93+2.54*fold));
   float l=rad/R;
   vec2 dir=p/max(.00001,rad);
   vec2 side=vec2(-dir.y,dir.x);
   float rot=(t-14.3)*.146+.073*log(.04+abs(l-1.));
   vec2 az=dir*cos(rot)+side*sin(rot);
   float eddy=haze(az*.61+side*.11*l+vec2(.022*t,.05*l))-.48;
   float strand=haze(.27*dir+vec2(.38*l,.017*t)+.012*eddy);
   float dist=l-1.+eddy*.027;
   float d=abs(dist);
   float foldspace=log(max(.013,d))*.184;
   float density=haze(.156*az+vec2(.61*foldspace-.14*t,.052*eddy));
   float filaments=haze(.47*az+vec2(.048*t,.74*l+.039*eddy));
   float crescent=sat(.45-.48*dir.x+.21*dir.y);
   if(l<1.){
    vec2 thru=v/R*(.56+.734*pow(l,4.)+.27*fold);
    vec3 look=normalize(vec3(thru.x,thru.y+.155*thru.x*(1.-fold)-.07,-1.+.76*pow(l,7.)));
    vec3 farSide=terra(look,galaxy(look));
    c=mix(c,farSide*(.79+.21*gate),smoothstep(.025,.37,gate));
   }else{
    float bend=.92/(.04+l*l);
    vec3 skyRay=normalize(cam*vec3((xy-v*bend)*tanFov,-1.));
    c=mix(c,galaxy(skyRay)*1.8,smoothstep(.0,.44,gate)*exp(-d*2.2));
   }
   // Uneven arcs of forward scattered light and a dim secondary caustic.
   float narrow=exp(-d*149.)+exp(-abs(dist-.037-.012*eddy)*228.)*.27;
   float corona=exp(-d*17.)*(.07+.82*pow(1.36*strand,3.));
   float gas=exp(-d*3.21)*pow(max(.0,density+.48*filaments-.417),3.)*3.1;
   float energy=.31+.55*crescent+1.78*pow(filaments,4.);
   vec3 light=mix(vec3(.17,.43,.86),vec3(.77,.71,.54),.89*pow(crescent,3.));
   c+=gate*energy*(light*(.75*corona+gas+1.47*narrow)+vec3(.98,1.19,1.39)*narrow*narrow);
   c+=vec3(.17,.36,.69)*exp(-4.7*d)*gate*(.034+.12*strand);
   float speed=pow(max(.0,haze(.42*dir+vec2(.013*rad-.085*t,0.))-.39),3.);
   c+=fold*vec3(.17,.37,.65)*smoothstep(.17,1.5,rad)*(.41+4.*speed+.64*filaments);
  }
 }
 float d=distance(r,sun);
 vec3 ray=transpose(cam)*sun;float a=atan(xy.y*tanFov+ray.y/ray.z,xy.x*tanFov+ray.x/ray.z);
 float beam=pow(abs(cos(a*5.)),24.)*.65+pow(abs(sin(a*9.2)),44.)*.23;
 float shine=.00086/(.00038+d*d)+.23*exp(-d*7.)+beam*exp(-d*24.)+.06*exp(-abs(r.y-sun.y)*404.-d*8.);
 c+=vec3(1.,.745,.541)*(shine+42.*(1.-smoothstep(.012,.017,d)))*(back>.5?.22:1.);
 gl_FragColor=vec4(c,1.);
}`,Uf=`
attribute vec4 paint,scar0,scar1,scar2,scar3,scar4;
varying vec4 pit0,pit1,pit2,pit3,pit4;
varying vec4 mat;
varying vec3 wp,nrm,loc,ln;
varying vec3 info;
uniform mat4 lightVP;
varying vec4 shadowP;
void main(){
 vec4 world=instanceMatrix*vec4(position,1.);
 wp=world.xyz;
 mat=paint;loc=position;ln=normal;
 nrm=normalize(mat3(instanceMatrix)*normal);
 info=instanceColor;
 pit0=scar0;pit1=scar1;pit2=scar2;pit3=scar3;pit4=scar4;
 shadowP=lightVP*world;
 gl_Position=projectionMatrix*viewMatrix*world;
}`,Ff=`
varying vec4 mat,shadowP;
varying vec4 pit0,pit1,pit2,pit3,pit4;
float crater(vec4 p,vec3 locForPit){return p.w>0.?length(locForPit-p.xyz)/p.w:99.;}
varying vec3 wp,nrm,loc,ln,info;
uniform vec3 sun,flashAt,planet;
uniform vec4 ripples[5];
uniform vec3 beamStart,beamAxis;
uniform float shieldLoss,collapse,beam,beamPower,beamRadius,jetSide;
uniform float flashPower,t,shine,drive,shadow,back,gate,fold;
uniform sampler2D panels,shadowTex,noiseMap;
float sat(float v){return clamp(v,0.,1.);}
float getShadow(vec3 p,float angle){
 if(shadow<.5||max(max(abs(p.x),abs(p.y)),abs(p.z))>.993)return 1.;
 vec2 s=p.xy*.5+.5;
 float z=p.z*.5+.5-min(.00041,.000072/max(.153,angle));
 vec2 d=vec2(.00034,.00013);
 vec2 e=vec2(-d.y,d.x);
 return .091+.22725*(step(z,texture2D(shadowTex,s+d).r)+step(z,texture2D(shadowTex,s-d).r)+step(z,texture2D(shadowTex,s+e).r)+step(z,texture2D(shadowTex,s-e).r));
}
vec2 gridUV(vec3 P,vec3 N){
 vec3 a=abs(N);return a.y>a.z&&a.y>a.x?P.xz:a.z>a.x?P.xy:P.zy;
}
// Energy is shaded on the very same fragments as the plating. A hit
// never creates an enclosing sphere, even through the gaps of the ring.
float cells(vec2 p){
 const vec2 h=vec2(1.,1.7320508);
 vec2 a=mod(p,h)-h*.5,b=mod(p+h*.5,h)-h*.5;
 vec2 q=abs(dot(a,a)<dot(b,b)?a:b);
 float d=max(q.x,dot(q,vec2(.5,.8660254)));
 return smoothstep(.437-max(.006,fwidth(d))*.37,.493,d);
}
vec3 arcShield(vec3 pos,float wear,float age,float d,float cell,float surface){
 float gate=1.-smoothstep(.08,1.07,age);
 float band=.042+age*(1.49-.42*age);
 float front=abs(d-band);
 float crest=(1.-smoothstep(.008,.026+age*.022,front))*gate;
 float pressure=(1.-smoothstep(band,band+.28,d))*gate*exp(-1.38*d);
 float point=exp(-d*11.-age*7.6);
 vec3 tint=mix(vec3(.085,.58,1.54),vec3(1.37,.34,.11),smoothstep(.74,1.,wear));
 return (tint*(pressure*(.127+.66*cell+surface*.12)+crest*.49)+vec3(.53,.88,1.38)*(point*.84+crest*.29));
}
void main(){
 float tear=loc.x;
 if(info.z<-.5){
   float f=fract(abs(info.z))*2.19;
   tear=dot(loc,normalize(vec3(1.,.45-f,f*1.42-.72)))+.47*sin(loc.y*5.+loc.z*3.)+.15*sin(loc.z*14.);
   if(tear*(info.z< -1.5?1.:-1.)<0.)discard;
 }
 vec3 v=cameraPosition-wp;float dist=length(v);v/=dist;
 vec3 norm=normalize(nrm);if(dot(norm,v)<0.)norm=-norm;
 vec2 uv=gridUV(loc,ln)*info.x;
 vec4 tex=texture2D(panels,uv);
 vec4 micro=texture2D(panels,uv.yx*3.75);
 vec3 scratch=texture2D(noiseMap,uv*4.).rgb;
 float grain=tex.r*.72+micro.r*.32+(scratch.r-.5)*.056;
 float grime=texture2D(noiseMap,uv*vec2(2.,.62)).g;
 float coat=texture2D(noiseMap,uv*.72).g;
 grain=clamp(grain+(grime-.48)*.168+(coat-.49)*.07,0.,1.14);
 float mask=tex.a;
 float ao=mix(.036,1.49,grain)*(.42+.58*smoothstep(.08,.47,tex.r));
 vec3 w=mat.rgb;
 if(info.z>.5&&mat.a<.5&&mat.r>.59&&mat.g>.58){
   vec2 plates=vec2(abs(loc.x),loc.z);
   float course=plates.x*.63-plates.y*.17;
   float stripe=smoothstep(.21,.23,abs(course-4.26));
   float inlay=smoothstep(.022,.04,abs(course-3.969));
   w*=.853*mix(vec3(.119,.138,.153),vec3(.904,.947,.99),stripe);
   w=mix(vec3(.52,.315,.101),w,inlay);
   float metal=texture2D(panels,uv*1.49).r;
   w*=.39+.87*metal;
   float line=abs(fract(plates.y*3. + plates.x*.25)-.5);
   float guide=abs(fract((plates.x-plates.y*.54)*.95)-.5);
   if(plates.x>3.&&loc.y<1.2){
     float width=smoothstep(.019,.027,guide);
     w*=mix(vec3(.37,.329,.282),vec3(.943,.954,.962),width);
     w*=1.-.641*(1.-smoothstep(.012,.039,line))*(1.-smoothstep(.025,.072,guide));
   }
   float deck=abs(fract(plates.y*.66+plates.x*.09)-.5);
   float rivet=abs(fract(plates.x*6.)-.5);
   w*=1.-.48*(1.-smoothstep(.001,.008,deck));
   w*=1.-.64*step(rivet,.06)*(1.-smoothstep(.002,.007,abs(deck-.022)));
   float soot=smoothstep(.54,.94,coat*.72+grime*.38);
   w*=mix(vec3(1.),vec3(.42,.39,.32),soot);
   if(loc.y>1.52&&plates.x>2.6){
     float edge=plates.y-loc.y*1.54;
     w*=mix(vec3(.42,.302,.136),vec3(.9,.904,.87),smoothstep(.031,.047,abs(edge+.571)));
   }
 }
 // Recessed rib plating and aspect-dependent anisotropy for large hulls.
 float vessel=step(.01,info.x)*step(-.49,info.z)*(1.-step(.5,info.z));
 float inlay=0.,joint=0.,fillet=0.;
 if(vessel>.5&&mat.a<.5){
   vec2 raw=gridUV(loc,ln);
   vec2 plates=raw*mix(vec2(1.98,4.43),vec2(1.17,3.61),info.y);
   plates.y+=info.y*(.42*plates.x+.097*abs(plates.x*1.3));
   plates.x+=floor(plates.y)*.381;
   float wdt=max(.008,length(fwidth(plates))*.49);
   vec2 edges=.5-abs(fract(plates)-.5);
   float d=min(edges.x,edges.y);
   joint=1.-smoothstep(.004,.014+wdt,d);
   fillet=1.-smoothstep(.003,.008+wdt,abs(d-.022));
   float id=fract(sin(dot(floor(plates),vec2(167.71,31.73)))*1361.893);
   float visibility=1.-smoothstep(.025,.43,wdt);
   float leak=smoothstep(.34,.74,grime*.72+scratch.g*.39);
   w*=mix(1.,.53+.746*id+.179*leak,visibility);
   ao*=1.-joint*.86*visibility;
   w+=fillet*visibility*(.045+.153*leak);
   inlay=step(.72,id)*visibility*(1.-smoothstep(.003,.009+wdt,abs(edges.y-.113)))*smoothstep(.13,.18,edges.x);
   inlay*=step(.081,fract(plates.x*14.));
   joint*=visibility;fillet*=visibility;
 }
 float windows=tex.g,painted=mat.a;
 vec3 emission=vec3(0.);
 if(painted>1.5&&painted<2.5){
  ao=0.;emission=w*(info.z>.5?.48+min(1.1,drive*.25):.61);
  if(info.y>.5)emission*=.51;
  if(info.z>.5&&w.b>2.){
    float turbulence=texture2D(noiseMap,loc.xy*1.13+t*.013).g;
    emission*=w.r>1.?.31:.141;
    emission*=.3+.94*turbulence;
  }
 }else if(painted>.5&&painted<1.5){
  vec2 s=gridUV(loc,ln)*vec2(2.77,3.19);
  s.x+=mod(floor(s.y),2.)*.5;
  vec2 d=abs(fract(s)-.5);
  float gap=smoothstep(.459,.499,max(d.x,d.y));
  w=mix(vec3(.45,.053,.012)*(.83+.4*grain),vec3(.052,.046,.045),gap);
  emission=w*.078;windows=0.;
 }else if(painted>2.5){ao=.4;windows=0.;}
 vec3 tint=info.y>.5?vec3(.58,.18,1.51):vec3(1.5,.652,.202);
 emission+=tint*(windows*.61+micro.g*.064)*float(painted<.5);
 vec3 N=norm;
 float rough=.244+tex.b*.263+.061*micro.b-.056*(coat-.5);
 float wide=length(fwidth(uv));
 if(wide<.0048){
   vec2 stepU=vec2(.00049,0.);
   vec2 bevel=vec2(texture2D(panels,uv+stepU).r-texture2D(panels,uv-stepU).r,texture2D(panels,uv+stepU.yx).r-texture2D(panels,uv-stepU.yx).r);
   vec3 dp1=dFdx(wp),dp2=dFdy(wp);
   vec3 tangent=normalize(dp1*dFdy(uv).y-dp2*dFdx(uv).y+vec3(.0000001));
   vec3 binorm=normalize(dp2*dFdx(uv).x-dp1*dFdy(uv).x+vec3(.0000001));
   vec2 detail=texture2D(noiseMap,uv*7.9).rb-.5;
   vec2 bump=.327*bevel+.017*detail+.021*(micro.rb-.5);
   N=normalize(N+tangent*bump.x+binorm*bump.y);
   rough=mix(rough,.197+.267*tex.b+.17*grime, .51);
 }
 rough=clamp(rough+.114*joint-.136*fillet+.064*(grime-.5),.171,.719);
 float nl=max(0.,dot(N,sun)),nv=max(.001,dot(N,v));
 float sh=getShadow(shadowP.xyz,max(0.,dot(norm,sun)));
 vec3 R=reflect(-v,N);
 float rim=pow(1.-min(1.,nv),4.);
 vec3 halfV=normalize(sun+v);
 float nh=sat(dot(halfV,N));
 float r2=pow(rough,4.);
 float k=pow(1.+rough,2.)*.125;
 float lobe=nh*nh*(r2-1.)+1.;
 float spec=r2/(12.56637*lobe*lobe*(nv*(1.-k)+k)*(nl*(1.-k)+k));
 spec=min(spec,info.z>.5?6.1:1.85);
 vec3 ambient=mix(vec3(.005,.008,.012),vec3(.011,.019,.033),N.y*.5+.5);
 ambient+=vec3(.043,.066,.101)*max(0.,dot(N,planet))*(1.-back*.86);
 vec3 fresnel=mix(vec3(.046)+w*.46,vec3(.79),pow(1.-sat(dot(halfV,v)),5.));
 vec3 keyColor=mix(vec3(2.56,2.49,2.34),vec3(2.44,2.24,2.01),back);
 // Cool terrestrial bounce rolls off quickly above the planet's limb.
 float limb=dot(R,normalize(planet));
 float sea=smoothstep(.33-rough*.51,.38+rough*.44,limb);
 vec3 reflected=mix(vec3(.007,.012,.023),vec3(.099,.164,.261),sea);
 reflected+=vec3(.125,.221,.31)*exp(-abs(limb-.38)*(3.6+4.*(1.-rough)));
 float edge=pow(max(0.,dot(N,normalize(vec3(.84,.27,-.54)))),5.);
 vec3 c=ao*(w*ambient+keyColor*nl*sh*(w*.78+spec*fresnel*1.34));
 c+=ao*(reflected*(.082+rim*.86+grain*.123)+vec3(.146,.202,.282)*edge*(.18+rim*.34));
 float gloss=pow(sat(dot(R,sun)),5.7);
 c+=ao*fresnel*reflected*(.43+rim*.65)*(1.32-rough);
 c+=ao*sh*gloss*keyColor*(.034+.486*rim)*(.48+fresnel);
 c+=vec3(.029,.052,.091)*rim*min(1.,ao);
 c+=fresnel*ao*pow(max(0.,dot(R,normalize(vec3(-.62,.14,-.822)))),19.)*vec3(.34,.42,.56)*sh;
 if(info.y>.5){
   c*=vec3(.64,.61,.793);
   if(info.z<-.05&&info.z>-.49&&mat.a<.5){
     vec2 plate=gridUV(loc,ln)*vec2(4.1,13.8);
     plate.x+=.091*floor(plate.y)+.26*plate.y;
     vec2 edgeLine=abs(fract(plate)-.5);
     float aa=max(.016,length(fwidth(plate))*.38);
     float width=max(edgeLine.x,edgeLine.y);
     float seam=1.-smoothstep(.386-aa,.5+aa,width);
     float vein=(1.-smoothstep(.05,.32,aa))*(1.-smoothstep(.007,.062+aa,abs(edgeLine.y-.386)));
     float stripe=step(.71,fract(57.315*sin(dot(floor(plate),vec2(4.74,.92)))))*vein;
     vec3 skyBounce=vec3(.071,.082,.123)*(.096+max(0.,N.y))*(.48+seam);
     c+=skyBounce*min(.92,ao)*(.62+.79*coat);
     c+=vec3(.019,.024,.042)*(fillet+.32*seam)*(.42+.58*sh);
     c+=vec3(.24,.137,.58)*stripe*step(.26,grime)*step(.28,edgeLine.x);
     c*=.73+.27*seam;
     c+=vec3(.31,.214,.091)*pow(sat(dot(N,normalize(vec3(-.68,.19,.69)))),9.)*(.11+.57*rim)*ao;
   }
   c+=ao*rim*vec3(.052,.038,.091);
   float fres=pow(1.-nv,2.21);
   c+=ao*fres*(.28+tex.b)*vec3(.046,.065,.136);
   c*=.756+.626*smoothstep(.24,.86,coat);
   float core=pow(1.-clamp(length(loc.xz)*.137,0.,1.),2.);
   c+=ao*core*vec3(.054,.014,.115)*(.36+rim);
 }
 if(info.z>.5){
  c+=ao*(1.-back)*w*(vec3(.127,.154,.19)*max(.0,dot(N,normalize(vec3(.49,.87,-.12))))+vec3(.057,.021,.008)*max(.0,dot(N,normalize(vec3(-1.,.2,-.28)))));
  if(abs(jetSide)>.008){
   float edgeJet=max(0.,-sign(loc.x)*jetSide)*smoothstep(3.,7.,abs(loc.x))*smoothstep(.6,4.2,loc.z);
   c+=vec3(.017,.139,.315)*edgeJet*(.16+rim+max(0.,-N.y));
  }
  float glow=0.;
  for(int i=0;i<3;i++){
    vec3 nozzle=i==0?vec3(1.02,.01,7.82):i==1?vec3(2.78,-.038,7.45):vec3(4.04,-.17,7.03);
    vec3 d=(vec3(abs(loc.x),loc.y,loc.z)-nozzle)/(i==0?.936:i==1?.677:.486);
    float ring=abs(length(d.xy)-.6);
    glow+=exp(-abs(d.z+.42)*2.-ring*5.7);
    if(abs(d.z+.56)<.56 && length(d.xy)<.915){
      float rad=length(d.xy),a=atan(d.y,d.x);
      float tooth=.5+.5*cos(40.*a+.35);
      float heat=texture2D(noiseMap,d.xy*.48+t*.026).g;
      float arcs=.31+.69*pow(abs(sin(a*9.+t*.52+rad*7.)),2.);
      float wall=exp(-abs(rad-.646)*6.25);
      c+=ao*wall*(.41+.67*tooth)*vec3(.011,.047,.097)*(.54+heat);
      if(painted>1.5&&painted<2.5){
        float hot=exp(-rad*rad*(37.+8.*heat));
        float streak=exp(-abs(rad-.453)*78.)+exp(-abs(rad-.247)*82.);
        vec3 liner=vec3(.046,.244,.52)*(.33+.14*tooth+.38*arcs+heat)*(.42+drive);
        emission=(liner+vec3(.23,.76,1.36)*streak*(.34+arcs)+vec3(1.52,2.3,3.4)*hot)*(.64+drive+heat*.44);
      }
    }
  }
  c+=vec3(.008,.037,.081)*glow*(.42+.49*drive)*ao;
 }
 emission+=inlay*mix(vec3(.968,.416,.117),vec3(.416,.148,.931)*(.72+.28*sin(t*1.41+loc.z)),info.y);
 vec3 blast=flashAt-wp;float intensity=flashPower/(.56+dot(blast,blast)*.015);
 c+=vec3(1.36,.344,.083)*intensity*(.021+.85*max(0.,dot(normalize(blast),N)))*ao*(info.z>.5?.52:1.);
 if(info.z<-.5)emission+=vec3(4.4,1.05,.17)*exp(-abs(tear)*3.6);
 if(pit0.w>0.){
   float distTo=min(min(crater(pit0,loc),crater(pit1,loc)),min(crater(pit2,loc),min(crater(pit3,loc),crater(pit4,loc))));
   float grit=texture2D(noiseMap,loc.xz*.6+loc.yy*.19).g;
   float pit=distTo+.32*grit+.089*sin(loc.y*84.+loc.x*37.);
   if(pit<.38)discard;
   float edge=smoothstep(.55,1.48,pit);
   c*=.049+.951*edge;emission*=edge;
   emission+=vec3(5.2,.86,.11)*exp(-abs(pit-.53)*9.4)*(.29+.79*grit)*(.81+.18*sin(t*9.+loc.z*18.));
 }
 c+=emission;
 if(beamPower>.001){
   vec3 delta=beamStart-wp;
   vec3 toward=delta+beamAxis*max(0.,dot(-delta,beamAxis));
   float bounce=beam*exp(-length(toward)/max(1.,beamRadius*3.1));
   float lum=beamPower*beamPower*exp(-length(delta)*.00193);
   float lit=sat(dot(N,normalize(toward+vec3(.001))));
   c+=ao*vec3(.47,.142,.98)*((.09+sat(dot(N,normalize(delta))))*.23*lum+(.058+lit*.56+rim*.48)*bounce);
   c+=vec3(.77,.55,1.)*pow(sat(dot(R,normalize(toward+vec3(.001)))),10.)*bounce;
 }
 if(info.z>.5&&back>.5){
   // The opening gate sweeps the metal hull with a wide moving reflection.
   float front=pow(sat(dot(R,normalize(vec3(-.34+.5*fold,.23,-1.)))),3.);
   float sweep=exp(-abs(loc.z+12.-gate*19.)*.43);
   c+=vec3(.184,.407,.74)*gate*ao*(.03+.37*front+.23*rim+.48*sweep)*(.2+rim+fold);
   c*=shine;
 }
 float fog=1.-exp(-max(.0,dist-39.)*.000272);
 c=mix(c,vec3(.012,.019,.035),fog*.61);
 if(info.z<-.05&&info.z>-.49){
  float net=cells(gridUV(wp,normalize(nrm))*.182);
  if(collapse<0.){
   for(int i=0;i<5;i++){
    float age=t-ripples[i].w;
    if(age>=0.&&age<1.07){
     float d=distance(wp,ripples[i].xyz)*.0033;
     if(d<1.7)c=max(c,c*.71+.74*arcShield(wp,shieldLoss,age,d,net,rim));
    }
   }
  }else if(collapse<.87){
    float front=abs(length(wp-beamStart)*.00052-collapse*1.64);
    c+=vec3(.316,.63,1.)*exp(-front*19.)*(.49+net)*(1.-smoothstep(.4,.87,collapse));
  }
 }
 if(pit0.w<0.){
  float age=t+pit0.w+1.;
  if(age>=0.&&age<1.07){
   float cell=cells(gridUV(loc,ln)*1.27);
   c+=arcShield(loc,.17,age,length(loc-pit0.xyz)*.11,cell,rim)*(info.z>.5?.69:1.);
  }
 }
 gl_FragColor=vec4(c,1.);
}`,Nf=`
attribute vec3 startP,endP,energy;
attribute vec4 param;
varying vec4 k;
varying vec3 tint;
varying vec2 vUv;
void main(){
 vUv=uv; k=param;tint=energy;
 vec4 a=viewMatrix*vec4(startP,1.);
 if(k.y<.5){
   vec4 b=viewMatrix*vec4(endP,1.);
   vec2 diff=b.xy*max(.01,-a.z)-a.xy*max(.01,-b.z);
   vec2 side=normalize(vec2(-diff.y,diff.x)+vec2(.00001));
   a=mix(a,b,uv.x);a.xy+=side*position.y*k.x;
 }else a.xy+=position.xy*k.x;
 gl_Position=projectionMatrix*a;
}`,kf=`
uniform sampler2D noiseMap;
uniform float t;
varying vec4 k;
varying vec2 vUv;
varying vec3 tint;
float h(vec2 p){return texture2D(noiseMap,p).g;}
void main(){
 vec2 p=vUv*2.-1.;float a=k.z,r=length(p),f;
 vec3 c=tint;
 if(k.y<.5){
  float y=abs(p.y);
  f=(exp(-y*y*120.)+.41*exp(-y*4.)-.0056)*(1.-smoothstep(.83,1.,abs(p.x)));
  if(k.w>.5)f*=smoothstep(-1.,.62,p.x);
 }else if(k.y<1.5){
  f=(.16/(.061+18.*r*r)+.13*exp(-5.*r))*max(0.,1.-r*r);
 }else if(k.y<2.5){
  // Evolving plasma front. Map turbulence onto a moving sphere.
  if(r>1.)discard;
  vec2 q=p*(.63+.37*r)/(a*.56+.65)+vec2(k.w,.03*t);
  q+=vec2(h(q*.31+k.w),h(q*.32-k.w))*.134;
  float d=.51*h(q*.66)+.24*h(q*1.26)+.16*h(q*3.28)+.09*h(q*7.73);
  float ball=smoothstep(.0,.24,1.-r)*max(0.,.47-r*.73+.98*d);
  float fr=max(.0,ball+(.38-a)*.72+(d-.51)*2.73);
  c*=mix(vec3(.46,.024,.005),vec3(1.81,.41,.043),smoothstep(.19,.72,fr));
  c=mix(c,vec3(2.35,1.37,.61)*tint,smoothstep(.73,1.3,fr));
  f=(fr*fr*2.8+.43*ball)*(1.-smoothstep(.26,1.,a))*smoothstep(0.,.22,1.-r);
 }else if(k.y<3.5){
  f=exp(-abs(r-.76)*85.)*max(0.,1.-a)*(.48+.7*h(vec2(sin(atan(p.y,p.x))*4.,a)));
 }else if(k.y<4.5){
  f=exp(-abs(p.y)*77.)*pow(max(0.,1.-abs(p.x)),2.);
 }else if(k.y>5.5){
  if(r>.999)discard;
  vec2 v=p*mat2(cos(a),-sin(a),sin(a),cos(a));
  float swirl=h(v*1.12+a*.32)+.31*h(v*3.75-a*.4);
  float ang=atan(v.y,v.x)+1.7*r+swirl*.67;
  vec2 uv=vec2(cos(ang),sin(ang))*r;
  float g=.37*h(uv*2.14+vec2(a*.17,0.))+.29*h(uv*3.51)+.21*h(uv*6.94)+.13*h(uv*13.83);
  g=smoothstep(.17,.91,g);
  float w=r+g*.15+swirl*.062;
  float rim=exp(-abs(w-.62)*23.)+.31*exp(-abs(w-.774)*87.);
  c=mix(tint,vec3(.93,.68,1.23),smoothstep(.57,.98,g));
  f=(rim*.34+(.37+.48*r)*smoothstep(.156,.48,r)*(1.-smoothstep(.47,.87,r)))*pow(g,3.)*2.69;
  f+=exp(-abs(r-.47)*79.)*g*.28;
 }else{
  vec2 st=p*(1.38-.64*a)+vec2(a*.11,k.w);float b=h(st)*.72+.28*h(st*3.);
  float m=pow(max(.0,1.-r),.79)*smoothstep(.29,.61,b);
  c=mix(vec3(.006,.008,.011),vec3(.12,.032,.009),b*max(0.,1.-a*2.));gl_FragColor=vec4(c,m*(1.-a*a));return;
 }
 gl_FragColor=vec4(c*f,1.);
}`,Of=`varying vec2 screen;uniform sampler2D tex;uniform float first;uniform vec2 px;
void main(){
 vec3 c=texture2D(tex,screen+px*vec2(.5,.5)).rgb+texture2D(tex,screen+px*vec2(-.5,.5)).rgb+texture2D(tex,screen+px*vec2(.5,-.5)).rgb+texture2D(tex,screen+px*vec2(-.5,-.5)).rgb;
 c*=.25;
 float m=max(c.r,max(c.g,c.b));
 gl_FragColor=vec4(min(c*mix(1.,smoothstep(.42,1.71,m),first),vec3(6.2)),1.);
}`,Bf=Df+wr+`
uniform sampler2D frame,b1,b2,b3,surfaceZ;
uniform vec2 px;
float contact(vec2 uv){
  float z=texture2D(surfaceZ,uv).r;
  if(z>.99944||quality<.5)return 1.;
  float depth=.12/max(.000001,1.000015-z);
  vec2 delta=vec2(.905,.426);
  float occ=0.;
  for(int i=0;i<12;i++){
   delta=mat2(-.73736,-.67549,.67549,-.73736)*delta;
   float r=1.55+float(i*i)*.117;
   vec2 off=delta*r*px;
   float z1=textureLod(surfaceZ,uv+off,0.).r;
   float z2=textureLod(surfaceZ,uv-off,0.).r;
   vec2 dz=depth-.12/max(vec2(.000001),vec2(1.000015)-vec2(z1,z2));
   vec2 o=smoothstep(vec2(.000022),vec2(.00078),dz/(depth*r))*(1.-smoothstep(vec2(.01),vec2(.031),dz/depth));
   occ+=max(0.,o.x+o.y-.51);
  }
  return clamp(1.-occ*.055,.39,1.);
}
uniform float blast,shift,beam,beamPower,beamRadius,beamLength,ion,airBrake,jetSide;
uniform vec3 beamHead,beamAxis;
// Analytic closest approach of a camera ray to the finite carrier lance.
// Opaque scene depth clips the column at the cockpit, wings and intervening ships.
vec3 column(vec2 uv){
 vec3 ray=cam*normalize(vec3((uv-.5)*vec2(ratio,1.)*(2.*tanFov),-1.));
 float z=texture2D(surfaceZ,uv).r;
 float farT=.12/(1.00000992-z)/max(.01,dot(ray,-cam[2]));
 float axisDot=dot(ray,beamAxis),base=dot(beamHead,beamAxis);
 float v=(dot(ray,beamHead)-axisDot*base)/max(.000002,1.-axisDot*axisDot);
 float tRay=clamp(v,1.5,farT);
 float u=clamp(tRay*axisDot-base,0.,beamLength);
 vec3 near=beamHead+beamAxis*u;
 tRay=clamp(dot(near,ray),1.5,farT);
 float reach=smoothstep(2.,85.,tRay);
 float radius=beamRadius*(.52+.48*beam);
 float r=length(near-ray*tRay)/radius;
 float cameraD=length(beamHead-beamAxis*min(0.,base))/radius;
 float view=mix(.17,1.,smoothstep(.12,1.26,cameraD));
 float soft=1./(1.+r*r*2.24);
 vec3 glow=vec3(.43,.085,1.)*soft*.57;
 if(r<2.3){
  vec3 side=(near-ray*tRay)/radius;
  vec2 flow=vec2(dot(side,vec3(.77,.46,.39))*1.56,u*.00176-t*3.25);
  float n=noise(flow*.76+vec2(0.,noise(flow*1.5)*.18));
  float knot=noise(flow*vec2(4.21,1.73)-vec2(.19*t,t*2.5));
  float dist=r+.18*(n-.5)+.144*(knot-.5);
  float filament=pow(sat(.38+.49*cos(31.*dist+n*8.+sin(u*.06-t*12.))+.22*knot),4.);
  float halo=exp(-2.83*abs(dist-.63));
  glow+=vec3(.61,.16,2.16)*halo*(.32+filament*2.37+.37*n);
  glow+=vec3(2.19,.59,4.33)*(1.-smoothstep(.18,.67,dist));
  glow+=vec3(5.83,4.67,6.35)*(1.-smoothstep(.07,.53,dist));
 }
 return glow*beam*view*(.027+.973*reach)*smoothstep(0.,18.,farT);
}
vec3 tonemap(vec3 x){
 x=max(vec3(0.),x);
 return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),.0,1.);
}
vec3 smoothAA(vec2 uv){
 vec3 base=texture2D(frame,uv).rgb;
 if(quality<.5)return base;
 vec3 f=vec3(.245,.66,.095);
 vec3 n=texture2D(frame,uv+vec2(0.,px.y)).rgb;
 vec3 e=texture2D(frame,uv+vec2(px.x,0.)).rgb;
 vec3 s=texture2D(frame,uv-vec2(0.,px.y)).rgb;
 vec3 w=texture2D(frame,uv-vec2(px.x,0.)).rgb;
 vec2 g=vec2(dot(n-s,f),dot(w-e,f));
 vec2 d=g/(.075+max(abs(g.x),abs(g.y)));
 vec3 sm=(texture2D(frame,uv+px*d*.44).rgb+texture2D(frame,uv-px*d*.44).rgb)*.5;
 return mix(base,sm,smoothstep(.065,.41,length(g))*.76);
}
void main(){
 vec2 p=screen-.5;
 if(abs(p.y)>.5-bars) {gl_FragColor=vec4(0.,0.,0.,1.);return;}
 vec2 uv=screen;
 float rr=dot(p,p);
 float dist=length(p*vec2(ratio,1.));
 float shock=exp(-abs(dist-(1.-pulse)*.96)*52.)*pulse;
 uv-=p*(shock*.057+kick*.015);
 if(ion>.004){
   float strip=floor(uv.y*119.)+floor(t*26.)*.14;
   float shear=hsh(vec2(strip,4.8))-.5;
   uv.x+=shear*ion*(.003+.012*step(.403,abs(shear)))*smoothstep(.045,.5,dist);
 }
 float wild=fold*.92+shift*1.35+kick*.23+airBrake*.16;
 vec3 c=smoothAA(uv)*contact(uv);
 if(wild>.01){
  vec3 smear=vec3(0.);
  for(int i=0;i<6;i++)smear+=textureLod(frame,uv-p*(float(i)+.83)*.036*wild+vec2(float(i)*.005*airBrake*jetSide,0.),0.).rgb;
  c=mix(c,smear*.166667,smoothstep(.058-.035*shift,.38-.17*shift,rr)*min(.83,wild*1.55));
  c.r=mix(c.r,texture2D(frame,uv+p*wild*.013).r,.5);
  c.b=mix(c.b,texture2D(frame,uv-p*wild*.018).b,.5);
 }
 c+=texture2D(b1,uv).rgb*.125+texture2D(b2,uv).rgb*.14+texture2D(b3,uv).rgb*.168;
 if(quality>.5){
  vec3 ray=vec3(0.);
  for(int i=1;i<5;i++){
    vec2 dx=vec2(.0039*float(i),0.);
    ray+=(textureLod(b2,uv+dx,0.).rgb+textureLod(b2,uv-dx,0.).rgb)*(1.-.17*float(i));
  }
  c+=ray*vec3(.005,.007,.009);
 }
 if(beam>.001)c+=column(uv);
 if(ion>.01){
   float fadeEdge=smoothstep(.17,.57,dist);
   c.b+=abs(texture2D(frame,uv+vec2(ion*.004,0.)).b-c.b)*ion*.37;
   c+=vec3(.071,.12,.285)*ion*fadeEdge*(.34+pow(max(.0,sin(p.y*1780.+t*33.)),8.));
 }
 c+=vec3(.38,.73,1.29)*(shock*.31+blast*1.16+shift*.17);
 c+=vec3(.52,.14,.034)*heat*.21;
 vec2 distp=(p-flare.xy)*vec2(ratio,1.);
 float fl=flare.z*.24;
 vec2 g1=(p+flare.xy*.72)*vec2(ratio,1.);
 vec2 g2=(p+flare.xy*.4)*vec2(ratio,1.);
 c+=fl*(vec3(.12,.086,.054)*(1.-smoothstep(.0,.013,dot(g1,g1)))*.25+vec3(.06,.12,.155)*exp(-abs(length(g2)-.063)*350.)*.32);
 c*=1.-.93*rr;
 vec3 col=tonemap(c*1.035);
 col=mix(vec3(dot(col,vec3(.22,.71,.07))),col,.852);
 col=pow(col,vec3(.467,.466,.462));
 col+=vec3(.006,.009,.012);
 col+=(hsh(gl_FragCoord.xy+fract(t)*300.)-.5)*.012;
 gl_FragColor=vec4(darkGold(col*fade),1.);
}`;var Xe=k,zf=Ge,Dh=wi,l3=new Xe(1,1,1),Rh=new Ce,pv=new Xe,c3=new Xe,Ih=new ys,Tr=new Xe,Vf=Zc.clamp;function mv(){let t=new Uint8Array(262144),e=Hi(53),i=Float32Array.from({length:256*256},e);for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=0,l=a+r*256;for(let h=1;h<=64;h*=2){let d=a/h,u=r/h,c=256/h,f=Math.floor(d),m=Math.floor(u);d-=f,u-=m,d=d*d*(3-2*d),u=u*u*(3-2*u);let x=m*256,g=(m+1)%c*256,p=(f+1)%c;o+=((i[x+f]*(1-d)+i[x+p]*d)*(1-u)+(i[g+f]*(1-d)+i[g+p]*d)*u-.5)*Math.pow(h/64,.59)}t[l*4]=i[l]*255,t[l*4+1]=Vf(128+o*123,0,255),t[l*4+2]=e()*255,t[l*4+3]=255}let n=new rr(t,256,256);return n.wrapS=n.wrapT=ln,n.generateMipmaps=!0,n.magFilter=ai,n.minFilter=Ji,n.needsUpdate=!0,n}function gv(){let s=document.createElement("canvas");s.width=s.height=2048;let t=s.getContext("2d",{alpha:!1}),e=Hi(51),i=a=>Math.floor(e()*a);t.scale(2,2);function n(a,o,l,h,d,u=0,c=112+i(81)){t.fillStyle=`rgb(${d},${u},${c})`,t.fillRect(a,o,l,h)}n(0,0,1024,1024,47);for(let a=0;a<16;a++){let o=0,l=a*64;for(;o<1024;){let h=Math.min(1024-o,(2+i(6))*24),d=122+i(53),u=81+i(114);if(h<7){n(o,l,h,64,79),o+=h;continue}if(n(o+.5,l+.5,h-1,63,d,0,u),n(o+.5,l+.5,h-.6,.55,d+55),n(o+.5,l+1,.5,62,d+33),n(o+h-1.5,l+1,.75,62,d-42),n(o+1,l+62.5,h-2,.5,d-42),e()<.51){let c=i(29)+4;n(o+.5,l+c,h-1,.5,61),n(o+.5,l+1,h-1,c-1,d+i(53)-28,0,u-21),e()<.28&&n(o+.5,l+c-2,h-1,.5,92)}if(e()<.41){let c=o+3+i(Math.max(h-26,1)),f=l+7+i(34);if(n(c,f,18,12,53),e()>.54)n(c+.5,f+.5,17,11,d+11),n(c+1,f+1,16,.5,d+44),n(c+5,f+10,7,.5,52);else for(let m=0;m<6;m++)n(c+.5,f+m*2,17,1,86+i(63))}for(let c=0;c<h/26;c++){let f=o+Math.floor(e()*(h-12))+2,m=l+i(48)+3;n(f,m,i(7)+1,i(5)+1,i(101)+76),n(f+.5,m+.5,2,.5,59)}if(e()<.32)for(let c=0;c<h/7-1;c++)e()<.73&&n(o+5+c*7,l+53,i(2)+2,1.5,206,i(113)+142);for(let c of[l+2.5,l+60])for(let f=o+3;f<o+h-1;f+=9.5)n(f,c,1,1,54),n(f,c+1,1,.5,d+48);o+=h}}let r=new ra(s);return r.wrapS=r.wrapT=ln,r.anisotropy=8,r}function Ph(s,t){let e=new ca,i=new hn(1,1);e.index=i.index,e.setAttribute("position",i.attributes.position),e.setAttribute("uv",i.attributes.uv);let n=(d,u=3)=>{let c=new An(new Float32Array(s*u),u).setUsage(hr);return e.setAttribute(d,c),c},r=n("startP"),a=n("endP"),o=n("energy"),l=n("param",4);e.instanceCount=0;function h(d,u,c,f,m,x,g,p=0,E=0){let M=e.instanceCount;M>=s||(r.setXYZ(M,d.x,d.y,d.z),u&&a.setXYZ(M,u.x,u.y,u.z),o.setXYZ(M,m,x,g),l.setXYZW(M,c,f,p,E),e.instanceCount++)}return{g:e,add:h,opacity:t,reset(){e.instanceCount=0},commit(){for(let d of[r,a,o,l])e.instanceCount&&(d.clearUpdateRanges(),d.addUpdateRange(0,e.instanceCount*d.itemSize),d.needsUpdate=!0)}}}async function Hf(s,t,e=!1){let i=new Ml({canvas:s,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});i.debug.onShaderError=(D,B,X,H)=>{throw new Error([D.getProgramInfoLog(B),D.getShaderInfoLog(X),D.getShaderInfoLog(H)].join(`
`))},i.info.autoReset=!1,i.autoClear=!1;let n=i.getContext(),r=n.getExtension("EXT_color_buffer_float")&&n.getExtension("EXT_float_blend")||n.getExtension("EXT_color_buffer_half_float")||n.getExtension("EXT_color_buffer_float"),a={goldAmount:Sr};for(let D of"t timeFlight ratio tanFov drive gate fold back opening heat kick pulse fade bars quality flashPower shine shadow blast shift first".split(" "))a[D]={value:0};let o=D=>{for(let B in D)a[B]?a[B].value=D[B]:a[B]={value:D[B]}};o({vapor:Ef(),panels:gv(),noiseMap:mv(),sun:new Xe(-.69,.234,-.73).normalize(),planet:new Xe(-.13,-.935,-.302),flashAt:new Xe,cam:new Kt,flare:new Xe,lightVP:new Ce,px:new ue}),await Promise.all(Object.entries(window.maps).map(async([D,B])=>{let X=await t(D,B,i.capabilities.maxTextureSize),H=new oi(X);H.wrapS=ln,H.minFilter=Ji,H.anisotropy=2,H.needsUpdate=!0,a[D]={value:H}}));let l=new na,h=new ui(56,16/9,.12,12100),d=new bs(-1,1,1,-1,0,2),u=new hn(2,2),c=(D,B=a)=>{let X=new Ue(u,new We({vertexShader:Pf,fragmentShader:D,uniforms:B,depthTest:!1,depthWrite:!1}));return X.frustumCulled=!1,X},f=c(Lf),m=c(Bf),x=a.canopy?Af(a.canopy.value):null,g=new We({uniforms:a,vertexShader:Uf,fragmentShader:Ff,side:Ke}),p={},E=mf(),M={wreck:1,station:6,dragon:2,eva:5,deck:2,arch:7,crown:1,reactor:3,sovereign:4,anchor:8,shard:440,human2:14,alien2:22,human1:128,alien1:128,human0:450,alien0:450},_=new Set(Il);for(let D of Be)M[D.model]=2;let I=["shard","human0","alien0","human1","alien1"];for(let D of Il)M[D+0]=205,M[D+1]=30,I.push(D+0);for(let[D,B]of Object.entries(E)){let X=new sa(B,g,M[D]);X.frustumCulled=!1,X.instanceColor=new An(new Float32Array(M[D]*3),3).setUsage(hr),X.instanceMatrix.setUsage(hr),X.count=0,X.scars=Array.from({length:5},(H,ct)=>{let y=new An(new Float32Array(M[D]*4),4).setUsage(hr);return B.setAttribute("scar"+ct,y),y}),X.hasScars=!1,p[D]=X,l.add(X)}let R=Sf(E),P=Tf(a);l.add(P),o({ripples:Array.from({length:5},()=>new be),shieldLoss:0,collapse:-1,ion:0,beam:0,beamPower:0,beamStart:new Xe,beamHead:new Xe,beamAxis:new Xe(0,0,1),beamRadius:35,beamLength:8200,jetSide:0,airBrake:0,sight:new Xe});let N=new Map;for(let D of Be){let B=If(a,D.jets,D.vents);B.visible=!1,N.set(D.model,B),l.add(B)}let A=null,S=Ph(3400),C=Ph(210,!0),U=Ph(32,!0),z=[C,U,S];for(let D of z){let B=new Ue(D.g,new We({uniforms:a,vertexShader:D===U?Cf:Nf,fragmentShader:D===U?Rf:kf,depthWrite:!1,transparent:!0,blending:D.opacity?wn:Cn}));B.frustumCulled=!1,B.renderOrder=D===U?2.5:D.opacity?2:3,l.add(B),D.mesh=B}let W=new bs(-22,22,22,-22,1,380),Q=new ar({side:Ke}),Z=e?768:1536,ut=new Di(Z,Z,{minFilter:ri,magFilter:ri});ut.depthTexture=new Wn(Z,Z,$i),a.shadowTex={value:ut.depthTexture};let Y=[1,3,8,22].map((D,B)=>new Di(8,8,{depthBuffer:B===0,type:r?Yn:zi,minFilter:ai,magFilter:ai}));Y[0].depthTexture=new Wn(8,8,$i),a.surfaceZ={value:Y[0].depthTexture};let Mt=Y.slice(0,3).map((D,B)=>c(Of,{tex:{value:D.texture},first:{value:B?0:1},px:{value:new ue}}));o({frame:Y[0].texture,b1:Y[1].texture,b2:Y[2].texture,b3:Y[3].texture});let Tt,Pt=1,Ht,le;function Me(D,B,X){Ht=D,le=B,Tt=Ht/le,Pt=X,i.setSize(Ht,le,!1);for(let H=0;H<4;H++){let ct=[1,3,8,22][H],y=Math.ceil(Ht/ct),v=Math.ceil(le/ct);Y[H].setSize(y,v),H<3&&Mt[H].material.uniforms.px.value.set(1.32/y,1.32/v)}a.px.value.set(1/Ht,1/le),o({ratio:Tt,quality:X}),h.aspect=Tt,h.updateProjectionMatrix()}let se=new Xe,nt=22,ft=0;function T(D,B,X,H,ct){if(!Pt||X>=.97||U.g.instanceCount>=32)return!1;let y=h.position.distanceTo(D),v=B/y;return v<.013||v>.43||ft+v*v>(e?.047:Pt===2?.124:.087)||(rt.center.copy(D),rt.radius=B,!Ih.intersectsSphere(rt))?!1:(ft+=v*v,U.add(D,null,B,7,ct,0,0,X,H),!0)}function j(D,B,X,H){i.info.reset(),h.position.copy(D),h.quaternion.copy(B),h.fov=X,h.updateProjectionMatrix(),h.updateMatrixWorld(),Ih.setFromProjectionMatrix(Rh.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse)),a.cam.value.setFromMatrix4(h.matrixWorld),o(H),a.tanFov.value=Math.tan(X*.00872664626),Tr.copy(a.sun.value).applyMatrix3(new Kt().copy(a.cam.value).transpose()),a.flare.value.set(-Tr.x/(Tr.z*2*a.tanFov.value*Tt),-Tr.y/(Tr.z*2*a.tanFov.value),Vf(-Tr.z*6-3.3,0,1)),A&&(A.visible=!1),A=null;for(let ct in p)p[ct].count=0;for(let ct of z)ct.reset();nt=0,ft=0}function J(D,B=22){se.copy(D),nt=B}let rt=new cn,st=new Ue(E.anchor,g),w=new ha,xt=new Xe;function wt(D,B,X,H,ct,y,v=!1){let L=_.has(D)?D+"1":D==="alien"?"alien1":D;if(E[L]){st.geometry=E[L],st.position.copy(B),st.quaternion.copy(X),st.scale.setScalar(H),st.updateMatrixWorld(!0);for(let O of v?[y]:[y,B]){w.set(ct,xt.subVectors(O,ct).normalize());let tt=w.intersectObject(st,!1)[0];if(tt)return st.worldToLocal(tt.point)}}}function mt(D,B,X,H=1,ct=0,y=0,v=0,L=null){let O=_.has(D),tt=O?14:D=="human"||D=="alien"?11:E[D].boundingSphere.radius;if(D!=="deck"&&D!=="eva"&&(rt.center.copy(B),rt.radius=tt*H*1.15,!Ih.intersectsSphere(rt)))return-1;let q=2;if(O){let yt=h.position.distanceToSquared(B)/(H*H);if(yt>16e6)return-1;q=+(yt<(Pt===2?325:Pt?246:174)**2&&p[D+"1"].count<M[D+"1"]),D+=q}else if(D==="alien"||D==="human"){let yt=h.position.distanceToSquared(B)/(H*H);if(q=yt<(Pt===2?142:94)**2?2:yt<(Pt?380:245)**2?1:0,!q&&yt>11e6)return-1;q===2&&p[D+"2"].count>=M[D+"2"]&&(q=1),y=D==="alien"?1:0,D+=q}let at=p[D],ot=at.count;if(ot>=M[D])return-1;if(v===1&&N.has(D)&&(A=N.get(D),A.position.copy(B),A.quaternion.copy(X)),Rh.compose(B,X,pv.setScalar(H)),L?.length||at.hasScars){at.hasScars=!0;for(let yt=0;yt<5;yt++){let it=L?.[yt],et=it?.local;at.scars[yt].setXYZW(ot,et?.x||0,et?.y||0,et?.z||0,it?.radius||0)}}return at.setMatrixAt(ot,Rh),at.instanceColor.setXYZ(ot,ct||.29,y,v),at.count++,q}function lt(D){for(let X in p){let H=p[X];if(H.visible=!!H.count,H.count)for(let ct of H.hasScars?[H.instanceMatrix,H.instanceColor,...H.scars]:[H.instanceMatrix,H.instanceColor])ct.clearUpdateRanges(),ct.addUpdateRange(0,ct.itemSize*H.count),ct.needsUpdate=!0}A&&(A.visible=!1),P.visible=!1;let B=nt>0&&Pt>0;if(a.shadow.value=B?1:0,B){W.left=W.bottom=-nt,W.right=W.top=nt,W.position.copy(se).addScaledVector(a.sun.value,155),W.lookAt(se),W.updateProjectionMatrix(),W.updateMatrixWorld(),a.lightVP.value.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),l.overrideMaterial=Q;for(let X of I)p[X].visible=!1;for(let X of z)X.mesh.visible=!1;i.setRenderTarget(ut),i.clear(),i.render(l,W),l.overrideMaterial=null;for(let X of I)p[X].visible=!!p[X].count}if(D?.field){P.sync(D);let X=D.field,H=D.ray;a.ripples.value=X.waves,a.shieldLoss.value=1-D.boss.hp/D.boss.max,a.collapse.value=D.bossOpen?D.t-X.broken:-1,a.beam.value=H.power,a.beamPower.value=H.charge,a.beamStart.value.copy(H.source),a.beamHead.value.subVectors(H.source,h.position),a.beamAxis.value.copy(H.direction),a.beamRadius.value=H.radius,a.beamLength.value=H.reach,a.ion.value=Math.sqrt(D.interference),a.jetSide.value=D.jet,a.airBrake.value=D.lateralFX||0}A&&(A.visible=!0);for(let X of z)X.commit(),X.mesh.visible=!!X.g.instanceCount;i.setRenderTarget(Y[0]),i.clear(),i.render(f,d),i.render(l,h);for(let X=0;X<3;X++)i.setRenderTarget(Y[X+1]),i.render(Mt[X],d);i.setRenderTarget(null),i.render(m,d),D?.inSeat&&x&&(x.sync(D,h),i.render(x,d))}return{renderer:i,cam:h,trace:wt,closest:R,draw:mt,begin:j,render:lt,volume:T,fx:S.add,smoke:C.add,target:J,u:a,val:o,resize:Me,stats:()=>({w:Ht,h:le,gpu:n.getExtension("WEBGL_debug_renderer_info")?n.getParameter(n.getExtension("WEBGL_debug_renderer_info").UNMASKED_RENDERER_WEBGL):"WebGL 2",calls:i.info.render.calls,tris:i.info.render.triangles})}}var fe=Math.sin,li=Math.cos,Ps=Math.PI,Dn=Math.abs,Gf=Math.pow,Ie=(s,t,e)=>s+(t-s)*e,te=(s,t=0,e=1)=>Math.min(e,Math.max(s,t)),Cr=3,Nh=430,Lh=670,Wf=Cr*Nh,Xf=5,xv=[28.65,27.9,26.7,25.1],ee=(s,t,e)=>{let i=te((e-s)/(t-s));return i*i*(3-2*i)},qt=(...s)=>new Xe(...s),ve=(s=0,t=0,e=0)=>new zf().setFromEuler(new Dh(s,t,e,"YXZ")),Uh=qt(),vv=qt(0,1,0),yv=qt(1,0,0),Ar=qt(0,0,1),Fh=qt(0,0,-1),_v=ve(),dt=qt(),pe=qt(),kh=qt(),Te=qt(),Qt=qt(),ne=qt(),oe=ve(),bi=new Dh,Fl=919/60,_3=934/60,Gt=977/60,bv=[[.14,"wake",.44,-.55],[1.89,"fly",.66,.87],[2.74,"wake",.87,-.6],[4.55,"fly",.93,-.85],[4.87,"fly",.53,-.73],[5.65,"strain",.58,.47],[6.24,"fly",.33,.57],[7.58,"wake",.44,-.56],[9.47,"charge",.67,.41],[10.48,"rend",.86,.4],[10.58,"boom",1.06,-.2],[10.87,"strain",.73,-.06],[11.21,"boom",.65,.15],[11.71,"boom",.38,-.32],[12.42,"pass",.36],[14.68,"fold",1],[15.56,"jump",.84],[Gt,"boom",1],[16.54,"pass",.75],[18.22,"pass",.63],[22.1,"pass",.74],[27.9,"fold",.74]],Er=ve(-.51,1.659,-.371),Ln=qt(-188,5,-237),Ma=qt(223,78,-475),Ul=qt(-105,3,-170),qf=ve(.045,-1.29,-.065),Mv=ve(.107,1.085,.384),pi=ve(.06,.49,.075),Yf=[],Gi=[],Sv=[],qe=Hi(917);for(let s=0;s<29;s++){let t=392+qe()**.89*1500,e=.164+qe()*.82,i=(qe()-.41)*.42,n=qe()*.19-.095,r=qe()+.28,a=qe()*Re,o=qe()-.5,l=qe()-.5;for(let h=0;h<5;h++)for(let d=0;d<=1;d++){let u=d?1:-1,c=h+1>>1,f=t*(1+c*.092+d*.048+(qe()-.5)*.049),m=e+(h%2?1:-1)*c*.068,x=qt(u*f*(m+d*.036),f*(i+d*n+.013*h+(qe()-.5)*.011),-f),g=ve(o*.119+.024*qe(),u*(1.31+o*.56+qe()*.11),l*.37+qe()*.13);Yf.push({p:x,rot:g,scale:(h===0?1.64+qe()*1.43:.43+qe()*.81)*Math.min(1.29,f/786),alien:!!d,phase:a+d*2.27+h*.047,pace:r})}}function wv(s,t,e){let{p:i,alien:n,phase:r,pace:a}=s,o=n?-1:1;return e.copy(i),e.x+=o*(Math.min(t,10.5)*1.13+a*34*(Math.sin(r+.037*t)-Math.sin(r))),e.z+=Math.sin(t*.028+r)*34,e.y+=2.2*Math.cos(r+t*.103),e}var Oh=class{constructor(){this.slots=Array.from({length:96},()=>({origin:qt(),dest:qt(),vel:qt(),spread:qt(),lead:qt()})),this.reset()}reset(){this.random=Hi(31824),this.nextThreat=Gt+6;for(let t of this.slots)t.pending=!1,t.start=-80,t.time=0,t.salvo=0}update(t,e){e.incoming=null;for(let r of this.slots)if(r.pending){if(r.aimed&&r.pilot!==e.slot){r.aimed=!1,r.pending=!1,r.salvo=0;continue}if(r.aimed&&t<r.start&&(!r.from.active||r.from.serial!==r.fromLife||e.jamUntil>t)){r.pending=!1,r.salvo=0;continue}if(r.aimed&&(!e.incoming||r.end<e.incoming.end)&&(e.incoming=r),!(t<r.end)&&(r.pending=!1,r.aimed?(e.incoming=null,dt.subVectors(e.pos,r.dest).length()>r.radius||t-e.lastDash<.57||t<e.jamUntil?e.transferAt||(e.evadedAt=t,e.s.sound("pass",.32)):e.damage(r.harm,r.model==="halo",r.origin)):r.to.active&&r.to.serial===r.life&&(r.to===e.home||r.to===e.boss?e.capitalHit(r.to,r.harm,r.dest):e.strike(r.to,r.harm,!1)),e.solved||e.failed))return}let i=this.random,n=e.phase;for(let r of e.fleet.ships){if(!r.active||t<r.next)continue;r.next=t+.25;let a=r.alien,o=a?e.home:e.boss,l=r.p.distanceTo(e.pos),h=r.p.distanceTo(o.p),d=!e.ray.arc.active&&!e.ray.light.live&&e.ray.until<=-1.26&&e.nextPulse-t>2.4,u=a&&!r.screen&&l<780&&d&&t>=this.nextThreat&&!e.transferAt&&t>=e.jamUntil&&(r.lane==="hunter"||n>=2||l<364),c=u?e.me:null;if(r.screen){let p=a?e.fleet.allies:e.foes,E=2650**2;for(let M of p){if(!M.active)continue;let _=M.p.distanceToSquared(r.p);if(_>2650**2)continue;let I=_*(M.screen?M.group===r.group?.58:.71:1.66)*(.89+.31*i());I<E&&(c=M,E=I)}if(!c)continue}if(!c&&r.lane==="attack"&&h<(a?615:1230)&&(c=o),!c){let p=(r.lane==="guard"?1450:1720)**2;for(let E of a?e.fleet.allies:e.foes){if(!E.active)continue;let M=E.p.distanceToSquared(r.p)*(E.screen?1.3:1);M<p&&(p=M,c=E)}}if(!c&&h<(a?513:1090)&&(c=o),!c||r.p.distanceToSquared(c.p)<24**2)continue;let f=this.slots.find(p=>!p.pending&&t>p.start+p.time+(p.salvo-1)*(p.interval||0)+.16);if(!f)break;f.pending=!0,f.pilot=e.slot,f.aimed=u,f.enemy=a,f.from=r,f.fromLife=r.serial,f.to=c,f.life=c.serial,f.model=r.hull,f.type=gh[f.model]||gh.alien;let m=u?[1.08,.96,.88,.78][n]+(e.slot===2?.48:e.slot===1?-.08:.12):0;f.origin.copy(r.p),f.dest.copy(c.p),f.start=t+m,f.warn=t,f.spread.set(0,0,0),f.lead.set(0,0,0);let x=u?f.type.speed*1.38:787+150*i(),g=f.origin.distanceTo(f.dest)/x;if(c.v&&f.dest.addScaledVector(c.v,g+m),c===o)if(a){f.dest.add(dt.set((i()-.5)*59,(i()-.5)*24,(i()-.5)*74));let p=e.r.trace?.("carrier1",o.p,o.rot,o.scale,f.origin,f.dest);p&&f.dest.copy(p).multiplyScalar(o.scale).applyQuaternion(o.rot).add(o.p)}else{let p=e.nodes[r.id%Cr],E=p.active?p:e.current;if(f.dest.copy(E.p),!e.bossOpen){let M=e.field.intersect(f.origin,f.dest,E);M&&f.dest.copy(M)}}if(f.vel.subVectors(f.dest,f.origin),f.len=Math.max(1,f.vel.length()),f.vel.normalize(),f.time=u?te(f.len/x,.25,.76):f.len/x,f.end=f.start+f.time,f.salvo=u?1:r.screen?i()<.46?3:2:i()<.68?2:1,f.interval=.117+i()*.085,f.nearMiss=u,f.salvo>1&&(f.spread.copy(r.v).multiplyScalar(f.interval),f.spread.add(dt.set((i()-.5)*r.scale*2.4,(i()-.5)*r.scale*.69,0).applyQuaternion(r.rot)),c.v&&f.lead.copy(c.v).multiplyScalar(f.interval),f.lead.add(dt.set(i()-.5,i()-.5,i()-.5).multiplyScalar(Math.min(13,c.hit*.48)))),f.strength=r.screen?a?.97:.85:u?1.41:a?1.08:.94,f.width=u?1.46:te(l*.0023,1.03,4.7),f.trail=Math.min(f.len*.28,x*(u?.047:.088+i()*.079)),f.harm=c===o?a?[1.1,2.4,3.6,4.8][n]:1.35:r.screen||c.screen?.135:f.len>850?.28:.64,u){r.attackedAt=t,f.radius=[7,9,11,12][n],f.harm=Math.round(f.type.hit*[.46,.64,.83,.99][n]),this.nextThreat=t+[6.3,4.85,3.9,3.18][n]+i()*.84;let p=dt.subVectors(r.p,e.pos).applyQuaternion(oe.copy(e.camQ).invert()).normalize().x;e.s.sound(f.type.voice,.67,te(p,-.89,.89))}r.next=t+(u||c===o?3.25+i()*1.51:r.screen?1.57+i()*1.21:1.81+i()*1.49)}}render(t,e){this.visible=0,this.hostileVisible=0;for(let i of this.slots)for(let n=0;n<i.salvo;n++){let r=t-i.start-n*i.interval;if(r<0||r>i.time+.135||i.time<=0)continue;let a=kh.copy(i.origin).addScaledVector(i.spread,n),o=Te.copy(i.dest).addScaledVector(i.lead,n),l=i.type.color,h=i.enemy?l[0]:2.55,d=i.enemy?l[1]:1.39,u=i.enemy?l[2]:.55;if(r<.076){let c=(1-r/.076)**2*i.strength;e.fx(a,null,8.6*i.width,1,h*c,d*c,u*c)}if(r<i.time){let c=r/i.time*i.len;if(dt.copy(a).lerp(o,Math.max(0,c-i.trail)/i.len),pe.copy(a).lerp(o,c/i.len),pe.distanceToSquared(e.cam.position)<441||!i.aimed&&pe.distanceToSquared(e.cam.position)<5329)continue;let f=i.strength*2.1;e.fx(dt,pe,i.width,0,h*f,d*f,u*f,0,1),i.enemy&&e.fx(dt,pe,i.width*2.68,0,.175*f,.052*f,.558*f,0,1),e.fx(pe,null,3.18*i.width,1,.86*f,.716*f,(i.enemy?1.61:.56)*f),i.enemy&&this.hostileVisible++,this.visible++}else if(!i.nearMiss&&i.to.active!==!1&&i.life===i.to.serial){let c=i.strength*(1-(r-i.time)/.135)**2;e.fx(o,null,i.width*10,1,3.24*c,1.72*c,.75*c),e.fx(o,null,i.width*17,4,1.51*c,.96*c,.41*c)}}}};for(let s=0;s<255;s++)Gi.push({x:qe()*2-1,y:qe()*1.4-.7,z:qe(),dx:qe()-.5,dy:qe()-.5,a:qe()*Re});for(let s=0;s<3;s++)Sv.push(ve(.1,.68,s*Re/3));var Nl=class{constructor(t,e,i){this.r=t,this.s=e,this.io=i,this.exchange=new Oh,this.control=ve(),this.camQ=ve(),this.camP=qt(),this.sun=qt(),this.earth=qt(),this.hero=ve(),this.muzzle=qt(),this.rear=qt(),this.field=new Ll(t),this.hullTilt=ve(.015,Math.PI*.5,.032),this.ray=new Rl,this.impactAxis=qt(),this.deflection=qt(),this.ex=Array.from({length:40},()=>({p:qt(),v:qt(),born:-30,life:0,r:1,seed:0,power:0})),this.wrecks=Array.from({length:24},()=>({p:qt(),v:qt(),rot:ve(),scale:1,born:-50})),this.beams=Array.from({length:36},()=>({start:qt(),end:qt(),born:-30,age:0,intensity:1})),this.reset()}reset(){pi.copy(ve(.06,.49,.075)),this.exchange.reset(),this.engineLoad=0,this.t=0,this.wid=0,this.xp=0,this.bp=0,this.cd=0,this.lastDash=-10,this.lastUlt=-20,this.energy=1,this.recoil=0,this.heat=0,this.shift=0,this.ripple=0,this.kick=0,this.hitmark=0,this.pos=qt(),this.velocity=qt(),this.hitsOnHull=[],this.speed=0,this.yaw=this.pitch=this.bank=this.roll=this.wantRoll=this.strafe=0,this.impactAxis.set(0,0,0),this.deflection.set(0,0,0),this.slip=0,this.field.reset(),this.ray.reset(),this.ion=this.jet=this.lateralFX=0,this.hullHint=-10,this.nearHull=$n,this.jetSound=-10,this.cockpit=!1,this.inSeat=!1,this.bore=.052,this.mode=0,this.lift=.435,this.dist=1,this.solved=!1,this.solvedAt=0,this.score=0,this.rescued=0,this.lost=0,this.chain=0,this.best=0,this.lastKill=-9,this.zoom=this.zoomTarget=1,this.target=null,this.lastCollide=-1,this.contacted=0,this.msg="",this.msgUntil=0,this.rnd=Hi(715),this.freeUntil=0,this.dashCooling=this.ultCooling=!1,this.homeHit=-10,this.phase=0,this.phaseAt=Gt,this.startAt=Gt,this.current=this.route=null,this.pilot=!0,this.returning=this.docked=!1,this.hurt=0,this.lastDamage=-10;let t=[[0,0,0],[-85,-21,-155],[97,6,-218],[-117,28,-269]];this.roster=Be.map((i,n)=>({alive:!0,barrier:i.shield,ready:0,dashAt:-10,shotAt:0,p:qt(...t[n]),v:qt(7,0,-18),rot:ve(.08,-.4,.11*n),yaw:-.4,pitch:.08,repair:!1,nextFire:Gt+3+n*.81})),this.slot=0,this.shipSpec=Be[0],this.alive=!0,this.barrier=Be[0].shield,this.turnX=this.turnY=this.pivotEnd=0,this.skillEnd=this.coverUntil=this.jamUntil=0,this.destroyedAt=-10,this.transferAt=0,this.relay=-1,this.switchedAt=-10,this.nextSwitch=0,this.dashAt=this.ultAt=0,this.jumpPower=this.skillPower=1,this.dashGlow=this.ultGlow=-10,this.jumpDir=qt(),this.incoming=null,this.packets=[],this.progress=this.progressTo=0,this.progressAt=0,this.oldCam=qt(),this.oldRot=ve(),this.swapRange=0,this.swapDuration=.64,this.originSlot=-1,this.lastPulse=this.evadedAt=-100,this.nextPulse=this.ray.firstWarning(Gt),this.ended=!1,this.failed=!1,this.failedAt=0,this.shots=0,this.hits=0,this.bossOpen=!1,this.shield=1,this.boss={p:Ma.clone(),v:qt(),active:!0,hull:"sovereign",kind:"core",hit:63,scale:6*Eh,rot:ve(),hp:Wf,max:Wf,name:"\u65AD\u73AF\u6BCD\u8230"},this.home={p:qt(-236,68,432),v:qt(),active:!0,kind:"port",hit:66,scale:15.4,rot:ve(.085,-.41,.13),hp:1560,max:1560,name:"\u6606\u4ED1\u53F7",hull:"carrier1",wounds:[]};let e=this.body={p:qt(),active:!1,kind:"body",hit:90,hp:336,max:336,name:"\u65AD\u73AF\u8230\u4F53"};this.reactor={p:qt(),active:!1,kind:"reactor",hit:88,scale:72,rot:ve(),get hp(){return e.hp},max:e.max*.1,name:"\u53CD\u5E94\u5806\u5F31\u70B9",hull:"reactor",alien:!0,wounds:[]},this.nodes=Array.from({length:Cr},(i,n)=>({p:qt(),active:!0,kind:"node",hit:66,scale:44,id:n,rot:ve(),hp:Nh,max:Nh,name:"\u62A4\u76FE\u8282\u70B9 0"+(n+1),hull:"anchor",wounds:[]})),this.field.bind(this),this.fleet=new Dl,this.foes=this.fleet.hostiles,this.interceptors=this.foes,this.actors=[...this.foes,...this.nodes,e,this.reactor],this.me={p:this.pos,rot:this.hero,v:this.velocity,scale:1,active:!0},this.hitValue=0,this.hitTime=-10,this.tookHit=-10,this.focusId=0,this.hitWeak=!1,this.lowWarn=this.staticAt=this.exposedAt=-10,this.brokenNodes=0;for(let i of this.wrecks)i.born=-100;for(let i of this.ex)i.born=-100;for(let i of this.beams)i.born=-100;this.control.identity(),this.io.clear(),this.step(0,0)}changePhase(t){if(!(t<=this.phase||this.failed||this.solved)&&(this.phase=t,this.phaseAt=this.t,this.progress=this.progressTo=0,this.progressAt=this.t,this.s.sound("stage",.67),t===3)){this.bossOpen=!0,this.shield=this.boss.hp=0,this.field.broken=this.t,this.body.active=!0,this.current=this.route=this.body,this.brokenNodes=Cr;for(let i of this.nodes)i.active=!1,i.hp=0;let e=Math.max(this.t,this.lastPulse+this.ray.duration+1.55);!this.ray.followup&&Number.isFinite(this.nextPulse)&&(this.nextPulse-=.5*Math.max(0,this.nextPulse-e)),this.target=null,this.ripple=.92,this.s.sound("break")}}travel(t=!1){this.t<Gt||this.solved||this.failed||(this.pilot=t?!0:!!this.returning||!this.pilot,this.returning=t,this.note(t?"\u8FD4\u822A\u8865\u76FE   /   \u6606\u4ED1\u53F7":this.pilot?"\u81EA\u52A8\u7A81\u8FDB    /    WASD \u63A5\u7BA1":"\u624B\u52A8\u822A\u884C",1.4))}turnAround(){this.t<Gt||this.solved||this.failed||!this.alive||(this.pilot=this.returning=!1,this.turnX=this.turnY=0,this.pivotFor=.32+3.1/this.shipSpec.turn,this.pivotEnd=this.t+this.pivotFor,this.pivotYaw=this.yaw,this.pivotPitch=this.pitch,this.pivotSide=this.io.keys.KeyD?-1:1,this.s.sound("pass",.48))}updateWing(t,e){for(let i=0;i<Be.length;i++){let n=this.roster[i],r=Be[i];if(i===this.slot||!n.alive)continue;n.barrier<=r.shield*.4&&(n.repair=!0);let a=n.p.distanceToSquared(this.home.p)<349**2;(a||this.slot===3&&this.skillEnd>t&&n.p.distanceToSquared(this.pos)<480**2)&&(n.barrier=Math.min(r.shield,n.barrier+e*(a?90:23)),n.barrier>=r.shield&&(n.repair=!1));let o=i%2===1?-1:1,l=t*(.17+i*.02)+1.7*i;n.repair?Te.copy(this.home.p).add(dt.set(o*(122+i*20),68+25*fe(l),71*li(l))):(Te.copy(this.pos).add(dt.set(o*(98+29*i+36*fe(l)),(i%3-1)*43+21*li(l*1.3),-92-32*i+42*li(l))),this.phase>=2&&this.current&&(pe.subVectors(this.current.p,this.pos).normalize(),Te.lerp(dt.copy(this.pos).addScaledVector(pe,119+i*26).add(kh.set(o*(141+54*fe(l)),63*li(l+i),36*fe(l))),.75)));let h=Te.sub(n.p).length(),d=n.repair?151:h>455?172:Math.max(87,r.boost);Te.multiplyScalar(.98).clampLength(0,d),n.repair||Te.addScaledVector(this.velocity,te((440-h)/350)*.57),n.v.lerp(Te,1-Math.exp(-e*r.accel*.69)),n.p.addScaledVector(n.v,e);let u=n.repair?this.home:this.boss;if(dt.subVectors(u.p,n.p).normalize().lerp(pe.copy(n.v).normalize(),.41).normalize(),n.yaw=Math.atan2(-dt.x,-dt.z),n.pitch=Math.asin(te(dt.y,-.88,.88)),n.rot.slerp(oe.setFromEuler(bi.set(n.pitch,n.yaw,.21*fe(l),"YXZ")),1-Math.exp(-e*1.97)),!n.repair&&t>=n.nextFire){n.nextFire=t+3.8+this.rnd()*2.9;let c=null,f=630**2;for(let m of this.foes)if(m.active){let x=m.p.distanceToSquared(n.p);x<f&&(c=m,f=x)}c&&(this.lance(n.p,c.p,.47,0,!1,i),this.strike(c,1))}}}wingRender(t,e){for(let i=0;i<Be.length;i++){let n=this.roster[i],r=Be[i];if(i===this.slot||!n.alive||e.draw(r.model,n.p,n.rot,1,.146,0,0)<0)continue;let a=te(n.v.length()/102);for(let[o,l,h,d]of r.jets||Th)dt.set(o,l,h).applyQuaternion(n.rot).add(n.p),pe.set(0,0,d*(.4+2.2*a)).applyQuaternion(n.rot).add(dt),e.fx(dt,pe,d*.86,0,.31,.78,1.41),e.fx(dt,null,d*(2.11+a),1,.59,.93,1.32)}}spare(){let t=[];for(let o=0;o<Be.length;o++)o!==this.slot&&this.roster[o].alive&&t.push(o);if(!t.length)return-1;let e=t.filter(o=>this.roster[o].barrier>Be[o].shield*.4),i=t.filter(o=>this.roster[o].barrier>0),n=e.length?e:i.length?i:t,r=n.filter(o=>this.roster[o].p.distanceToSquared(this.pos)>60**2),a=r.length?r:n;return a[Math.floor(Math.random()*a.length)]}swap(){if(this.transferAt||this.solved||this.failed||this.t<Gt)return;if(this.t<this.nextSwitch){this.note("\u63A5\u7BA1\u51C6\u5907\u4E2D",.8);return}let t=this.spare();if(t<0){this.note("\u65E0\u53EF\u7528\u53CB\u8230    /    B \u8FD4\u822A\u8865\u76FE");return}this.switchShip(t)}switchShip(t,e=!1){if(this.t<Gt||this.failed||this.solved||t===this.slot||!this.roster[t]?.alive)return;let i=this.roster[this.slot],n=this.roster[t],r=Be[t];i.alive=this.alive,i.barrier=this.barrier,i.dashAt=this.lastDash,i.shotAt=this.t+this.cd,i.p.copy(this.pos),i.v.copy(this.velocity),i.rot.copy(this.hero),i.yaw=this.yaw,i.pitch=this.pitch,i.repair=i.barrier<=this.shipSpec.shield*.4,i.nextFire=this.t+1.8,this.originSlot=this.slot,this.swapRange=i.p.distanceTo(n.p),this.oldCam.copy(this.camP),this.oldRot.copy(this.camQ),this.swapDuration=this.swapRange>700?.35:.64,this.pos.copy(n.p),this.velocity.copy(n.v),this.hero.copy(n.rot),this.yaw=n.yaw,this.pitch=n.pitch,this.control.setFromEuler(bi.set(this.pitch,this.yaw,0,"YXZ")),this.speed=this.velocity.dot(dt.copy(Fh).applyQuaternion(this.control)),this.strafe=this.bank=this.roll=this.wantRoll=this.turnX=this.turnY=this.engineLoad=this.slip=0,this.hitsOnHull=[],this.impactAxis.set(0,0,0),this.deflection.set(0,0,0),this.dashGlow=this.ultGlow=-10,this.tookHit=-10,this.hurt=0,this.io.mx=this.io.my=0,this.target=null,this.returning=!1,this.freeUntil=0,this.slot=t,this.shipSpec=r,this.alive=!0,this.dashCooling=this.ultCooling=!1,this.barrier=n.barrier,this.docked=this.pos.distanceToSquared(this.home.p)<349**2,this.skillEnd=this.dashAt=this.ultAt=this.pivotEnd=0,this.lastDash=n.dashAt,this.lastUlt=-15,this.nextSwitch=this.t+2.3,this.energy=te(1-(n.ready-this.t)/r.cool),this.cd=Math.max(this.swapDuration,n.shotAt-this.t),this.transferAt=0,this.relay=-1,this.jet=this.lateralFX=this.ion=0,this.shift=0,this.kick=.21,this.ripple=.52,this.ray.arc.cancel(),this.switchedAt=this.t,this.lastDamage=this.t,this.hurt=0,this.coverUntil=this.t+(e?2.6:this.swapDuration+.18),this.s.sound("relay",.85),this.note("\u5DF2\u63A5\u7BA1 "+r.name+"\u53F7    /    \u8DE8\u8D8A "+(this.swapRange*.0173).toFixed(1)+" km",2.34)}damage(t,e=!1,i=null,n=!1){if(this.solved||this.failed||!this.alive||this.t<this.coverUntil||this.slot===2&&this.skillEnd>this.t||!n&&this.t-this.tookHit<.42)return;this.tookHit=this.lastDamage=this.t,this.hurt=1,this.ripple=Math.max(this.ripple,.31);let r=this.impactAxis;i?r.subVectors(this.pos,i).normalize():r.set(0,0,1).applyQuaternion(this.control);let a=te(.48+t/113,.56,1.27)/this.shipSpec.mass;if(this.velocity.addScaledVector(r,a*12.8),this.barrier>0){let o=r.clone().negate().applyQuaternion(oe.copy(this.hero).invert()).multiplyScalar(3.1);this.hitsOnHull=[{local:o,radius:-(this.t+1)}]}if(r.applyQuaternion(oe.copy(this.control).invert()).multiplyScalar(a),this.kick=Math.max(this.kick,.26*a),this.barrier>0){this.barrier=Math.max(0,this.barrier-t-(e?28:0)),this.s.sound(this.barrier?"hit":"break",this.barrier?.39:.81),this.barrier<=this.shipSpec.shield*.4&&(!this.barrier||this.t-this.lowWarn>4)&&(this.lowWarn=this.t,this.s.sound("alarm",this.barrier?.68:1));return}this.alive=this.roster[this.slot].alive=!1,this.target=null,this.kick=1,this.chain=0,this.ultAt=this.dashAt=this.skillEnd=this.ion=this.jet=0,this.fracture(this.me,this.shipSpec.model,!0),this.destroyedAt=this.t,this.relay=this.spare(),this.relay>=0?this.transferAt=this.t+1.06:this.fail("\u7F16\u961F\u5168\u635F")}fail(t){this.solved||this.failed||(this.ray.reset(),this.ion=0,this.cancelCharge(),this.failed=t,this.failedAt=this.t,this.pilot=!1,this.transferAt=0,this.note(t,3),this.s.sound("hit"))}note(t,e=1.64){this.msg=t,this.msgUntil=this.t+e}jump(){this.t<Gt||this.dashAt||this.t<this.lastDash+this.shipSpec.dash||this.solved||this.failed||!this.alive||(this.dashGlow=-10,this.dashAt=this.t+this.shipSpec.delay,this.s.sound("wind",.73))}changeView(){this.mode=(this.mode+1)%3,this.note(["\u540E\u4E0A\u65B9\u4FEF\u89C6","\u9AD8\u4F4D\u4FEF\u89C6","\u8230\u5C3E\u8FFD\u968F"][this.mode],1.05)}zoomView(t){this.t<Gt||this.inSeat||this.failed||this.solved||!this.alive||(this.zoomTarget=te(this.zoomTarget+te(t*48e-5,-.05,.05),.86,1.32))}fireUltimate(){this.t<Gt||this.energy<.999||this.ultAt||this.failed||this.solved||!this.alive||(this.ultGlow=-10,this.ultAt=this.t+this.shipSpec.wind,this.s.sound("charged",.81))}cancelCharge(){this.dashAt=this.ultAt=0}chargeFraction(t){let e=t?this.ultAt:this.dashAt;return e?te(1-(e-this.t)/(t?this.shipSpec.wind:this.shipSpec.delay)):0}releaseCharge(t){if(this.solved||this.failed||!this.alive||!(t?this.ultAt:this.dashAt))return;let e=this.chargeFraction(t);if(t){this.ultAt=0,this.skillPower=.46+.54*e,this.unleash();return}this.jumpPower=.44+.56*e,this.dashAt=0,this.lastDash=this.t,this.dashCooling=!0,this.shift=1,this.ripple=this.jumpPower,this.kick=.48*this.jumpPower;let i=+!!this.io.keys.KeyD-+!!this.io.keys.KeyA;this.jumpDir.set(i*1.72,0,-1).normalize().applyQuaternion(this.control),this.s.sound("jump",.45+.55*this.jumpPower,i*.31)}unleash(){let t=this.shipSpec,e=this.castShot(),i=this.skillPower;this.energy=0,this.ultCooling=!0,this.lastUlt=this.t,this.kick=.62*i,this.ripple=.92*i,this.roster[this.slot].ready=this.t+t.cool,this.skillEnd=this.t+t.duration*i,this.s.sound(["ultimate","overdrive","wall","mend"][this.slot],.62+.25*i),this.slot===1&&this.note("\u8D64\u7FBD\u8D85\u9891    /    \u5C04\u901F\u52A0\u500D \xB7 \u63A8\u529B\u63D0\u5347"),this.slot===2&&(this.barrier=Math.min(t.shield,this.barrier+t.shield*i),this.note("\u7384\u7532\u58C1\u5792    /    \u4FEE\u590D\u62A4\u76FE \xB7 \u514D\u75AB\u4F24\u5BB3")),this.slot===3&&(this.jamUntil=this.t+3*i,this.note("\u661F\u9716\u4FEE\u590D    /    \u8865\u5145\u62A4\u76FE \xB7 \u5E72\u6270\u654C\u673A"));let n=[5,2,2,2][this.slot];for(let r=0;r<n;r++)this.packets.push({shot:e,slot:this.slot,side:r%2?1:-1,start:this.t+r*.127,origin:qt(),pos:qt(),prev:qt(),life:0,power:i*(this.slot===0?1.55:1),color:t.light})}abilities(t){let e=this.shipSpec;this.dashCooling&&t>=this.lastDash+e.dash&&(this.dashGlow=t,this.dashCooling=!1,this.s.sound("ready",.74)),this.dashCooling=t<this.lastDash+e.dash,this.ultCooling&&this.energy>=.999&&(this.ultGlow=t,this.s.sound("armed",.82)),this.ultCooling=this.energy<.999;for(let i=this.packets.length-1;i>=0;i--){let n=this.packets[i],r=n.shot;if(this.solved||this.failed){this.packets.splice(i,1);continue}if(t<n.start)continue;let a=n.slot===this.slot?this.me:this.roster[n.slot];if(!n.life){if(n.slot===this.slot?!this.alive:!a.alive){this.packets.splice(i,1);continue}n.origin.fromArray(Be[n.slot].ports[n.side>0?1:0]).applyQuaternion(a.rot).add(a.p),n.life=te(r.point.distanceTo(n.origin)/2470,.16,.52),n.pos.copy(n.origin),n.arc=qt(n.side*21,13,0).applyQuaternion(a.rot)}let o=te((t-n.start)/n.life);if(n.prev.copy(n.pos),n.pos.lerpVectors(n.origin,r.point,o),n.pos.addScaledVector(n.arc,fe(Ps*o)),o>=1){this.packets.splice(i,1);let l=r.object;if(l&&l.active!==!1&&l.serial===r.serial){let h=this.r.trace?.(l.hull,l.p,l.rot,l.scale,r.origin,r.point,!0);if(h&&(h.multiplyScalar(l.scale).applyQuaternion(l.rot).add(l.p),h.distanceToSquared(r.point)<=(l.hit||42)**2)){this.resolveHit(l,h,n.power,!0);continue}}this.boom(r.point,6.9,.41,.53)}}}boom(t,e=7,i=1.36,n=1,r=null){let a=this.ex[this.xp++%this.ex.length];return a.p.copy(t),a.v.copy(r||Uh),a.r=e,a.life=i,a.born=this.t,a.seed=this.rnd(),a.power=n,a}lance(t,e,i=1,n=0,r=!1,a=this.slot,o=-1){let l=this.beams[this.bp++%this.beams.length];l.start.copy(t),l.end.copy(e),l.born=this.t+n,l.intensity=i,l.miss=r,l.slot=a,l.port=o,l.seed=this.shots*.795+this.bp*.334}fracture(t,e,i=!1){let n=this.wrecks[this.wid++%this.wrecks.length],r=this.rnd;n.p.copy(t.p),n.v.copy(t.v||Uh).multiplyScalar(i?.28:.75),n.rot.copy(t.rot),n.hull=e,n.born=this.t,n.scale=t.scale||1,n.player=i,n.friendly=i||!t.alien,n.style=i?2:(this.wid+Math.floor(r()*3)+this.slot)%4,n.life=i?3.15:7.7+r()*4.2,n.tilt=r()*.44+.016,n.spin=qt(.43+r(),r()-.5,r()-.5);let a=t.wounds?.at(-1);n.axis=a?a.local.clone().normalize():qt(1,.41,.12),n.axis.x+=n.axis.x<0?-.86:.86,n.axis.normalize(),n.wounds=t.wounds||[];let o=n.scale;this.boom(t.p,[6.14,5.42,8.16,4.86][n.style]*o,1.72+r()*.86,1.29,n.v);for(let l=0;l<4;l++){let h=l*([.24,.125,.068,.17][n.style]+.091*r());dt.set(n.style===1?l*3-4.5:r()*7-3.5,r()*3-1.5,n.style===0?l*4-6:(r()-.5)*13).multiplyScalar(o).applyQuaternion(t.rot).add(t.p).addScaledVector(n.v,h*.65),this.boom(dt,o*(2.19+r()*4.3),1.45+r()*1.2,1.18,n.v).born+=h}(i||t.p.distanceToSquared(this.pos)<1100**2)&&this.s.sound(i?"rend":"boom",i?.96:.7,te((t.p.x-this.pos.x)/560,-.8,.8))}finishBattle(){if(!(this.solved||this.failed)){this.fracture(this.reactor,"reactor"),this.endCam=this.camP.clone(),this.endRot=this.camQ.clone(),this.ray.reset(),this.ion=0,this.cancelCharge(),this.solved=!0,this.solvedAt=this.t,this.kick=1,this.pilot=!1,this.ripple=1,this.s.sound("ultimate"),this.current=this.route=this.target=null,this.boss.active=this.body.active=this.reactor.active=!1,this.nextPulse=1/0,this.lastPulse=-100;for(let t=0;t<24;t++){let e=t*2.4;dt.set(li(e)*t*22,fe(e)*t*22,this.rnd()*130).applyQuaternion(pi).add(this.boss.p),this.boom(dt,105+this.rnd()*151,3.63,1.53).born+=t*.167}}}closestNode(t){let e=null,i=1/0;for(let n of this.nodes)if(n.active){let r=t.distanceToSquared(n.p);r<i&&(e=n,i=r)}return e}capitalHit(t,e,i,n=null){if(!(this.solved||this.failed)){if(t===this.home)this.home.hp=Math.max(0,this.home.hp-e),this.homeHit=this.t,i&&(this.home.wounds=[{local:i.clone().sub(t.p).applyQuaternion(oe.copy(t.rot).invert()).multiplyScalar(1/t.scale),radius:-(this.t+1)}]),this.home.hp<=0&&(this.fracture(t,t.hull),t.active=!1,this.fail("\u6606\u4ED1\u53F7\u5931\u5B88"));else if(this.bossOpen)this.damageBody(e*.71,!1);else{let r=n||this.closestNode(i||this.pos);if(!r?.active)return;if(r.hp=Math.max(n?0:Math.min(1,r.hp),r.hp-e),this.boss.hp=this.nodes.reduce((a,o)=>a+o.hp,0),!r.hp){r.active=!1,this.brokenNodes++,this.boom(r.p,68,2.18,1.19),this.s.sound("break",.7),this.target===r&&(this.target=null);let a=this.closestNode(this.pos);a?(this.focusId=a.id,this.current=this.route=a,this.note("\u8282\u70B9 0"+(r.id+1)+" \u5DF2\u51FB\u7834    /    \u5269\u4F59 "+(Cr-this.brokenNodes)+" \u5904",1.4)):this.changePhase(3)}}i&&(t===this.boss&&!this.bossOpen?this.field.ripple(i,this.t):this.boom(i,t===this.home?8:23,.61,.67))}}damageBody(t,e){let i=this.body;if(i.hp=Math.max(e?0:1,i.hp-t),!i.hp){this.finishBattle();return}!this.reactor.active&&i.hp<=this.reactor.max+1e-7&&(this.exposedAt=this.t,this.reactor.active=!0,this.current=this.route=this.reactor,this.ripple=.66,this.s.sound("break",.84),this.boom(this.reactor.p,58,1.41,1.12),this.note("\u53CD\u5E94\u5806\u66B4\u9732    /    \u5F31\u70B9\u4F24\u5BB3 \xD7"+Xf,2.8))}hullHit(t,e,i,n=!1){if(!this.bossOpen||!t||this.solved||this.failed)return;let r=t===this.reactor&&t.active,a=i*Ie(2.35,1.28,te((e.distanceTo(this.pos)-485)/665))*(r?Xf:1),o=e.clone().sub(t.p).applyQuaternion(oe.copy(t.rot).invert()).multiplyScalar(1/t.scale),l=(n?32:19)*(.84+.32*this.rnd());return t.wounds??=[],t.wounds.push({local:o,radius:l/t.scale,at:this.t}),t.wounds.length>5&&t.wounds.shift(),this.boom(e,l*1.62,.61,r?1.48:1),this.s.sound("impact",r?.99:n?.87:.62),this.hitmark=.18,this.heat=.23,this.hits++,this.hitTime=this.t,this.hitValue=a,this.hitCapital=!0,this.hitWeak=r,this.damageBody(a,!0),e}impact(t,e,i){let n=t.scale||1,r=this.rnd,a=i.clone().sub(t.p).applyQuaternion(oe.copy(t.rot).invert()).multiplyScalar(1/n),o=.7*(e?1.55:1)*(.77+r()*.44),l=i;if(t.hp>0)return t.wounds=[{local:a,radius:-(this.t+1),at:this.t}],this.s.sound("shield",.39),l;t.wounds?.[0]?.radius<0&&(t.wounds=[]),t.wounds??=[],t.wounds.push({local:a,radius:o,at:this.t}),t.wounds.length>5&&t.wounds.shift();let h=n*o;return this.boom(l,h*1.7,.41+r()*.31,.97),this.s.sound("impact",e?.92:.67,te((l.x-this.pos.x)/760,-.55,.55)),l}strike(t,e,i=!1,n=!1,r=null){if(!t?.active||this.solved||this.failed)return;let a=t.kind==="alien"||t.kind==="support";if(i&&(this.hitWeak=!1),t===this.body||t===this.reactor)return i?r?this.hullHit(t,r,e,n):null:(this.damageBody(e,!1),t.p);if(!a&&t.kind!=="node")return;let o=t.p;if(i?(t.kind==="node"?(o=r,this.field.ripple(o,this.t),this.s.sound("shield",n?.81:.56)):o=this.impact(t,n,r),this.hitmark=.18,this.heat=.23,this.hits++,a||(e*=Ie(2.35,1.28,te((t.p.distanceTo(this.pos)-485)/665))),this.hitTime=this.t,this.hitValue=e,this.hitCapital=!a):!a&&t.p.distanceToSquared(this.pos)<980**2&&this.boom(t.p,t.scale*1.9,.64,.7,t.v),t.fxAt=this.t,!a)return this.capitalHit(this.boss,e,null,t),o;if(t.hp>0){if(!i&&t.scale>1){let l=dt.subVectors(t.alien?this.home.p:this.boss.p,t.p).normalize().applyQuaternion(oe.copy(t.rot).invert()).multiplyScalar(2);t.wounds=[{local:l.clone(),radius:-(this.t+1),at:this.t}]}return t.hp=Math.max(0,t.hp-e),!t.hp&&i&&this.s.sound("break",.48),o}return t.active=!1,t.ready=this.t-Gt+(t.alien?[17,14,11,9][this.phase]:13)+this.rnd()*3,i&&(this.score++,this.lastKill+3.8<this.t?this.chain=1:this.chain++,this.lastKill=this.t,this.best=Math.max(this.chain,this.best),this.hitmark=.24,this.kick=.38),this.fracture(t,t.hull),this.target===t&&(this.target=null),o}inRange(t){return t?.active?t.p.distanceToSquared(this.pos)<=(t.kind==="alien"?1510:1150)**2:!1}canHit(t){return t?.active&&(t.kind==="alien"||t.kind==="node"&&!this.bossOpen||this.bossOpen&&(t===this.reactor||t===this.body))&&this.inRange(t)}priority(){if(this.returning)return this.home;if(this.bossOpen)return this.current;if(this.phase>=2)return this.current;let t=null,e=1220**2;for(let i of this.foes)if(i.active){let n=i.p.distanceToSquared(this.pos);n<e&&(e=n,t=i)}return t||this.current}underReticle(){let t=Te.set(0,this.bore,-1).normalize().applyQuaternion(this.camQ),e=null,i=1/0;for(let n of this.actors){if(n===this.body||!this.canHit(n))continue;dt.subVectors(n.p,this.camP);let r=dt.dot(t);r<=0||r>=i||dt.lengthSq()-r*r>n.hit*n.hit||(e=n,i=r)}return e}castShot(){let t=this.camP.clone(),e=Te.set(0,this.bore,-1).normalize().applyQuaternion(this.camQ),i=t.distanceTo(this.pos),n=null,r=null,a=1510+i;if(this.phase>=2&&this.boss.p.distanceToSquared(this.pos)<=3800**2){let o=this.field.intersect(t,ne.copy(t).addScaledVector(e,1150+i));o&&o.distanceToSquared(this.pos)<=1150**2&&(r=o.clone(),n=this.field.hitPart,a=t.distanceTo(r))}ne.copy(t).addScaledVector(e,1510+i);for(let o of this.foes){if(!this.inRange(o)||this.t<o.depart)continue;let l=dt.subVectors(o.p,t),h=l.dot(e),d=o.scale*16;if(h<=0||h>a+d||l.lengthSq()-h*h>d*d)continue;let u=this.r.trace?.(o.hull,o.p,o.rot,o.scale,t,ne,!0);if(!u)continue;let c=u.multiplyScalar(o.scale).applyQuaternion(o.rot).add(o.p),f=t.distanceTo(c);f<a&&(a=f,r=c,n=o)}return r||(r=t.clone().addScaledVector(e,1150+i)),{origin:t,point:r,object:n,serial:n?.serial}}resolveHit(t,e,i,n=!1){if(t.kind==="alien"||t.kind==="node")return this.strike(t,i,!0,n,e);if(this.bossOpen)return this.hullHit(t,e,i,n);let r=this.boss.hp;return this.s.sound("shield",n?.59:.51),this.capitalHit(this.boss,i*.24,e),this.hitValue=r-this.boss.hp,this.hitmark=.13,this.hitTime=this.t,this.hitCapital=!0,this.t-this.hullHint>5&&!this.bossOpen&&(this.note("\u7784\u51C6\u91D1\u8272\u8282\u70B9    /    \u51FB\u7A7F\u62A4\u76FE",1.47),this.hullHint=this.t),e}fire(){let t=this.shipSpec,e=this.slot===1&&this.skillEnd>this.t;this.shots++,this.cd=t.cadence*(e?.55:1),this.recoil=this.slot===2?1.36:this.slot===1?.56:1,this.kick=.27*this.recoil,this.s.sound(t.voice,e?.49:.78,this.shots%2?-.16:.16);let{object:i,point:n}=this.castShot();i&&this.resolveHit(i,n,t.power);let r=this.slot===1?this.shots%2:-1;for(let a=0;a<2;a++)r>=0&&r!==a||(this.port(dt,a),this.lance(dt,n,this.slot===2?1.52:e?.77:1,0,!i,this.slot,a))}port(t,e){let[i,n,r]=this.shipSpec.ports[e];return this.inSeat?t.set(i*.8,-.69,Math.min(-6,r)).applyQuaternion(this.control).add(this.pos):t.set(i,n,r).applyQuaternion(this.hero).add(this.pos)}contact(t,e,i=1){let n=dt.subVectors(this.pos,t),r=n.length(),a=e+4.4;if(r<a){r<.001?n.set(0,1,0):n.divideScalar(r),this.pos.addScaledVector(n,a-r+.001);let o=n.dot(this.velocity);o<0&&this.velocity.addScaledVector(n,-o*1.23),this.t-this.lastCollide>.68&&(this.lastCollide=this.t,this.damage(74,!1,t),this.speed*=i,this.shift=0,this.kick=.89,this.ripple=.67,this.contacted++,this.s.sound("hit",.78),this.boom(pe.copy(n).multiplyScalar(e).add(t),4.3,.62,.71),this.note("\u504F\u8F6C\u62A4\u76FE\u5DF2\u63A5\u89E6",.72))}}contacts(){for(let t=0;t<this.roster.length;t++)t!==this.slot&&this.roster[t].alive&&this.contact(this.roster[t].p,8,.61);this.home.active&&this.pos.distanceToSquared(this.home.p)<260**2&&this.r.closest&&this.r.closest(this.home,this.pos,10,this.field.tmp)<9&&this.contact(this.field.tmp,4.6,.32);for(let t of this.fleet.ships){if(!t.active||t.p.distanceToSquared(this.pos)>(t.scale*15+6)**2)continue;let e=dt.subVectors(this.pos,t.p).applyQuaternion(oe.copy(t.rot).invert()),i=te(e.z,-7*t.scale,5*t.scale);this.contact(Te.set(0,0,i).applyQuaternion(t.rot).add(t.p),t.scale*(t.hull==="carrier"?3.41:2.43),.51)}if(this.contact(Ln,15,.24),this.pos.distanceToSquared(Ln)<3900){let t=dt.subVectors(this.pos,Ln).applyQuaternion(oe.copy(Er).invert()),e=Math.round(Math.atan2(t.y,t.x)*8/Re)*Re/8,i=te(Math.hypot(t.x,t.y),13,48);this.contact(Te.set(li(e)*i,fe(e)*i,0).applyQuaternion(Er).add(Ln),4,.3)}if(this.boss.active&&(this.nearHull=this.field.distance(this.pos))<10&&this.contact(this.field.nearest,5.6,.29),this.pos.length()>8190){this.pos.setLength(8188);let t=dt.copy(this.pos).normalize();this.velocity.addScaledVector(t,-Math.max(0,t.dot(this.velocity)*1.6)),this.speed=-9,this.shift=0,this.note("\u63A5\u8FD1\u8F68\u9053\u8FB9\u754C  \xB7  \u8BF7\u8F6C\u5411\u6218\u573A",1.23)}}updateActors(t,e){let i=t-Gt;if(this.hurt*=Math.exp(-e*3.6),this.failed||this.solved){this.ended=this.failed?t>this.failedAt+3:t>this.solvedAt+8.5;return}this.transferAt&&t>=this.transferAt&&this.switchShip(this.relay,!0),this.boss.p.copy(Ma).multiplyScalar(yf),this.boss.p.x+=92*fe(i*.024),this.boss.p.y+=56*fe(i*.037),this.boss.p.z+=63*(1-li(i*.023)),pi.setFromEuler(bi.set(.141,-.439,.065,"YXZ")),this.field.center(this.boss.p,pi);for(let o of this.nodes){let l=o.id*Re/Cr;o.p.set(li(l)*748,fe(l)*748,Lh).applyQuaternion(this.field.crown.rot).add(this.boss.p),o.rot.setFromAxisAngle(Ar,t*.114+l).premultiply(this.field.crown.rot)}this.body.p.set(0,0,559).applyQuaternion(pi).add(this.boss.p),this.reactor.p.set(0,0,569+(this.reactor.active?109*ee(0,.92,t-this.exposedAt):0)).applyQuaternion(pi).add(this.boss.p),this.reactor.rot.copy(pi).multiply(oe.setFromAxisAngle(Ar,t*.07));let n=this.home;this.docked=this.pos.distanceToSquared(n.p)<349**2,this.phase===0&&(i>=24||!this.returning&&this.pos.length()>1210)&&this.changePhase(1),this.phase<2&&(this.pos.distanceTo(this.boss.p)<1940||this.nodes.some(o=>this.inRange(o)))&&this.changePhase(2),this.bossOpen?this.current=this.reactor.active?this.reactor:this.body:(this.current=this.nodes[this.focusId],(!this.current.active||this.phase>=2&&!this.inRange(this.current))&&(this.current=this.closestNode(this.pos),this.focusId=this.current.id));let r=this.shipSpec,a=this.slot===3&&this.skillEnd>t;if(this.alive){let o=this.docked?109:a?64:this.barrier>0&&this.ion<.025&&t-this.lastDamage>6?r.regen:0;this.barrier=Math.min(r.shield,this.barrier+e*o),this.docked&&this.returning&&this.barrier>=r.shield&&(this.returning=!1,this.pilot=!0,this.note("\u8865\u7ED9\u5B8C\u6210    /    \u6062\u590D\u7A81\u8FDB",1.6))}this.updateWing(t,e),this.fleet.step(this,e,i),this.route=this.priority(),this.ray.step(this,t,pi),this.exchange.update(t,this)}steer(t,e){let i=this.io,n=i.keys,r=(P,N)=>+!!n[P]-+!!n[N],a=this.shipSpec,o=this.slot===1&&this.skillEnd>e,l=o?1.32:1,h=r("KeyD","KeyA"),d=this.pivotEnd>e;if((h||n.KeyW||n.KeyS||n.KeyC||n.KeyX||n.ShiftLeft||n.ShiftRight)&&(this.pilot=this.returning=!1),d){let P=ee(0,1,1-(this.pivotEnd-e)/this.pivotFor);this.yaw=this.pivotYaw+Ps*this.pivotSide*P,this.pitch=this.pivotPitch*(1-2*P),this.velocity.multiplyScalar(Math.exp(-t*1.85))}else{this.pivotEnd&&(this.yaw=this.pivotYaw+Ps*this.pivotSide,this.pitch=-this.pivotPitch,this.pivotEnd=0);let P=1-Math.exp(-t*a.turn*.91),N=te(Math.abs(i.mx)/(Math.max(.004,t)*3300));this.turnX+=i.mx*.00192*(1+.42*N),this.turnY+=i.my*.00196,this.yaw-=this.turnX*P,this.pitch=te(this.pitch-this.turnY*P,-1.49,1.49),this.turnX*=1-P,this.turnY*=1-P,Math.abs(i.mx)+Math.abs(i.my)>1&&(this.freeUntil=e+1.17);let A=this.pilot&&this.returning&&e>=this.freeUntil&&!i.left&&!i.tapped&&!this.ultAt?this.home:null;if(A){let S=dt.subVectors(A.p,this.pos),C=Math.atan2(-S.x,-S.z)-this.yaw,U=1-Math.exp(-t*(3.28+a.turn*.31));this.yaw+=Math.atan2(fe(C),li(C))*U,this.pitch=Ie(this.pitch,te(Math.atan2(S.y-(this.cockpit?2.6:8),Math.hypot(S.x,S.z))+(this.cockpit?0:.08),-1.42,1.42),U)}}i.mx=i.my=0,e<Gt&&(this.yaw=te(this.yaw,-.118,.118),this.pitch=te(this.pitch,-.08,.08)),this.control.setFromEuler(bi.set(this.pitch,this.yaw,0,"YXZ"));let u=this.strafe,c=h?(h*u<0?1.62:2.24)*a.accel:1/a.drift;this.strafe=Ie(u,h,1-Math.exp(-t*c)),!h&&Dn(this.strafe)<.001&&(this.strafe=0);let f=te((li(this.yaw)*this.velocity.x-fe(this.yaw)*this.velocity.z)/a.side,-1.15,1.15);this.slip=Ie(this.slip,f,1-Math.exp(-t*7.3));let m=r("KeyW","KeyS"),x=n.ShiftLeft||n.ShiftRight,g=(x&&(!h||m>0)?a.boost:m*a.speed*(m>0?1:.48))*l,p=this.pilot&&e>=Gt;if(p){if(this.returning)Te.copy(this.home.p).add(dt.set(119,76,88)).sub(this.pos).multiplyScalar(.89).clampLength(0,236);else if(!this.phase)Te.set(12,1,-26);else{let P=this.current;Te.set(0,0,this.phase===3?1264:Lh+509).applyQuaternion(pi).add(this.boss.p),this.phase!==3&&Te.addScaledVector(pe.subVectors(P.p,this.boss.p).addScaledVector(kh.copy(Ar).applyQuaternion(pi),-Lh),.84),Te.sub(this.pos).multiplyScalar(.87).clampLength(0,Math.min(this.phase===1?53:97,a.boost*.76*l))}g=Te.length(),g>3&&(m=1)}e<Gt+.08&&(this.speed=17),this.dashAt&&(g*=.57);let E=m<0?a.accel*1.58:g?a.accel*.88:a.coast*.79;this.speed=Ie(this.speed,g,1-Math.exp(-t*E)),this.roll=Ie(this.roll,this.wantRoll,1-Math.exp(-t*a.turn*.54)),this.bank=Ie(this.bank,d?.46*this.pivotSide:-a.bank*te(.48*h+.38*this.strafe+.14*this.slip+this.turnX*1.59,-1.1,1.1),1-Math.exp(-t*a.turn*.39)),this.lift=Ie(this.lift,[.435,.85,.055][this.mode],1-Math.exp(-t*5)),this.dist=Ie(this.dist,[1,1.226,.947][this.mode],1-Math.exp(-t*5)),this.zoom=Ie(this.zoom,this.zoomTarget,1-Math.exp(-t*11)),this.shift=Math.max(0,1-(e-this.lastDash)/.54);let M=this.jumpPower*(276+a.boost*1.89)*ee(0,.62,this.shift),_=x&&h&&!d,I=_?h:0;I&&e-this.jetSound>.53&&I*this.jet<.15&&(this.s.sound("vector",.53,-h*.71),this.jetSound=e),this.jet=Ie(this.jet,I,1-Math.exp(-t*(I?17:9))),this.lateralFX=Dn(this.jet)*te(Dn(f)*.67);let R=this.dashAt?.23:x?h&&!m?.68:1.63:m>0?.43+te(1-this.speed/54)*.36:0;if(this.engineLoad=Ie(this.engineLoad,R,1-Math.exp(-t*(R>this.engineLoad?11.1:6.2))),this.drive=this.engineLoad+this.shift*1.25+(e<Gt?.24:.27*(1-ee(Gt,Gt+1.26,e))),dt.set((this.strafe+1.93*this.jet)*a.side,r("KeyX","KeyC")*a.side*.76,-this.speed).applyQuaternion(this.control),p&&dt.copy(Te).multiplyScalar(this.dashAt?.53:1),M&&dt.addScaledVector(this.jumpDir,M),this.velocity.lerp(dt,1-Math.exp(-t*(this.shift>0?21:e-this.lastDash<.89?8.5:_?a.accel*2.8:a.accel*1.54))),e>=Gt){let P=Math.ceil(Math.max(.01,this.velocity.length()*t)/3);for(let N=0;N<P&&this.alive;N++)this.pos.addScaledVector(this.velocity,t/P),this.contacts()}}get interference(){return Math.max(this.ion,this.ray.arc.shock)}step(t,e){let i=this.t;this.t=t;let n=this.io;t<Gt&&(n.tapped=!1);for(let a of bv)i<a[0]&&t>=a[0]&&e>0&&t-i<.28&&this.s.sound(a[1],a[2],a[3]);this.recoil*=Math.exp(-e*10.4),this.kick*=Math.exp(-e*8.7),this.heat*=Math.exp(-e*7.3),this.hitmark=Math.max(0,this.hitmark-e),this.ripple=Math.max(0,this.ripple-e*1.95),this.cd=Math.max(0,this.cd-e),this.energy=te(1-(this.roster[this.slot].ready-t)/this.shipSpec.cool),t>=Gt&&(this.updateActors(t,e),!this.failed&&!this.solved&&this.abilities(t));let r=!this.solved&&!this.failed&&!this.transferAt;if(t>=Fl&&r){if(this.steer(e,t),this.ray.locked&&this.ray.until>0&&this.ray.measure(this.pos),t>=Gt&&this.alive){let a=this.nearHull<$n?.028+.972*ee(0,1,($n-this.nearHull)/($n-16)):0;a>.02&&t-this.staticAt>(this.ion<=.02?.55:2.25-a*1.15)&&(this.staticAt=t,this.s.sound("static",.32+.4*a)),this.ion=a,a>0&&t>=this.coverUntil&&!(this.slot===2&&this.skillEnd>t)&&(this.lastDamage=t,this.barrier=Math.max(0,this.barrier-(9+55*a)*e),!this.barrier&&t-this.lowWarn>3&&(this.lowWarn=t,this.s.sound("alarm",.68)))}}else n.tapped=!1,n.mx=n.my=0,this.drive=.012+.135*ee(12.72,14.81,t);if(this.camera(t),t>=Gt&&r&&!this.transferAt&&!this.failed&&(this.target=this.underReticle(),(n.left||n.tapped)&&!this.cd&&!this.ultAt&&this.fire(),n.tapped=!1),t>=Gt){let a=this.pos.distanceTo(this.boss.p),o=this.solved?1:this.phase===0?te((t-Gt)/24):this.phase===1?te((5600-a)/3660):this.phase===2?1-this.boss.hp/this.boss.max:1-this.body.hp/this.body.max;o>this.progressTo&&(this.progressAt=t,this.progressTo=o),this.progress=Ie(this.progress,this.progressTo,1-Math.exp(-e*5.1))}e>0&&this.s.hum(t<12.42?.06+.04*fe(t):t<Fl?ee(12.42,15.32,t)*.72:this.drive,this.fold+this.shift,this.shipSpec.tone)}camera(t){let e=this.camP,i=this.camQ,n=t-Gt,r=0,a=this.r.cam.aspect,o=53;this.inSeat=!!(this.cockpit&&n>=0&&this.alive&&!this.solved&&!this.failed),this.bore=this.inSeat?0:.052;let l=(d,u,c,f,m,x,g,p,E,M,_,I=0)=>{let R=te((t-d)/(u-d));e.set(Ie(c,x,R),Ie(f,g,R),Ie(m,p,R)),dt.set(E,M,_).sub(e),i.setFromUnitVectors(Fh,dt.normalize()).multiply(oe.setFromAxisAngle(Ar,I))};this.sun.set(-.8,.301,-.61).normalize(),this.earth.set(-.192,-.95,-.376);let h=t>=12.42&&t<Gt;if(t<2.74)l(0,2.74,-5.2,-.37,6.35,1.14,1.19,8.9,1.42,-1.53,-10,-.116+.019*t),this.sun.set(.64,.107,-1).normalize(),this.earth.set(.13,-.969,-.346),o=61;else if(t<4.68){let d=t-2.74;l(2.74,4.68,.26,1.45,1.72,.06,1.7,3.1,.14,1.52,-11,.035),i.multiply(oe.setFromAxisAngle(yv,.122*ee(3.06,4.68,t))),this.sun.set(-.73+.02*d,.29,-1).normalize(),this.earth.set(.02,-.92,-.39),o=58}else if(t<6.61)l(4.68,6.61,-3.3,2.3,5,-.6,2.1,12,6,3,-36,-.16),this.sun.set(-.63,.21,-1).normalize(),this.earth.set(-.22,-.92,-.363),o=63;else if(t<8.55)l(6.61,8.55,153,3,-150,98,18,-94,187,49,-388,.099),this.sun.set(-.73,.12,-.6).normalize(),this.earth.set(.23,-1,-.223),o=43+ee(6.61,8.55,t)*11;else if(t<10.48)l(8.55,10.48,-3.9,-.4,16,3.35,1.6,31,-1,3.52,-160,.01),this.earth.set(-.136,-.974,-.411),this.sun.set(-.87,.24,-1).normalize(),o=55;else if(t<12.42){let d=t-10.48;l(10.48,12.42,-36,6,-45,-66,9,-75,-86,2,-165,-.036+d*.092),o=57+5*d,r=2.1*ee(10.53,10.68,t)*(1-ee(10.8,11.77,t))+.38,this.earth.set(-.03,-.952,-.409)}else{let d=ee(13.58,15.29,t),u=1-d,c=ee(15.71,16.46,t),f=ee(17.06,19.96,t),m=c*(1-f),x=te((1-this.zoom)/.14),g=t-this.tookHit,p=this.impactAxis,E=this.deflection,M=g<1.25?Math.exp(-g*4.65)*fe(g*21):0;E.set((.052*p.z+.047*p.y)*M,.026*p.x*M,(-.116*p.x+.034*p.z)*M);let _=Ie(.317-.194*c,.222-.038*x,f)*d+.006*fe(t*1.52)+this.recoil*.022,I=-.044*this.strafe-.015*this.slip;this.hero.copy(this.control).multiply(oe.setFromEuler(bi.set(_+E.x,I+E.y,this.bank+this.roll+E.z,"YXZ"))),this.muzzle.set(this.slot===2?this.shots%2?3.68:-3.68:0,.013,-this.shipSpec.nose).applyQuaternion(this.hero).add(this.pos);let R=te((this.lift-.435)/.415),P=te((.435-this.lift)/.38),N=u*(1.076-.392*(t-12.42)),A=.335+.303*R-.257*P-x*(.035+.013*R-.023*P),S=Ie(Ie(.409+(this.lift-.435)*.772-.128*c,.402-.044*(t-13.44),u),A,f),C=Math.max(1,1.46/a),U=Ie(37.98-14.76*c,xv[this.slot]*this.zoom,f),z=Ie(U*C*this.dist*(1+this.shift*.055),21.34+.81*(t-13.46),u);this.io.mobile&&a<.7&&(z*=1+te((.7-a)/.25)*(.065+.21*m+.19*u)),e.set(fe(N)*li(S)*z-this.slip*1.62-this.strafe*.94+E.y*7.4,fe(S)*z+.102*fe(t*.92)+E.x*3.3,li(N)*li(S)*z+this.recoil*.86+1.64*u);let W=.151+.281*R-.278*P-x*(.018+.004*R-.015*P),Q=Ie(Ie(.175+(this.lift-.435)*.724-.059*c,S+.058,u),W,f);i.setFromEuler(bi.set(-Q,N+.019*this.strafe,this.bank*.106+E.z*.145-.137*u+.005*ee(15.6,16.3,t)*(1-ee(17.3,19.02,t)),"YXZ")).premultiply(this.control),e.applyQuaternion(this.control).add(this.pos),o=Ie(54.5,36.6,u)+Dn(this.speed)*.067+this.shift*15-(this.dashAt?4.8*te(1-(this.dashAt-t)/this.shipSpec.delay):0)+ee(15.31,15.94,t)*9.7*(1-ee(16.24,16.99,t)),this.inSeat&&(e.set(0,2.6+.03*fe(t*1.8),-2.6+this.recoil*.18).applyQuaternion(this.control).add(this.pos),i.copy(this.control).multiply(oe.setFromAxisAngle(Ar,this.bank*.63+this.roll+E.z*.39)),i.multiply(oe.setFromEuler(bi.set(E.x*.182,E.y*.21,0))),o=60+te(Dn(this.speed)/100)*4.4+this.shift*13-(this.dashAt?3.2*te(1-(this.dashAt-t)/this.shipSpec.delay):0),this.muzzle.set(this.slot===2?this.shots%2?3.68:-3.68:this.shots%2?1.9:-1.9,-1.2,-this.shipSpec.nose).applyQuaternion(this.control).add(this.pos)),h?this.sun.set(-.748,.419,-.677).normalize():(this.sun.set(-.712,.349,-.89).normalize(),this.earth.set(-.129,-.95,-.358)),n>=0&&n<.81&&(r=(1-n/.81)*1.15)}if(this.solved){let d=t-this.solvedAt,u=ee(0,2.38,d);dt.subVectors(this.boss.p,this.pos).normalize(),pe.copy(dt).cross(vv).normalize(),e.copy(this.endCam).addScaledVector(dt,-u*(210+d*71)).addScaledVector(pe,(51+d*21)*u),e.y+=u*(46+d*10),Te.subVectors(this.boss.p,e).normalize(),oe.setFromUnitVectors(Fh,Te),i.copy(this.endRot).slerp(oe,u),o=Ie(o,69+1.13*d,u)}if(!this.solved&&t>=this.switchedAt&&t<this.switchedAt+this.swapDuration){let d=ee(0,this.swapDuration,t-this.switchedAt),u=fe(Ps*d);this.swapRange<700?(e.lerp(this.oldCam,1-d),e.y+=u*Math.min(91,14+this.swapRange*.25),i.slerp(this.oldRot,1-d)):d<.5&&(e.copy(this.oldCam),i.copy(this.oldRot)),o+=u*19}a<1.57&&(o=Math.min(102,2*Math.atan(Math.tan(o*Ps/360)*1.57/a)*180/Ps)),r+=this.kick,r&&i.multiply(oe.setFromEuler(bi.set(fe(t*93.6)*r*.004,li(t*121.1)*r*.0044,fe(t*112.4)*r*.0062))),this.fov=o,this.back=h,this.fold=h?ee(15.31,16.32,t):0,this.aperture=h?ee(13.89,15.29,t):0,this.bars=.128*(1-ee(12.23,13.33,t))}start(){let t=this.t,e=t-Gt,i=.36*Math.exp(-Math.abs(t-10.64)*16)+.19*Math.exp(-Dn(t-11.71)*15);t>=15.95&&(i+=e<0?Gf(ee(-.31,.01,e),3)*1.72:1.55*Math.exp(-e*11.52)),this.swapRange>=700&&t>=this.switchedAt&&t<this.switchedAt+this.swapDuration&&(i+=.92*fe(Ps*(t-this.switchedAt)/this.swapDuration)**4),this.solved&&(i+=.39*Math.exp(-Dn(t-this.solvedAt-2.38)*7));let n=1-ee(11.96,12.42,t)+ee(12.42,12.87,t);this.r.begin(this.camP,this.camQ,this.fov,{t,sun:this.sun,planet:this.earth,fade:ee(0,.38,t)*n,bars:this.bars,kick:this.kick,pulse:this.ripple,heat:this.heat,gate:this.aperture,back:this.back?1:0,fold:this.fold,blast:i,shift:this.shift,shine:ee(12.38,13.57,t),drive:this.drive+this.fold*2,flashPower:0}),this.light=0}illuminate(t,e){let i=e/(this.camP.distanceToSquared(t)+369);i>this.light&&(this.light=i,this.r.u.flashAt.value.copy(t),this.r.u.flashPower.value=e)}dragon(t){let e=this.r,i=this.pos,n=this.hero,r=this.drive+this.fold*1.85,a=this.shipSpec;e.target(i,14.83),e.draw(a.model,i,n,1,.146,0,1,this.hitsOnHull);for(let[l,h,d,u]of a.jets||Th){let c=((this.slot?.092:.035)+.2*r)*ee(12.48,13.31,t);dt.set(l,h,d-.074*u).applyQuaternion(n).add(i),e.fx(dt,null,u*(2.92+r*.64),1,.135*c,.48*c,.94*c),e.fx(dt,null,u*1.48,1,.32*c,.907*c,1.36*c),r>.47&&e.fx(dt,null,u*7.1,4,.064*c,.146*c,.23*c)}let o=Dn(this.jet);if(o>.055)for(let[l,h,d]of a.vents)dt.set(-Math.sign(this.jet)*(l+.31),h-.12,d+.21).applyQuaternion(n).add(i),e.fx(dt,null,2.08*o,1,.42*o,1.01*o,1.82*o),e.fx(dt,null,4.41,4,.12*o,.39*o,.74*o);if(this.skillEnd>t||this.coverUntil>t||t-this.switchedAt<.74){let[l,h,d]=a.light;for(let[u,c,f]of a.ports){dt.set(u,c,f).applyQuaternion(n).add(i);let m=.27+.09*fe(t*12);e.fx(dt,null,2.81,1,l*m,h*m,d*m)}}if(t-this.lastUlt<1.18)for(let l of[-1,1]){dt.set(l*5.8,1.1,3).applyQuaternion(n).add(i);let h=1-ee(.08,1.12,t-this.lastUlt);e.fx(dt,null,8,1,.53*h,1*h,2.63*h),e.fx(dt,null,13,4,.3*h,1.1*h,1.66*h)}}ship(t,e,i,n=!1,r=n?"alien":"human",a=null){let o=this.r,l=o.draw(r,t,e,i,n?.153:.188,n?1:0,0,a);if(!(l<0))if(n)dt.set(0,-.54,.72).multiplyScalar(i).applyQuaternion(e).add(t),o.fx(dt,null,i*3.34,1,.223,.055,.46),l>0&&(o.fx(dt,null,i*4.8,4,.15,.055,.28),dt.set(0,1.21,1).multiplyScalar(i).applyQuaternion(e).add(t),o.fx(dt,null,i*3.3,1,.39,.079,.84));else if(dt.copy(Ar).applyQuaternion(e),pe.subVectors(this.camP,t),pe.dot(dt)>5*i&&(r==="carrier"||r==="kestrel")){let h=r==="carrier";for(let d of[-1,1])dt.set((h?3.04:2.26)*d,.11,h?9.23:7).multiplyScalar(i).applyQuaternion(e).add(t),o.fx(dt,null,i*(h?4.65:3.1),1,.38,.88,1.87),l>0&&(pe.set(0,0,i*(h?1.06:1.66)).applyQuaternion(e).add(dt),o.fx(dt,pe,i*.73,0,.13,.48,.94),o.fx(dt,null,i*6,4,.18,.45,.84))}else pe.dot(dt)>5*i&&(dt.multiplyScalar(i*8.7).add(t),o.fx(dt,null,i*5.76,1,.37,.89,2.12),pe.set(0,0,9.71*i).applyQuaternion(e).add(t),o.fx(dt,pe,i*.93,0,.098,.34,.51),l>0&&o.fx(dt,null,i*10,4,.36,.85,1.79))}carrier(t){let e=this.boss.p,i=this.r,n=this.boss.active,r=n?0:Math.min(.998,te((t-this.solvedAt)/8.1)),a=t>=Gt?this.boss.rot:Mv,o=t>=Gt?6.24*Eh:1,l=(1-ee(.45,1,r))*o,h=this.phase>=2?ee(this.phaseAt,this.phaseAt+1.5,t):0;if(this.phase===3&&(h=1),oe.copy(pi).multiply(ve(0,0,t*.023+r)).normalize(),Qt.set(0,r*r*-365,0).add(e),t>=Gt){let u=l/o;i.draw("arch",Qt,this.field.rim.rot,this.field.rim.scale*u,.54,1,-.14,this.field.rim.wounds),i.draw("crown",Qt,this.field.crown.rot,this.field.crown.scale*u,.62,1,-.14,this.field.crown.wounds)}else i.draw("arch",Qt,oe,l*8.38,.284,1),oe.copy(pi).multiply(ve(.04,h*.34,t*-.027-.36)),i.draw("arch",Qt,oe,l*(h*5.3+3.41),.65,1);if(n||r<.12)i.draw("sovereign",Qt,a,16.1*l,t>=Gt?.97:.298,1,t>=Gt?-.14:0,this.boss.wounds);else for(let u of[-1,1]){let c=r-.12;ne.set(u*c*537,u*c*338,-232*c).applyQuaternion(a).add(Qt),oe.setFromEuler(bi.set(.1*c,.51*u*c,-u*c*.88)).premultiply(a),i.draw("sovereign",ne,oe,16.1*o*(1-c*.15),.298,1,(u>0?-2:-1)-.27)}for(let u of[-1,1])ne.set(-1.27,u*1.26,.59).multiplyScalar(16.1*l).applyQuaternion(a).add(Qt),i.fx(ne,null,25*o,1,.16,.047,.33),i.fx(ne,null,38*o,4,.11,.047,.21);if(!n)return;let d=.845+.18*fe(t*3.06);if(dt.set(0,3,21).multiplyScalar(o).applyQuaternion(pi).add(e),i.fx(dt,null,114*o,1,.27*d,.114*d,.57*d),i.fx(dt,null,122*o,4,.39*d,.22*d,.64*d),dt.set(0,0,-41).multiplyScalar(o).applyQuaternion(pi).add(e),i.fx(dt,null,158*l,6,.22,.087,.39,t*.067,1.5),t>=Gt&&!this.reactor.active){ne.set(0,0,575).applyQuaternion(pi).add(e);let u=.65+.12*fe(t*4.6)+this.ray.charge*1.41;i.fx(ne,null,167,1,.81*u,.38*u,1.7*u),i.fx(ne,null,466,4,.61*u,.28*u,1.01*u)}if(t>=Gt){for(let u of this.nodes)if(u.active){let c=u===this.current?.86:.53;i.draw("anchor",u.p,u.rot,u.scale,.4,1,-.14,u.wounds),i.fx(u.p,null,107,1,c,.59*c,.17*c),i.fx(u.p,null,159,4,c,.4*c,.08*c)}if(this.reactor.active){i.draw("reactor",this.reactor.p,this.reactor.rot,this.reactor.scale,.19,1,0,this.reactor.wounds),ne.set(0,0,52).applyQuaternion(pi).add(this.reactor.p);let u=1+.26*fe(t*6.5);i.fx(ne,null,196,1,1.24*u,.43*u,.08),i.fx(ne,null,160,3,1.2,.65,.12,t*.5%1)}}}background(t,e){let i=this.r;for(let n of Yf)if(this.ship(wv(n,t,Qt),n.rot,n.scale,n.alien),e){let r=(t*(.33+.06*n.pace)+n.phase*6.4+n.p.x*.117)%4;if(r<0&&(r+=4),r<.341){let a=1-r/.341,o=n.scale*(n.alien?5.1:6.7);ne.set(n.alien?-1.3:1.3,.83,2.2).multiplyScalar(n.scale).applyQuaternion(n.rot).add(Qt),i.fx(ne,null,o*(1.2+r),2,1.17,.83,.54,r*2.91,n.phase),i.fx(ne,null,o*3.2,1,a*1.53,a*.49,a*.107),a>.66&&i.fx(ne,null,o*5,4,a*1.61,a*.72,a*.291)}}}fireball(t,e,i,n,r,a=!1){if(i>=1||i<0)return;let o=this.r,l=e*(.43+.94*ee(0,.61,i)),h=r*(1-ee(.24,.93,i)),d=o.volume(t,l*1.17,i,n,r);if(d||(o.smoke(t,null,l*2.45,5,.42,.16,.079,i,n*11.4),o.fx(t,null,l*2.19,2,r,r,r,i,n*21)),o.fx(t,null,l*3.8,1,(d?.44:.77)*h,.128*h,.018*h),i<.38){let c=Math.max(0,1-i*2.64);o.fx(t,null,e*6.5,4,1.27*c,.62*c,.21*c),a&&o.fx(t,null,e*(1+i*11),3,.34*c,.118*c,.022*c,i)}this.illuminate(t,h*1.54);let u=a?42:6;for(let c=0;c<u;c++){let f=Gi[(c+(n*67|0))%Gi.length];Te.set(f.x,f.y,f.dx).multiplyScalar(e*(1+1.95*f.z)),dt.copy(t).addScaledVector(Te,i+.015),pe.copy(dt).addScaledVector(Te,.002+.015*f.z),c%4===1?o.fx(dt,pe,e*(.028+f.z*.021),0,3.9*h,(.66+f.z)*h,.14*h):o.fx(dt,null,e*(.041+f.z*.094),1,1.61*h,(.39+.43*f.z)*h,.057*h),a&&c%3===0&&(oe.setFromEuler(bi.set(f.a+i*4.7,f.dx*3+i*6.77,i*2.22+f.dy)),o.draw("shard",dt,oe,e*(.039+f.z*.108)*(1-.77*i),.57))}}trails(t,e){if(e<.07||t>=Gt)return;let i=this.r;for(let n of Gi){if(n.dx<.18)continue;let r=(n.z+e*.56+t*.082)%1,a=7+(1-r)*121;dt.set(n.x*72,n.y*68,-a).applyQuaternion(this.camQ).add(this.camP),pe.set(0,0,3+e*(6+7*n.z)).applyQuaternion(this.camQ).add(dt);let o=e*(.18+n.dy*.21)*ee(0,.33,r)*(1-ee(.8,.99,r));i.fx(dt,pe,.071+n.z*.13,0,.54*o,.79*o,1.12*o)}}intro(t){let e=this.r;if(t<2.74){Qt.set(-8.84,-1.64,-7.28),e.draw("station",Qt,ve(.3,.58,.22+t*.025),1.26,.61),e.target(Qt,19);for(let i=0;i<8;i++)this.ship(Qt.set(18+i*8-2*t,-10+i*.7,-53-8*i),ve(.02,1.51,.06),.19+.035*(i%3))}else if(t<4.68)e.draw("deck",Uh,_v,1,.47),e.draw("eva",Qt.set(-.89,0,0),ve(0,-.47,.012),1,.64),e.target(Qt,4.25),e.draw("station",Ln,Er,2.45,.62),this.ship(Ul,qf,4.14),this.carrier(t),this.background(t,!1),e.u.fade.value*=1-.29*ee(3.28,3.91,t);else if(t<6.61){let i=t-4.68;this.ship(Qt.set(-1+14*i,9+5*i,-7-i*37),ve(.115,-.43,.154),4.03),e.target(Qt,44);for(let n=0;n<8;n++)this.ship(Qt.set(-51+n*11+t,1+n%3*5,-21-n*10-i*15),ve(.009,-.83,.02),.54+.21*(n%4));e.draw("station",Ln,Er,3.66,.61),this.background(t,!1)}else if(this.carrier(t),this.background(t,t>10.51),e.draw("station",Ln,Er,3.63,.62),this.ship(Ul,qf,4.6),this.ship(Qt.set(-52,-13,-85),ve(.016,-1.25,-.031),2.31),t<8.55)e.u.fade.value*=.37+.63*ee(6.61,7.72,t),e.target(Ma,130);else if(t<10.48)e.target(Ul,55),this.ship(Qt.set(-41+t*1.33,-7,-38),ve(.11,-1.24,.02),1.67);else{e.target(Ul,55);let i=t-10.48,n=qt(-93,5,-164);if(i<1.26){let r=(1-ee(.26,1.26,i))*1.7;e.fx(Ma,n,5.3,0,3*r,1.35*r,6*r),e.fx(Ma,n,1.25,0,7*r,6*r,8*r),e.fx(n,null,111,1,1.4*r,.32*r,1.6*r)}this.fireball(n,27,(i-.07)/2.02,.7,1.51,!0),this.fireball(Qt.set(-116,8,-170),21,(i-.29)/1.71,.2,1.25,!0),this.fireball(Qt.set(-73,4,-167),14,(i-.81)/1.54,.52,1.27,!0),this.fireball(Qt.set(-141,4,-183),26,(i-1.11)/1.76,.89,1.4,!0)}}aftermath(t,e){for(let n of this.wrecks){let r=t-n.born,a=r/n.life;if(!n.life||a>1||a<0)continue;let o=1-ee(.79,1,a),l=n.scale*(1-Math.exp(-r*.87));for(let d of[-1,1]){let u=d*r*(.39+.54*n.tilt);oe.setFromEuler(bi.set(u*n.spin.x,u*n.spin.y,u*n.spin.z)).premultiply(n.rot),Qt.copy(n.p).addScaledVector(n.v,r*.76).addScaledVector(dt.copy(n.axis).applyQuaternion(n.rot),d*l*(6+r*1.74)),e.draw(n.hull,Qt,oe,n.scale*o,.238,n.friendly?0:1,(d>0?-2:-1)-n.tilt,n.wounds);let c=o*(1-a)*(.84+.14*fe(13*t+d*4));e.fx(Qt,null,n.scale*4.3,1,c*1.54,c*.44,c*.11),r<4.3&&(e.smoke(Qt,null,n.scale*(9+r*2.1),5,.26,.137,.085,r/4.5,n.tilt*47+d),e.fx(Qt,null,n.scale*3.7,2,1.3*c,.55*c,.16*c,(r*.73+n.tilt)%1,n.tilt*31))}r<2.1&&cf(e,n,r);let h=n.player?16:10;for(let d=0;d<h;d++){let u=Gi[(d+Math.floor(n.tilt*196))%Gi.length];ne.copy(n.p).addScaledVector(n.v,r*.82).addScaledVector(dt.set(u.x,u.dy,u.dx),n.scale*(4+r*(4+7*u.z))),oe.setFromEuler(bi.set(r*u.x*3,u.dy*r*2,u.a+r*u.dx)),e.draw("shard",ne,oe,o*n.scale*(.19+.71*u.z),.35),d%3===0&&e.fx(ne,null,n.scale*.99,1,1.6*o,.31*o,.047*o)}}for(let n of this.actors)if(!(!n.active||!n.wounds?.length))for(let r of n.wounds){let a=t-r.at;if(r.radius<0||a>4.35)continue;let o=r.radius*n.scale,l=(1-a/4.35)*(.8+.18*fe(18*t+o));if(Qt.copy(r.local).multiplyScalar(n.scale).applyQuaternion(n.rot).add(n.p),e.fx(Qt,null,o*3.3,1,1.74*l,.46*l,.08*l),a<1.9&&e.smoke(Qt,null,o*(2.5+a*2.14),5,.29,.17,.09,a/1.9,r.at*10),!(a>.98))for(let h=0;h<7;h++){let d=Gi[(h+Math.floor(r.at*76))%Gi.length];dt.copy(r.local).normalize().add(pe.set(d.x,d.y,d.dx).multiplyScalar(1.29)).applyQuaternion(n.rot),ne.copy(Qt).addScaledVector(dt,o*(.12+a*(1.9+5*d.z))),pe.copy(ne).addScaledVector(dt,-o*.39),e.fx(ne,pe,o*.086,0,4.28*(1-a),1.41*(1-a),.21*(1-a)),h%2===0&&(oe.setFromEuler(bi.set(d.dx*a*8,d.a+d.y*a*5,d.z*a*7)),e.draw("shard",ne,oe,o*(.11+.14*d.z)*(1-a),.36))}}for(let n of this.packets)if(n.life){let[r,a,o]=n.color;e.fx(n.pos,n.prev,2.16,0,r,a,o),e.fx(n.pos,null,8.5,1,r,a,o),e.fx(n.pos,null,15.3,3,r*.34,a*.34,o*.34,.49)}if(this.ultAt||this.dashAt){let n=this.ultAt>0,r=this.chargeFraction(n);for(let a=0;a<16;a++){let o=Re*a/16+t*4.6,l=(n?5:8)*(1-r*.85);Qt.set(l*li(o),l*fe(o),n?-this.shipSpec.nose:6).applyQuaternion(this.hero).add(this.pos),ne.set(l*1.36*li(o-.14),l*1.36*fe(o-.14),n?-this.shipSpec.nose+1.3:4).applyQuaternion(this.hero).add(this.pos),e.fx(Qt,ne,.135,0,.29*r,1.64*r,3.94*r)}}if(this.shift>.02){let n=this.shift;for(let r=0;r<40;r++){let a=Gi[r],o=-114+(t*416+r*29)%128,l=r*2.3999;Qt.set((18+19*a.z)*li(l),(15+14*a.z)*fe(l),o).applyQuaternion(this.control).add(this.pos),ne.copy(Qt).addScaledVector(this.jumpDir,-24*n),e.fx(ne,Qt,.048+.091*a.z,0,.42*n,1.07*n,1.91*n)}}let i=this.incoming;if(i&&i.start>t){let n=1-(i.start-t)/(i.start-i.warn);e.fx(i.from.p,null,11+11*n,1,1.6*n,.28*n,.16*n),e.fx(i.from.p,null,35-26*n,3,1.2,.14,.08,.3)}}battle(t){let e=this.r,i=t-Gt;e.draw("station",Ln,Er,2.97,.28),this.carrier(t),this.home.active&&this.ship(this.home.p,this.home.rot,this.home.scale,!1,"carrier",this.home.wounds);for(let r of this.fleet.ships){if(!r.active)continue;this.ship(r.p,r.rot,r.scale,r.alien,r.hull,r.wounds);let a=t-r.born;if(r.jumper&&a<1.25){let o=1-ee(.04,1.25,a);dt.copy(r.p).addScaledVector(r.v,-.051),pe.copy(dt).addScaledVector(r.v,-Math.min(a,.67)),e.fx(dt,null,18*r.scale,1,.66*o,.91*o,2.24*o),a>.035&&e.fx(dt,pe,3.4*o,0,.42*o,.47*o,1.9*o)}}this.wingRender(t,e),this.aftermath(t,e);let n=this.current;if(n?.active){let r=this.bossOpen?1.19:.82,a=n.hit;this.inRange(n)||e.fx(n.p,null,a*3.07,3,r*.69,r*.4,.124,.22)}if(this.ray.draw(this,e),this.solved){let r=t-this.solvedAt;for(let a=0;a<97;a++){let o=Gi[a];dt.set(o.x*231,o.y*173,o.dx*154).multiplyScalar(.84+r*.736).add(this.boss.p);let l=oe.setFromEuler(bi.set(o.a+r*o.y*2.36,o.x*r,r*o.dx));e.draw("shard",dt,l,3+o.z*23,.35)}e.fx(this.boss.p,null,900+1960*r,3,1.5,.88,.47,r*.27)}if(i<6.04){Qt.set(-70+8.38*i,31.4+7.51*i,-89+22*i);let r=ve(-.192-i*.053,-1.22+i*.071,-.241+i*.27);e.draw("wreck",Qt,r,4.86,.224,0,0),Qt.add(dt.set(0,0,-13.122).applyQuaternion(r));for(let a=0;a<24;a++){let o=Gi[79+a],l=(i*(.47+o.z*.587)+.29+o.a)%1;ne.set(9*o.x+1,16*o.y+(a%3-1)*l*4,4+12*o.dx).add(Qt);let h=(1.26+3.92*o.z*o.z)*(1+l);if(a%3===1)e.smoke(ne,null,h*4.8,5,.074,.036,.031,l,o.a*41);else{e.volume(ne,h*1.31,l,o.a,1.43)||e.fx(ne,null,h*1.96,2,1.52,1.01,.77,l,o.a*18);let d=.24*(1-l)**2;e.fx(ne,null,h*4.9,1,d*2,d*.54,d*.06),(a===8||a===11)&&this.illuminate(ne,.69+d)}}for(let a=0;a<242;a++){let o=Gi[a],l=i+.48+.49*o.dx,h=te((2.88-l)*.85);if(h&&(Te.set(16*o.x+3,22*o.y-6,3+o.z*11).multiplyScalar(.36+1.04*o.z),dt.set(11*o.dy,-2+10*o.dx,4).add(Qt).addScaledVector(Te,l),a%3===0&&(oe.setFromEuler(bi.set(o.a+l*2.6,o.dx*3+l*4.77,l*1.22+o.dy)),e.draw("shard",dt,oe,(.16+1.52*Gf(Dn(o.dy)*2,3))*h,.47)),a%3||o.dx>.2)){pe.copy(dt).addScaledVector(Te,-.003-.025*o.dy*o.dy*4);let d=h*(.67+o.dx)*(1.16-.63*o.z);e.fx(dt,pe,.099+.232*o.z,0,9.3*d,2.46*d,.41*d),a%5===0&&e.fx(dt,null,1.12+2.72*o.z,1,1.93*d,.43*d,.029*d)}}}for(let r=0;r<3;r++)ne.set(6*r,13-2*r,6).add(Ln),this.fireball(ne,3.3+r*1.06,(i*.49+r*.241)%1,r*.323,.81,r===1);!this.failed&&!this.solved&&this.exchange.render(t,e);for(let r of this.ex){let a=(t-r.born)/r.life;a>=0&&a<1&&(ne.copy(r.p).addScaledVector(r.v,a*.61),this.fireball(ne,r.r,a,r.seed,r.power,r.power>1.06))}for(let r of this.beams)lf(this,e,r,t)}render(){let t=this.t;this.start(),t<12.42?this.intro(t):(t>=Gt?this.battle(t):this.trails(t,this.fold*1.61),this.alive&&!this.inSeat&&this.dragon(t)),this.r.render(this)}};var ze=s=>document.getElementById(s),kl=s=>Math.ceil(Math.min(1,Math.max(0,s))*100),tn=(s,t)=>{s.textContent!==t&&(s.textContent=t)},Rr=(s,t)=>{let e=kl(t)+"%";s.dataset.fill!==e&&(s.dataset.fill=e,s.style.setProperty("--charge",e))};function Zf(s,t,e,i,n){let r=e??t;s.classList.toggle("charging",e!=null),s.classList.toggle("cool",e==null&&t<.999),Rr(s,r),tn(s.lastElementChild,e!=null?e>=1?"\u677E\u5F00":Math.floor(e*100)+"%":t>=.999?n:i.toFixed(1)+"s")}function Jf(){let s=ze("warning"),t=ze("electric"),e=ze("tSwap"),i=ze("tNav"),n=-10,r=-1,a=-1,o=0,l=!1;function h(){n=-10,r=a=-1,l=!1,s.hidden=t.hidden=!0}function d(c,f,m="",x=0){s.hidden=!1,s.dataset.kind!==c&&(s.dataset.kind=c),tn(ze("alarm"),f),tn(ze("hint"),m),Rr(ze("clock"),x)}function u(c){let f=c.t,m=c.ray,x=m.arc,g=c.alive&&c.ion>.008,p=c.alive&&x.active&&x.hit&&a!==x.fire;p&&(a=x.fire,r=f+1.65,o=Math.round(x.loss));let E=g!==l;if(p||E?((p||g)&&(t.hidden=!1,t.dataset.mode=p?"hit":"drain",t.getAnimations?.().forEach(Q=>{Q.currentTime=0})),l=g):f>=r&&!g&&(t.hidden=!0),f>=n&&f-n<.066&&!p&&!E)return;n=f;let M=c.shipSpec,_=c.barrier/M.shield,I=_<=.4,R=c.bossOpen?c.body:c.boss,P=Math.floor(f-Gt),N=Math.max(0,c.lastDash+M.dash-f);Zf(ze("tDash"),1-N/M.dash,c.dashAt?c.chargeFraction(!1):null,N,"\u95EA\u8DC3"),Zf(ze("tUlt"),c.energy,c.ultAt?c.chargeFraction(!0):null,(1-c.energy)*M.cool,M.skill.slice(0,2)),ze("tUlt").setAttribute("aria-label",M.skill),tn(i.lastElementChild,c.pilot&&!c.returning?"\u63A5\u7BA1":"\u63A5\u8FD1"),i.setAttribute("aria-pressed",String(!!c.pilot&&!c.returning)),ze("tBase").setAttribute("aria-pressed",String(!!c.returning)),ze("tCam").setAttribute("aria-pressed",String(!!c.cockpit)),e.classList.toggle("danger",I&&c.alive),ze("vitals").classList.toggle("danger",I),tn(e,f<c.nextSwitch?Math.ceil(c.nextSwitch-f)+"s":"\u6362\u8230"),tn(ze("task"),"0"+(c.phase+1)+"  /  "+(c.returning?"\u8FD4\u822A\u8865\u76FE":c.phase===2?"\u8282\u70B9 "+c.brokenNodes+"/3":c.reactor.active?"\u653B\u51FB\u5F31\u70B9 \xD75":gr[c.phase][0])),Rr(ze("stepBar"),(c.phase+c.progress)/4),tn(ze("earth"),"\u6606\u4ED1  "+kl(c.home.hp/c.home.max)+"%"),tn(ze("ring"),(c.bossOpen?"\u8230\u4F53  ":"\u65AD\u73AF  ")+kl(R.hp/R.max)+"%"),Rr(ze("earthBar"),c.home.hp/c.home.max),Rr(ze("ringBar"),R.hp/R.max),tn(ze("craft"),M.name+"\u53F7"),tn(ze("shield"),_>0?"\u62A4\u76FE "+kl(_)+"%":"\u62A4\u76FE\u5DF2\u7834"),tn(ze("tally"),Math.floor(P/60)+":"+String(P%60).padStart(2,"0")+"\u3000\u51FB\u6BC1 "+c.score),Rr(ze("lifeBar"),_);let A=x.fire-f,S=m.locked&&m.safe,C="\u6447\u6746\u6A2A\u63A8\u5230\u5E95",z=f<c.coverUntil||c.slot===2&&c.skillEnd>f?"\u6682\u65F6\u514D\u75AB":c.barrier>0?"\u62A4\u76FE \u2212"+Math.round(9+55*c.ion)+"/\u79D2":"\u62A4\u76FE\u5DF2\u7834",W=o?"\u62A4\u76FE \u2212"+o:c.barrier>0?"\u672A\u635F\u5931\u62A4\u76FE":"\u62A4\u76FE\u5DF2\u7834";if(!c.alive){t.hidden=!0,d("info","\u6B63\u5728\u63A5\u7BA1\u53CB\u8230");return}m.until>0?d(S?"safe":"danger",(S?"\u5DF2\u8131\u79BB\u5C04\u7EBF":m.locked?"\u7ACB\u5373\u4FA7\u63A8":"\u4E3B\u70AE\u9501\u5B9A")+"  "+m.until.toFixed(1)+"s",(g?"\u26A1 "+z+"\u3000":"")+(S?"\u4FDD\u6301\u8DDD\u79BB":C)+(m.pair?m.second?" \xB7 2/2":" \xB7 1/2":""),m.until/m.duration):x.active&&x.warn?d(x.safe?"safe":"arc",(x.safe?"\u5DF2\u79BB\u5F00\u653E\u7535\u533A":"\u26A1 \u7535\u5F27\u9501\u5B9A")+"  "+A.toFixed(1)+"s",x.safe?"\u4FDD\u6301\u8DDD\u79BB":C,A/(x.fire-x.at)):f<r?d("arc","\u26A1 \u7535\u5F27\u547D\u4E2D\u3000"+W,g?"\u6301\u7EED\u6389\u76FE \xB7 \u8FDC\u79BB\u8230\u4F53":"",(r-f)/1.65):g?d("arc","\u26A1 \u7535\u78C1\u5E72\u6270\u3000"+z,"\u52A0\u901F\u8FDC\u79BB\u654C\u8230",c.ion):m.followup?d("danger","\u4E3B\u70AE\u5C06\u518D\u6B21\u9501\u5B9A",C):c.incoming?.end>f||m.light.warn?d("danger","\u654C\u8230\u9F50\u5C04\u3000\u6A2A\u79FB\u89C4\u907F"):x.active&&!x.hit?d("safe","\u5DF2\u907F\u5F00\u7535\u5F27"):I&&!c.docked&&!c.returning?d("danger",c.barrier>0?"\u62A4\u76FE\u544A\u6025":"\u62A4\u76FE\u5DF2\u7834",c.roster.some((Q,Z)=>Z!==c.slot&&Q.alive)?"\u70B9\u6362\u8230\u6216\u8FD4\u822A\u8865\u76FE":"\u70B9\u8FD4\u822A\u8865\u76FE"):c.docked&&_<1?d("safe","\u6606\u4ED1\u53F7\u8865\u76FE\u4E2D"):c.msg&&c.msgUntil>f?d("info",c.msg.replace(/WASD/g,"\u6447\u6746").replace("B \u8FD4\u822A","\u70B9\u8FD4\u822A").replace(/\s+/g," ")):c.fleet.rift.open?d("info","\u866B\u6D1E\u5F00\u542F \xB7 \u654C\u8230\u7A81\u5165"):f-c.phaseAt<2.8?d("info",gr[c.phase][1]):s.hidden=!0}return{draw:u,reset:h}}var es=s=>document.getElementById(s),Bh=(s,t,e)=>Math.min(e,Math.max(t,s)),Tv=["KeyW","KeyA","KeyS","KeyD","ShiftLeft"];function $f({io:s,ship:t,playing:e,onPause:i,skip:n,cameraMode:r}){let a=es("stick"),o=a.querySelector("i"),l=es("pilotDeck"),h=es("tMap"),d=new Map,u=new Set,c=Jf(),f=2,m="",x=-1;function g(){for(let C of Tv)s.keys[C]=!1;a.classList.remove("active","boost"),a.style.transform=o.style.transform=""}function p(C,U=!0){let z=d.get(C);z&&(d.delete(C),u.delete(z.key),z.button?.classList.remove("pressed"),z.key==="stick"&&g(),z.key==="tFire"&&(s.left=!1,U&&(s.tapped=!1)),z.key==="tLift"&&(s.keys.KeyX=s.keys.KeyC=!1),U&&t()&&(z.key==="tDash"&&(t().dashAt=0),z.key==="tUlt"&&(t().ultAt=0)))}function E(C){s.keys.Tab=C,h.setAttribute("aria-pressed",String(C)),l.classList.toggle("mapOpen",C)}function M(){for(let C of d.keys())p(C);g(),s.keys.KeyX=s.keys.KeyC=s.left=s.tapped=!1,s.mx=s.my=0,E(!1),c.reset()}function _(){M(),f=Bh(820/Math.max(1,Math.min(innerWidth,innerHeight)),1.35,3);let C=h.getBoundingClientRect();s.radar={x:C.x+C.width/2,y:C.y+C.height/2,r:C.width/2},innerHeight>innerWidth&&e()&&i()}function I(C,U,z){let W=U-C.x,Q=z-C.y,Z=Math.hypot(W,Q),ut=s.keys,Y=Math.max(.2*C.r,Z*.39);ut.KeyW=Q<-Y,ut.KeyS=Q>Y,ut.KeyA=W<-Y,ut.KeyD=W>Y,ut.ShiftLeft=Z>C.r*.92&&!ut.KeyS,a.classList.toggle("boost",ut.ShiftLeft);let Mt=Math.min(1,C.r/(Z||1));o.style.transform="translate("+W*Mt+"px,"+Q*Mt+"px)"}function R(C){if(!e()||C.button!==0)return;let U=C.clientX,z=C.clientY,W=C.target.closest("button"),Q=a.contains(C.target);if(!W&&!Q&&C.target!==es("view")||W&&!es("touchDeck").contains(W))return;if(C.preventDefault(),s.keys.Tab&&W!==h&&W!==es("tPause")){E(!1);return}let Z=W?W.id:Q||U<innerWidth*.39&&z>innerHeight*.52?"stick":"look";if(u.has(Z)||l.hidden&&!["tPause","tSkip"].includes(Z))return;let ut={x:U,y:z,key:Z,button:W,start:C.timeStamp};d.set(C.pointerId,ut),u.add(Z);try{(W||C.target).setPointerCapture(C.pointerId)}catch{}W?.classList.add("pressed");let Y=t();if(Z==="stick"){let Mt=a.getBoundingClientRect(),Tt=Mt.width/2,Pt=Mt.left+Tt,Ht=Mt.top+Tt;Math.hypot(U-Pt,z-Ht)<Tt?(ut.x=Pt,ut.y=Ht):a.style.transform="translate("+(U-Pt)+"px,"+(z-Ht)+"px)",ut.r=Tt*.72,a.classList.add("active"),I(ut,U,z)}else Z==="tFire"?s.tapped=s.left=!0:Z==="tDash"?Y.jump():Z==="tUlt"&&Y.fireUltimate()}function P(C){let U=d.get(C.pointerId);if(!U)return;C.preventDefault();let z=C.clientX,W=C.clientY,Q=z-U.x,Z=W-U.y;if(U.key==="stick"&&I(U,z,W),U.key==="look"||U.key==="tFire"){let ut=U.key==="look"?f:f*.65;s.mx+=Bh(Q,-86,86)*ut,s.my+=Bh(Z,-86,86)*ut*.84,U.x=z,U.y=W}U.key==="tLift"&&(s.keys.KeyX=Z<-10,s.keys.KeyC=Z>10)}function N(C){let U=d.get(C.pointerId);if(!U||(p(C.pointerId,!1),!e()))return;let z=t(),W=C.clientX-U.x,Q=C.clientY-U.y;if(U.key==="tDash"||U.key==="tUlt"){z.releaseCharge(U.key==="tUlt");return}if(U.key==="tLift"&&Math.abs(W)>24&&Math.abs(W)>Math.abs(Q)){z.wantRoll-=Math.sign(W)*Math.PI*2;return}if(!(!U.button||Math.hypot(W,Q)>32))switch(U.key){case"tPause":i();break;case"tSkip":n();break;case"tCam":C.timeStamp-U.start>=430?(r(!1),z.changeView()):r(!z.cockpit);break;case"tMap":E(!s.keys.Tab);break;case"tNav":z.travel();break;case"tBase":z.travel(!0);break;case"tFlip":z.turnAround();break;case"tSwap":z.swap();break}}function A(){let C=t(),U=C.failed||C.solved?"end":C.t<14.04?"movie":C.t<Gt?"gate":"flight";U!==m&&(m=U,l.hidden=U!=="flight",es("tSkip").hidden=U!=="movie",l.hidden?M():_()),!l.hidden&&((x!==C.slot||C.transferAt&&d.size)&&(x=C.slot,M()),c.draw(C))}let S=C=>p(C.pointerId);for(let[C,U]of Object.entries({pointerdown:R,pointermove:P,pointerup:N,pointercancel:S,lostpointercapture:S}))window.addEventListener(C,U,{passive:!1});return es("touchDeck").addEventListener("contextmenu",C=>C.preventDefault()),_(),{clear:M,resize:_,update:A}}var Av=[[38,57,62,65,76],[38,57,60,65,69],[34,53,57,62,72],[34,53,60,62,69],[41,53,57,60,67],[36,55,60,64,74],[31,53,58,62,69],[33,52,57,62,64],[38,53,57,62,69],[36,55,58,64,72],[34,53,57,62,65],[34,53,60,62,72],[31,55,58,62,65],[36,55,60,64,67],[33,52,57,62,69],[33,52,57,61,67]],Kf=60/100/2,Sa=s=>440*2**((s-69)/12),Ol=class{constructor(t,e){this.c=t,this.out=e,this.index=0;let i=n=>t.createPeriodicWave(new Float32Array(n.length),Float32Array.from(n));this.strings=i([0,1,.39,.205,.13,.07,.082,.047,.031,.024,.021,.01]),this.pluck=i([0,1,.58,.23,.065,.014])}start(){let t=this.c,e=this.channel=t.createGain();e.gain.value=0,e.connect(this.out);let i=n=>{let r=t.createStereoPanner();return r.pan.value=n,r.connect(e),r};this.voices=[i(-.64),i(.64),e],this.next=t.currentTime+.055,this.gain=-1}end(t=!1){if(t&&(this.index=0),!this.channel)return;let e=this.channel;e.gain.setTargetAtTime(0,this.c.currentTime,t?.38:.04),this.channel=null,this.index-=this.index%8,setTimeout(()=>e.disconnect(),t?2350:340)}voice(t,e,i,n,r,a=2,o=this.strings,l=t){let h=this.c,d=h.createOscillator(),u=h.createGain();o&&d.setPeriodicWave(o),d.frequency.value=t,l!==t&&d.frequency.exponentialRampToValueAtTime(l,e+n*.61),u.gain.setValueAtTime(0,e),u.gain.linearRampToValueAtTime(r,e+i),i>.32&&u.gain.setValueAtTime(r*.91,e+n*.58),u.gain.exponentialRampToValueAtTime(25e-6,e+n),d.connect(u),u.connect(this.voices[a]),d.start(e),d.stop(e+n+.03)}play(t,e,i){let n=t%8,r=(t>>3)%16,a=Av[r],o=Sa(a[0]);if(!n){for(let l=1;l<=3;l++){let h=Sa(a[l]);this.voice(h*.998,e,.68,3.72,.029-l*.003,0),this.voice(h*1.0025,e+.022*l,.81,3.62,.028-l*.003,1)}this.voice(o,e,.081,2.93,.064,2,this.pluck),(r%4===0||i>=2&&!(r%2))&&this.voice(Sa(a[4]),e+.15,.8,3.8,.018,1,null)}if(!n||n===3||n===6||i>1&&n===4){let l=n?n===3?.039:.031:.079;this.voice(o*(n===3?1.5:1),e,.024,.54,l,2,this.pluck),(!n||i>0&&n===6)&&this.voice(112,e,.013,.48,.074,2,null,44)}if(r%4===1&&(n===0||n===5)||r%4===2&&n===3||r%4===3&&!n){let l=Sa(a[n===5?2:r%4===3?1:3]+12);this.voice(l,e,.048,1.76,.03,0,this.pluck),this.voice(l,e+Kf*1.5,.065,1.42,.012,1,null)}i>0&&(n===2||n===7||i>1&&n===5||i>2&&n===1)&&this.voice(Sa(a[1+(r+n)%3]),e,.043,.39,.031,n%2,this.pluck)}update(t,e){this.channel||this.start();let i=this.c.currentTime,n=(.39+t*.038)*1.2*(e?.54:1);for(this.gain!==n&&(this.channel.gain.setTargetAtTime(n,i,this.gain<0?1.16:e?.08:.52),this.gain=n),this.next<i-.07&&(this.next=i+.02);this.next<i+.19;)this.play(this.index++,Math.max(i,this.next),t),this.next+=Kf}};var Bl=class{constructor(){this.on=!0,this.music=!0,this.ctx=null,this.lastHit=0}unlock(){if(window.AudioContext){if(!this.ctx){let t=this.ctx=new AudioContext,e=this.mix=t.createGain(),i=t.createDynamicsCompressor();e.gain.value=this.on?.66:0,i.threshold.value=-13,i.ratio.value=5,e.connect(i),i.connect(t.destination),this.score=new Ol(t,e),this.buf=t.createBuffer(1,2*t.sampleRate,t.sampleRate);let n=this.buf.getChannelData(0);for(let l=0;l<n.length;l++)n[l]=Math.random()*2-1;this.engine=t.createGain(),this.engine.gain.value=1e-4,this.engine.connect(e),this.low=t.createOscillator(),this.low.type="sine",this.low.frequency.value=49,this.low.connect(this.engine),this.low.start();let r=t.createBufferSource(),a=this.wind=t.createBiquadFilter();r.buffer=this.buf,r.loop=!0,a.type="lowpass",a.frequency.value=165,a.Q.value=1.1;let o=t.createGain();o.gain.value=1.9,r.connect(a),a.connect(o),o.connect(this.engine),r.start()}this.ctx.resume(),this.updateGain()}}updateGain(){(!this.on||this.quiet||!this.music)&&this.score?.end(),this.ctx&&this.mix.gain.setTargetAtTime(this.on&&!this.quiet?.67:0,this.ctx.currentTime,.04)}mute(t){this.quiet=t,this.updateGain()}soundtrack(t,e){if(this.score){if(!e||t.failed||t.solved){this.score.end(!0);return}this.music&&this.on&&!this.quiet&&this.score.update(t.phase,t.barrier<=t.shipSpec.shield*.4||!!t.incoming||t.ray.until>0||t.ray.power>0||t.ray.arc.warn)}}hum(t,e,i=1){let n=this.ctx;if(!n||!this.on)return;let r=n.currentTime;this.engine.gain.setTargetAtTime(.024+t*.071+e*.033,r,.15),this.low.frequency.setTargetAtTime((38+t*28+e*31)*i,r,.16),this.wind.frequency.setTargetAtTime((180+t*320+e*1680)*i,r,.13)}wave(t,e,i,n,r=0,a="sine",o=0,l=.007){let h=this.ctx;if(!h||!this.on||this.quiet)return;let d=h.currentTime+r,u=h.createGain(),c,f,m;if(a==="air"?(c=h.createBufferSource(),c.buffer=this.buf,c.loop=!0,f=h.createBiquadFilter(),f.type="lowpass",f.Q.value=1.65,c.connect(f),m=f.frequency):(c=f=h.createOscillator(),c.type=a,m=c.frequency),m.setValueAtTime(t,d),m.exponentialRampToValueAtTime(e,d+n),u.gain.setValueAtTime(1e-5,d),u.gain.linearRampToValueAtTime(i,d+l),u.gain.exponentialRampToValueAtTime(1e-4,d+n),f.connect(u),o){let x=h.createStereoPanner();x.pan.value=o,u.connect(x),x.connect(this.mix)}else u.connect(this.mix);c.start(d),c.stop(d+n+.02)}sound(t,e=1,i=0){if(!this.ctx||!this.on)return;let n=(r,a,o,l,h=0,d="sine",u=.007)=>this.wave(r,a,o*e,l,h,d,i,u);if(t==="rift")n(1580,104,.42,1.16,0,"air",.72),n(253,47,.154,1.57,.08,"triangle",.76),n(76,32,.46,1.47,.91),n(265,2920,.35,1.32,.98,"air",.17),n(402,764,.062,1.44,.84,"sine",.32);else if(t==="arcWarn")n(243,1470,.14,1.56,0,"triangle",1.32),n(480,3300,.24,1.52,0,"air",1.29),n(935,691,.1,.18),n(935,691,.1,.18,.19);else if(t==="arcSnap")n(4720,165,.53,.39,0,"air"),n(276,38,.32,.59,.013),n(1870,163,.19,.19,.106,"air");else if(t==="auxWarn")n(398,581,.087,.29),n(574,774,.062,.19,.21);else if(t==="auxBeam")n(1480,323,.093,.156,0,"triangle"),n(3700,590,.083,.206,0,"air");else if(t==="track"){n(56,189,.145,1.71,0,"triangle",1.32),n(310,1510,.41,1.71,.03,"air",1.25);for(let r of[0,.51,1.02])n(616,479,.123,.225,r,"sine")}else if(t==="fixed")n(764,1040,.15,.216),n(764,1040,.129,.216,.24),n(135,947,.17,1.08,.02,"triangle",.97);else if(t==="sweep")n(174,31,.48,1.94),n(6120,151,.49,1.87,0,"air",.041),n(238,49,.28,1.57,.076,"triangle"),n(570,85,.65,2.61,.086,"air",.64),n(1621,427,.098,1.74,.018);else if(t==="shield"){let r=950+Math.random()*250;n(r,r*.42,.13,.16),n(r*.61,r*1.31,.096,.35,.032),n(2950,619,.21,.19,.004,"air")}else if(t==="static")for(let r of[0,.054,.19,.256,.43])n(6700,630,.21,.119,r,"air");else if(t==="vector")n(410,1790,.29,.28,0,"air",.043),n(1330,132,.31,.64,.046,"air",.07),n(149,61,.16,.37);else if(t==="wind")n(85,674,.17,.52,0,"sine",.37),n(188,3900,.44,.57,.03,"air",.41);else if(t==="charged")n(195,779,.13,.71,0,"triangle",.53),n(116,2360,.28,.65,.035,"air",.39);else if(t==="ready"||t==="armed"){let r=t==="ready"?738:1046;n(r,r,.067,.2),n(r*1.5,r*1.5,.053,.26,.069)}else if(t==="impact"){let r=.84+Math.random()*.31;n(1490*r,113,.24,.24,.006,"air"),n(376*r,83,.097,.16,.019,"triangle"),n(94,43,.15,.34)}else if(t==="alarm")n(390,308,.16,.26),n(390,308,.13,.33,.31);else if(t==="wake")n(144,48,.96,3.2,0,"air",.34),n(49,33,.216,3.05,.018,"sine",.42),n(274,69,.68,2.87,.23,"air",.41);else if(t==="fly")for(let r of[1,-1]){let a=r>0?0:.168;this.wave(r>0?178:116,r>0?77:34,.157*e,1.2,a,"sine",r*i,.21),this.wave(r>0?2700:1360,94,.69*e,1.48,a,"air",r*i,.19)}else if(t==="strain"){n(87,45,.18,2.01,0,"triangle",.12),n(480,76,.74,1.98,0,"air",.28);for(let r=0;r<4;r++)n(225+r*116,84+r*52,.036/(1+r),1.31,.033*r,"sine",.21)}else if(t==="charge")n(78,241,.185,1.13,0,"sine",.97),n(126,2480,.65,1.09,.03,"air",.97);else if(t==="rend")n(1860,118,.09,.42),n(121,32,.46,1.7),n(6100,222,.83,.83,.014,"air");else if(t==="boom"||t==="hit"){if(this.ctx.currentTime-this.lastHit<.055&&e<1)return;this.lastHit=this.ctx.currentTime,n(105,25,.43,1.56),n(4700,100,.57,1.34,.012,"air"),n(410,79,1.12,1.8,.066,"air",.06)}else if(t==="heavy")n(83,36,.21,.91,.061),n(540,86,.114,.22,.027,"triangle"),n(166,27,.54,.93),n(1280,64,.51,.65,.023,"air"),n(214,38,.36,.55,.052,"triangle");else if(t==="swift")n(2510,837,.069,.112,.035,"triangle"),n(1820,271,.124,.153,0,"triangle"),n(351,76,.24,.176,.012),n(6230,882,.16,.19,0,"air");else if(t==="arc"){for(let r of[0,.041,.107])n(440+3300*r,2212,.068,.089,r,"triangle");n(682,112,.24,.31),n(1370,390,.104,.42,.042),n(3120,285,.33,.46,0,"air")}else if(t==="stage"||t==="relay"){let r=t==="stage";(r?[220,330,440,659.25]:[784,523.25,1046.5]).forEach((a,o)=>n(a,a*1.002,r?.118:.079,r?.77:.31,o*(r?.095:.074),"sine",.019)),n(r?147:366,48,.21,.83,0,"air",.06)}else if(t==="break")n(2220,227,.19,.59,0,"triangle"),n(4740,124,.38,.71,.02,"air"),n(440,65,.21,.48,.082);else if(t==="foe"||t==="slash"||t==="pierce"||t==="drain"){let r={foe:550,slash:1680,pierce:195,drain:906}[t];n(r,t==="drain"?1730:73,.14,t==="pierce"?.78:.32,0,"triangle"),n(r*3,182,.29,.53,.019,"air"),t==="slash"&&n(1620,134,.1,.23,.108,"triangle"),t==="pierce"&&n(87,44,.34,.71,.09)}else t==="overdrive"?(n(110,812,.17,.53,0,"triangle",.23),n(270,5630,.42,.72,.057,"air",.23)):t==="wall"?(n(265,45,.32,1.06),n(66,88,.22,1.32,0,"triangle",.12),n(830,61,.82,.89,0,"air")):t==="mend"?[349.2,523.25,659.25,1046.5,1318.5].forEach((r,a)=>n(r*.92,r,.1,.76,.091*a,"sine",.06)):t==="shot"?(n(457,426,.054,.38,.039),n(1498,1091,.045,.26,.008),n(1420,62,.154,.34,0,"triangle"),n(255,39,.38,.63),n(8500,320,.34,.52,.01,"air"),n(690,47,.051,.52,.05)):t==="fold"?(n(42,317,.295,1.46,0,"sine",.75),n(155,9200,.78,1.42,0,"air",.78)):t==="pass"?(n(1400,67,.81,1.44,0,"air",.17),n(112,32,.23,1.13,.035,"sine",.17)):t==="jump"?(n(70,590,.24,.25),n(3300,99,.77,.54,0,"air"),n(143,36,.36,.42,.12)):t==="lock"?(n(1160,1370,.056,.135),n(1520,1520,.039,.154,.08)):t==="rescue"?[493.88,740,987.77].forEach((r,a)=>n(r,r,.081,.65,.109*a)):t==="ultimate"&&(n(464,42,.44,1.33),n(82,27,.66,1.91),n(4900,77,1.04,2.12,.065,"air"))}};function Ev(s){let t=s.getContext("webgl2",{alpha:!1,depth:!1,antialias:!1});if(!t)throw Error("WebGL2 unavailable");let e=t.createProgram();function i(n,r){let a=t.createShader(n);t.shaderSource(a,r),t.compileShader(a),t.attachShader(e,a),t.deleteShader(a)}if(i(t.VERTEX_SHADER,`#version 300 es
 out vec2 uv;
 void main(){
   vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
   gl_Position=vec4(p*2.-1.,0.,1.);
   uv=vec2(p.x,1.-p.y);
 }`),i(t.FRAGMENT_SHADER,`#version 300 es
 precision highp float;
 in vec2 uv;
 uniform sampler2D picture;
 out vec4 pixel;
 ${wr}
 void main(){pixel=vec4(darkGold(texture(picture,uv).rgb),1.);}`),t.linkProgram(e),!t.getProgramParameter(e,t.LINK_STATUS))throw Error(t.getProgramInfoLog(e));return t.useProgram(e),t.uniform1f(t.getUniformLocation(e,"goldAmount"),Sr.value),t.bindTexture(t.TEXTURE_2D,t.createTexture()),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),n=>{if(!n){s.width=s.height=1,t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,null);return}let r=n.videoWidth||n.naturalWidth,a=n.videoHeight||n.naturalHeight;(s.width!==r||s.height!==a)&&(s.width=r,s.height=a,t.viewport(0,0,r,a)),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,n),t.drawArrays(t.TRIANGLES,0,3)}}function jf(s,t){let e=document.createElement("canvas"),i=new Image;e.id="gradePlate",e.hidden=!0,e.setAttribute("aria-hidden","true"),t.after(e);let n,r=null,a=null,o=!!t.requestVideoFrameCallback;function l(){a!==null&&(o?t.cancelVideoFrameCallback(a):cancelAnimationFrame(a),a=null),e.hidden=!0,s.style.removeProperty("--cover")}function h(x){l(),n=null,console.warn("Media grade unavailable",x)}function d(){if(!(!n||!r)&&!(r===i?!i.naturalWidth:t.readyState<2)){try{n(r)}catch(x){h(x);return}e.hidden=!1,r===i?s.style.setProperty("--cover","none"):!t.paused&&!t.ended&&a===null&&(a=o?t.requestVideoFrameCallback(u):requestAnimationFrame(u))}}function u(){a=null,d()}function c(){let x=s.hidden?t.hidden?null:t:i;x!==r&&(l(),r=x,e.className=x===i?"cover":"film",x?d():n?.(null))}function f(){try{n=Ev(e),d()}catch(x){h(x)}}e.addEventListener("webglcontextlost",x=>{x.preventDefault(),l(),n=null}),e.addEventListener("webglcontextrestored",f);let m=new MutationObserver(c);for(let x of[s,t])m.observe(x,{attributeFilter:["hidden"]});for(let x of["loadeddata","playing","seeked","pause"])t.addEventListener(x,()=>{r===t&&d()});i.onload=()=>{r===i&&d()},i.src="cover.webp",c(),f()}function Qf(s){jf(document.getElementById("menu"),s);let t=!1,e=!1,i=0,n=0,r=0,a=0,o=0,l="";function h(p){let E=s.getVideoPlaybackQuality?.(),M=E?E.totalVideoFrames-E.droppedVideoFrames:0;return!a||p-a>1.4?(a=p,o=M):p-a>=.92&&M>o&&(l=Math.round((M-o)/(p-a))+" FPS    /    ",a=p,o=M),l+s.videoWidth+" \xD7 "+s.videoHeight+"    \u5E8F\u7AE0"}let d=12.42;async function u(){let p=s.dataset.src;if(s.removeAttribute("data-src"),!s.canPlayType('video/mp4; codecs="avc1.640028"')){nc(!1);return}try{let E=await fu(p);if(!E)return;s.muted=!0,e=await new Promise(M=>{let _=R=>{clearTimeout(I),s.onloadeddata=s.onerror=null,M(R)},I=setTimeout(()=>_(!1),7e3);s.onloadeddata=()=>_(s.videoWidth>0),s.onerror=()=>_(!1),s.src=E,s.load()})}catch{e=!1}finally{nc(e)}}function c(){i++,t=!1,s.hidden=!0,s.paused||s.pause()}function f(){t&&(i++,s.pause())}function m(){if(!t)return;let p=++i;n=0,s.play().catch(()=>{p===i&&c()})}function x(){c(),!(!e||s.error)&&(r=0,a=0,l="",s.currentTime=0,t=!0,s.hidden=!1,m())}function g(p,E){if(!t)return;if(s.error){c();return}let M=s.currentTime;if(s.ended||M>=d-.006)return c(),d;if(n=M>r?0:n+p,r=M,n>1500){c();return}return s.seeking?E:Math.max(E,M)}return{prepare:u,start:x,stop:c,pause:f,resume:m,tick:g,stats:h,get active(){return t}}}var Un=new Xe,Cv=new Xe,z3=new Xe,zl=Math.floor,si=Math.PI,Pe="#eef7ff",mi="#8fe6ff",Rv="#e1baff",ii="#ffd696";var ce=(s,t=0,e=1)=>Math.min(e,Math.max(t,s)),Vl=s=>String(s).padStart(2,"0");function tp(s,t=!1){let e=s.getContext("2d"),i,n,r,a,o=!0,l='"Bahnschrift","Noto Sans SC","Microsoft YaHei UI","PingFang SC",sans-serif';function h(T,j){s.width=T,s.height=j;let J=ce(T,1650,1920);r=Math.min(T/J,j/(J*.5625)),i=T/r,n=j/r,a=i/2,e.setTransform(r,0,0,r,0,0),e.lineCap="square",o=!0}function d(T,j,J,rt=15,st=Pe,w="left",xt=500,wt=0){e.font=xt+" "+rt+"px "+l,e.textAlign=w,e.textBaseline="middle",e.letterSpacing=wt+"px",e.fillStyle="rgba(0,5,14,.84)",e.fillText(T,j+.65,J+1.26),e.fillStyle=st,e.fillText(T,j,J)}function u(T,j,J=1.26,rt=!1){e.beginPath(),e.moveTo(T[0],T[1]);for(let st=2;st<T.length;st+=2)e.lineTo(T[st],T[st+1]);rt?(e.fillStyle=j,e.fill()):(e.strokeStyle=j,e.lineWidth=J,e.stroke())}function c(T,j,J,rt,st,w){u([T,j,J,rt],st,w)}function f(T,j,J,rt,st=1.35,w=0,xt=2*si){e.strokeStyle=rt,e.lineWidth=st,e.beginPath(),e.arc(T,j,J,w,xt),e.stroke()}function m(T,j){Un.copy(T).project(j);let J=Cv.copy(T).applyMatrix4(j.matrixWorldInverse).z>=0,rt=Un.x,st=-Un.y;J&&(rt=-rt,st=-st,Math.abs(rt)+Math.abs(st)<1e-4&&(st=1));let w=!J&&Math.abs(rt)<.91&&Math.abs(st)<.84,xt=Math.max(.001,Math.abs(rt)/.91,Math.abs(st)/.81);return w||(rt/=xt,st/=xt),[i*(.5+rt*.5),n*(.5+st*.5),w]}function x(T,j,J){e.save(),e.translate(T,j),e.rotate(Math.atan2(j-n*.5,T-a)),u([-4,-6,4,0,-4,6],J,1.7),e.restore()}let g=[[.48,4.52,"2187 \u5E74\uFF0C\u5730\u7403\u4E0E\u5F25\u7F57\u661F\u7684\u8DC3\u8FC1\u822A\u9053\u8C08\u5224\u7834\u88C2\u3002"],[4.75,8.47,"\u5F25\u7F57\u8230\u961F\u7A7F\u8FC7\u661F\u95E8\uFF0C\u56F4\u653B\u8FD1\u5730\u8F68\u9053\u4E0A\u7684\u6606\u4ED1\u53F7\u3002"],[8.67,12.3,"\u6DF1\u7A7A\u5F85\u547D\u7684\u5E94\u9F99\u53F7\u6536\u5230\u547D\u4EE4\uFF0C\u7ACB\u5373\u9A70\u63F4\u5730\u7403\u3002"]],p=new Path2D("M0 12 22 19 30 3 38 19 60 12 40 26 30 22 20 26Z M6 22 20 29 30 25 44 30 54 22 42 35 33 31 30 49 27 31 18 35Z"),E=new Path2D("M21 1C-2 11 2 34 21 42 12 32 10 15 21 1ZM27 1C50 11 46 34 27 42 36 32 38 15 27 1ZM0 23 20 19 24 10 28 19 48 23 28 25 24 36 20 25Z"),M=["M34 2 42 28 48 39 62 50 67 65 48 59 48 68 39 64 34 74 29 64 20 68 20 59 1 65 6 50 20 39 26 28Z M34 10V57M21 42 7 59 23 54 30 35M47 42 61 59 45 54 38 35M27 61 34 51 41 61M21 72H26M42 72H47","M34 1 44 35 62 29 54 53 45 62 39 57 34 71 29 57 23 62 14 53 6 29 24 35Z M34 14V55M11 35 25 45 30 34M57 35 43 45 38 34M19 61 23 68M49 61 45 68","M26 6H42L46 27 51 16H58L66 55 59 68 48 65 41 60 35 70 27 60 20 65 9 68 2 55 10 16H17L22 27Z M24 21 19 52 33 59 48 52 44 21M14 23 9 54 16 51M54 23 59 54 52 51M34 13V45M24 70H30M38 70H44","M34 4 47 30 56 15 64 23 61 59 46 48 40 65 34 70 28 65 22 48 7 59 4 23 12 15 21 30Z M23 31 34 20 45 31 34 48Z M12 26 14 44 21 38 M56 26 54 44 47 38 M33 56V64"].map(T=>new Path2D(T)),_=new Path2D("M-7 -6 0 -9 7 -6 V0 Q7 5 0 9 Q-7 5 -7 0Z"),I=["M5 -20 -15 3H-2L-6 20 15 -4H2Z","M-18 -13 0 -4 18 -13 12 0 5 4 0 18 -5 4 -12 0Z","M-14 -11 0 -17 14 -11V0Q14 9 0 18Q-14 9 -14 0Z M-8 -7V0Q-8 5 0 11Q8 5 8 0V-7L0 -11Z","M-5 -16H5V-5H16V5H5V16H-5V5H-16V-5H-5Z"].map(T=>new Path2D(T));function R(T,j,J,rt,st=1,w=0){e.save(),e.translate(j,J),e.scale(st,st),w?(e.strokeStyle=rt,e.lineWidth=w,e.stroke(T)):(e.fillStyle=rt,e.fill(T,"evenodd")),e.restore()}function P(T,j,J,rt,st="#020d1ec9"){let w=e.createLinearGradient(T-J,0,T+J,0);w.addColorStop(0,"transparent"),w.addColorStop(.24,st),w.addColorStop(.76,st),w.addColorStop(1,"transparent"),e.fillStyle=w,e.fillRect(T-J,j-rt,2*J,2*rt)}function N(T,j,J,rt){e.save(),e.translate(T,j),e.scale(J,rt);let st=e.createRadialGradient(0,0,.22,0,0,1);st.addColorStop(0,"#020d1ed2"),st.addColorStop(.55,"#020d1e80"),st.addColorStop(1,"transparent"),e.fillStyle=st,e.fillRect(-1,-1,2,2),e.restore()}function A(T,j,J,rt=!1){let st=J==="\u7A7A\u683C"?25:J==="Shift"?31:14;return e.beginPath(),e.roundRect(T,j-14,st*2,28,4),e.fillStyle=rt?"#ffebb9":"#08172ca4",e.fill(),e.strokeStyle="#cbe4f2bd",e.lineWidth=1.45,e.stroke(),d(J,T+st,j+1,J==="\u7A7A\u683C"?15:18,rt?"#2e200f":Pe,"center",550,.5),st*2+11}function S(T,j,J,rt,st,w,xt=!1){e.save(),e.translate(T,j),e.transform(xt?-1:1,0,xt?.4:-.4,1,0,0),e.fillStyle="#c0d3ea44",e.fillRect(0,0,J,rt),e.fillStyle=w,e.fillRect(0,0,J*ce(st),rt),e.restore()}function C(T){let j=T.t;for(let[J,rt,st]of g)if(j>=J&&j<rt){let w=n*.919,xt=ce((j-J)/.36)*ce((rt-j)/.33);e.save(),e.globalAlpha=xt,P(a,w,485,38,"#01071389"),d(st,a,w,28,Pe,"center",500,1.85),e.restore()}if(j>12.63&&j<14.19){e.save(),e.globalAlpha=ce((j-12.63)*4)*ce((14.19-j)*4);let J=n*.875;c(71,J-47,71,J+6,mi,2),d("\u5E94\u9F99\u53F7  /  \u8DC3\u8FC1\u51C6\u5907",90,J-34,21,Pe,"left",540,3.6),d("YINGLONG     /     01",90,J,14,mi,"left",470,2.8),e.restore()}if(j>14.23&&j<15.97){e.save(),e.globalAlpha=ce((j-14.23)*4.51)*ce((15.96-j)*3.23);let J=n*.276;d("\u524D\u5F80\u4E3B\u6218\u573A\u6551\u63F4\uFF01",a+7,J,34,Pe,"center",600,5),d("ORBITAL  RELIEF",a,J+41,14,mi,"center",440,5);for(let rt of[-1,1])c(a+rt*185,J,a+rt*(185+ce((j-14.29)*2.5)*80),J,"#caf1ffaf",1.45);e.restore()}}function U(T,j){let rt=a,st=T.t,w=["\u62E6\u622A\u654C\u65B9\u5148\u9063\u961F","\u5411\u65AD\u73AF\u53F7\u63A8\u8FDB","\u51FB\u7834\u8282\u70B9  "+T.brokenNodes+"/3",T.reactor.active?"\u53CD\u5E94\u5806\u5F31\u70B9  \xD75":"\u653B\u51FB\u4EFB\u610F\u8230\u4F53"][T.phase];d("0"+(1+T.phase),62,64,32,mi,"left",550,1.1),c(111,47,104,76,"#ccdee694",1.22),d(T.returning?"\u8FD4\u56DE\u8865\u7ED9\u533A":w,129,63,23.5,Pe,"left",630,1.7);let xt=ce(T.progress),wt=ce(1-(st-T.progressAt)/.59);for(let mt=0;mt<4;mt++){let lt=62+mt*60,D=T.phase>mt?1:mt===T.phase?xt:0;if(S(lt,97,54,4,D,mi),mt!==T.phase||!D)continue;let B=lt+D*54;c(B-2,98.5,B,98.5,Pe,4);let X=ce((st-T.phaseAt)%2.2/1.62);if(X<1&&D>.06){e.save(),e.globalAlpha*=Math.sin(X*si)*(.62+.38*wt);let H=lt+(B-lt-3)*X;c(H,99,H+3,99,Pe,4),e.restore()}}for(let mt of[!0,!1]){let lt=mt?T.home:T.bossOpen?T.body:T.boss,D=mt?mi:T.bossOpen?ii:"#ff897d",B=mt?-1:1,X=rt+B*277,H=mt?"left":"right",ct=mt?st-T.homeHit:T.hitCapital?st-T.hitTime:2,y=ce(lt.hp/lt.max);d(mt?"\u6606\u4ED1\u53F7":T.bossOpen?"\u65AD\u73AF\u8230\u4F53":"\u65AD\u73AF\u53F7",X,56,20,Pe,H,600,2.4);let v=Math.ceil(y*100);if(!mt&&T.bossOpen?d(v+"%   "+Math.ceil(lt.hp)+"/"+lt.max,rt+31,56,19,ct<.11?Pe:D,"left",580,.3):(d(v+"%",rt+B*31,56,24,ct<.11?Pe:D,mt?"right":"left",560,.9),R(_,rt+B*(v===100?106:v>9?92:78),54,D,.95,1.65)),!mt&&T.phase===2)for(let L of T.nodes)S(rt+31+L.id*84,80,78,5,L.hp/L.max,L===T.current?ii:D);else S(X,80,247,5,y,ct<.097?Pe:D,!mt);mt?(R(p,X-62,42,D,.8),f(X-38,60.4,15.2,D,1.33)):R(E,X+15,41,D,.94)}c(rt-5,75,rt+5,49,"#d0e5f299",1.4),d(Vl(zl(j/60))+":"+Vl(zl(j)%60),i-62-141,63,22,Pe,"right",530,1.05),c(i-62-119,54,i-62-119,72,"#ccdbe276",1.35),d("\u51FB\u6BC1",i-62-97,62,18,"#cadaea","left",500,1.4),d(Vl(T.score),i-62,63,23,Pe,"right",550,.72),T.chain>1&&st-T.lastKill<3.8&&d("\u8FDE\u51FB  \xD7 "+Vl(T.chain),i-62,99,20,ii,"right",560,1.2)}function z(T,j,J){let rt=T.inSeat,st=rt?Math.min(i*.12,a-620):64,w=rt?n*.85:n-60,xt=J?"#ff9473":mi;rt&&N(st+177,w-49,280,94),R(M[T.slot],st,w-78,xt+"24"),R(M[T.slot],st,w-78,xt,1,1.84),d(T.shipSpec.name+"\u53F7",st+89,w-80,23.5,Pe,"left",630,2),d((T.velocity.length()*17.3).toFixed(0),st+315,w-79,21,Pe,"right",530,1),d("m/s",st+364,w-79,17,"#d8e7f0","right"),d("\u62A4\u76FE",st+89,w-39,18.6,xt,"left",540,1.1),d(Math.ceil(T.barrier/T.shipSpec.shield*100)+"%",st+364,w-38,27,xt,"right",620,.33);for(let wt=0;wt<5;wt++)S(st+89+wt*55,w-6,52,7,j*5-wt,xt)}function W(T,j){let J=T.t,rt=T.shipSpec,st=Math.max(0,rt.dash+T.lastDash-J),w=j?T.energy:1-st/rt.dash,xt=j?T.ultAt:T.dashAt,wt=j&&T.skillEnd>J,mt=xt?T.chargeFraction(j):w,lt=!xt&&(j?T.energy>=.999:st===0),D=j?(1-w)*rt.cool:st,B=lt?ce(1-(J-(j?T.ultGlow:T.dashGlow))/1.38):0,X=a+(j?52:-187),H=T.inSeat?n*.816:n-72,ct=xt&&mt>=1,y=ct||lt,v=y?"#ffe49b":xt?mi:wt?ii:"#b9c8d7";if(y||xt){if(e.save(),y){let O=.5+.5*Math.sin(J*(ct?7.4:2.9)+(j?1.6:0)),tt=e.createRadialGradient(X,H,0,X,H,60);tt.addColorStop(0,"#271604de"),tt.addColorStop(.38,"#603304ce"),tt.addColorStop(.5,"#ffb82e82"),tt.addColorStop(1,"#ff9a3300"),e.globalAlpha*=Math.min(1,.7+.28*O+B*.36),e.fillStyle=tt,e.fillRect(X-60,H-60,120,120);let q=J*(ct?4.2:1.76)*(j?-1:1);for(let at=0;at<2;at++){let ot=q+at*si;f(X,H,34,"#ffb642",2.2,ot-.85,ot),f(X,H,34,"#fff4cd",3.1,ot-.16,ot)}}(B>0||xt)&&(e.globalAlpha*=xt?.74:.88*B,f(X,H,33+(xt?3:24*(1-B)),v,1.8),xt||f(X,H,28+12*(1-B),v,1.35)),e.restore()}if(f(X,H,28,"#c7ddf343",2.4),mt>.002&&f(X,H,28,v,2.7,-si/2,2*si*ce(mt)-si/2),j)R(I[T.slot],X,H,v);else for(let O of[0,9])u([X-14,H+5+O,X,H-9+O,X+14,H+5+O],v,2.8);let L=A(X+46,H-16,j?"R":"\u7A7A\u683C",y);d(j?rt.skill:"\u95EA\u8DC3",X+46+L,H-16,20,Pe,"left",550,1.15),lt&&f(X+50,H+19,1.45,v,3.3),d(xt?ct?j?"\u677E\u5F00\u91CA\u653E":"\u677E\u5F00\u95EA\u8DC3":"\u84C4\u529B "+Math.floor(mt*100)+"%":wt?"\u751F\u6548 "+(T.skillEnd-J).toFixed(1)+" s":lt?"\u5C31\u7EEA":D.toFixed(1)+" s",X+(lt?63:46),H+19,18,v,"left",540,1.14)}function Q(T,j,J,rt){let[st,w,xt]=m(J.p,j);if(rt&&!xt&&!T.returning&&T.barrier>T.shipSpec.shield*.4){let L=st>a+19?i-155:155,O=ce(w,181,n-(T.inSeat?375:336));P(L,O+8,136,34,"#02102287"),e.save(),e.translate(L,O-3),e.rotate(Math.atan2(w-n*.5,st-a)-si/2);for(let tt of[-4,4])u([-10,tt,0,6+tt,10,tt],mi,2);e.restore(),d("\u6606\u4ED1\u53F7  "+(T.pos.distanceTo(J.p)*.0173).toFixed(1)+" km",L,O+24,16,mi,"center",550,.68);return}let wt=ce(st,58,i-58),mt=ce(w,145,n-(T.inSeat?310:201)),lt=rt?mi:ii,D=Math.hypot(wt-a,mt-n*.47),B=wt>i-301?-1:wt<302?1:wt<a?-1:1,X=mt<181?1:-1,H=D<160?185:141,ct=wt+B*H,y=mt+X*56,v=B<0?"right":"left";xt?D>32&&u([wt-10,mt,wt,mt-10,wt+10,mt,wt,mt+10,wt-10,mt],lt,1.7):x(wt,mt,lt),u([wt+B*(D<45?40:10),mt,wt+B*(H-74),mt,ct-18*B,y,ct,y],lt+"cf",1.57),d(rt?T.docked?"\u8865\u7ED9\u533A":"\u6606\u4ED1\u53F7":"\u65AD\u73AF\u53F7",ct+B*14,y-12,19,lt,v,600,1.5),d((T.pos.distanceTo(J.p)*.0173).toFixed(1)+" km",ct+B*14,y+14,17,Pe,v,500,.8)}function Z(T,j,J,rt){let st=[];for(let w of T.nodes){if(!w.active||w===J)continue;let[xt,wt,mt]=m(w.p,j),lt=w===T.current,D=ce(xt,79,i-79),B=ce(wt,145,n-205),X=lt?"#ffe8a7":ii;if(e.save(),e.globalAlpha*=lt?1:.84,!mt)x(D,B,X);else{let ct=lt?16:11;u([D-ct,B,D,B-ct,D+ct,B,D,B+ct,D-ct,B],X,2),lt&&f(D,B,22+2*Math.sin(T.t*3.6),X+"81",1.4)}let H=B+(B>n*.68?-39:39);for(let[ct,y]of st)Math.abs(ct-D)<122&&Math.abs(y-H)<40&&(H+=B>n*.5?-43:43);st.push([D,H]),N(D,H,91,38),d("0"+(1+w.id)+"   "+Math.ceil(w.hp/w.max*100)+"%",D,H-3,17,X,"center",630,.86),rt(D-37,H+12,74,3.6,w.hp/w.max,X),lt&&d((w.p.distanceTo(T.pos)*.0173).toFixed(1)+" km",D,H+31,15,Pe,"center",550,.6),e.restore()}}function ut(T,j,J){let rt=T.t,st=T.r.cam,w=a,xt=n*(.5-T.bore*.5/T.r.u.tanFov.value),wt=T.shipSpec,mt=T.target,lt=mt,D=T.route;if(T.home.active&&Q(T,st,T.home,!0),T.phase<2&&T.boss.active&&Q(T,st,T.boss,!1),le(T,st,lt),T.phase===2&&Z(T,st,lt,J),j&&!T.docked&&T.alive)for(let H=0;H<Be.length;H++){let ct=T.roster[H];if(H===T.slot||!ct.alive||ct.repair)continue;let[y,v,L]=m(ct.p,st);if(!L||v<193||v>n*.73||Math.hypot(y-w,v-xt)<158)continue;let O="#95eaff",tt=v-41;u([y-5,tt,y,tt-5,y+5,tt,y,tt+5,y-5,tt],O,1.5),d(Be[H].name+"  "+(T.pos.distanceTo(ct.p)*.0173).toFixed(1)+" km",y+12,tt,16,O)}if(T.inSeat){let H=w+ce(T.strafe,-1,1)*3;for(let ct=-3;ct<=3;ct++)for(let y of[-1,1]){let v=xt+29*ct,L=y*235;c(H+L,v,H+L-y*(ct?ct%2?11:17:34),v,ct?"#c5f5ff60":"#c5f5ffa9",ct?1.3:1.97)}e.save(),e.setLineDash([2,6]),f(w,xt,37,"#bcf5ff94",1.2),e.restore()}let B=mt?"#fff4d3":Pe;for(let H=0;H<4;H++){let ct=H*si*.5;f(w,xt,21+T.recoil*6,B,1.85,ct+.39,ct+1.18),T.hitmark>0&&c(w+Math.cos(ct+.78)*28,xt+Math.sin(ct+.78)*28,w+Math.cos(ct+.78)*40,xt+Math.sin(ct+.78)*40,ii,2.6)}for(let H of[-1,1])c(w+29*H,xt,w+41*H,xt,"#e3fcff",1.7);if(c(w,xt+28,w,xt+35,"#e3fcff",1.6),f(w,xt,1.3,Pe,2.3),lt?.active){let[H,ct,y]=m(lt.p,st),v=T.pos.distanceTo(lt.p);if(y&&ct>112&&ct<n*.87){let L=lt.kind==="alien",O=ce(lt.hit*n*.67/(T.r.u.tanFov.value*(v+12)),L?35:58,107),tt=L?"#ff827a":ii,q=L?O*.8:O;for(let ot of[-1,1])for(let yt of[-1,1])u([H+ot*(O-14),ct+yt*q,H+ot*O,ct+yt*q,H+ot*O,ct+yt*(q-14)],tt,2.55);J(H-39,ct-q-15,78,4,lt.hp/lt.max,tt),lt.hp||d("\u5DF2\u7834\u76FE",H,ct-q-33,15,"#ff9a83","center",600);let at=(L?"":lt.name+(lt===T.reactor?" \xD75":"")+"   ")+(v*.0173).toFixed(1)+" km";d(at,ce(H,105,i-105),ct+q+26,18,Pe,"center",550,.8)}}if((T.phase>=2||!mt&&D?.kind==="alien"&&!T.inRange(D))&&D?.active&&D.kind!=="node"&&D!==lt&&D!==T.home&&!T.returning){let[H,ct,y]=m(D.p,st),v=D.p.distanceTo(T.pos),L=ce(ct,141,n-(T.inSeat?325:191));y?u([H-12,L,H,L-12,H+12,L,H,L+12,H-12,L],ii,1.9):x(H,L,ii);let O=D.kind==="alien"?"\u62E6\u622A":D===T.reactor?"\u53CD\u5E94\u5806\u5F31\u70B9 \xD75":D.name;D===T.reactor&&y&&f(H,L,24+Math.sin(rt*5)*4,ii,2),d(O+"  "+(v*.0173).toFixed(1)+" km",ce(H,140,i-140),L+30,17,ii,"center")}if(T.hitValue>0&&rt-T.hitTime<.36){let H=(rt-T.hitTime)/.36;e.save(),e.globalAlpha*=1-H*H,d((T.hitWeak?"\u5F31\u70B9  ":"")+"\u2212"+T.hitValue.toFixed(1),w+52,xt-26-H*26,T.hitWeak?25:20,ii,"left",600,.73),e.restore()}if(T.dashAt||T.ultAt){for(let H of[!1,!0])if(H?T.ultAt:T.dashAt){let ct=T.chargeFraction(H);f(w,xt,H?49:43,H||ct===1?ii:mi,2.7,-si/2,si*2*ct-si/2)}}}let Y=[],Mt=[],Tt=[],Pt=[],Ht=new Xe;function le(T,j,J){let rt=e.globalAlpha,st=n/(2*T.r.u.tanFov.value),w=n*.5,xt=j.matrixWorldInverse.elements,wt=0;Mt.length=Tt.length=Pt.length=0;for(let D of T.interceptors){if(!D.active||T.t<D.depart)continue;Ht.subVectors(D.p,T.pos);let B=Ht.length(),X=T.t-D.attackedAt<1.25,H=X||D===J||D===T.route;if(!H&&B>2900)continue;let ct=-(xt[2]*Ht.x+xt[6]*Ht.y+xt[10]*Ht.z),y=ct<0;Un.copy(D.p).applyMatrix4(j.matrixWorldInverse);let v=Math.max(.001,-Un.z),L=a+Un.x*st/v,O=w-Un.y*st/v,tt=!y&&L>39&&L<i-39&&O>64&&O<n-50,q=1/(1+(B/535)**1.65),at=Y[wt]||(Y[wt]={});if(wt++,at.d=B,at.back=y,at.n=1,at.priority=H,at.attack=X,at.prox=q,at.alpha=ce(Math.max(H?.9:.2,.14+q*.98)),at.rank=y?B:B-(X?2700:H?1800:D.escort||D.defend?320:0),tt){if(D===J&&O>112&&O<n*.87||(at.x=L,at.y=ce(O-ce(D.hit*st*.8/v+17,20,82),120,n-68),at.y>(T.inSeat?n*.69:n-195)&&(Math.abs(at.x-a)<244||at.x<(T.inSeat?i*.12:60)+390||at.x>(T.inSeat?i*.82:i-155)-108))||!H&&T.t-T.phaseAt<3.25&&Math.abs(L-a)<253&&Math.abs(at.y-n*.217)<48)continue;Mt.push(at);continue}let ot=y?xt[0]*Ht.x+xt[4]*Ht.y+xt[8]*Ht.z:Un.x,yt=y?Math.max(14,-ct*.79):-Un.y;if(Math.abs(ot)+Math.abs(yt)<.001&&(yt=1),y){let et=Math.atan2(ot,yt);at.x=a+(a-383)*et/(si*.5),at.y=(T.inSeat?n*.696:n-153)-13*Math.abs(et),T.barrier<=T.shipSpec.shield*.4&&Math.abs(at.x-a)<293&&(at.x=a+Math.sign(et||1)*293),at.angle=Math.atan2(yt,ot)}else{let et=Math.max(1e-5,Math.abs(ot)/(a-36),Math.abs(yt)/(yt>0?w-142:w-127));at.x=a+ot/et,at.y=w+yt/et,at.angle=Math.atan2(yt,ot),at.y>n-246&&(at.y=T.inSeat?n*.66:n-251),at.x<325&&at.y<128&&(at.y=128)}let it=Tt.findIndex(et=>et.back===y&&Math.abs(at.x-et.x)<81&&Math.abs(at.y-et.y)<58);it<0?Tt.push(at):at.rank<Tt[it].rank?(at.n+=Tt[it].n,Tt[it]=at):Tt[it].n++}let mt=(D,B)=>D.rank-B.rank;Mt.sort(mt),Tt.sort(mt),e.save(),e.lineJoin="round",e.lineCap="round";for(let D of Mt){if(Pt.length>=18)break;let{x:B,y:X}=D;if(!D.priority&&Pt.some(y=>Math.abs(B-y.x)<49&&Math.abs(X-y.y)<35))continue;Pt.push(D),e.globalAlpha=rt*D.alpha;let H=6+5.6*D.prox+(D.attack?1.9*Math.sin(T.t*10):0),ct=[B-H,X-H*.59,B,X,B+H,X-H*.59];u(ct,"#120511df",3.3+1.59*D.prox),u(ct,D.attack?"#ffdb99":"#ff6558",1.92+1.15*D.prox),(D.prox>.5||D.priority)&&c(B-1,X-5,B+1,X-5,D.attack?"#fff5cb":"#ff9a77",1.9)}let lt=!1;for(let D of Tt){let{x:B,y:X,back:H}=D,ct=H&&!lt;e.globalAlpha=rt*Math.max(ct?.94:H?.66:.36,D.alpha),e.save(),e.translate(B,X),e.rotate(D.angle);let y=7+4*D.prox;for(let v=0;v<(H?2:1);v++){let L=5-v*7,O=[L-y*.77,-y*.7,L,0,L-y*.77,y*.7];u(O,"#100915dc",5),u(O,D.attack?"#ffdf8b":"#ff695d",2.5)}e.restore(),ct?(u([B-62,X-39,B+62,X-39,B+54,X-14,B-54,X-14],"#130c13de",1,!0),c(B-61,X-39,B+61,X-39,"#ff695e",1.42),d("\u540E\u65B9  "+(D.d*.0173).toFixed(1)+" km",B,X-26,14,"#ffc0af","center",600,.62),lt=!0):!H&&D.n>1&&D.d<920&&d("\xD7"+D.n,B-21*Math.cos(D.angle),X-22*Math.sin(D.angle),12,"#ffb5a7","center",550)}e.restore()}function Me(T){let j=T.t-T.phaseAt-(T.phase===0?.48:0);if(j<0||j>2.86||T.solved||T.failed||T.transferAt)return;let J=1-(1-ce(j/.45))**3,rt=ce((2.86-j)/.48),st=n*.217-14*(1-J)-8*(1-rt),w=T.phase===3?ii:mi;e.save(),e.globalAlpha*=J*rt;let xt=e.createLinearGradient(a-300,0,a+300,0);xt.addColorStop(0,"#06132400"),xt.addColorStop(.5,"#03101edc"),xt.addColorStop(1,"#06132400"),e.fillStyle=xt,e.fillRect(a-300,st-40,600,85);for(let wt of[-1,1])c(a+wt*137,st-9,a+wt*(137+90*J),st-9,w,1.36),c(a+wt*126,st-6,a+wt*130,st-12,w,2.08);d("0"+(T.phase+1)+"   /   "+gr[T.phase][0],a,st-9,25,Pe,"center",600,4.8),d(gr[T.phase][1],a,st+23,15,w,"center",500,2.1),e.restore()}function se(T){let j=e.createLinearGradient(0,0,0,T);j.addColorStop(0,"#020910bf"),j.addColorStop(1,"#070e1500"),e.fillStyle=j,e.fillRect(0,0,i,T);let J=e.createLinearGradient(0,n,0,n-T);J.addColorStop(0,"#000814cc"),J.addColorStop(1,"#040b1200"),e.fillStyle=J,e.fillRect(0,n-T,i,T)}function nt(T){let j=T.t,J=Math.sqrt(T.interference),rt=j<T.coverUntil||T.slot===2&&T.skillEnd>j;e.save(),e.lineCap="round",e.lineJoin="round";let st=e.globalAlpha*(rt?.48:1)*(.3+.7*J);for(let w=0;w<6;w++){let xt=j*(2.8+.14*w)+w*.55,wt=xt-zl(xt),mt=(.27+.73*Math.sin(wt*si))*(w<2?1:w<4?.8:.62),lt=zl(xt)*1664525+w*1013904223>>>0,D=()=>(lt=Math.imul(lt,1664525)+1013904223>>>0)/4294967296;e.save(),e.globalAlpha=st*mt;let B=w%2?1:-1,X=w>=4;X?(e.translate(i*(.12+D()*.76),B===1?0:n),e.rotate(B*si*.5)):(e.translate(B===1?0:i,n*((w<2?.15:.55)+D()*.31)),e.scale(B,1));let H=(X?103:176)*(.46+.8*J)*(.79+.26*D()),ct=(D()-.5)*H*1.8,y=e.createRadialGradient(0,0,0,0,0,H*1.34);y.addColorStop(0,"#ddfaffb0"),y.addColorStop(.18,"#56c8ff62"),y.addColorStop(.49,"#3564ff29"),y.addColorStop(1,"#2633ff00"),e.fillStyle=y,e.fillRect(0,-H*1.35,H*1.35,H*2.7);let v=new Path2D,L=new Path2D;v.moveTo(-5,0);let O=0;for(let tt=1;tt<=22;tt++){let q=tt/22;O=O*.83+(D()-.5)*H*.12;let at=H*q+(D()-.5)*14,ot=ct*q+O+Math.sin(17*q+wt)*7;if(v.lineTo(at,ot),tt%5===1&&tt<19){L.moveTo(at,ot);let yt=(D()-.5)*24;for(let it=1;it<8;it++)L.lineTo(at+H*it*.036+D()*11,ot+yt*it+(D()-.5)*22)}}e.strokeStyle="#428dff3b",e.lineWidth=12,e.stroke(v),e.strokeStyle="#66c9ff9c",e.lineWidth=4.8,e.stroke(v),e.strokeStyle="#adf4ffd4",e.lineWidth=1.3,e.stroke(L),e.strokeStyle="#eeffff",e.lineWidth=2,e.stroke(v),e.restore()}e.restore()}function ft(T,j){if(o&&e.clearRect(0,0,i,n),o=!1,T.interference>.005&&T.alive&&!T.solved&&!T.failed&&(nt(T),o=!0),j)return;let J=T.t;if(J<Gt){o=!0,C(T);return}let rt=J-Gt;if(rt<.31)return;o=!0;let st=ce((rt-.31)*2.21)*(T.solved?ce(1-(J-T.solvedAt)*.42):1);e.globalAlpha=st,se(n*.209);let w=a,xt=n*(.5-T.bore*.5/T.r.u.tanFov.value),wt="#ff886f",mt="#8ef7d6",lt=(it,et,At,Ut,Nt,Et,Wt=1)=>{let F=At/Wt,pt=Wt>1?2:0;e.fillStyle="#071221c2",e.fillRect(it-1,et-1,At+2,Ut+2);for(let gt=0;gt<Wt;gt++)e.fillStyle="#566b805e",e.fillRect(it+gt*F,et,F-pt,Ut),e.fillStyle=Et,e.fillRect(it+gt*F,et,(F-pt)*ce(Nt*Wt-gt),Ut)},D=T.current,B=T.shipSpec,X=ce(T.barrier/B.shield),H=X<=.4&&T.alive&&!T.solved&&!T.failed,ct=T.roster.some((it,et)=>it.alive&&et!==T.slot),y=!!T.io.keys.Tab;if(H||T.hurt>.04){let it=e.createRadialGradient(w,n*.48,n*.22,w,n*.48,Math.hypot(w,n*.55)),et=H?.43+.28*(1-X/.4)+.1*Math.sin(J*5.1):T.hurt*.54;it.addColorStop(0,"transparent"),it.addColorStop(.66,H?"#ac141e38":"#3970cc12"),it.addColorStop(1,H?"#e40920ed":"#58a8f38f"),e.globalAlpha=st*et,e.fillStyle=it,e.fillRect(0,0,i,n),e.globalAlpha=st}!y&&!T.failed&&!T.solved&&!T.transferAt&&ut(T,H,lt);let v=T.io.radar,L=i/innerWidth,O=y?Math.min(n*.32,335):v.r*L,tt=y?w:v.x*L,q=y?n*.49:v.y*L,at=y?Math.max(1160,T.pos.distanceTo(T.boss.p)*1.13,T.pos.distanceTo(T.home.p)*1.13):1160,ot=[];e.save(),e.translate(tt,q),e.beginPath(),e.arc(0,0,O,0,2*si),e.fillStyle=y?"#04101bec":"#03101ca6",e.fill(),f(0,0,O,"#a6d6e18a",1.22),f(0,0,O*.53,"#7898ad73",1);for(let it=0;it<36;it++){let et=Math.sin(it*si/18),At=Math.cos(it*si/18),Ut=O-(it%9?3:8);c(At*Ut,et*Ut,At*O,et*O,"#9cc6d78c",1.13)}u([-O*.55,-O*.82,0,0,O*.55,-O*.82],"#c0daed72",1.1);function yt(it,et,At=2.75,Ut=0){let Nt=it.p.x-T.pos.x,Et=it.p.z-T.pos.z,Wt=Math.cos(T.yaw),F=Math.sin(T.yaw),pt=Nt*Wt-Et*F,gt=Nt*F+Et*Wt,kt=Math.max(at,Math.hypot(pt,gt));pt*=O*.91/kt,gt*=O*.91/kt,Ut?u([pt-At,gt,pt,gt-At,pt+At,gt,pt,gt+At],et,1.38,!0):(e.beginPath(),e.arc(pt,gt,At,0,si*2),e.fillStyle=et,e.fill()),y&&it.kind!=="node"&&it.name&&!it.formation&&it.kind!=="alien"&&!ot.some(vt=>vt.o===it)&&ot.push({o:it,x:pt,y:gt,col:it===D?ii:et})}for(let it of T.fleet.ships)it.active&&(y||it.p.distanceToSquared(T.pos)<at*at)&&yt(it,it.alien?"#ff8576":"#94dcff",it.alien?3.85:2.95,it.alien?1:0);for(let it=0;it<Be.length;it++)it!==T.slot&&T.roster[it].alive&&yt(T.roster[it],mt,3.84,1);if(T.home.active&&yt(T.home,mi,5.7,1),T.boss.active&&yt(T.boss,ii,y?7:5.5,1),T.phase===2)for(let it of T.nodes)it.active&&yt(it,Rv,3.1,1);if(D&&D.active&&T.phase>=2&&yt(D,ii,5,1),u([-7,8,0,-10,7,8,0,5],Pe,1,!0),y){for(let it of[-1,1]){let et=ot.filter(Ut=>it<0?Ut.x<0:Ut.x>=0).sort((Ut,Nt)=>Ut.y-Nt.y),At=-O*.78;et.forEach((Ut,Nt)=>{let Et=Math.max(At,Math.min(Ut.y,O*.78-30*(et.length-Nt-1)));At=Et+30;let Wt=it*(O+(t?6:17));u([Ut.x,Ut.y,Wt-it*26,Et,Wt,Et],Ut.col+"98",1.14),d(t?Ut.o.name.replace(/ +/g,"").replace("\u65AD\u73AF",""):Ut.o.name,Wt+it*(t?3:8),Et,t?10.5:15,Ut.col,it===1?"left":"right",500,t?0:.8)})}d("\u6218\u672F\u5730\u56FE    /    \u8230\u9996\u671D\u4E0A",0,-O-20,16,Pe,"center",500,1.74),d("\u53CB\u8230",-103,O+40,14,mi,"center"),d("\u654C\u8230",-2,O+40,14,wt,"center"),d("\u9996\u8981\u76EE\u6807",99,O+40,14,ii,"center")}y&&d("\u611F\u77E5\u534A\u5F84   /   "+(at*.0173).toFixed(1)+" km",0,O+14,12,mi,"center",550,1.25),e.restore(),T.solved&&J-T.solvedAt>3.4&&(e.globalAlpha=ce(J-T.solvedAt-3.4),d("\u5730 \u7403 \u8F68 \u9053 \u5B89 \u5168",w,n*.32,30,Pe,"center",500,6)),e.globalAlpha=1}return{resize:h,draw:ft}}function zh(s){let t=Object.create(s),e=s.pos.clone(),i=s.camQ.clone();t.t=s.solvedAt+4.63,t.pos=s.boss.p.clone().add(e.set(2840,-1200,2790)),t.camQ=s.camQ.clone().setFromAxisAngle(e.set(0,1,0),.217).multiply(i.setFromAxisAngle(e.set(1,0,0),.12)),t.camP=t.pos.clone().add(e.set(19.95,8.6,37.5).applyQuaternion(t.camQ)),t.hero=s.hero.clone().setFromAxisAngle(e.set(0,1,0),-.078).multiply(i.setFromAxisAngle(e.set(1,0,0),.15)).multiply(i.setFromAxisAngle(e.set(0,0,1),-.12)),t.drive=.42,t.fov=54,t.inSeat=!1,t.alive=!0,t.render()}var Vt=s=>document.getElementById(s),Pr=Vt("view"),Iv=Vt("hud"),Gh=Vt("menu"),rs=Vt("pause"),Wh=Vt("fps"),Pv=He?["\u6D41\u7545","\u5747\u8861","\u7CBE\u7EC6","\u81EA\u9002\u5E94"]:["\u6D41\u7545 \xB7 720p","\u5747\u8861 \xB7 1080p","\u7CBE\u7EC6 \xB7 1440p","\u81EA\u9002\u5E94"],Nn=s=>{try{return s()}catch{}},Ai=0;function Ls(s){if(Ca)return;let t=e=>Math.ceil(100*e.hp/e.max);document.dispatchEvent(new CustomEvent("earth:run",{detail:{kind:s,ms:Math.max(0,Math.floor(((Ct.solved?Ct.solvedAt:Ct.failed?Ct.failedAt:Ct.t)-Gt)*1e3)),won:Ct.solved,phase:Ct.phase,nodes:Ct.brokenNodes,shield:Ct.boss.hp,hull:t(Ct.body),home:t(Ct.home),shots:Ct.shots,hits:Ct.hits,kills:Ct.score}}))}function Xh(){(Ai===1||Ai===2)&&Ls("leave"),Ai=0}window.addEventListener("pagehide",s=>{s.persisted||Xh()});var ep=He?"s17-mobile-quality":"s17-quality",ip=He?576:1080,Ui=Number(Nn(()=>localStorage.getItem(ep)??"3")??3);(!Number.isInteger(Ui)||Ui<0||Ui>3)&&(Ui=3);var Fe="loading",Ea=!1,Fn=!1,is,Ct,gi=ip,Ca=location.hash==="#review",qh=!1,Dv=0,ns=0,Aa=0,Ir=0,wa=0,Ta=0,np=0;var Ae=new Bl,Ds=tp(Iv,He),Wi=Qf(Vt("prologue"));Ae.on=Nn(()=>localStorage.getItem("s17-phone-audio"))!=="0";Ae.music=!0;var Yh=Nn(()=>localStorage.getItem("eg-phone-cockpit"))==="1",Dr=Vt("settingsBox"),Gl=Vt("settings");function Ra(s){Dr.hidden=!s,Gl.setAttribute("aria-expanded",String(s))}Gl.onclick=()=>Ra(Dr.hidden);document.addEventListener("pointerdown",s=>{!Dr.hidden&&!Dr.contains(s.target)&&!Gl.contains(s.target)&&Ra(!1)});document.addEventListener("focusin",s=>{!Dr.hidden&&!Dr.contains(s.target)&&!Gl.contains(s.target)&&Ra(!1)});function sp(s){Yh=s,Nn(()=>localStorage.setItem("eg-phone-cockpit",s?"1":"0")),Vt("startCamera").value=s?"1":"0",Ct&&(Ct.cockpit=s)}Vt("startCamera").onchange=s=>sp(s.target.value==="1");var as={mobile:He,keys:{},mx:0,my:0,left:!1,clear(){Ct?.cancelCharge(),this.keys={},this.mx=this.my=0,this.tapped=this.left=!1,Wl?.clear()}};function Lv(){Fe==="play"&&Ct.t<Fl&&(Wi.stop(),Ct.step(Math.max(14.04,Ct.t),0),ns=0)}var Wl=He?$f({io:as,ship:()=>Ct,cameraMode:sp,playing:()=>Fe==="play",onPause:()=>Pa(),skip:Lv}):null;(!document.fullscreenEnabled||!document.documentElement.requestFullscreen)&&(Vt("pfull").hidden=Vt("fullscreen").hidden=!0);function ss(){if(!is)return;let s=innerWidth/Math.max(innerHeight,1),t=He?[432,576,768,gi][Ui]:0,e=He?Math.min(innerHeight*devicePixelRatio,t/Math.min(1,s),Math.sqrt(138e4/s)):Math.min(innerHeight*devicePixelRatio,[720,1080,1440,gi][Ui],Math.sqrt(428e4/s));e=Math.max(2,Math.floor(e/2)*2);let i=Math.max(2,Math.floor(e*s/2)*2);is.resize(i,e,Ui===3?He?gi>=648?1:0:gi<860?0:1:Ui);let n=He?Math.round(Math.min(innerHeight*Math.min(devicePixelRatio,2.2),Math.sqrt(17e5/s))):Math.min(1280,Math.round(innerHeight*devicePixelRatio));Ds.resize(Math.round(n*s),n),Fe==="results"&&Ct&&Nn(()=>Ct.solved?zh(Ct):Ct.render()),np=performance.now(),Ta=wa=0}function en(){let s=t=>t?"\u5F00":"\u5173";Vt("mute").classList.toggle("silent",!Ae.on),Vt("mute").title="\u5168\u90E8\u58F0\u97F3 "+s(Ae.on),Vt("mute").setAttribute("aria-pressed",String(Ae.on)),Vt("pmute").textContent="\u58F0\u97F3 "+s(Ae.on),Vt("pmusic").textContent="\u6218\u6597\u97F3\u4E50 "+s(Ae.music),Vt("bgm").innerHTML="\u6218\u6597\u97F3\u4E50<b>"+s(Ae.music)+"</b>",Vt("bgm").setAttribute("aria-pressed",String(Ae.music)),Vt("pmusic").setAttribute("aria-pressed",String(Ae.music)),Vt("showFps").innerHTML="\u5E27\u7387\u663E\u793A<b>"+s(Fn)+"</b>",Vt("showFps").setAttribute("aria-pressed",String(Fn)),Vt("startCamera").value=Yh?"1":"0",Ae.updateGain(),Vt("pfps").textContent="\u5E27\u7387 "+(Fn?"\u5F00":"\u5173"),Wh.hidden=!Fn||Ea||Fe!=="play";for(let t of["pq","quality"])Vt(t).value=Ui}function Uv(){document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):document.documentElement.requestFullscreen?.().catch(()=>{})}function Ia(s=!1){qh&&(Xh(),Vt("results").hidden=!0,Ra(!1),Ae.score?.end(!0),Ae.mute(!1),Ae.unlock(),Ct.reset(),Ct.cockpit=Yh,Ea=!1,s?(Wi.stop(),Ct.step(14.04,0)):Wi.start(),Dv=Ct.t,Fe="play",ns=Aa=Ir=0,Gh.hidden=rs.hidden=!0,document.body.className="ingame",Wl?.update(),en(),Hl())}function Pa(s=!1){Fe==="play"&&((Ai===1||Ai===2)&&Ls("pause"),Wi.pause(),as.clear(),Ae.mute(!0),Fe="pause",rs.hidden=!1,document.body.className="",Vt("heading").textContent=s&&!He?"\u9F20\u6807\u5DF2\u91CA\u653E":"\u822A\u884C\u6682\u505C",Vt("resume").textContent=s&&!He?"\u7EE7\u7EED\u5E76\u9501\u5B9A\u9F20\u6807":"\u7EE7\u7EED\u822A\u884C",Vt("home").hidden=Vt("replay").hidden=!1,rs.querySelector(".dialog").scrollTop=0,en(),void 0)}function rp(){if(Fe==="guide"){Fe=qh?"home":"loading",rs.hidden=!0;return}Fe==="pause"&&((Ai===1||Ai===2)&&Ls("resume"),as.clear(),Ae.mute(!1),Ae.unlock(),Wi.resume(),Fe="play",ns=Aa=Ir=0,rs.hidden=!0,document.body.className="ingame",en(),Hl())}function Zh(){Xh(),Wi.stop(),Vt("results").hidden=!0,Fe="home",as.clear(),Ae.mute(!0),Ea=!1,Gh.hidden=!1,rs.hidden=!0,document.body.className="",en()}function Fv(){Fe="results",Ae.mute(!0),as.clear(),document.body.className="";let s=Math.floor((Ct.solved?Ct.solvedAt:Ct.failedAt)-Gt);Vt("duration").textContent=String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0"),Vt("safe").textContent=Math.ceil(Ct.home.hp/Ct.home.max*100)+"%",Vt("kills").textContent=Ct.score,Vt("best").textContent=Ct.best,Vt("report").textContent=Ct.solved?"\u5730\u7403\u62A4\u536B\u961F    /    \u4EFB\u52A1\u5B8C\u6210":"\u5730\u7403\u62A4\u536B\u961F    /    \u4EFB\u52A1\u4E2D\u6B62",Vt("outcome").textContent=Ct.solved?"\u5730\u7403\u5B88\u4F4F\u4E86":Ct.failed,Ct.solved?Nn(()=>zh(Ct)):Ls("lost"),Ai=0,Ds.draw(Ct,!0),Vt("results").hidden=!1,en()}Vt("again").onclick=()=>Ia(!0);Vt("leave").onclick=Zh;function Nv(){Ae.on=!Ae.on,Nn(()=>localStorage.setItem("s17-phone-audio",Ae.on?"1":"0")),en()}for(let s of["quality","pq"]){let t=Vt(s);Pv.forEach((e,i)=>t.add(new Option(e,i))),t.onchange=()=>{Ui=Number(t.value),gi=ip,Nn(()=>localStorage.setItem(ep,String(Ui))),ss(),en()}}Vt("guide").onclick=()=>{Ra(!1),Fe="guide",rs.hidden=!1,Vt("heading").textContent="\u98DE\u884C\u63A7\u5236",Vt("resume").textContent="\u8FD4\u56DE",Vt("replay").hidden=Vt("home").hidden=!0,en()};Vt("resume").onclick=rp;Vt("home").onclick=Zh;Vt("replay").onclick=()=>Ia(!1);Vt("jump").onclick=()=>Ia(!0);Vt("launch").onclick=()=>Ia(!1);Vt("mute").onclick=Vt("pmute").onclick=Nv;function kv(){Ae.music=!Ae.music,en()}Vt("pmusic").onclick=Vt("bgm").onclick=kv;Vt("showFps").onclick=Vt("pfps").onclick=()=>{Fn=!Fn,en()};Vt("pfull").onclick=Vt("fullscreen").onclick=Uv;var Vh=0;window.addEventListener("resize",()=>{if(!He){ss();return}Vh||(Vh=requestAnimationFrame(()=>{Vh=0,Wl.resize(),ss()}))});window.addEventListener("blur",()=>{as.clear(),Ca||Pa(!0)});document.addEventListener("visibilitychange",()=>{document.hidden&&Pa()});window.addEventListener("contextmenu",s=>{Fe==="play"&&s.preventDefault()});function Ov(s,t){if(s<=0||s>320||(Aa++,Ir+=s,Ir<880))return;let e=Aa*1e3/Ir;Fn&&(Wh.textContent=e.toFixed(0)+" FPS    /    "+Pr.width+" \xD7 "+Pr.height),Ui===3&&t-np>3e3&&(wa=e<53?wa+1:0,Ta=e>=59.1?Ta+1:0,He?wa>=2&&gi>360?(gi=Math.max(360,gi-72),ss()):Ta>=12&&gi<648&&(gi+=72,ss()):wa>=2&&gi>720?(gi=gi>900?900:720,ss()):Ta>=14&&gi<1080&&(gi=gi<900?900:1080,ss())),Aa=0,Ir=0}var Hh=0;function Hl(){Hh||(Hh=requestAnimationFrame(Bv))}function Bv(s){if(Hh=0,Fe!=="play")return;if(He&&ns&&s-ns<12){Hl();return}let t=ns?Math.max(0,s-ns):0;ns=s;let e=Wi.tick(t,Ct.t)??Ct.t+(Ct.t<Gt?t:Math.min(t,80))*.001;Ct.step(e,Math.min(.057,t*.001)),!Ca&&Ai<3&&e>=Gt&&(Ai||(Ai=1,Ls("start")),Ai===1&&Ct.bossOpen&&(Ai=2,Ls("split")),Ct.solved&&(Ai=3,Ls("finish"))),Wi.active?Fn&&(Wh.textContent=Wi.stats(Ct.t)):(Ct.render(),Ov(t,s)),Ae.soundtrack(Ct,Ct.t>=Gt),Wl?.update(),Ds.draw(Ct,Ea),Ct.ended?Fv():Hl()}en();async function zv(){if(!Pr.getContext("webgl2",{antialias:!1,powerPreference:"high-performance",alpha:!1}))throw new Error(He?"\u9700\u8981\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\uFF0C\u8BF7\u7528\u7CFB\u7EDF Safari \u6216 Chrome \u6253\u5F00\u3002":"\u9700\u8981\u542F\u7528\u786C\u4EF6\u52A0\u901F\u7684 WebGL 2 \u6D4F\u89C8\u5668\uFF0C\u8BF7\u7528 Chrome \u6216 Edge \u6253\u5F00\u3002");let s=Wi.prepare();is=await Hf(Pr,du,He),window.maps=null,ss(),za(0),Ct=new Nl(is,Ae,as);let t=He?[.78,13.35,15.82,17.34,31]:[.78,3.5,11.22,13.35,15.01,15.82,16.48,16.69,17.34,31];for(let[i,n]of t.entries())Ct.cockpit=n===16.69,Ct.step(n,0),n===31&&(Ct.changePhase(2),Ct.ray.charge=.6,Ct.ray.power=.35,Ct.ray.until=1.5,Ct.ray.source.copy(Ct.boss.p),Ct.jet=.57),n===17.34&&(Ct.fire(),Ct.step(n+.035,0)),Ct.render(),Ds.draw(Ct,!1),za((i+1)/(t.length+1)),await new Promise(r=>requestAnimationFrame(r));is.renderer.getContext().finish(),Ct.reset(),Ds.draw(Ct,!1),qh=!0,Fe==="loading"&&(Fe="home"),Vt("jump").hidden=!1,za(1),await s,pu(),mu(is,()=>Ui!==0&&(Fe==="home"||Fe==="guide"||Fe==="pause"||Wi.active&&Ct.t<11.3)).catch(()=>{}),Ca&&(window.r=is,window.sim=Ct,window.seek=(i,n=!1)=>{Wi.stop(),Fe="review",Gh.hidden=rs.hidden=!0,Ct.reset(),Ct.step(i,0),Ct.render(),Ds.draw(Ct,n)},window.debug={hud:Ds,s:Ae,run:Ia,hold:Pa,resume:rp,goHome:Zh,io:as,get app(){return Fe},snapshot(){return{t:Ct.t,score:Ct.score,mode:Ct.mode,shield:Ct.shield,hidden:Ea,meters:Fn,pos:Ct.pos.toArray(),lock:!1,app:Fe,contact:Ct.contacted,...is.stats()}}})}Pr.addEventListener("webglcontextlost",s=>{s.preventDefault(),Pa()});Pr.addEventListener("webglcontextrestored",()=>location.reload());zv().catch(reportProblem);Ca||Nn(()=>{let s=document.createElement("script");s.async=!0,s.fetchPriority="low",s.src="ranks.js",document.body.append(s)});var Lr=document.documentElement,os=s=>document.getElementById(s);os("tPause").insertAdjacentHTML("afterend",`
 <button id="tFull" type="button" aria-pressed="false">
  <svg viewBox="0 0 24 24" aria-hidden="true">
   <path class="expand" d="M14 4h6v6m0-6-6 6M10 20H4v-6m0 6 6-6"/>
   <path class="shrink" d="M20 10h-6V4m0 6 6-6M4 14h6v6m0-6-6 6"/>
  </svg><span>\u5168\u5C4F</span>
 </button>`);document.body.insertAdjacentHTML("beforeend",'<div id="screenNotice" role="status" hidden></div>');var Da=os("tFull"),Xl=os("screenNotice"),ql=os("rotateFull"),Yl=()=>!!(document.fullscreenElement||document.webkitFullscreenElement),ap,Jh=!1;function Vv(s){clearTimeout(ap),Xl.textContent=s,Xl.hidden=!1,ap=setTimeout(()=>Xl.hidden=!0,3500)}function $h(){Vv(Yl()?"\u8BF7\u4F7F\u7528\u7CFB\u7EDF\u8FD4\u56DE\u952E\u9000\u51FA\u5168\u5C4F":"\u6D4F\u89C8\u5668\u672A\u5141\u8BB8\u5168\u5C4F\uFF0C\u8BF7\u5C1D\u8BD5\u5728\u6D4F\u89C8\u5668\u83DC\u5355\u4E2D\u9690\u85CF\u5DE5\u5177\u680F")}function Kh(){let s=Yl(),t=s?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F";Da.setAttribute("aria-pressed",String(s)),Da.setAttribute("aria-label",s?"\u9000\u51FA\u5168\u5C4F":"\u8FDB\u5165\u5168\u5C4F"),Da.lastElementChild.textContent=s?"\u9000\u51FA":"\u5168\u5C4F";for(let e of["fullscreen","pfull"])os(e).hidden=!1,os(e).textContent=t;Xl.hidden=!0}async function Hv(s){if(Jh)return;let t=s.currentTarget===ql;Jh=!0;try{if(Yl()&&!t)await(document.exitFullscreen||document.webkitExitFullscreen).call(document);else{if(!Yl())if(Lr.requestFullscreen){if(document.fullscreenEnabled===!1)return $h();await Lr.requestFullscreen({navigationUI:"hide"})}else if(Lr.webkitRequestFullscreen&&document.webkitFullscreenEnabled!==!1)await Lr.webkitRequestFullscreen();else throw Error("Fullscreen unavailable");if(t)try{await screen.orientation.lock("landscape")}catch{ql.textContent="\u8BF7\u6253\u5F00\u81EA\u52A8\u65CB\u8F6C\u540E\u6A2A\u5C4F"}}Kh()}catch{$h()}finally{Jh=!1}}Da.addEventListener("pointerdown",s=>s.stopPropagation());for(let s of[Da,os("fullscreen"),os("pfull"),ql])s.onclick=Hv;ql.hidden=!(screen.orientation?.lock&&(Lr.requestFullscreen||Lr.webkitRequestFullscreen));for(let s of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(s,Kh);document.addEventListener("webkitfullscreenerror",$h);Kh();})();
