(()=>{var z=`#menu #raceOpen,#results #raceResults{
 display:inline-flex;align-items:center;justify-content:center;gap:.62em;color:#f6d698;
 font:inherit;letter-spacing:.1em;white-space:nowrap;cursor:pointer;pointer-events:auto
}
#menu #raceOpen svg,#results #raceResults svg{width:1.45em;height:1.45em}
#menu.lobby footer #raceOpen{margin-left:auto;margin-right:.65em}
#menu #raceOpen:hover,#results #raceResults:hover{color:#fff2cf;filter:drop-shadow(0 0 6px #f4b44783)}
#results #raceResults{margin-left:.4em}
#raceNote{margin:-.8em auto 1.2em;color:#f2d7a9;font-size:clamp(12px,1.05vw,17px);font-variant-numeric:tabular-nums;letter-spacing:.05em}
#raceBoard{
 --cyan:#9de9ff;--line:#9bcce728;--dim:#9caec0;--gold:#f0d09b;
 width:min(554px,92vw);max-width:none;height:min(700px,89vh);height:min(700px,89dvh);
 max-height:calc(100dvh - 18px);margin:auto;padding:24px 28px 14px;box-sizing:border-box;
 overflow:hidden;color:#ecf6ff;background:radial-gradient(ellipse at 14% -25%,#17314c 0,transparent 50%),#07111dfa;
 border:1px solid #8ec4e347;border-top:2px solid #a4e9f4;box-shadow:0 20px 100px #000a;
 font:14px/1.45 "Microsoft YaHei UI","PingFang SC",system-ui,sans-serif;letter-spacing:.03em;text-align:left;
 touch-action:manipulation;color-scheme:dark;user-select:none
}
#raceBoard[open]{display:flex;flex-direction:column}
#raceBoard::backdrop{background:#01060dc2;backdrop-filter:blur(7px)}
#raceBoard>*{flex-shrink:0}
#raceBoard :is(button,input){box-sizing:border-box;min-height:36px;min-width:0;margin:0;border:0;background:none;color:var(--cyan);font:inherit;letter-spacing:inherit;padding:0 10px;cursor:pointer;touch-action:manipulation}
#raceBoard button:focus-visible,#raceBoard input:focus-visible{outline:1px solid var(--cyan);outline-offset:-1px}
#raceBoard button:hover{background:#87d8ff12;color:white}
#raceBoard button:disabled{opacity:.45}
#raceBoard .raceHead,#raceBoard .raceFoot,#raceBoard .racePilot{display:flex;justify-content:space-between;align-items:center;gap:12px}
#raceBoard .raceHead small{font:11px/1.4 Consolas,monospace;letter-spacing:.2em;color:var(--gold)}
#raceBoard h2{margin:4px 0 0;color:#f1f8ff;font:600 24px/1.35 "Microsoft YaHei",sans-serif;letter-spacing:.12em}
#raceBoard #raceClose{margin-right:-8px;color:#d5e8f5;display:grid;place-items:center;width:42px;height:42px}
#raceBoard #raceClose svg{width:22px}
#raceBoard .racePilot{margin-top:19px;padding:13px 16px;background:linear-gradient(100deg,#34648e27,#133c551f);border-left:2px solid #8cd8f3;font-size:12px;color:var(--dim)}
#raceForm{min-width:0;width:53%;margin:0}
#raceForm span{display:flex;align-items:center;border-bottom:1px solid #8bc8ea55}
#raceBoard #raceName{width:100%;max-width:var(--input,240px);font-size:15px;cursor:text;user-select:text;padding:0;color:white}
#raceBoard #raceSave{flex-shrink:0;font-size:13px;white-space:nowrap}
#raceBoard .racePilot div{text-align:right}
#raceBoard .racePilot strong{display:block;color:var(--cyan);font:500 21px/36px Consolas,monospace}
#raceInfo{font-size:12px;color:var(--dim);line-height:1.5;margin:11px 0 15px}
#raceBoard .raceLabels,#raceBoard .raceEntry{display:grid;grid-template-columns:58px minmax(0,1fr) auto;align-items:center;padding:0 10px;gap:8px;border-bottom:1px solid var(--line)}
#raceBoard .raceLabels{font-size:12px;color:#a4bed0;padding-bottom:8px}
#raceBoard #raceList{flex:1 1 auto;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;scrollbar-color:#45708a transparent;scrollbar-width:thin;min-height:0}
#raceBoard .raceEntry{height:45px}
#raceBoard .raceEntry b{font:500 15px Consolas,monospace;color:var(--dim)}
#raceBoard .raceEntry:nth-child(-n+3) b{color:var(--gold);font-weight:700}
#raceBoard .raceEntry:nth-child(1) time{color:var(--gold)}
#raceBoard .raceEntry time{font:16px Consolas,monospace}
#raceBoard .raceEntry span{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
#raceBoard .raceMe{background:#76d4ff13;color:var(--cyan)}
#raceBoard .raceMe i{color:var(--cyan);font-style:normal;font-size:11px;margin-left:8px;border:1px solid #78ccee61;padding:0 4px}
#raceBoard .raceBlank{height:100%;min-height:132px;display:flex;align-items:center;justify-content:center;flex-direction:column;text-align:center;gap:9px;font-size:12px;color:var(--dim)}
#raceBoard .raceBlank strong{color:#e7f3ff;font-size:16px;font-weight:500;letter-spacing:.08em}
#raceBoard .raceBlank svg{width:42px;color:var(--gold);margin-bottom:4px}
#raceBoard .raceFoot{border-top:1px solid var(--line);padding-top:7px;color:var(--dim);font-size:12px}
#raceRefresh{margin-right:-6px}
@media(max-width:600px){
 #menu #raceOpen span,#results #raceResults span{display:none}
 #raceBoard{padding:16px 13px 8px}
 #raceBoard .racePilot{padding:10px 8px;gap:5px}
 #raceBoard .racePilot strong{font-size:17px}
 #raceBoard #raceName{font-size:16px}
 #raceBoard .raceEntry,#raceBoard .raceLabels{grid-template-columns:32px minmax(0,1fr) auto;gap:6px;padding-inline:5px}
 #raceBoard .raceEntry{font-size:13px}
 #raceBoard .raceEntry time{font-size:14px}
}
@media(max-height:540px){
 #raceNote{margin:4px 0;font-size:11px}
 #results{overflow-y:auto}
 #raceBoard{height:94vh;height:94dvh;padding:8px 18px 5px}
 #raceBoard .raceHead small{display:none}
 #raceBoard h2{font-size:18px;margin:0}
 #raceBoard .racePilot{margin-top:3px;padding:1px 8px}
 #raceForm,#raceBoard .racePilot div{display:flex;align-items:center;gap:8px;white-space:nowrap}
 #raceForm{width:57%}
 #raceBoard .racePilot strong{font-size:17px}
 #raceBoard #raceName{font-size:16px}
 #raceInfo{margin:4px 0;font-size:11px}
 #raceBoard .raceLabels{padding-bottom:3px}
 #raceBoard .raceEntry{height:37px}
 #raceBoard .raceFoot{padding-top:0;font-size:11px}
 #raceBoard .raceBlank{min-height:78px;gap:4px}
 #raceBoard .raceBlank svg{width:26px}
}
@media(max-height:340px){#raceBoard .raceBlank svg{display:none}#raceBoard .raceBlank{min-height:54px}}
`;var M="earth.guard.record.v1",H="/api/ranks",S=/^[\p{Script=Han}a-zA-Z0-9_-]{1,12}$/u,o=t=>document.getElementById(t),u=(t,e=2)=>String(t).padStart(e,"0"),f=t=>t?u(Math.floor(t/6e4))+":"+u(Math.floor(t/1e3)%60)+"."+u(t%1e3,3):"--:--.---",a={};try{a=JSON.parse(localStorage.getItem(M))||{}}catch{}/^[0-9a-f]{32}$/.test(a.id)||(a={id:Array.from(crypto.getRandomValues(new Uint8Array(16)),e=>e.toString(16).padStart(2,"0")).join("")});S.test(a.callsign||"")||(a.callsign="\u98DE\u884C\u5458-"+a.id.slice(0,5).toUpperCase());var b=()=>{try{return localStorage.setItem(M,JSON.stringify(a)),!0}catch{return!1}};b();var A='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.55"><path d="M6 4h12v5a6 6 0 0 1-12 0zM6 6H2v1q0 5 5 5M18 6h4v1q0 5-5 5M12 15v5M7 20h10"/></svg>',N=document.createElement("style");N.textContent=z;document.head.append(N);var c=document.createElement("dialog");c.id="raceBoard";c.setAttribute("aria-labelledby","rankTitle");c.innerHTML=`
 <div class="raceHead">
  <div><small>EARTH GUARD\u3000/\u3000TOP 20</small><h2 id="rankTitle">\u901A\u5173\u7ADE\u901F\u699C</h2></div>
  <button type="button" id="raceClose" aria-label="\u5173\u95ED\u6392\u884C\u699C" autofocus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m5 5 14 14M19 5 5 19"/></svg></button>
 </div>
 <div class="racePilot">
  <form id="raceForm" autocomplete="off">
   <label for="raceName">\u6211\u7684\u4EE3\u53F7</label>
   <span><input id="raceName" maxlength="12" spellcheck="false" aria-describedby="raceInfo" autocomplete="off"><button id="raceSave" type="submit">\u4FDD\u5B58</button></span>
  </form>
  <div>\u672C\u673A\u6700\u5FEB<strong id="raceBest"></strong></div>
 </div>
 <p id="raceInfo" role="status"></p>
 <div class="raceLabels"><span>\u6392\u540D</span><span>\u98DE\u884C\u5458</span><span>\u901A\u5173\u7528\u65F6</span></div>
 <div id="raceList" tabindex="0" aria-label="\u6700\u5FEB\u901A\u5173\u7EAA\u5F55"></div>
 <div class="raceFoot"><span id="raceState" role="status"></span><button type="button" id="raceRefresh">\u5237\u65B0</button></div>`;document.body.append(c);var R=()=>c.close();o("raceClose").onclick=R;c.addEventListener("click",t=>{if(t.target!==c)return;let e=c.getBoundingClientRect();(t.clientX<e.left||t.clientX>e.right||t.clientY<e.top||t.clientY>e.bottom)&&R()});function L(t){let e=document.createElement("button");return e.type="button",e.id=t,e.title="\u901A\u5173\u7ADE\u901F\u699C",e.setAttribute("aria-label","\u901A\u5173\u7ADE\u901F\u699C"),e.innerHTML=A+"<span>\u7ADE\u901F\u699C</span>",e.onclick=I,e}o("guide").before(L("raceOpen"));var P=o("results").querySelector(".row"),p=document.createElement("div");p.id="raceNote";p.hidden=!0;p.setAttribute("role","status");P.before(p);P.append(L("raceResults"));var w=o("raceName"),g=o("raceList"),m=o("raceState"),k=o("raceInfo"),O="\u901A\u5173\u81EA\u52A8\u4E0A\u699C\uFF0C\u6BCF\u4EBA\u4FDD\u7559\u6700\u5FEB\u6210\u7EE9\u3002\u5E8F\u7AE0\u548C\u6682\u505C\u4E0D\u8BA1\u65F6\u3002";o("raceForm").onsubmit=t=>{t.preventDefault();let e=w.value.trim().normalize("NFKC");if(!S.test(e)){k.textContent="\u8BF7\u8F93\u5165 1\u201312 \u4E2A\u6C49\u5B57\u3001\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u77ED\u6A2A\u7EBF\u6216\u4E0B\u5212\u7EBF\u3002";return}w.value=a.callsign=e,k.textContent=b()?"\u4EE3\u53F7\u5DF2\u4FDD\u5B58\uFF0C\u4E0B\u6B21\u901A\u5173\u540E\u66F4\u65B0\u699C\u5355\u3002":"\u4EE3\u53F7\u4EC5\u672C\u6B21\u6709\u6548\uFF0C\u6D4F\u89C8\u5668\u672A\u5141\u8BB8\u672C\u5730\u5B58\u50A8\u3002"};var i,x=0,B=null,y=!1;async function v(t,e){let s=new AbortController,r=setTimeout(()=>s.abort(),5500);try{let n={signal:s.signal,cache:"no-store",mode:"same-origin",credentials:"omit"};e&&Object.assign(n,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)});let l=await fetch(H+t,n);return l.ok?await l.json():null}catch{return null}finally{clearTimeout(r)}}function T(t){if(g.replaceChildren(),!t?.length){let e=document.createElement("div");e.className="raceBlank",e.innerHTML=A+"<strong></strong><span></span>",e.querySelector("strong").textContent=t?"\u7B49\u5F85\u9996\u4F4D\u901A\u5173\u7684\u98DE\u884C\u5458":"\u6682\u65F6\u65E0\u6CD5\u8FDE\u63A5\u6392\u884C\u699C",e.querySelector("span").textContent=t?"\u51FB\u7834\u4E09\u5904\u8282\u70B9\uFF0C\u6467\u6BC1\u65AD\u73AF\u53F7\uFF0C\u7559\u4E0B\u4F60\u7684\u7EAA\u5F55\u3002":"\u4ECD\u53EF\u6B63\u5E38\u6E38\u620F\uFF0C\u672C\u673A\u6700\u5FEB\u6210\u7EE9\u4F1A\u4FDD\u7559\u3002",g.append(e);return}t.forEach((e,s)=>{let r=document.createElement("div");r.className="raceEntry";let n=document.createElement("b"),l=document.createElement("span"),d=document.createElement("time");if(n.textContent=u(s+1),l.textContent=e.callsign,d.textContent=f(e.ms),e.tag===a.tag){r.classList.add("raceMe");let E=document.createElement("i");E.textContent="\u6211",l.append(E)}r.append(n,l,d),g.append(r)})}async function C(t){if(y)return;if(x&&Date.now()-x<(t?5e3:6e4)){t&&(m.textContent="\u5DF2\u5237\u65B0\uFF0C\u699C\u5355\u7EA6\u6BCF\u5206\u949F\u66F4\u65B0\u4E00\u6B21");return}y=!0,o("raceRefresh").disabled=!0,m.textContent="\u6B63\u5728\u8FDE\u63A5\u6392\u884C\u699C\u2026";let e=await v("");Array.isArray(e?.rows)?(B=e.rows.slice(0,20),x=Date.now(),m.textContent="\u6309\u7528\u65F6\u4ECE\u77ED\u5230\u957F\u6392\u5217\u3000\xB7\u3000\u540C\u5206\u5148\u5230\u4F18\u5148"):m.textContent=B?"\u6682\u65F6\u79BB\u7EBF\uFF0C\u663E\u793A\u4E0A\u6B21\u699C\u5355":"\u6392\u884C\u699C\u6682\u4E0D\u53EF\u7528",T(B),y=!1,o("raceRefresh").disabled=!1}function I(){c.open||(o("raceBest").textContent=f(a.best),w.value=a.callsign,k.textContent=O,c.showModal(),g.scrollTop=0,C(!1))}o("raceRefresh").onclick=()=>C(!0);function h(t,e){t===i&&(p.hidden=!1,p.textContent=e)}async function j(t,e){(!a.best||e.ms<a.best)&&(a.best=e.ms);let r=b();o("raceBest").textContent=f(a.best);let n="\u672C\u6B21 "+f(e.ms)+"\u3000\xB7\u3000";h(t,n+"\u6B63\u5728\u4FDD\u5B58\u2026");let l=await t.ticket,d=l?.ticket&&t.split?await v("/finish",{...e,ticket:l.ticket,callsign:a.callsign}):null;d?.tag?(a.tag=d.tag,a.best=Math.min(a.best,d.ms),b(),x=0,o("raceBest").textContent=f(a.best),h(t,n+(d.improved?"\u5DF2\u66F4\u65B0\u4E2A\u4EBA\u7EAA\u5F55":"\u5DF2\u540C\u6B65\uFF0C\u4E2A\u4EBA\u6700\u5FEB "+f(d.ms))),c.open&&C(!1)):h(t,n+(r?"\u4EC5\u4FDD\u5B58\u81F3\u672C\u673A\uFF0C\u672A\u4E0A\u699C":"\u672A\u80FD\u4FDD\u5B58\uFF0C\u4ECD\u53EF\u7EE7\u7EED\u6E38\u620F"))}document.addEventListener("earth:run",t=>{let{kind:e,...s}=t.detail;if(e==="lost"){p.hidden=!0,i=null;return}if(e==="start"){p.hidden=!0,i={ticket:v("/start",{id:a.id}),pause:0,pausedAt:null};return}if(e==="pause"){i&&i.pausedAt===null&&(i.pausedAt=performance.now());return}if(e==="resume"){i&&i.pausedAt!==null&&(i.pause+=performance.now()-i.pausedAt,i.pausedAt=null);return}let r=i??={ticket:Promise.resolve(null),pause:0};s.pause=Math.round(r.pause),e==="split"&&!r.split?(r.split=!0,r.ticket=r.ticket.then(n=>n?.ticket?v("/split",{...s,ticket:n.ticket}):null)):e==="finish"&&!r.sent&&(r.sent=!0,j(r,s).catch(()=>h(r,"\u6210\u7EE9\u672A\u80FD\u540C\u6B65\uFF0C\u4ECD\u53EF\u7EE7\u7EED\u6E38\u620F")))});})();
