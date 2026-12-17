(()=>{var $=`/* The same DOM panel moves from the launch screen to the result. It has no game-frame loop. */
#starRanks{
 --ice:#96ebff;--gold:#f6cf87;--bracket:#8bd8e8;--line:#a7daee35;
 --font:clamp(12px,min(1.07vw,2.16vh),26px);--mark:clamp(11px,1.45vh,19px);
 position:absolute;right:4.35vw;top:18.9%;height:62.5%;width:26.3vw;
 z-index:4;display:grid;grid-template-rows:14.8% 7.6% minmax(0,1fr) 15%;
 box-sizing:border-box;min-width:0;padding:0 1.25vw;
 color:#eff7ff;font:500 var(--font)/1.2 "Microsoft YaHei UI","PingFang SC",sans-serif;
 letter-spacing:.04em;text-align:left;text-shadow:0 1px 4px #010408,0 0 14px #0008;
 background:linear-gradient(90deg,#06142248,#020b1486 45%,#010a146a 80%,#06162250);
 -webkit-backdrop-filter:blur(.8px);backdrop-filter:blur(.8px);isolation:isolate;
 animation:panelReveal .42s ease-out both
}
@keyframes panelReveal{from{opacity:0;transform:translateX(8px)}to{opacity:1;transform:none}}
#starRanks:before,#starRanks:after{
 content:"";position:absolute;top:0;left:0;width:100%;height:var(--mark);pointer-events:none;
 --ink:linear-gradient(var(--bracket),var(--bracket));background:
 var(--ink) left top/var(--mark) 1.5px no-repeat,var(--ink) left top/1.5px 100% no-repeat,
 var(--ink) right top/var(--mark) 1.5px no-repeat,var(--ink) right top/1.5px 100% no-repeat;
 filter:drop-shadow(0 0 5px #63d6ff55)
}
#starRanks:after{top:auto;bottom:0;transform:scaleY(-1)}
#starRanks .sr-title{display:flex;align-items:center;gap:.75em;border-bottom:1px solid #b4d6e76b}
#starRanks .cup{width:1.93em;height:1.93em;color:var(--gold);flex:none;filter:drop-shadow(0 0 8px #ffb34322)}
#starRanks .sr-title h2{font:650 1.38em/1.19 "Microsoft YaHei UI",sans-serif;margin:0;letter-spacing:.105em;color:#eff9ff}
#starRanks .sr-title small{font:500 .54em/1.2 "Bahnschrift","Segoe UI",sans-serif;display:block;margin-top:.49em;letter-spacing:.405em;color:#c4e4f0}
#starRanks .sr-title b{margin-left:auto;color:var(--gold);font:500 .83em/1.2 Bahnschrift,sans-serif;letter-spacing:.17em}
.sr-cols{display:grid;grid-template-columns:13% minmax(0,1fr) 27.2% 25.5%;gap:2.2%;align-items:center}
.sr-head{color:#cbdfeb;font-size:.745em;letter-spacing:.1em;border-bottom:1px solid var(--line)}
.sr-head span:first-child{text-align:center}
.sr-head span:nth-child(n+3){text-align:right}
#srRows{overflow-y:auto;scrollbar-width:none;touch-action:pan-y;overscroll-behavior:contain;position:relative;outline-offset:2px}
#srRows::-webkit-scrollbar{display:none}
#srRows:focus-visible{outline:1px solid #93d9f8aa}
.sr-item{height:12.5%;position:relative;border-bottom:1px solid #a7daee20;box-sizing:border-box;transition:background .15s}
.sr-item:last-child{border:none}
.sr-item:hover{background:#86cff910}
.sr-rank,.sr-score,.sr-date{font-family:Bahnschrift,'Arial Narrow',sans-serif;font-variant-numeric:tabular-nums;letter-spacing:.035em;font-weight:450}
.sr-rank{position:relative;display:block;text-align:center;font-size:1.025em}
#starRanks .wreath{position:absolute;left:50%;top:48%;transform:translate(-50%,-50%);width:2.52em;height:1.68em;pointer-events:none}
.sr-nick{display:flex;align-items:center;font-size:.955em;gap:.32em;white-space:nowrap;min-width:0}
.sr-nick span,.sr-name b{min-width:0;text-overflow:ellipsis;overflow:hidden;white-space:nowrap}
.sr-nick .sr-auto{font:.87em Bahnschrift,"Microsoft YaHei UI",sans-serif;letter-spacing:0}
.own .sr-nick .sr-auto{font-size:.8em}
.sr-nick em{display:inline-block;flex:none;padding:.08em .27em;border:1px solid #9beaff88;font-size:.68em;border-radius:3px;font-style:normal;color:#a2f4ff;line-height:1.12}
.sr-score,.sr-stage,.sr-date{text-align:right;white-space:nowrap}
.sr-score{font-size:.99em}
.sr-date{color:#b5c9d7;font-size:.73em;letter-spacing:.025em;font-weight:400}
.sr-stage{font-size:.79em;color:#b7cad9;letter-spacing:.055em}
.sr-stage small{display:block;font-size:.8em;letter-spacing:.09em;color:#99b1bd;margin-top:.1em}
.sr-item.incomplete{color:#bdd2de}
.sr-item.incomplete.own,.sr-item.incomplete.own .sr-stage{color:var(--ice)}
.medal1{color:#ffda92}.medal2{color:#eef6ff}.medal3{color:#ecc196}
.medal1 .sr-date{color:#f0cc93}.medal3 .sr-date{color:#dfb896}
.own{color:var(--ice)}
#starRanks[data-view=end] .own,#starRanks .sr-personal{
 background:linear-gradient(90deg,#2cc7ff2e,#44d4ff1d 69%,#70e0ff0e);
 box-shadow:inset 0 1px 0 #8ee4ff54,inset 0 -1px 0 #8ee4ff29
}
#starRanks[data-view=end] .own:before,#starRanks .sr-personal:before{content:"";position:absolute;width:3px;left:0;top:15%;bottom:15%;background:#8cecff;box-shadow:0 0 12px #5bdfff99}
#starRanks[data-view=end] .own .sr-date{color:#abeafa}
#srBottom{display:flex;align-items:center;border-top:1px solid #b1e4fc66}
#starRanks .sr-personal{position:relative;height:73%;width:100%;display:grid;grid-template-columns:13% minmax(0,1fr) 35% 10%;padding:0;gap:2.2%;font:inherit;color:#dcfaff;text-align:left;border:none;cursor:pointer}
#starRanks .sr-personal:hover{color:#fff;box-shadow:inset 0 0 12px #73dfff33}
#starRanks .sr-personal svg{display:block;width:1em;height:1em;justify-self:center;color:#a6e1f5}
.sr-name{display:flex;flex-direction:column;gap:.21em}
.sr-name b{font-weight:550;font-size:1em}
.sr-name small{font-size:.67em;color:#aed1df;letter-spacing:.12em}
.sr-personal .sr-score{font-size:1.14em;letter-spacing:.06em}
.sr-summary{display:flex;justify-content:space-between;width:100%;align-items:center;gap:6px;font-size:.89em}
.sr-summary strong{color:var(--gold);letter-spacing:.09em;font-weight:500}
.sr-summary span{font-size:.93em}
#results{backdrop-filter:none;-webkit-backdrop-filter:none;background:
 linear-gradient(90deg,#00000005 15%,#02071140 31%,#020816a8 46%,#00061078 61%,#02081212 77%),
 linear-gradient(0deg,#01071178,transparent 44%,transparent 90%,#02040c45);overflow:hidden}
#results:has(#starRanks) #report,#results:has(#starRanks) #outcome,#results:has(#starRanks) .oldTimer{display:none}
#results .resultBrand{position:absolute;top:4.45vh;left:3.4vw;font-size:clamp(15px,1.15vw,30px);gap:.8em;color:white;letter-spacing:.16em}
#results .resultBrand svg{width:2.52em;height:2.52em}
#results #reviewResult{position:absolute;left:49.45%;top:47.7%;transform:translate(-50%,-50%);width:32.5vw;max-width:none;margin:0;text-align:center;color:#f1f8ff;font:500 clamp(13px,min(1.1vw,2.3vh),27px)/1.4 "Microsoft YaHei UI",sans-serif;letter-spacing:.095em;text-shadow:0 2px 12px #000a}
.result-hero{display:flex;flex-direction:column;align-items:center}
.victory-badge{width:10.5vw;height:auto;display:block;filter:drop-shadow(0 0 10px #b1e8ff33)}
#rankMission{width:92%;display:flex;align-items:center;justify-content:center;gap:1.17em;margin:1.15vh 0 1.2vh;color:#e5f7ff;font:500 .97em/1.45 Bahnschrift,sans-serif;letter-spacing:.42em;text-indent:.42em;white-space:nowrap}
#rankMission:before,#rankMission:after{content:'';flex:1;height:1px;background:linear-gradient(90deg,transparent,#e7bf74)}
#rankMission:after{transform:rotate(180deg)}
#heroTitle{font:900 min(4.55vw,9.1vh)/1.24 'Microsoft YaHei UI',sans-serif;letter-spacing:.085em;text-indent:.085em;transform:skewX(-11deg);white-space:nowrap;background:linear-gradient(#fff 20%,#d9edf8 71%,#a5c8e4);background-clip:text;-webkit-background-clip:text;color:transparent;text-shadow:none;-webkit-text-stroke:.024em #e4f1f9}
#heroTime{width:83%;color:#f6fbff;filter:drop-shadow(0 3px 10px #0006);margin-top:3.3vh}
#heroTime svg{width:100%;display:block;height:auto}
#heroDelta{color:#ffda8d;font-size:1.06em;margin:2.65vh 0 0;letter-spacing:.12em;font-variant-numeric:tabular-nums;white-space:nowrap}
#heroDelta:before{display:inline-block;content:'';width:.55em;height:.55em;border:1px solid #ffe2a4;transform:rotate(45deg);margin-right:.8em;background:#ffcf73;box-shadow:inset 0 0 0 2px #372c18,0 0 10px #ffcf732f;vertical-align:.08em}
#reviewResult .numbers{display:grid;grid-template-columns:repeat(3,1fr);width:100%;margin:4.2vh 0 4.4vh;gap:0;padding:2.9vh 0 0;border-bottom:none;border-top:1px solid #e8f6ff57;font-size:.94em;color:#e1ecf6;letter-spacing:.115em}
#reviewResult .numbers div+div+div{border-left:1px solid #c8e5ef59}
#reviewResult .numbers b{display:block;font:500 2.12em/1 Bahnschrift,sans-serif;letter-spacing:.06em;margin-top:.4em;color:#fbfdff}
#reviewResult .row{gap:2.25vw;align-items:center;justify-content:center}
#reviewResult button{font:inherit;font-size:1.07em;letter-spacing:.16em;padding:0;white-space:nowrap}
#reviewResult #again{display:flex;align-items:center;gap:1.28em;height:3.06em;background:linear-gradient(110deg,#fcfeff,#baeeff);color:#091925;clip-path:polygon(.62em 0,100% 0,100% calc(100% - .62em),calc(100% - .62em) 100%,0 100%,0 .62em);font-weight:700;padding:0 1.7em}
#reviewResult #again:after{content:'\u27F6';font-size:1.26em;line-height:1;font-family:Arial,sans-serif}
#reviewResult #again:hover{background:#8eeaff}
#pilotName{position:fixed;inset:0;margin:auto;width:min(410px,85vw);padding:clamp(18px,3vh,32px);border:1px solid #91d7f54a;border-top:2px solid #a1e4ff;background:radial-gradient(ellipse at top left,#143046cf,#04131ff2 75%);color:#f2faff;font:14px/1.55 'Microsoft YaHei UI',sans-serif;text-align:left;letter-spacing:.04em;z-index:70}
#pilotName::backdrop{background:#000918ba;backdrop-filter:blur(6px)}
#pilotName small{color:#e2bc80;letter-spacing:.18em;font:12px Bahnschrift,sans-serif}
#pilotName h2{font-size:25px;font-weight:600;letter-spacing:.13em;margin:6px 0}
#pilotName p{font-size:13px;color:#b7cddb;margin:8px 0}
#pilotName input{background:#07121ed1;border:1px solid #7fa2bb86;color:white;font:16px 'Microsoft YaHei UI';height:42px;width:100%;margin-top:6px;padding:0 12px;user-select:text;outline-color:#8ee3ff}
#pilotName #validMsg{font-size:12px;color:#97b6c8}
#pilotName form>div{display:flex;align-items:center;justify-content:flex-end;gap:24px;margin-top:18px}
#pilotName button{font:inherit;min-height:38px;letter-spacing:.05em}
#pilotName #saveName{color:#082132;background:#cef3ff;font-weight:600;padding:0 18px}
@media(max-aspect-ratio:8/5){
 #starRanks{right:2.8%;width:29.4%;top:21%;height:58%;padding:0 1vw}
 #menu.lobby .wordmark,#menu.lobby .story,#menu.lobby .start,#results #reviewResult{left:46%}
 #results #reviewResult{width:36.4vw}
}
@media(max-width:1080px),(max-height:550px){
 #starRanks{--font:clamp(11px,1.37vw,15px);top:18%;right:3%;width:29vw;height:65%;padding:0 1.25vw;grid-template-rows:16% 8% minmax(0,1fr) 17%}
 .sr-head span:last-child{display:none}
 .sr-date{display:block;grid-area:2/2;font-size:.77em;align-self:start;justify-self:start;margin-top:1px}
 .sr-item .sr-nick{grid-area:1/2;align-self:end;font-size:1em}
 .sr-item .sr-rank{grid-area:1/1/3/2}
 .sr-item .sr-score,.sr-item .sr-stage{grid-area:1/3/3/4}
 .sr-cols{grid-template-columns:18% minmax(0,1fr) 36%}
 .sr-item{height:20%;grid-template-rows:52% 48%;row-gap:0}
 #starRanks .sr-title h2{font-size:1.2em}
 #starRanks .sr-personal{grid-template-columns:15% minmax(0,1fr) 36% 11%}
 .sr-item .sr-score{font-size:1.05em}
 #results #reviewResult{font-size:clamp(11px,1.42vw,15px);width:35.4%;left:46%}
 #reviewResult .numbers{font-size:.95em}
 #reviewResult .numbers b{font-size:1.73em}
 #reviewResult #again{padding:0 1em;height:2.64em;gap:.75em}
 .touch #menu .title,.touch #menu .start,.touch #menu .mobile{max-width:66vw}
 .touch #menu .title,.touch #menu .start{left:37.2%}
 .touch #menu .start{width:61vw}
 .touch #menu h1{font-size:clamp(28px,min(9.8vh,5.4vw),64px)}
}
@media(max-width:750px){#starRanks{width:32vw;right:1.8%;padding:0 1vw}#results #reviewResult{left:43.9%;width:39%}.sr-summary{font-size:.82em}.sr-item .sr-score{font-size:.94em}#starRanks .sr-title small{display:none}}
@media(orientation:portrait){#menu #starRanks{display:none}}
@media(prefers-reduced-motion:reduce){#starRanks{animation:none}}
#pilotName{max-height:94vh;max-height:94dvh;overflow:auto;touch-action:pan-y}
#linkPrompt:not([hidden]){display:flex;align-items:center;gap:7px;font-size:12px;color:#ffda8d;margin-top:10px}
#pilotName #linkOld{width:15px;height:15px;margin:0;accent-color:#96ebff}
.sr-empty{display:flex;height:100%;flex-direction:column;gap:.75em;align-items:center;justify-content:center;color:#cde8f3}
.sr-empty span{font-size:.82em;color:#96b5c6}
.sr-date.sr-import{font-size:.64em;letter-spacing:0}
.sr-personal .sr-note{font-size:.86em;letter-spacing:0}
#srRows{scrollbar-width:thin;scrollbar-color:#99deff50 transparent}
#srRows::-webkit-scrollbar{display:block;width:3px}
#srRows::-webkit-scrollbar-thumb{background:#99deff50}
@media(max-height:440px){
 #pilotName{padding:12px 20px}
 #pilotName h2{font-size:19px}
 #pilotName form>div{margin-top:8px}
 #pilotName small{display:none}
}
`;var J="earth.guard.record.v2",fe="/api/ranks",pe=e=>typeof e=="string"&&/^[0-9a-f]{32}$/.test(e),O=/^[\p{Script=Han}a-zA-Z0-9_-]{1,12}$/u,C=e=>Number.isSafeInteger(e)&&e>=2e4&&e<=72e5,K=e=>Array.from(e,t=>t.toString(16).padStart(2,"0")).join("");function X(e){try{let t=JSON.parse(localStorage.getItem(e));if(t&&typeof t=="object"&&!Array.isArray(t))return t}catch{}return{}}var v=X("earth.guard.record.v1"),f=X(J),T=f.id=[f.id,v.id].find(pe)||K(crypto.getRandomValues(new Uint8Array(16))),Q="\u98DE\u884C\u5458-"+T.slice(0,5).toUpperCase(),de=v.callsign===Q?"":v.callsign,r={name:[f.name,de].find(e=>typeof e=="string"&&O.test(e))||"",generated:Q,get listed(){return!!p},get alias(){return this.name||Q},get best(){let e=[v.best,f.ms,p?.ms].filter(C);return e.length?Math.min(...e):null},get progress(){return Math.max(f.progress||0,p?.progress||0)},get linkable(){return C(v.best)&&!f.linked&&(!p?.ms||v.best<p.ms)?v.best:null},temporary:!1};function L(){try{localStorage.setItem(J,JSON.stringify(f)),r.temporary=!1}catch{r.temporary=!0}}L();var i={rows:[],status:"loading",tag:f.tag||v.tag,recap:null},p=null,g=null,V=0,E=!1,A=0;function Z(e){return e>=40?"\u8230\u4F53\u635F\u4F24 "+(e-40)+"%":e>=30?"\u7834\u76FE "+(e-30)+"/3":e>=20?"\u8230\u961F\u7A81\u8FDB":e?"\u62E6\u622A\u5148\u9063":""}async function y(e,t,n=!1){let s=new AbortController,o=setTimeout(()=>s.abort(),5500);try{let h={keepalive:n,signal:s.signal,cache:"no-store",mode:"same-origin",credentials:"omit"};t&&Object.assign(h,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});let m=await fetch(fe+e,h);return m.ok?await m.json():null}catch{return null}finally{clearTimeout(o)}}var j=(e,t)=>(e.ms||1/0)-(t.ms||1/0)||t.progress-e.progress||e.at-t.at||(e.tag<t.tag?-1:e.tag>t.tag?1:0);function S(e){e?.tag&&(p&&j(p,e)<0||(p=e,i.tag=f.tag=e.tag,e.linked&&(f.linked=!0),C(e.ms)&&(!C(f.ms)||e.ms<f.ms)&&(f.ms=e.ms),e.progress>0&&(f.progress=Math.max(e.progress,f.progress||0)),L()))}function D(){!p||i.status==="loading"||!V||(i.rows=[...i.rows.filter(e=>e.tag!==p.tag),p].sort(j).slice(0,30))}async function B(e){if(E||Date.now()-V<6e4)return;E=!0;let t=A,n=await y("");if(Array.isArray(n?.rows)){V=Date.now(),i.rows=n.rows.slice(0,30),i.status="ready";let s=i.rows.find(o=>o.tag===i.tag);if(s&&(!p||j(s,p)<0)&&S(s),!p&&!s&&(v.tag||v.best||f.ms||f.progress||f.name)&&t===A){let o=await y("/profile",{id:T});t===A&&S(o?.row)}D()}else i.status="offline";E=!1,e()}async function _(e){if(!i.tag&&crypto.subtle){let t=await crypto.subtle.digest("SHA-256",new TextEncoder().encode("earth-guard:"+T));i.tag=f.tag=K(new Uint8Array(t)).slice(0,12),L()}await B(e)}async function W(e,t,n){let s=t?r.linkable:null,o=r.alias!==e||p?.callsign!==e;r.name=f.name=e,L();let h=++A;if(n(),!s&&(!o||!(p||f.ms||f.progress||v.tag)))return;let m=await y("/profile",{id:T,callsign:e,...s?{importMs:s}:{}});h===A&&(m?.row?(S(m.row),D()):m||(i.status="offline"),n())}async function me(e,t,n,s){let o=t.phase===3?140-t.hull:t.phase===2?30+t.nodes:t.phase===1?20:10,h={ms:t.ms,won:t.won,stage:Z(o),previous:r.best,before:i.rows.findIndex(a=>a.tag===i.tag),state:"saving"};n||(i.recap=h),t.won&&C(t.ms)&&(!r.best||t.ms<r.best)&&(f.ms=t.ms),t.won||(f.progress=Math.max(r.progress,o)),L();let m;if(t.won){let a=await e.split;a?.ticket&&(m=await y("/finish",{...t,ticket:a.ticket,callsign:r.alias},!0))}else if(p&&(p.ms||p.progress>=o))m=p;else{let a=await e.start;a?.ticket&&(m=(await y("/progress",{...t,ticket:a.ticket,callsign:r.alias},!0))?.row)}m?.tag?(S(m),D(),h.state="saved"):h.state="local",!n&&i.recap===h&&(s(),B(s))}function ee(e){document.addEventListener("earth:run",({detail:{kind:t,...n}})=>{if(t==="start"){i.recap=null,g={start:y("/start",{id:T,callsign:r.alias,join:!p}),pause:0,pausedAt:null};return}if(g){if(t==="pause"){g.pausedAt===null&&(g.pausedAt=performance.now());return}if(t==="resume"){g.pausedAt!==null&&(g.pause+=performance.now()-g.pausedAt,g.pausedAt=null);return}n.pause=Math.round(g.pause),t==="split"&&!g.split?g.split=g.start.then(s=>s?.ticket?y("/split",{...n,ticket:s.ticket}):null):["finish","lost","leave"].includes(t)&&(me(g,n,t==="leave",e).catch(()=>{}),g=null)}})}var ne=document.createElement("style");ne.textContent=$;document.head.append(ne);var l=e=>document.getElementById(e),z=l("menu"),H=l("results"),x=(e,t=2)=>String(e).padStart(t,"0"),M=e=>e!=null?x(Math.floor(e/6e4))+":"+x(Math.floor(e/1e3)%60)+"."+x(e%1e3,3):"\u2014",ge=e=>{if(!e)return"\u2014";let t=new Date(e);return x(t.getMonth()+1)+"/"+x(t.getDate())+" "+x(t.getHours())+":"+x(t.getMinutes())},re=e=>(Math.abs(e)/1e3).toFixed(3),he='<svg class="cup" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 5h16v9a8 8 0 1 1-16 0ZM10 8H3v2a8 8 0 0 0 8 8M26 8h7v2a8 8 0 0 1-8 8M18 22v8m-6 0h12"/></svg>',ue='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="m3 21 1-5L17.6 2.4l4 4L8 20Zm11-15 4 4M5 16l3 3"/></svg>',te='<g transform="translate(-1 0) scale(.84 1)"><path d="M18 27C9 24 5 14 8 5" stroke="currentColor" fill="none" stroke-width="1.1"/><path d="M8 9Q5 5 10 2Q11 6 8 9M7 13Q2 10 4 6Q7 8 7 13M8 17Q3 16 2 11Q6 12 8 17M10 21Q4 21 3 17Q7 17 10 21M13 24Q8 26 6 22Q10 21 13 24M17 27Q12 30 10 27Q13 25 17 27M8 13Q8 9 12 8Q12 12 8 13M9 18Q8 13 13 13Q12 17 9 18M12 22Q10 18 13 17Q15 20 12 22M15 25Q13 21 16 20Q18 23 15 25"/></g>',be='<svg class="wreath" viewBox="0 0 48 32" fill="currentColor">'+te+'<g transform="translate(48) scale(-1 1)">'+te+"</g></svg>",se='<path fill="url(#winMetal)" d="M0 3l75 14 14 17-66-14L8 13l48 8L10 11zm26 21 52 11 8 6-40-7zm28 15 30 5-10 4Z"/>',ve='<svg viewBox="0 0 200 65" class="victory-badge"><defs><linearGradient id="winMetal" x1="0" y1="0" x2="0.25" y2="1"><stop stop-color="#849bab"/><stop offset=".3" stop-color="#fff"/><stop offset=".52" stop-color="#bcd8eb"/><stop offset=".55" stop-color="#6f8fa5"/><stop offset=".87" stop-color="#ecf8ff"/></linearGradient></defs>'+se+'<g transform="translate(200) scale(-1 1)">'+se+'</g><path d="M100 0l7 23 20 4-19 9-8 28-8-28-19-9 20-4Z" fill="url(#winMetal)"/><path d="M100 7v47l-4-19-11-6 11-2Z" fill="#fcffff"/><path d="M100 19v18l5-8Z" fill="#1d3749"/></svg>',ae=["M7 0h28l7 7v48l-7 7H7l-7-7V7ZM10 9v44h22V9Z","M6 9 21 0h9v62H20V13L6 20Z","M0 7 7 0h28l7 7v19l-7 8-25 8v11h32v9H0V42l7-8 25-8V9H10v8H0Z","M0 0h35l7 7v19l-5 5 5 5v19l-7 7H0v-9h32V36H12v-9h20V9H0Z","M24 0h11v39h7v9h-7v14H25V48H0v-9ZM10 39h15V14Z","M0 0h41v9H10v16h25l7 7v23l-7 7H0v-9h32V34H0Z","M7 0h34v9H10v16h25l7 7v23l-7 7H7l-7-7V7ZM10 34v19h22V34Z","M0 0h42v9L20 62H9L31 9H0Z","M7 0h28l7 7v19l-5 5 5 5v19l-7 7H7l-7-7V36l5-5-5-5V7ZM10 9v17h22V9ZM10 36v17h22V36Z","M7 0h28l7 7v48l-7 7H1v-9h31V37H7l-7-7V7ZM10 9v19h22V9Z"];function we(e){let t=0,n="";for(let s of M(e)){let o=s===":"?"M0 13h10v10H0ZM0 40h10v10H0Z":s==="."?"M0 52h10v10H0Z":ae[Number(s)];n+='<path transform="translate('+t+' 0)" d="'+o+'"/>',t+=o===ae[Number(s)]?52:20}return'<svg fill="currentColor" fill-rule="evenodd" viewBox="0 0 '+(t-10)+' 62" aria-label="'+M(e)+'">'+n+"</svg>"}var k=document.createElement("aside");k.id="starRanks";k.setAttribute("aria-label","\u5168\u7403\u7ADE\u901F\u699C");k.innerHTML=`
 <div class="sr-title">${he}<div><h2>\u5168\u7403\u7ADE\u901F\u699C</h2><small>GLOBAL RANKING</small></div><b>TOP 30</b></div>
 <div class="sr-cols sr-head"><span>\u6392\u540D</span><span>\u98DE\u884C\u5458</span><span>\u6700\u9AD8\u6210\u7EE9</span><span>\u8FBE\u6210\u65F6\u95F4</span></div>
 <div id="srRows" tabindex="0" aria-label="\u6309\u7528\u65F6\u6392\u5E8F\uFF0C\u672A\u901A\u5173\u6309\u8FDB\u5EA6\u6392\u5E8F"></div>
 <div id="srBottom"></div>`;var U=H.querySelector("section");U.id="reviewResult";var oe=document.querySelector("#menu .logo").cloneNode(!0);oe.classList.add("resultBrand");H.prepend(oe);var Y=document.createElement("div");Y.className="result-hero";Y.innerHTML=ve+'<div id="rankMission"></div><div id="heroTitle"></div><div id="heroTime"></div><div id="heroDelta"></div>';U.prepend(Y);var xe=U.querySelector(".numbers");xe.firstElementChild.classList.add("oldTimer");l("safe").parentElement.firstChild.textContent="\u6606\u4ED1\u53F7\u4F59\u76FE";var w=document.createElement("dialog");w.id="pilotName";w.innerHTML=`<form><small>EARTH GUARD\u3000 /\u3000 PILOT ID</small><h2>\u4F60\u7684\u98DE\u884C\u4EE3\u53F7</h2><p id="pilotHint"></p>
<label for="callsign">\u6635\u79F0</label><input id="callsign" name="callsign" autocomplete="off" autofocus maxlength="12" placeholder="\u7559\u7A7A\u4F7F\u7528\u968F\u673A\u4EE3\u53F7">
<label id="linkPrompt" hidden><input id="linkOld" type="checkbox"><span></span></label>
<p id="validMsg" role="status">\u53EF\u4EE5\u91CD\u540D\uFF0C\u4EE5\u540E\u4E5F\u80FD\u4FEE\u6539\u3002</p><div><button type="button" id="cancelName">\u8FD4\u56DE</button><button type="submit" id="saveName">\u4FDD\u5B58</button></div></form>`;document.body.append(w);var P=null;function q(e){w.open||(P=e,l("pilotHint").textContent=r.temporary?"\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u5141\u8BB8\u4FDD\u5B58\u6635\u79F0\u3002":"\u6635\u79F0\u5C06\u516C\u5F00\u663E\u793A\uFF0C\u5E76\u8BB0\u5728\u8FD9\u53F0\u8BBE\u5907\u7684\u6D4F\u89C8\u5668\u91CC\u3002",l("callsign").value=r.name,l("linkPrompt").hidden=!r.linkable,l("linkOld").checked=!!r.linkable,l("linkPrompt").querySelector("span").textContent="\u5173\u8054\u672C\u673A\u65E7\u6210\u7EE9 "+M(r.linkable)+"\uFF0C\u6309\u8865\u5F55\u65F6\u95F4\u663E\u793A",l("validMsg").textContent="\u53EF\u4EE5\u91CD\u540D\uFF0C\u4EE5\u540E\u4E5F\u80FD\u4FEE\u6539\u3002",l("saveName").textContent=e?"\u4FDD\u5B58\u5E76\u51FA\u51FB":"\u4FDD\u5B58\u6635\u79F0",w.showModal(),l("callsign").focus(),l("callsign").select())}w.querySelector("form").onsubmit=e=>{e.preventDefault();let t=l("callsign").value.trim().normalize("NFKC")||r.generated;if(!O.test(t)){l("validMsg").textContent="\u8BF7\u8F93\u5165 1 \u81F3 12 \u4E2A\u6C49\u5B57\u3001\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u77ED\u6A2A\u7EBF\u6216\u4E0B\u5212\u7EBF\u3002";return}let n=P;P=null,W(t,l("linkOld").checked,R).catch(()=>{}),w.close(),n&&n.click()};l("cancelName").onclick=()=>w.close();for(let e of["launch","jump","again"])l(e).addEventListener("click",t=>{!r.name&&w.showModal&&(t.stopImmediatePropagation(),t.preventDefault(),q(l(e)))},!0);window.addEventListener("keydown",e=>{!r.name&&w.showModal&&!z.hidden&&!w.open&&e.target===document.body&&e.code==="Enter"&&!l("launch").disabled&&(e.preventDefault(),e.stopImmediatePropagation(),q(l("launch")))},!0);var d=(e,t,n,s="")=>{let o=document.createElement(t);return o.className=s,o.textContent=n,e.append(o),o};function ie(){let e=i.recap,t=!!e,n=i.rows,s=n.findIndex(a=>a.tag===i.tag),o=l("srRows"),h=l("srBottom");o.replaceChildren(),h.replaceChildren(),k.dataset.view=t?"end":"home";let m=i.status==="offline";if(k.querySelector(".sr-title small").textContent=m?"\u6682\u65F6\u79BB\u7EBF":"GLOBAL RANKING",!n.length){let a=d(o,"div","","sr-empty");d(a,"strong",m?"\u6682\u65F6\u65E0\u6CD5\u8FDE\u63A5\u6392\u884C\u699C":i.status==="loading"?"\u6B63\u5728\u8BFB\u53D6\u6392\u884C\u699C\u2026":"\u7B49\u5F85\u9996\u4F4D\u98DE\u884C\u5458\u53C2\u6218"),i.status!=="loading"&&d(a,"span",m?"\u4ECD\u53EF\u6B63\u5E38\u6E38\u620F":"\u672A\u901A\u5173\u4E5F\u4F1A\u8BB0\u5F55\u6700\u8FDC\u8FDB\u5EA6")}for(let[a,b]of n.entries()){let c={...b,mine:a===s,name:b.callsign,time:b.at,stage:Z(b.progress)},u=d(o,"div","","sr-cols sr-item"+(c.mine?" own":"")+(c.ms?"":" incomplete")),I=d(u,"span",x(a+1),"sr-rank");a<3&&c.ms&&(I.insertAdjacentHTML("afterbegin",be),u.classList.add("medal"+(a+1)));let G=d(u,"div","","sr-nick"),F=d(G,"span",c.name);F.title=c.name,/^飞行员-[A-F0-9]{5}$/.test(c.name)&&F.classList.add("sr-auto"),c.mine&&d(G,"em","\u6211");let le=d(u,"span",c.ms?M(c.ms):c.stage,c.ms?"sr-score":"sr-stage");c.ms||d(le,"small","\u672A\u901A\u5173");let N=d(u,"time",ge(c.time),"sr-date");c.time&&(N.title=new Date(c.time).toLocaleString("zh-CN")),c.source==="import"&&(N.title="\u8865\u5F55\u65F6\u95F4 "+N.title,N.prepend("\u8865\u5F55 "),N.classList.add("sr-import")),c.ms||(u.title="\u672A\u901A\u5173 \xB7 "+c.stage)}if(t){let a=d(h,"div","","sr-summary"),b=e.before,c=e.state==="saving"?"\u6B63\u5728\u540C\u6B65\u2026":e.state==="local"?r.temporary?"\u540C\u6B65\u5931\u8D25":"\u4EC5\u5B58\u672C\u673A":s<0?m?"\u5DF2\u540C\u6B65":"\u672A\u5165\u524D 30":b>s?"\u25B2 \u4E0A\u5347 "+(b-s)+" \u540D":"\u5168\u7403\u7B2C "+(s+1)+" \u540D";d(a,"strong",c);let u=s>0&&n[s-1].ms;d(a,"span",e.won?u?"\u8DDD\u7B2C "+s+" \u540D "+re(n[s].ms-u)+" \u79D2":"\u4E2A\u4EBA\u6700\u4F73 "+M(r.best):"\u672C\u6B21\u672A\u901A\u5173")}else{let a=d(h,"button","","sr-cols sr-personal");a.type="button",a.setAttribute("aria-label","\u7F16\u8F91\u6635\u79F0"),a.onclick=()=>q(null),d(a,"span",s>=0?x(s+1):r.listed&&n.length===30?"30+":"\u2014","sr-rank");let b=d(a,"span","","sr-name"),c=r.best||null,u=Z(r.progress);d(b,"b",r.name||n[s]?.callsign||"\u8BBE\u7F6E\u6635\u79F0"),d(b,"small",r.linkable?"\u5173\u8054\u65E7\u6210\u7EE9":r.temporary?"\u4EC5\u672C\u6B21\u6709\u6548":c?"\u4E2A\u4EBA\u6700\u4F73\u7EAA\u5F55":u?"\u6700\u8FDC\u8FDB\u5EA6":"\u53EF\u4EE5\u91CD\u540D");let I=d(a,"span",c?M(c):u||"\u5F85\u51FA\u51FB","sr-score");c||I.classList.add("sr-note"),I.insertAdjacentHTML("afterend",ue)}o.scrollTop=0,s>=0&&requestAnimationFrame(()=>{let a=o.children[s];a&&a.offsetTop+a.offsetHeight>o.clientHeight+1&&(o.scrollTop=a.offsetTop-o.clientHeight*.5)})}function ke(){let e=i.recap;l("rankMission").textContent=e.won?"MISSION COMPLETE":"MISSION REPORT",l("heroTitle").textContent=e.won?"\u5730\u7403\u5B88\u4F4F\u4E86":l("outcome").textContent||"\u4EFB\u52A1\u4E2D\u6B62",l("heroTime").innerHTML=we(e.ms);let t=e.previous;l("heroDelta").textContent=e.won?t?e.ms<t?"\u5237\u65B0\u4E2A\u4EBA\u7EAA\u5F55\u3000\u3000\u5FEB\u4E86 "+re(t-e.ms)+" \u79D2":"\u4E2A\u4EBA\u6700\u4F73\u3000\u3000"+M(t):"\u9996\u6B21\u901A\u5173":"\u672A\u901A\u5173\u3000\xB7\u3000"+e.stage,k.parentElement!==H&&H.append(k),ie()}function R(){!H.hidden&&i.recap?ke():z.hidden||(i.recap=null,k.parentElement!==z&&z.append(k),ie())}var ye=new MutationObserver(()=>{R(),z.hidden||B(R)});for(let e of[z,H])ye.observe(e,{attributeFilter:["hidden"]});ee(R);R();_(R).catch(()=>{i.status="offline",R()});})();
