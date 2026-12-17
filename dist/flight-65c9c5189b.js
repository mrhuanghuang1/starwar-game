(()=>{var ln=s=>document.getElementById(s),Or=window.maps,Se=document.documentElement.classList.contains("touch");if(Se){let s=ln("prologue").dataset;s.phone&&(s.src=s.phone,s.size=s.phoneSize);for(let t of Object.values(Or))t.small&&(t.url=t.small,t.size=t.smallSize),delete t.hd}var lp={canopy:"\u5EA7\u8231",day:"\u5730\u7403",clouds:"\u4E91\u5C42",night:"\u57CE\u5E02\u706F\u5149",stars:"\u661F\u7A7A",moon:"\u6708\u7403",film:"\u5E8F\u7AE0"},us=Object.fromEntries(Object.entries(Or).map(([s,t])=>[s,{size:t.size,bytes:0}]));us.film={size:Number(ln("prologue").dataset.size),bytes:0};var Ia=Object.values(us),eu=Ia.reduce((s,t)=>s+t.size,0),Yl=!/^(data|blob):/.test(Or.day.url),Da=0,Zl=!1,Jl=!1,Nr=!1,jl=performance.now(),ks=0,La="",Ql=!1,iu=s=>(s/1e6).toFixed(1),Fr=(s,t)=>{let e=ln(s);e.textContent!==t&&(e.textContent=t)};function Ua(){Jl=!1;let s=0,t=0,e=0;for(let o of Ia)s+=o.bytes,t+=o.done?1:0,e+=o.done?o.size:o.bytes;let i=Nr?100:Math.min(99,Math.floor(80*e/eu+7*t/Ia.length+12*Da));ks=Math.max(ks,i);let n=performance.now()-jl>4e3,r=Zl?Da===1?"\u6B63\u5728\u8F7D\u5165\u5E8F\u7AE0":"\u6B63\u5728\u9884\u70ED\u753B\u9762":"\u6B63\u5728\u88C5\u8F7D\u8230\u961F",a=n?"\u7F51\u7EDC\u8F83\u6162\uFF0C\u6B63\u5728\u7B49\u5F85\u6570\u636E":Zl?Da===1?"\u53EF\u8DF3\u8FC7\u5E8F\u7AE0\uFF0C\u76F4\u63A5\u8DC3\u8FC1":"\u51C6\u5907\u6218\u573A\u548C\u5149\u5F71":Yl?"\u4E0B\u8F7D\u573A\u666F\u4E0E\u5E8F\u7AE0":"\u8BFB\u53D6\u672C\u5730\u8D44\u6E90";La&&(a=La),Nr&&(r="\u51C6\u5907\u5C31\u7EEA",a="\u8230\u961F\u5DF2\u5C31\u4F4D"),Fr("loadStage",r),Fr("loadHint",a),Fr("loadPct",ks+"%"),Fr("loadData",Yl&&!Ql?iu(s)+" / "+iu(eu)+" MB":t+" / "+Ia.length+" \u9879"),ln("loadFill").style.transform="scaleX("+ks/100+")",ln("loadTrack").setAttribute("aria-valuenow",ks),ln("loadTrack").setAttribute("aria-valuetext",r+" "+ks+"%")}function Fa(){jl=performance.now(),!Nr&&!Jl&&(Jl=!0,requestAnimationFrame(Ua))}var cp=setInterval(()=>{!Nr&&performance.now()-jl>4e3&&Ua()},1200);function nu(s,t){let e=us[s];e.bytes=Math.min(e.size,Math.max(e.bytes,t)),Fa()}function Kl(s,t=!1){let e=us[s];e.done=!0,e.fallback=t,t||(e.bytes=e.size),Ql||=t,La="",Fa()}async function su(s,t,e,i=!1){let n=new AbortController,r,a=()=>{clearTimeout(r),r=setTimeout(()=>n.abort(),e?9e3:14e3)};try{a();let o=await fetch(s,{signal:n.signal,cache:i?"reload":"default",priority:e&&e!=="film"?"high":"low"});if(!o.ok||/text\/html/.test(o.headers.get("content-type")||""))throw Error("asset "+o.status);let l=[],c=0;if(o.body?.getReader){let d=o.body.getReader();for(;;){let u=await d.read();if(u.done)break;l.push(u.value),c+=u.value.byteLength,a(),e&&nu(e,c)}}else{let d=await o.arrayBuffer();l.push(d),c=d.byteLength,e&&nu(e,c)}if(!c||c!==t)throw Error("incomplete asset");return new Blob(l,{type:e==="film"?"video/mp4":s.endsWith(".webp")?"image/webp":"image/jpeg"})}finally{clearTimeout(r)}}async function ru(s,t){for(let e=0;e<2;e++)try{return await t(e===1)}catch{if(e>0)break;La="\u6B63\u5728\u91CD\u8BD5"+lp[s]+(s==="film"?"":"\u8D34\u56FE"),Fa(),await new Promise(i=>setTimeout(i,280))}}function $l(s){return new Promise((t,e)=>{let i=new Image,n=setTimeout(()=>r(!1),8e3);function r(a){clearTimeout(n),i.onload=i.onerror=null,a&&i.naturalWidth?t(i):e(Error("invalid image"))}i.decoding="async",i.onerror=()=>r(!1),i.onload=()=>r(!0),i.src=s})}async function au(s,t,e,i){if(/^(data|blob):/.test(s))return $l(s);let n=URL.createObjectURL(await su(s,t,e,i));try{return await $l(n)}finally{URL.revokeObjectURL(n)}}async function ou(s,t,e){let i;if(e>=(s==="canopy"?1672:Se?2048:4096)&&(i=await ru(s,n=>au(t.url,t.size,s,n))),i)Kl(s);else{try{if(!t.fallback)throw Error("No fallback");i=await $l(t.fallback)}catch{i=document.createElement("canvas"),i.width=4,i.height=2;let n=i.getContext("2d");n.fillStyle=s==="day"?"#143753":s==="moon"?"#89929b":"#000",n.fillRect(0,0,4,2)}Kl(s,!0)}return t.url.startsWith("blob:")&&URL.revokeObjectURL(t.url),i}async function lu(s){if(/^(data|blob):/.test(s))return s;let t=await ru("film",e=>su(s,us.film.size,"film",e));return t?URL.createObjectURL(t):null}function tc(s){Kl("film",!s)}function Na(s){Zl=!0,Da=s,Fa()}function cu(){if(Nr=!0,clearInterval(cp),Ua(),ln("loading").hidden=!0,ln("launch").hidden=!1,ln("launch").disabled=!1,Ql){let s=[];us.film.fallback&&s.push("\u5E8F\u7AE0\u5DF2\u5207\u6362\u4E3A\u5B9E\u65F6\u753B\u9762"),Object.keys(Or).some(t=>us[t].fallback)&&s.push("\u5DF2\u542F\u7528\u5907\u7528\u8D34\u56FE"),ln("notice").hidden=!1,Fr("notice",s.join(" \xB7 "))}}async function hu(s,t){if(!(Se||!Yl||navigator.connection?.saveData||s.renderer.capabilities.maxTextureSize<8192)){await new Promise(e=>setTimeout(e,1300));for(let e of["day","night","clouds","stars","moon"]){if(!t())return;let i=Or[e];try{let n=await au(i.hd,i.hdSize,null,!1);if(n.decode&&await n.decode(),window.requestIdleCallback&&await new Promise(o=>requestIdleCallback(o,{timeout:1200})),!t())return;let r=s.u[e].value,a=new r.constructor(n);a.wrapS=r.wrapS,a.minFilter=r.minFilter,a.anisotropy=r.anisotropy,a.needsUpdate=!0,s.renderer.initTexture(a),s.u[e].value=a,r.dispose()}catch{}}}}Ua();var Lu=0,Rc=1,Uu=2;var Pc=1,Fu=2,mn=3,An=0,Mi=1,je=2,Pn=0,En=1,In=2,Ic=3,Dc=4,Nu=5,Xn=100,Ou=101,ku=102,Bu=103,zu=104,Vu=200,Hu=201,Gu=202,Wu=203,no=204,so=205,Xu=206,qu=207,Yu=208,Zu=209,Ju=210,Ku=211,$u=212,ju=213,Qu=214,So=0,wo=1,To=2,xs=3,Ao=4,Eo=5,Co=6,Ro=7,Lc=0,td=1,ed=2,Dn=0,id=1,nd=2,sd=3,rd=4,ad=5,od=6,ld=7;var Uc=300,Ss=301,ws=302,Po=303,Io=304,ua=306,dn=1e3,un=1001,ro=1002,ri=1003,cd=1004;var da=1005;var ai=1006,Do=1007;var tn=1008;var Xi=1009,Fc=1010,Nc=1011,hr=1012,Lo=1013,en=1014,nn=1015,Jn=1016,Uo=1017,Fo=1018,ur=1020,Oc=35902,kc=35899,Bc=1021,zc=1022,Ci=1023,tr=1026,dr=1027,No=1028,Oo=1029,Vc=1030,ko=1031;var Bo=1033,fa=33776,pa=33777,ma=33778,ga=33779,zo=35840,Vo=35841,Ho=35842,Go=35843,Wo=36196,Xo=37492,qo=37496,Yo=37808,Zo=37809,Jo=37810,Ko=37811,$o=37812,jo=37813,Qo=37814,tl=37815,el=37816,il=37817,nl=37818,sl=37819,rl=37820,al=37821,ol=36492,ll=36494,cl=36495,hl=36283,ul=36284,dl=36285,fl=36286;var qr=2300,ao=2301,io=2302,Mc=2400,Sc=2401,wc=2402;var hd=3200,ud=3201;var dd=0,fd=1,Ln="",Ui="srgb",vs="srgb-linear",Yr="linear",Te="srgb";var gs=7680;var Tc=519,pd=512,md=513,gd=514,Hc=515,xd=516,vd=517,yd=518,_d=519,Ac=35044,fr=35048;var Gc="300 es",Qi=2e3,Zr=2001;var Cn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},hi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uu=1234567,Wr=Math.PI/180,er=180/Math.PI;function pr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hi[s&255]+hi[s>>8&255]+hi[s>>16&255]+hi[s>>24&255]+"-"+hi[t&255]+hi[t>>8&255]+"-"+hi[t>>16&15|64]+hi[t>>24&255]+"-"+hi[e&63|128]+hi[e>>8&255]+"-"+hi[e>>16&255]+hi[e>>24&255]+hi[i&255]+hi[i>>8&255]+hi[i>>16&255]+hi[i>>24&255]).toLowerCase()}function ue(s,t,e){return Math.max(t,Math.min(e,s))}function Wc(s,t){return(s%t+t)%t}function hp(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function up(s,t,e){return s!==t?(e-s)/(t-s):0}function Xr(s,t,e){return(1-e)*s+e*t}function dp(s,t,e,i){return Xr(s,t,1-Math.exp(-e*i))}function fp(s,t=1){return t-Math.abs(Wc(s,t*2)-t)}function pp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function mp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function gp(s,t){return s+Math.floor(Math.random()*(t-s+1))}function xp(s,t){return s+Math.random()*(t-s)}function vp(s){return s*(.5-Math.random())}function yp(s){s!==void 0&&(uu=s);let t=uu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _p(s){return s*Wr}function bp(s){return s*er}function Mp(s){return(s&s-1)===0&&s!==0}function Sp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function wp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Tp(s,t,e,i,n){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),d=a((t+i)/2),u=r((t-i)/2),h=a((t-i)/2),f=r((i-t)/2),m=a((i-t)/2);switch(n){case"XYX":s.set(o*d,l*u,l*h,o*c);break;case"YZY":s.set(l*h,o*d,l*u,o*c);break;case"ZXZ":s.set(l*u,l*h,o*d,o*c);break;case"XZX":s.set(o*d,l*m,l*f,o*c);break;case"YXY":s.set(l*f,o*d,l*m,o*c);break;case"ZYZ":s.set(l*m,l*f,o*d,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function js(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function bi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Xc={DEG2RAD:Wr,RAD2DEG:er,generateUUID:pr,clamp:ue,euclideanModulo:Wc,mapLinear:hp,inverseLerp:up,lerp:Xr,damp:dp,pingpong:fp,smoothstep:pp,smootherstep:mp,randInt:gp,randFloat:xp,randFloatSpread:vp,seededRandom:yp,degToRad:_p,radToDeg:bp,isPowerOfTwo:Mp,ceilPowerOfTwo:Sp,floorPowerOfTwo:wp,setQuaternionFromProperEuler:Tp,normalize:bi,denormalize:js},ge=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ge=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],d=i[n+2],u=i[n+3],h=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=u;return}if(o===1){t[e+0]=h,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==h||c!==f||d!==m){let g=1-o,p=l*h+c*f+d*m+u*x,E=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){let R=Math.sqrt(T),C=Math.atan2(R,p*E);g=Math.sin(g*C)/R,o=Math.sin(o*C)/R}let M=o*E;if(l=l*g+h*M,c=c*g+f*M,d=d*g+m*M,u=u*g+x*M,g===1-o){let R=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=R,c*=R,d*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],d=i[n+3],u=r[a],h=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+d*u+l*f-c*h,t[e+1]=l*m+d*h+c*u-o*f,t[e+2]=c*m+d*f+o*h-l*u,t[e+3]=d*m-o*u-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(n/2),u=o(r/2),h=l(i/2),f=l(n/2),m=l(r/2);switch(a){case"XYZ":this._x=h*d*u+c*f*m,this._y=c*f*u-h*d*m,this._z=c*d*m+h*f*u,this._w=c*d*u-h*f*m;break;case"YXZ":this._x=h*d*u+c*f*m,this._y=c*f*u-h*d*m,this._z=c*d*m-h*f*u,this._w=c*d*u+h*f*m;break;case"ZXY":this._x=h*d*u-c*f*m,this._y=c*f*u+h*d*m,this._z=c*d*m+h*f*u,this._w=c*d*u-h*f*m;break;case"ZYX":this._x=h*d*u-c*f*m,this._y=c*f*u+h*d*m,this._z=c*d*m-h*f*u,this._w=c*d*u+h*f*m;break;case"YZX":this._x=h*d*u+c*f*m,this._y=c*f*u+h*d*m,this._z=c*d*m-h*f*u,this._w=c*d*u-h*f*m;break;case"XZY":this._x=h*d*u-c*f*m,this._y=c*f*u-h*d*m,this._z=c*d*m+h*f*u,this._w=c*d*u+h*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],d=e[6],u=e[10],h=i+o+u;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(d-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+d)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=i*d+a*o+n*c-r*l,this._y=n*d+a*l+r*o-i*c,this._z=r*d+a*c+i*l-n*o,this._w=a*d-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+n*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),d=Math.atan2(c,o),u=Math.sin((1-e)*d)/c,h=Math.sin(e*d)/c;return this._w=a*u+this._w*h,this._x=i*u+this._x*h,this._y=n*u+this._y*h,this._z=r*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class s{constructor(t=0,e=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(du.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(du.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),d=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*d,this.y=i+l*d+o*c-r*u,this.z=n+l*u+r*d-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ec.copy(this).projectOnVector(t),this.sub(ec)}reflect(t){return this.sub(ec.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ec=new O,du=new Ge,Qt=class s{constructor(t,e,i,n,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let d=this.elements;return d[0]=t,d[1]=n,d[2]=o,d[3]=e,d[4]=r,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],u=i[7],h=i[2],f=i[5],m=i[8],x=n[0],g=n[3],p=n[6],E=n[1],T=n[4],M=n[7],R=n[2],C=n[5],I=n[8];return r[0]=a*x+o*E+l*R,r[3]=a*g+o*T+l*C,r[6]=a*p+o*M+l*I,r[1]=c*x+d*E+u*R,r[4]=c*g+d*T+u*C,r[7]=c*p+d*M+u*I,r[2]=h*x+f*E+m*R,r[5]=h*g+f*T+m*C,r[8]=h*p+f*M+m*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*a*d-e*o*c-i*r*d+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],u=d*a-o*c,h=o*l-d*r,f=c*r-a*l,m=e*u+i*h+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(n*c-d*i)*x,t[2]=(o*i-n*a)*x,t[3]=h*x,t[4]=(d*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ic.makeScale(t,e)),this}rotate(t){return this.premultiply(ic.makeRotation(-t)),this}translate(t,e){return this.premultiply(ic.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ic=new Qt;function qc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Jr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function bd(){let s=Jr("canvas");return s.style.display="block",s}var fu={};function ir(s){s in fu||(fu[s]=!0,console.warn(s))}function Md(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var pu=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mu=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ap(){let s={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Te&&(n.r=Tn(n.r),n.g=Tn(n.g),n.b=Tn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Te&&(n.r=Qs(n.r),n.g=Qs(n.g),n.b=Qs(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ln?Yr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return ir("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return ir("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[vs]:{primaries:t,whitePoint:i,transfer:Yr,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ui},outputColorSpaceConfig:{drawingBufferColorSpace:Ui}},[Ui]:{primaries:t,whitePoint:i,transfer:Te,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ui}}}),s}var me=Ap();function Tn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Qs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Bs,oo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Bs===void 0&&(Bs=Jr("canvas")),Bs.width=t.width,Bs.height=t.height;let n=Bs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Bs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Jr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Tn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Tn(e[i]/255)*255):e[i]=Tn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ep=0,nr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=pr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(nc(n[a].image)):r.push(nc(n[a]))}else r=nc(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function nc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?oo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cp=0,sc=new O,oi=class s extends Cn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=un,n=un,r=ai,a=tn,o=Ci,l=Xi,c=s.DEFAULT_ANISOTROPY,d=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=pr(),this.name="",this.source=new nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(sc).x}get height(){return this.source.getSize(sc).y}get depth(){return this.source.getSize(sc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dn:t.x=t.x-Math.floor(t.x);break;case un:t.x=t.x<0?0:1;break;case ro:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dn:t.y=t.y-Math.floor(t.y);break;case un:t.y=t.y<0?0:1;break;case ro:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};oi.DEFAULT_IMAGE=null;oi.DEFAULT_MAPPING=Uc;oi.DEFAULT_ANISOTROPY=1;var Ee=class s{constructor(t=0,e=0,i=0,n=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],d=l[4],u=l[8],h=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,M=(f+1)/2,R=(p+1)/2,C=(d+h)/4,I=(u+x)/4,F=(m+g)/4;return T>M&&T>R?T<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(T),n=C/i,r=I/i):M>R?M<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(M),i=C/n,r=F/n):R<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(R),i=I/r,n=F/r),this.set(i,n,r,e),this}let E=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(h-d)*(h-d));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(u-x)/E,this.z=(h-d)/E,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lo=class extends Cn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);let n={width:t,height:e,depth:i.depth},r=new oi(n);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new nr(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fi=class extends lo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Kr=class extends oi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ri,this.minFilter=ri,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sr=class extends oi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ri,this.minFilter=ri,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gi=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ki.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ki.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ki.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ki):Ki.fromBufferAttribute(r,a),Ki.applyMatrix4(t.matrixWorld),this.expandByPoint(Ki);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Oa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Oa.copy(i.boundingBox)),Oa.applyMatrix4(t.matrixWorld),this.union(Oa)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ki),Ki.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(kr),ka.subVectors(this.max,kr),zs.subVectors(t.a,kr),Vs.subVectors(t.b,kr),Hs.subVectors(t.c,kr),Bn.subVectors(Vs,zs),zn.subVectors(Hs,Vs),ds.subVectors(zs,Hs);let e=[0,-Bn.z,Bn.y,0,-zn.z,zn.y,0,-ds.z,ds.y,Bn.z,0,-Bn.x,zn.z,0,-zn.x,ds.z,0,-ds.x,-Bn.y,Bn.x,0,-zn.y,zn.x,0,-ds.y,ds.x,0];return!rc(e,zs,Vs,Hs,ka)||(e=[1,0,0,0,1,0,0,0,1],!rc(e,zs,Vs,Hs,ka))?!1:(Ba.crossVectors(Bn,zn),e=[Ba.x,Ba.y,Ba.z],rc(e,zs,Vs,Hs,ka))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ki).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ki).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},yn=[new O,new O,new O,new O,new O,new O,new O,new O],Ki=new O,Oa=new Gi,zs=new O,Vs=new O,Hs=new O,Bn=new O,zn=new O,ds=new O,kr=new O,ka=new O,Ba=new O,fs=new O;function rc(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){fs.fromArray(s,r);let o=n.x*Math.abs(fs.x)+n.y*Math.abs(fs.y)+n.z*Math.abs(fs.z),l=t.dot(fs),c=e.dot(fs),d=i.dot(fs);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var Rp=new Gi,Br=new O,ac=new O,fn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Rp.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Br.subVectors(t,this.center);let e=Br.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Br,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ac.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Br.copy(t.center).add(ac)),this.expandByPoint(Br.copy(t.center).sub(ac))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_n=new O,oc=new O,za=new O,Vn=new O,lc=new O,Va=new O,cc=new O,$r=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_n.copy(this.origin).addScaledVector(this.direction,e),_n.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){oc.copy(t).add(e).multiplyScalar(.5),za.copy(e).sub(t).normalize(),Vn.copy(this.origin).sub(oc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(za),o=Vn.dot(this.direction),l=-Vn.dot(za),c=Vn.lengthSq(),d=Math.abs(1-a*a),u,h,f,m;if(d>0)if(u=a*l-o,h=a*o-l,m=r*d,u>=0)if(h>=-m)if(h<=m){let x=1/d;u*=x,h*=x,f=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*l)+c;else h<=-m?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+h*(h+2*l)+c):h<=m?(u=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+h*(h+2*l)+c);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(oc).addScaledVector(za,h),f}intersectSphere(t,e){_n.subVectors(t.center,this.origin);let i=_n.dot(this.direction),n=_n.dot(_n)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,n=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,n=(t.min.x-h.x)*c),d>=0?(r=(t.min.y-h.y)*d,a=(t.max.y-h.y)*d):(r=(t.max.y-h.y)*d,a=(t.min.y-h.y)*d),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-h.z)*u,l=(t.max.z-h.z)*u):(o=(t.max.z-h.z)*u,l=(t.min.z-h.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,_n)!==null}intersectTriangle(t,e,i,n,r){lc.subVectors(e,t),Va.subVectors(i,t),cc.crossVectors(lc,Va);let a=this.direction.dot(cc),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Vn.subVectors(this.origin,t);let l=o*this.direction.dot(Va.crossVectors(Vn,Va));if(l<0)return null;let c=o*this.direction.dot(lc.cross(Vn));if(c<0||l+c>a)return null;let d=-o*Vn.dot(cc);return d<0?null:this.at(d/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ie=class s{constructor(t,e,i,n,r,a,o,l,c,d,u,h,f,m,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,d,u,h,f,m,x,g)}set(t,e,i,n,r,a,o,l,c,d,u,h,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=d,p[10]=u,p[14]=h,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/Gs.setFromMatrixColumn(t,0).length(),r=1/Gs.setFromMatrixColumn(t,1).length(),a=1/Gs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),d=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let h=a*d,f=a*u,m=o*d,x=o*u;e[0]=l*d,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=h-x*c,e[9]=-o*l,e[2]=x-h*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*d,f=l*u,m=c*d,x=c*u;e[0]=h+x*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*d,e[9]=-o,e[2]=f*o-m,e[6]=x+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*d,f=l*u,m=c*d,x=c*u;e[0]=h-x*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*d,e[9]=x-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*d,f=a*u,m=o*d,x=o*u;e[0]=l*d,e[4]=m*c-f,e[8]=h*c+x,e[1]=l*u,e[5]=x*c+h,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*d,e[4]=x-h*u,e[8]=m*u+f,e[1]=u,e[5]=a*d,e[9]=-o*d,e[2]=-c*d,e[6]=f*u+m,e[10]=h-x*u}else if(t.order==="XZY"){let h=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*d,e[4]=-u,e[8]=c*d,e[1]=h*u+x,e[5]=a*d,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*d,e[10]=x*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pp,t,Ip)}lookAt(t,e,i){let n=this.elements;return Di.subVectors(t,e),Di.lengthSq()===0&&(Di.z=1),Di.normalize(),Hn.crossVectors(i,Di),Hn.lengthSq()===0&&(Math.abs(i.z)===1?Di.x+=1e-4:Di.z+=1e-4,Di.normalize(),Hn.crossVectors(i,Di)),Hn.normalize(),Ha.crossVectors(Di,Hn),n[0]=Hn.x,n[4]=Ha.x,n[8]=Di.x,n[1]=Hn.y,n[5]=Ha.y,n[9]=Di.y,n[2]=Hn.z,n[6]=Ha.z,n[10]=Di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],u=i[5],h=i[9],f=i[13],m=i[2],x=i[6],g=i[10],p=i[14],E=i[3],T=i[7],M=i[11],R=i[15],C=n[0],I=n[4],F=n[8],A=n[12],w=n[1],U=n[5],W=n[9],J=n[13],K=n[2],rt=n[6],k=n[10],tt=n[14],H=n[3],pt=n[7],ft=n[11],Pt=n[15];return r[0]=a*C+o*w+l*K+c*H,r[4]=a*I+o*U+l*rt+c*pt,r[8]=a*F+o*W+l*k+c*ft,r[12]=a*A+o*J+l*tt+c*Pt,r[1]=d*C+u*w+h*K+f*H,r[5]=d*I+u*U+h*rt+f*pt,r[9]=d*F+u*W+h*k+f*ft,r[13]=d*A+u*J+h*tt+f*Pt,r[2]=m*C+x*w+g*K+p*H,r[6]=m*I+x*U+g*rt+p*pt,r[10]=m*F+x*W+g*k+p*ft,r[14]=m*A+x*J+g*tt+p*Pt,r[3]=E*C+T*w+M*K+R*H,r[7]=E*I+T*U+M*rt+R*pt,r[11]=E*F+T*W+M*k+R*ft,r[15]=E*A+T*J+M*tt+R*Pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],d=t[2],u=t[6],h=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*u-n*c*u-r*o*h+i*c*h+n*o*f-i*l*f)+x*(+e*l*f-e*c*h+r*a*h-n*a*f+n*c*d-r*l*d)+g*(+e*c*u-e*o*f-r*a*u+i*a*f+r*o*d-i*c*d)+p*(-n*o*d-e*l*u+e*o*h+n*a*u-i*a*h+i*l*d)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],u=t[9],h=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],E=u*g*c-x*h*c+x*l*f-o*g*f-u*l*p+o*h*p,T=m*h*c-d*g*c-m*l*f+a*g*f+d*l*p-a*h*p,M=d*x*c-m*u*c+m*o*f-a*x*f-d*o*p+a*u*p,R=m*u*l-d*x*l-m*o*h+a*x*h+d*o*g-a*u*g,C=e*E+i*T+n*M+r*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/C;return t[0]=E*I,t[1]=(x*h*r-u*g*r-x*n*f+i*g*f+u*n*p-i*h*p)*I,t[2]=(o*g*r-x*l*r+x*n*c-i*g*c-o*n*p+i*l*p)*I,t[3]=(u*l*r-o*h*r-u*n*c+i*h*c+o*n*f-i*l*f)*I,t[4]=T*I,t[5]=(d*g*r-m*h*r+m*n*f-e*g*f-d*n*p+e*h*p)*I,t[6]=(m*l*r-a*g*r-m*n*c+e*g*c+a*n*p-e*l*p)*I,t[7]=(a*h*r-d*l*r+d*n*c-e*h*c-a*n*f+e*l*f)*I,t[8]=M*I,t[9]=(m*u*r-d*x*r-m*i*f+e*x*f+d*i*p-e*u*p)*I,t[10]=(a*x*r-m*o*r+m*i*c-e*x*c-a*i*p+e*o*p)*I,t[11]=(d*o*r-a*u*r-d*i*c+e*u*c+a*i*f-e*o*f)*I,t[12]=R*I,t[13]=(d*x*n-m*u*n+m*i*h-e*x*h-d*i*g+e*u*g)*I,t[14]=(m*o*n-a*x*n-m*i*l+e*x*l+a*i*g-e*o*g)*I,t[15]=(a*u*n-d*o*n+d*i*l-e*u*l-a*i*h+e*o*h)*I,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,d=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,d*o+i,d*l-n*a,0,c*l-n*o,d*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,d=a+a,u=o+o,h=r*c,f=r*d,m=r*u,x=a*d,g=a*u,p=o*u,E=l*c,T=l*d,M=l*u,R=i.x,C=i.y,I=i.z;return n[0]=(1-(x+p))*R,n[1]=(f+M)*R,n[2]=(m-T)*R,n[3]=0,n[4]=(f-M)*C,n[5]=(1-(h+p))*C,n[6]=(g+E)*C,n[7]=0,n[8]=(m+T)*I,n[9]=(g-E)*I,n[10]=(1-(h+x))*I,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,r=Gs.set(n[0],n[1],n[2]).length(),a=Gs.set(n[4],n[5],n[6]).length(),o=Gs.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],$i.copy(this);let c=1/r,d=1/a,u=1/o;return $i.elements[0]*=c,$i.elements[1]*=c,$i.elements[2]*=c,$i.elements[4]*=d,$i.elements[5]*=d,$i.elements[6]*=d,$i.elements[8]*=u,$i.elements[9]*=u,$i.elements[10]*=u,e.setFromRotationMatrix($i),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,n,r,a,o=Qi,l=!1){let c=this.elements,d=2*r/(e-t),u=2*r/(i-n),h=(e+t)/(e-t),f=(i+n)/(i-n),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===Qi)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Zr)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Qi,l=!1){let c=this.elements,d=2/(e-t),u=2/(i-n),h=-(e+t)/(e-t),f=-(i+n)/(i-n),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===Qi)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Zr)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Gs=new O,$i=new Ie,Pp=new O(0,0,0),Ip=new O(1,1,1),Hn=new O,Ha=new O,Di=new O,gu=new Ie,xu=new Ge,Ei=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],d=n[9],u=n[2],h=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return gu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xu.setFromEuler(this),this.setFromQuaternion(xu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ei.DEFAULT_ORDER="XYZ";var rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Dp=0,vu=new O,Ws=new Ge,bn=new Ie,Ga=new O,zr=new O,Lp=new O,Up=new Ge,yu=new O(1,0,0),_u=new O(0,1,0),bu=new O(0,0,1),Mu={type:"added"},Fp={type:"removed"},Xs={type:"childadded",child:null},hc={type:"childremoved",child:null},Wi=class s extends Cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new O,e=new Ei,i=new Ge,n=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ie},normalMatrix:{value:new Qt}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.premultiply(Ws),this}rotateX(t){return this.rotateOnAxis(yu,t)}rotateY(t){return this.rotateOnAxis(_u,t)}rotateZ(t){return this.rotateOnAxis(bu,t)}translateOnAxis(t,e){return vu.copy(t).applyQuaternion(this.quaternion),this.position.add(vu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yu,t)}translateY(t){return this.translateOnAxis(_u,t)}translateZ(t){return this.translateOnAxis(bu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ga.copy(t):Ga.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(zr,Ga,this.up):bn.lookAt(Ga,zr,this.up),this.quaternion.setFromRotationMatrix(bn),n&&(bn.extractRotation(n.matrixWorld),Ws.setFromRotationMatrix(bn),this.quaternion.premultiply(Ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mu),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fp),hc.child=t,this.dispatchEvent(hc),hc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mu),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,t,Lp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,Up,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),d=a(t.images),u=a(t.shapes),h=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Wi.DEFAULT_UP=new O(0,1,0);Wi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ji=new O,Mn=new O,uc=new O,Sn=new O,qs=new O,Ys=new O,Su=new O,dc=new O,fc=new O,pc=new O,mc=new Ee,gc=new Ee,xc=new Ee,hn=class s{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),ji.subVectors(t,e),n.cross(ji);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){ji.subVectors(n,e),Mn.subVectors(i,e),uc.subVectors(t,e);let a=ji.dot(ji),o=ji.dot(Mn),l=ji.dot(uc),c=Mn.dot(Mn),d=Mn.dot(uc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let h=1/u,f=(c*l-o*d)*h,m=(a*d-o*l)*h;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Sn)===null?!1:Sn.x>=0&&Sn.y>=0&&Sn.x+Sn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,Sn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Sn.x),l.addScaledVector(a,Sn.y),l.addScaledVector(o,Sn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return mc.setScalar(0),gc.setScalar(0),xc.setScalar(0),mc.fromBufferAttribute(t,e),gc.fromBufferAttribute(t,i),xc.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(mc,r.x),a.addScaledVector(gc,r.y),a.addScaledVector(xc,r.z),a}static isFrontFacing(t,e,i,n){return ji.subVectors(i,e),Mn.subVectors(t,e),ji.cross(Mn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ji.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),ji.cross(Mn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;qs.subVectors(n,i),Ys.subVectors(r,i),dc.subVectors(t,i);let l=qs.dot(dc),c=Ys.dot(dc);if(l<=0&&c<=0)return e.copy(i);fc.subVectors(t,n);let d=qs.dot(fc),u=Ys.dot(fc);if(d>=0&&u<=d)return e.copy(n);let h=l*u-d*c;if(h<=0&&l>=0&&d<=0)return a=l/(l-d),e.copy(i).addScaledVector(qs,a);pc.subVectors(t,r);let f=qs.dot(pc),m=Ys.dot(pc);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(Ys,o);let g=d*m-f*u;if(g<=0&&u-d>=0&&f-m>=0)return Su.subVectors(r,n),o=(u-d)/(u-d+(f-m)),e.copy(n).addScaledVector(Su,o);let p=1/(g+x+h);return a=x*p,o=h*p,e.copy(i).addScaledVector(qs,a).addScaledVector(Ys,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},Wa={h:0,s:0,l:0};function vc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var be=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ui){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=me.workingColorSpace){return this.r=t,this.g=e,this.b=i,me.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=me.workingColorSpace){if(t=Wc(t,1),e=ue(e,0,1),i=ue(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=vc(a,r,t+1/3),this.g=vc(a,r,t),this.b=vc(a,r,t-1/3)}return me.colorSpaceToWorking(this,n),this}setStyle(t,e=Ui){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ui){let i=Sd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Tn(t.r),this.g=Tn(t.g),this.b=Tn(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ui){return me.workingToColorSpace(ui.copy(this),t),Math.round(ue(ui.r*255,0,255))*65536+Math.round(ue(ui.g*255,0,255))*256+Math.round(ue(ui.b*255,0,255))}getHexString(t=Ui){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(ui.copy(this),e);let i=ui.r,n=ui.g,r=ui.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=d<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(ui.copy(this),e),t.r=ui.r,t.g=ui.g,t.b=ui.b,t}getStyle(t=Ui){me.workingToColorSpace(ui.copy(this),t);let e=ui.r,i=ui.g,n=ui.b;return t!==Ui?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Gn),this.setHSL(Gn.h+t,Gn.s+e,Gn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Gn),t.getHSL(Wa);let i=Xr(Gn.h,Wa.h,e),n=Xr(Gn.s,Wa.s,e),r=Xr(Gn.l,Wa.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ui=new be;be.NAMES=Sd;var Np=0,ys=class extends Cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=pr(),this.name="",this.type="Material",this.blending=En,this.side=An,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=no,this.blendDst=so,this.blendEquation=Xn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==En&&(i.blending=this.blending),this.side!==An&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==no&&(i.blendSrc=this.blendSrc),this.blendDst!==so&&(i.blendDst=this.blendDst),this.blendEquation!==Xn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==xs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},jr=class extends ys{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=Lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ze=new O,Xa=new ge,Op=0,Ai=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Op++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ac,this.updateRanges=[],this.gpuType=nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Xa.fromBufferAttribute(this,e),Xa.applyMatrix3(t),this.setXY(e,Xa.x,Xa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=js(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=bi(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=js(e,this.array)),e}setX(t,e){return this.normalized&&(e=bi(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=js(e,this.array)),e}setY(t,e){return this.normalized&&(e=bi(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=js(e,this.array)),e}setZ(t,e){return this.normalized&&(e=bi(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=js(e,this.array)),e}setW(t,e){return this.normalized&&(e=bi(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=bi(e,this.array),i=bi(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=bi(e,this.array),i=bi(i,this.array),n=bi(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=bi(e,this.array),i=bi(i,this.array),n=bi(n,this.array),r=bi(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ac&&(t.usage=this.usage),t}};var Qr=class extends Ai{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ta=class extends Ai{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ve=class extends Ai{constructor(t,e,i){super(new Float32Array(t),e,i)}},kp=0,Hi=new Ie,yc=new Wi,Zs=new O,Li=new Gi,Vr=new Gi,ni=new O,fi=class s extends Cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qc(t)?ta:Qr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Hi.makeRotationFromQuaternion(t),this.applyMatrix4(Hi),this}rotateX(t){return Hi.makeRotationX(t),this.applyMatrix4(Hi),this}rotateY(t){return Hi.makeRotationY(t),this.applyMatrix4(Hi),this}rotateZ(t){return Hi.makeRotationZ(t),this.applyMatrix4(Hi),this}translate(t,e,i){return Hi.makeTranslation(t,e,i),this.applyMatrix4(Hi),this}scale(t,e,i){return Hi.makeScale(t,e,i),this.applyMatrix4(Hi),this}lookAt(t){return yc.lookAt(t),yc.updateMatrix(),this.applyMatrix4(yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ve(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Li.setFromBufferAttribute(r),this.morphTargetsRelative?(ni.addVectors(this.boundingBox.min,Li.min),this.boundingBox.expandByPoint(ni),ni.addVectors(this.boundingBox.max,Li.max),this.boundingBox.expandByPoint(ni)):(this.boundingBox.expandByPoint(Li.min),this.boundingBox.expandByPoint(Li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(Li.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Vr.setFromBufferAttribute(o),this.morphTargetsRelative?(ni.addVectors(Li.min,Vr.min),Li.expandByPoint(ni),ni.addVectors(Li.max,Vr.max),Li.expandByPoint(ni)):(Li.expandByPoint(Vr.min),Li.expandByPoint(Vr.max))}Li.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)ni.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(ni));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)ni.fromBufferAttribute(o,c),l&&(Zs.fromBufferAttribute(t,c),ni.add(Zs)),n=Math.max(n,i.distanceToSquared(ni))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ai(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let F=0;F<i.count;F++)o[F]=new O,l[F]=new O;let c=new O,d=new O,u=new O,h=new ge,f=new ge,m=new ge,x=new O,g=new O;function p(F,A,w){c.fromBufferAttribute(i,F),d.fromBufferAttribute(i,A),u.fromBufferAttribute(i,w),h.fromBufferAttribute(r,F),f.fromBufferAttribute(r,A),m.fromBufferAttribute(r,w),d.sub(c),u.sub(c),f.sub(h),m.sub(h);let U=1/(f.x*m.y-m.x*f.y);isFinite(U)&&(x.copy(d).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(U),g.copy(u).multiplyScalar(f.x).addScaledVector(d,-m.x).multiplyScalar(U),o[F].add(x),o[A].add(x),o[w].add(x),l[F].add(g),l[A].add(g),l[w].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let F=0,A=E.length;F<A;++F){let w=E[F],U=w.start,W=w.count;for(let J=U,K=U+W;J<K;J+=3)p(t.getX(J+0),t.getX(J+1),t.getX(J+2))}let T=new O,M=new O,R=new O,C=new O;function I(F){R.fromBufferAttribute(n,F),C.copy(R);let A=o[F];T.copy(A),T.sub(R.multiplyScalar(R.dot(A))).normalize(),M.crossVectors(C,A);let U=M.dot(l[F])<0?-1:1;a.setXYZW(F,T.x,T.y,T.z,U)}for(let F=0,A=E.length;F<A;++F){let w=E[F],U=w.start,W=w.count;for(let J=U,K=U+W;J<K;J+=3)I(t.getX(J+0)),I(t.getX(J+1)),I(t.getX(J+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ai(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let n=new O,r=new O,a=new O,o=new O,l=new O,c=new O,d=new O,u=new O;if(t)for(let h=0,f=t.count;h<f;h+=3){let m=t.getX(h+0),x=t.getX(h+1),g=t.getX(h+2);n.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),d.subVectors(a,r),u.subVectors(n,r),d.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(d),l.add(d),c.add(d),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)n.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),d.subVectors(a,r),u.subVectors(n,r),d.cross(u),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ni.fromBufferAttribute(t,e),ni.normalize(),t.setXYZ(e,ni.x,ni.y,ni.z)}toNonIndexed(){function t(o,l){let c=o.array,d=o.itemSize,u=o.normalized,h=new c.constructor(l.length*d),f=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*d;for(let p=0;p<d;p++)h[m++]=c[f++]}return new Ai(h,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,u=c.length;d<u;d++){let h=c[d],f=t(h,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){let f=c[u];d.push(f.toJSON(t.data))}d.length>0&&(n[l]=d,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let d=n[c];this.setAttribute(c,d.clone(e))}let r=t.morphAttributes;for(let c in r){let d=[],u=r[c];for(let h=0,f=u.length;h<f;h++)d.push(u[h].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,d=a.length;c<d;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wu=new Ie,ps=new $r,qa=new fn,Tu=new O,Ya=new O,Za=new O,Ja=new O,_c=new O,Ka=new O,Au=new O,$a=new O,Oe=class extends Wi{constructor(t=new fi,e=new jr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){Ka.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=o[l],u=r[l];d!==0&&(_c.fromBufferAttribute(u,t),a?Ka.addScaledVector(_c,d):Ka.addScaledVector(_c.sub(e),d))}e.add(Ka)}return e}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qa.copy(i.boundingSphere),qa.applyMatrix4(r),ps.copy(t.ray).recast(t.near),!(qa.containsPoint(ps.origin)===!1&&(ps.intersectSphere(qa,Tu)===null||ps.origin.distanceToSquared(Tu)>(t.far-t.near)**2))&&(wu.copy(r).invert(),ps.copy(t.ray).applyMatrix4(wu),!(i.boundingBox!==null&&ps.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ps)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let g=h[m],p=a[g.materialIndex],E=Math.max(g.start,f.start),T=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=E,R=T;M<R;M+=3){let C=o.getX(M),I=o.getX(M+1),F=o.getX(M+2);n=ja(this,p,t,i,c,d,u,C,I,F),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let E=o.getX(g),T=o.getX(g+1),M=o.getX(g+2);n=ja(this,a,t,i,c,d,u,E,T,M),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let g=h[m],p=a[g.materialIndex],E=Math.max(g.start,f.start),T=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=E,R=T;M<R;M+=3){let C=M,I=M+1,F=M+2;n=ja(this,p,t,i,c,d,u,C,I,F),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let E=g,T=g+1,M=g+2;n=ja(this,a,t,i,c,d,u,E,T,M),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function Bp(s,t,e,i,n,r,a,o){let l;if(t.side===Mi?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===An,o),l===null)return null;$a.copy(o),$a.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo($a);return c<e.near||c>e.far?null:{distance:c,point:$a.clone(),object:s}}function ja(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,Ya),s.getVertexPosition(l,Za),s.getVertexPosition(c,Ja);let d=Bp(s,t,e,i,Ya,Za,Ja,Au);if(d){let u=new O;hn.getBarycoord(Au,Ya,Za,Ja,u),n&&(d.uv=hn.getInterpolatedAttribute(n,o,l,c,u,new ge)),r&&(d.uv1=hn.getInterpolatedAttribute(r,o,l,c,u,new ge)),a&&(d.normal=hn.getInterpolatedAttribute(a,o,l,c,u,new O),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new O,materialIndex:0};hn.getNormal(Ya,Za,Ja,h.normal),d.face=h,d.barycoord=u}return d}var ar=class s extends fi{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],u=[],h=0,f=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,n,a,2),m("x","z","y",1,-1,t,i,-e,n,a,3),m("x","y","z",1,-1,t,e,i,n,r,4),m("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(u,2));function m(x,g,p,E,T,M,R,C,I,F,A){let w=M/I,U=R/F,W=M/2,J=R/2,K=C/2,rt=I+1,k=F+1,tt=0,H=0,pt=new O;for(let ft=0;ft<k;ft++){let Pt=ft*U-J;for(let Ht=0;Ht<rt;Ht++){let ee=Ht*w-W;pt[x]=ee*E,pt[g]=Pt*T,pt[p]=K,c.push(pt.x,pt.y,pt.z),pt[x]=0,pt[g]=0,pt[p]=C>0?1:-1,d.push(pt.x,pt.y,pt.z),u.push(Ht/I),u.push(1-ft/F),tt+=1}}for(let ft=0;ft<F;ft++)for(let Pt=0;Pt<I;Pt++){let Ht=h+Pt+rt*ft,ee=h+Pt+rt*(ft+1),pe=h+(Pt+1)+rt*(ft+1),se=h+(Pt+1)+rt*ft;l.push(Ht,ee,se),l.push(ee,pe,se),H+=6}o.addGroup(f,H,A),f+=H,h+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ts(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function pi(s){let t={};for(let e=0;e<s.length;e++){let i=Ts(s[e]);for(let n in i)t[n]=i[n]}return t}function zp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Yc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var wd={clone:Ts,merge:pi},Vp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,We=class extends ys{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vp,this.fragmentShader=Hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ts(t.uniforms),this.uniformsGroups=zp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ea=class extends Wi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=Qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wn=new O,Eu=new ge,Cu=new ge,di=class extends ea{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=er*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return er*2*Math.atan(Math.tan(Wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z),Wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z)}getViewSize(t,e){return this.getViewBounds(t,Eu,Cu),e.subVectors(Cu,Eu)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Wr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Js=-90,Ks=1,co=class extends Wi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new di(Js,Ks,t,e);n.layers=this.layers,this.add(n);let r=new di(Js,Ks,t,e);r.layers=this.layers,this.add(r);let a=new di(Js,Ks,t,e);a.layers=this.layers,this.add(a);let o=new di(Js,Ks,t,e);o.layers=this.layers,this.add(o);let l=new di(Js,Ks,t,e);l.layers=this.layers,this.add(l);let c=new di(Js,Ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Qi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,d),t.setRenderTarget(u,h,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ia=class extends oi{constructor(t=[],e=Ss,i,n,r,a,o,l,c,d){super(t,e,i,n,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ho=class extends Fi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new ia(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ar(5,5,5),r=new We({name:"CubemapFromEquirect",uniforms:Ts(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mi,blending:Pn});r.uniforms.tEquirect.value=e;let a=new Oe(n,r),o=e.minFilter;return e.minFilter===tn&&(e.minFilter=ai),new co(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},wn=class extends Wi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gp={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&h>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gp)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new wn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var na=class extends Wi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var lr=class extends oi{constructor(t=null,e=1,i=1,n,r,a,o,l,c=ri,d=ri,u,h){super(null,a,o,l,c,d,n,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class extends Ai{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$s=new Ie,Ru=new Ie,Qa=[],Pu=new Gi,Wp=new Ie,Hr=new Oe,Gr=new fn,sa=class extends Oe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Wp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,$s),Pu.copy(t.boundingBox).applyMatrix4($s),this.boundingBox.union(Pu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,$s),Gr.copy(t.boundingSphere).applyMatrix4($s),this.boundingSphere.union(Gr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(i),t.ray.intersectsSphere(Gr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,$s),Ru.multiplyMatrices(i,$s),Hr.matrixWorld=Ru,Hr.raycast(t,Qa);for(let a=0,o=Qa.length;a<o;a++){let l=Qa[a];l.instanceId=r,l.object=this,e.push(l)}Qa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Rn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new lr(new Float32Array(n*this.count),n,this.count,No,nn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bc=new O,Xp=new O,qp=new Qt,cn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=bc.subVectors(i,e).cross(Xp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(bc),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||qp.getNormalMatrix(t),n=this.coplanarPoint(bc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ms=new fn,Yp=new ge(.5,.5),to=new O,_s=class{constructor(t=new cn,e=new cn,i=new cn,n=new cn,r=new cn,a=new cn){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Qi,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],u=r[5],h=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],E=r[12],T=r[13],M=r[14],R=r[15];if(n[0].setComponents(c-a,f-d,p-m,R-E).normalize(),n[1].setComponents(c+a,f+d,p+m,R+E).normalize(),n[2].setComponents(c+o,f+u,p+x,R+T).normalize(),n[3].setComponents(c-o,f-u,p-x,R-T).normalize(),i)n[4].setComponents(l,h,g,M).normalize(),n[5].setComponents(c-l,f-h,p-g,R-M).normalize();else if(n[4].setComponents(c-l,f-h,p-g,R-M).normalize(),e===Qi)n[5].setComponents(c+l,f+h,p+g,R+M).normalize();else if(e===Zr)n[5].setComponents(l,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){ms.center.set(0,0,0);let e=Yp.distanceTo(t.center);return ms.radius=.7071067811865476+e,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(to.x=n.normal.x>0?t.max.x:t.min.x,to.y=n.normal.y>0?t.max.y:t.min.y,to.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(to)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ra=class extends oi{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},qn=class extends oi{constructor(t,e,i=en,n,r,a,o=ri,l=ri,c,d=tr,u=1){if(d!==tr&&d!==dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,n,r,a,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new nr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},aa=class extends oi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var oa=class s extends fi{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let d=[],u=[],h=[],f=[],m=0,x=[],g=i/2,p=0;E(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(d),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(f,2));function E(){let M=new O,R=new O,C=0,I=(e-t)/i;for(let F=0;F<=r;F++){let A=[],w=F/r,U=w*(e-t)+t;for(let W=0;W<=n;W++){let J=W/n,K=J*l+o,rt=Math.sin(K),k=Math.cos(K);R.x=U*rt,R.y=-w*i+g,R.z=U*k,u.push(R.x,R.y,R.z),M.set(rt,I,k).normalize(),h.push(M.x,M.y,M.z),f.push(J,1-w),A.push(m++)}x.push(A)}for(let F=0;F<n;F++)for(let A=0;A<r;A++){let w=x[A][F],U=x[A+1][F],W=x[A+1][F+1],J=x[A][F+1];(t>0||A!==0)&&(d.push(w,U,J),C+=3),(e>0||A!==r-1)&&(d.push(U,W,J),C+=3)}c.addGroup(p,C,0),p+=C}function T(M){let R=m,C=new ge,I=new O,F=0,A=M===!0?t:e,w=M===!0?1:-1;for(let W=1;W<=n;W++)u.push(0,g*w,0),h.push(0,w,0),f.push(.5,.5),m++;let U=m;for(let W=0;W<=n;W++){let K=W/n*l+o,rt=Math.cos(K),k=Math.sin(K);I.x=A*k,I.y=g*w,I.z=A*rt,u.push(I.x,I.y,I.z),h.push(0,w,0),C.x=rt*.5+.5,C.y=k*.5*w+.5,f.push(C.x,C.y),m++}for(let W=0;W<n;W++){let J=R+W,K=U+W;M===!0?d.push(K,K+1,J):d.push(K+1,K,J),F+=3}c.addGroup(p,F,M===!0?1:2),p+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var pn=class s extends fi{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,d=l+1,u=t/o,h=e/l,f=[],m=[],x=[],g=[];for(let p=0;p<d;p++){let E=p*h-a;for(let T=0;T<c;T++){let M=T*u-r;m.push(M,-E,0),x.push(0,0,1),g.push(T/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<o;E++){let T=E+c*p,M=E+c*(p+1),R=E+1+c*(p+1),C=E+1+c*p;f.push(T,M,C),f.push(M,R,C)}this.setIndex(f),this.setAttribute("position",new Ve(m,3)),this.setAttribute("normal",new Ve(x,3)),this.setAttribute("uv",new Ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var cr=class extends ys{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},uo=class extends ys{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function eo(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Zp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var bs=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fo=class extends bs{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mc,endingEnd:Mc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Sc:r=t,o=2*e-i;break;case wc:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Sc:a=t,l=2*i-e;break;case wc:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,d=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(i-e)/(n-e),x=m*m,g=x*m,p=-h*g+2*h*x-h*m,E=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*m+1,T=(-1-f)*g+(1.5+f)*x+.5*m,M=f*g-f*x;for(let R=0;R!==o;++R)r[R]=p*a[d+R]+E*a[c+R]+T*a[l+R]+M*a[u+R];return r}},po=class extends bs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=(i-e)/(n-e),u=1-d;for(let h=0;h!==o;++h)r[h]=a[c+h]*u+a[l+h]*d;return r}},mo=class extends bs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Ni=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=eo(e,this.TimeBufferType),this.values=eo(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:eo(t.times,Array),values:eo(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case qr:e=this.InterpolantFactoryMethodDiscrete;break;case ao:e=this.InterpolantFactoryMethodLinear;break;case io:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qr;case this.InterpolantFactoryMethodLinear:return ao;case this.InterpolantFactoryMethodSmooth:return io}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Zp(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===io,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],d=t[o+1];if(c!==d&&(o!==1||c!==t[0]))if(n)l=!0;else{let u=o*i,h=u-i,f=u+i;for(let m=0;m!==i;++m){let x=e[u+m];if(x!==e[h+m]||x!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,h=a*i;for(let f=0;f!==i;++f)e[h+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};Ni.prototype.ValueTypeName="";Ni.prototype.TimeBufferType=Float32Array;Ni.prototype.ValueBufferType=Float32Array;Ni.prototype.DefaultInterpolation=ao;var Yn=class extends Ni{constructor(t,e,i){super(t,e,i)}};Yn.prototype.ValueTypeName="bool";Yn.prototype.ValueBufferType=Array;Yn.prototype.DefaultInterpolation=qr;Yn.prototype.InterpolantFactoryMethodLinear=void 0;Yn.prototype.InterpolantFactoryMethodSmooth=void 0;var go=class extends Ni{constructor(t,e,i,n){super(t,e,i,n)}};go.prototype.ValueTypeName="color";var xo=class extends Ni{constructor(t,e,i,n){super(t,e,i,n)}};xo.prototype.ValueTypeName="number";var vo=class extends bs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let d=c+o;c!==d;c+=4)Ge.slerpFlat(r,0,a,c-o,a,c,l);return r}},la=class extends Ni{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new vo(this.times,this.values,this.getValueSize(),t)}};la.prototype.ValueTypeName="quaternion";la.prototype.InterpolantFactoryMethodSmooth=void 0;var Zn=class extends Ni{constructor(t,e,i){super(t,e,i)}};Zn.prototype.ValueTypeName="string";Zn.prototype.ValueBufferType=Array;Zn.prototype.DefaultInterpolation=qr;Zn.prototype.InterpolantFactoryMethodLinear=void 0;Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends Ni{constructor(t,e,i,n){super(t,e,i,n)}};yo.prototype.ValueTypeName="vector";var _o=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(d){o++,r===!1&&n.onStart!==void 0&&n.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,n.onProgress!==void 0&&n.onProgress(d,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(d){n.onError!==void 0&&n.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){let u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=c.length;u<h;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(d))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Td=new _o,bo=class{constructor(t){this.manager=t!==void 0?t:Td,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ms=class extends ea{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ca=class extends fi{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Mo=class extends di{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Zc="\\[\\]\\.:\\/",Jp=new RegExp("["+Zc+"]","g"),Jc="[^"+Zc+"]",Kp="[^"+Zc.replace("\\.","")+"]",$p=/((?:WC+[\/:])*)/.source.replace("WC",Jc),jp=/(WCOD+)?/.source.replace("WCOD",Kp),Qp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jc),tm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jc),em=new RegExp("^"+$p+jp+Qp+tm+"$"),im=["material","materials","bones","map"],Ec=class{constructor(t,e,i){let n=i||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Fe=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jp,"")}static parseTrackName(t){let e=em.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);im.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=Ec;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dv=new Float32Array(1);var Iu=new Ie,ha=class{constructor(t,e,i=0,n=1/0){this.ray=new $r(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Iu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Iu),this}intersectObject(t,e=!0,i=[]){return Cc(t,this,i,e),i.sort(Du),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)Cc(t[n],this,i,e);return i.sort(Du),i}};function Du(s,t){return s.distance-t.distance}function Cc(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Cc(r[a],t,e,!0)}}function Kc(s,t,e,i){let n=nm(i);switch(e){case Bc:return s*t;case No:return s*t/n.components*n.byteLength;case Oo:return s*t/n.components*n.byteLength;case Vc:return s*t*2/n.components*n.byteLength;case ko:return s*t*2/n.components*n.byteLength;case zc:return s*t*3/n.components*n.byteLength;case Ci:return s*t*4/n.components*n.byteLength;case Bo:return s*t*4/n.components*n.byteLength;case fa:case pa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ma:case ga:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Vo:case Go:return Math.max(s,16)*Math.max(t,8)/4;case zo:case Ho:return Math.max(s,8)*Math.max(t,8)/2;case Wo:case Xo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case qo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case $o:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case jo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case el:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case il:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case nl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case sl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case rl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case al:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ol:case ll:case cl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case hl:case ul:return Math.ceil(s/4)*Math.ceil(t/4)*8;case dl:case fl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function nm(s){switch(s){case Xi:case Fc:return{byteLength:1,components:1};case hr:case Nc:case Jn:return{byteLength:2,components:1};case Uo:case Fo:return{byteLength:2,components:4};case en:case Lo:case nn:return{byteLength:4,components:1};case Oc:case kc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Jd(){let s=null,t=!1,e=null,i=null;function n(r,a){e(r,a),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function rm(s){let t=new WeakMap;function e(o,l){let c=o.array,d=o.usage,u=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,d),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let d=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,d);else{u.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<u.length;f++){let m=u[h],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++h,u[h]=x)}u.length=h+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];s.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var am=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,om=`#ifdef USE_ALPHAHASH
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
#endif`,lm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dm=`#ifdef USE_AOMAP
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
#endif`,fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pm=`#ifdef USE_BATCHING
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
#endif`,mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ym=`#ifdef USE_IRIDESCENCE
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
#endif`,_m=`#ifdef USE_BUMPMAP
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
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rm=`#define PI 3.141592653589793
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
} // validated`,Pm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Im=`vec3 transformedNormal = objectNormal;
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
#endif`,Dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Um=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Om=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,km=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ym=`#ifdef USE_GRADIENTMAP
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
}`,Zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$m=`uniform bool receiveShadow;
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
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n0=`PhysicalMaterial material;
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
#endif`,s0=`struct PhysicalMaterial {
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
}`,r0=`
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
#endif`,a0=`#if defined( RE_IndirectDiffuse )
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
#endif`,o0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m0=`#if defined( USE_POINTS_UV )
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
#endif`,g0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b0=`#ifdef USE_MORPHTARGETS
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
#endif`,M0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,T0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,C0=`#ifdef USE_NORMALMAP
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
#endif`,R0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,B0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,V0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,W0=`float getShadowMask() {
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
}`,X0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q0=`#ifdef USE_SKINNING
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
#endif`,Y0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Z0=`#ifdef USE_SKINNING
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
#endif`,J0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q0=`#ifdef USE_TRANSMISSION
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
#endif`,t1=`#ifdef USE_TRANSMISSION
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
#endif`,e1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,r1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a1=`uniform sampler2D t2D;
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
}`,o1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u1=`#include <common>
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
}`,d1=`#if DEPTH_PACKING == 3200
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
}`,f1=`#define DISTANCE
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
}`,p1=`#define DISTANCE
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
}`,m1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x1=`uniform float scale;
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
}`,v1=`uniform vec3 diffuse;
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
}`,y1=`#include <common>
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
}`,_1=`uniform vec3 diffuse;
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
}`,b1=`#define LAMBERT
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
}`,M1=`#define LAMBERT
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
}`,S1=`#define MATCAP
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
}`,w1=`#define MATCAP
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
}`,T1=`#define NORMAL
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
}`,A1=`#define NORMAL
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
}`,E1=`#define PHONG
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
}`,C1=`#define PHONG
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
}`,R1=`#define STANDARD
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
}`,P1=`#define STANDARD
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
}`,I1=`#define TOON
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
}`,D1=`#define TOON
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
}`,L1=`uniform float size;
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
}`,U1=`uniform vec3 diffuse;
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
}`,F1=`#include <common>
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
}`,N1=`uniform vec3 color;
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
}`,O1=`uniform float rotation;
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
}`,k1=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:am,alphahash_pars_fragment:om,alphamap_fragment:lm,alphamap_pars_fragment:cm,alphatest_fragment:hm,alphatest_pars_fragment:um,aomap_fragment:dm,aomap_pars_fragment:fm,batching_pars_vertex:pm,batching_vertex:mm,begin_vertex:gm,beginnormal_vertex:xm,bsdfs:vm,iridescence_fragment:ym,bumpmap_pars_fragment:_m,clipping_planes_fragment:bm,clipping_planes_pars_fragment:Mm,clipping_planes_pars_vertex:Sm,clipping_planes_vertex:wm,color_fragment:Tm,color_pars_fragment:Am,color_pars_vertex:Em,color_vertex:Cm,common:Rm,cube_uv_reflection_fragment:Pm,defaultnormal_vertex:Im,displacementmap_pars_vertex:Dm,displacementmap_vertex:Lm,emissivemap_fragment:Um,emissivemap_pars_fragment:Fm,colorspace_fragment:Nm,colorspace_pars_fragment:Om,envmap_fragment:km,envmap_common_pars_fragment:Bm,envmap_pars_fragment:zm,envmap_pars_vertex:Vm,envmap_physical_pars_fragment:jm,envmap_vertex:Hm,fog_vertex:Gm,fog_pars_vertex:Wm,fog_fragment:Xm,fog_pars_fragment:qm,gradientmap_pars_fragment:Ym,lightmap_pars_fragment:Zm,lights_lambert_fragment:Jm,lights_lambert_pars_fragment:Km,lights_pars_begin:$m,lights_toon_fragment:Qm,lights_toon_pars_fragment:t0,lights_phong_fragment:e0,lights_phong_pars_fragment:i0,lights_physical_fragment:n0,lights_physical_pars_fragment:s0,lights_fragment_begin:r0,lights_fragment_maps:a0,lights_fragment_end:o0,logdepthbuf_fragment:l0,logdepthbuf_pars_fragment:c0,logdepthbuf_pars_vertex:h0,logdepthbuf_vertex:u0,map_fragment:d0,map_pars_fragment:f0,map_particle_fragment:p0,map_particle_pars_fragment:m0,metalnessmap_fragment:g0,metalnessmap_pars_fragment:x0,morphinstance_vertex:v0,morphcolor_vertex:y0,morphnormal_vertex:_0,morphtarget_pars_vertex:b0,morphtarget_vertex:M0,normal_fragment_begin:S0,normal_fragment_maps:w0,normal_pars_fragment:T0,normal_pars_vertex:A0,normal_vertex:E0,normalmap_pars_fragment:C0,clearcoat_normal_fragment_begin:R0,clearcoat_normal_fragment_maps:P0,clearcoat_pars_fragment:I0,iridescence_pars_fragment:D0,opaque_fragment:L0,packing:U0,premultiplied_alpha_fragment:F0,project_vertex:N0,dithering_fragment:O0,dithering_pars_fragment:k0,roughnessmap_fragment:B0,roughnessmap_pars_fragment:z0,shadowmap_pars_fragment:V0,shadowmap_pars_vertex:H0,shadowmap_vertex:G0,shadowmask_pars_fragment:W0,skinbase_vertex:X0,skinning_pars_vertex:q0,skinning_vertex:Y0,skinnormal_vertex:Z0,specularmap_fragment:J0,specularmap_pars_fragment:K0,tonemapping_fragment:$0,tonemapping_pars_fragment:j0,transmission_fragment:Q0,transmission_pars_fragment:t1,uv_pars_fragment:e1,uv_pars_vertex:i1,uv_vertex:n1,worldpos_vertex:s1,background_vert:r1,background_frag:a1,backgroundCube_vert:o1,backgroundCube_frag:l1,cube_vert:c1,cube_frag:h1,depth_vert:u1,depth_frag:d1,distanceRGBA_vert:f1,distanceRGBA_frag:p1,equirect_vert:m1,equirect_frag:g1,linedashed_vert:x1,linedashed_frag:v1,meshbasic_vert:y1,meshbasic_frag:_1,meshlambert_vert:b1,meshlambert_frag:M1,meshmatcap_vert:S1,meshmatcap_frag:w1,meshnormal_vert:T1,meshnormal_frag:A1,meshphong_vert:E1,meshphong_frag:C1,meshphysical_vert:R1,meshphysical_frag:P1,meshtoon_vert:I1,meshtoon_frag:D1,points_vert:L1,points_frag:U1,shadow_vert:F1,shadow_frag:N1,sprite_vert:O1,sprite_frag:k1},Lt={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},gn={basic:{uniforms:pi([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:pi([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new be(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:pi([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:pi([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:pi([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new be(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:pi([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:pi([Lt.points,Lt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:pi([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:pi([Lt.common,Lt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:pi([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:pi([Lt.sprite,Lt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:pi([Lt.common,Lt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:pi([Lt.lights,Lt.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};gn.physical={uniforms:pi([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var pl={r:0,b:0,g:0},As=new Ei,B1=new Ie;function z1(s,t,e,i,n,r,a){let o=new be(0),l=r===!0?0:1,c,d,u=null,h=0,f=null;function m(T){let M=T.isScene===!0?T.background:null;return M&&M.isTexture&&(M=(T.backgroundBlurriness>0?e:t).get(M)),M}function x(T){let M=!1,R=m(T);R===null?p(o,l):R&&R.isColor&&(p(R,1),M=!0);let C=s.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(T,M){let R=m(M);R&&(R.isCubeTexture||R.mapping===ua)?(d===void 0&&(d=new Oe(new ar(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:Ts(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(C,I,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),As.copy(M.backgroundRotation),As.x*=-1,As.y*=-1,As.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),d.material.uniforms.envMap.value=R,d.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(B1.makeRotationFromEuler(As)),d.material.toneMapped=me.getTransfer(R.colorSpace)!==Te,(u!==R||h!==R.version||f!==s.toneMapping)&&(d.material.needsUpdate=!0,u=R,h=R.version,f=s.toneMapping),d.layers.enableAll(),T.unshift(d,d.geometry,d.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new Oe(new pn(2,2),new We({name:"BackgroundMaterial",uniforms:Ts(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=me.getTransfer(R.colorSpace)!==Te,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||h!==R.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=R,h=R.version,f=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function p(T,M){T.getRGB(pl,Yc(s)),i.buffers.color.setClear(pl.r,pl.g,pl.b,M,a)}function E(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,M=1){o.set(T),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,p(o,l)},render:x,addToRenderList:g,dispose:E}}function V1(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=h(null),r=n,a=!1;function o(w,U,W,J,K){let rt=!1,k=u(J,W,U);r!==k&&(r=k,c(r.object)),rt=f(w,J,W,K),rt&&m(w,J,W,K),K!==null&&t.update(K,s.ELEMENT_ARRAY_BUFFER),(rt||a)&&(a=!1,M(w,U,W,J),K!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return s.createVertexArray()}function c(w){return s.bindVertexArray(w)}function d(w){return s.deleteVertexArray(w)}function u(w,U,W){let J=W.wireframe===!0,K=i[w.id];K===void 0&&(K={},i[w.id]=K);let rt=K[U.id];rt===void 0&&(rt={},K[U.id]=rt);let k=rt[J];return k===void 0&&(k=h(l()),rt[J]=k),k}function h(w){let U=[],W=[],J=[];for(let K=0;K<e;K++)U[K]=0,W[K]=0,J[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:W,attributeDivisors:J,object:w,attributes:{},index:null}}function f(w,U,W,J){let K=r.attributes,rt=U.attributes,k=0,tt=W.getAttributes();for(let H in tt)if(tt[H].location>=0){let ft=K[H],Pt=rt[H];if(Pt===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(Pt=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(Pt=w.instanceColor)),ft===void 0||ft.attribute!==Pt||Pt&&ft.data!==Pt.data)return!0;k++}return r.attributesNum!==k||r.index!==J}function m(w,U,W,J){let K={},rt=U.attributes,k=0,tt=W.getAttributes();for(let H in tt)if(tt[H].location>=0){let ft=rt[H];ft===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(ft=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(ft=w.instanceColor));let Pt={};Pt.attribute=ft,ft&&ft.data&&(Pt.data=ft.data),K[H]=Pt,k++}r.attributes=K,r.attributesNum=k,r.index=J}function x(){let w=r.newAttributes;for(let U=0,W=w.length;U<W;U++)w[U]=0}function g(w){p(w,0)}function p(w,U){let W=r.newAttributes,J=r.enabledAttributes,K=r.attributeDivisors;W[w]=1,J[w]===0&&(s.enableVertexAttribArray(w),J[w]=1),K[w]!==U&&(s.vertexAttribDivisor(w,U),K[w]=U)}function E(){let w=r.newAttributes,U=r.enabledAttributes;for(let W=0,J=U.length;W<J;W++)U[W]!==w[W]&&(s.disableVertexAttribArray(W),U[W]=0)}function T(w,U,W,J,K,rt,k){k===!0?s.vertexAttribIPointer(w,U,W,K,rt):s.vertexAttribPointer(w,U,W,J,K,rt)}function M(w,U,W,J){x();let K=J.attributes,rt=W.getAttributes(),k=U.defaultAttributeValues;for(let tt in rt){let H=rt[tt];if(H.location>=0){let pt=K[tt];if(pt===void 0&&(tt==="instanceMatrix"&&w.instanceMatrix&&(pt=w.instanceMatrix),tt==="instanceColor"&&w.instanceColor&&(pt=w.instanceColor)),pt!==void 0){let ft=pt.normalized,Pt=pt.itemSize,Ht=t.get(pt);if(Ht===void 0)continue;let ee=Ht.buffer,pe=Ht.type,se=Ht.bytesPerElement,nt=pe===s.INT||pe===s.UNSIGNED_INT||pt.gpuType===Lo;if(pt.isInterleavedBufferAttribute){let vt=pt.data,y=vt.stride,et=pt.offset;if(vt.isInstancedInterleavedBuffer){for(let X=0;X<H.locationSize;X++)p(H.location+X,vt.meshPerAttribute);w.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let X=0;X<H.locationSize;X++)g(H.location+X);s.bindBuffer(s.ARRAY_BUFFER,ee);for(let X=0;X<H.locationSize;X++)T(H.location+X,Pt/H.locationSize,pe,ft,y*se,(et+Pt/H.locationSize*X)*se,nt)}else{if(pt.isInstancedBufferAttribute){for(let vt=0;vt<H.locationSize;vt++)p(H.location+vt,pt.meshPerAttribute);w.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let vt=0;vt<H.locationSize;vt++)g(H.location+vt);s.bindBuffer(s.ARRAY_BUFFER,ee);for(let vt=0;vt<H.locationSize;vt++)T(H.location+vt,Pt/H.locationSize,pe,ft,Pt*se,Pt/H.locationSize*vt*se,nt)}}else if(k!==void 0){let ft=k[tt];if(ft!==void 0)switch(ft.length){case 2:s.vertexAttrib2fv(H.location,ft);break;case 3:s.vertexAttrib3fv(H.location,ft);break;case 4:s.vertexAttrib4fv(H.location,ft);break;default:s.vertexAttrib1fv(H.location,ft)}}}}E()}function R(){F();for(let w in i){let U=i[w];for(let W in U){let J=U[W];for(let K in J)d(J[K].object),delete J[K];delete U[W]}delete i[w]}}function C(w){if(i[w.id]===void 0)return;let U=i[w.id];for(let W in U){let J=U[W];for(let K in J)d(J[K].object),delete J[K];delete U[W]}delete i[w.id]}function I(w){for(let U in i){let W=i[U];if(W[w.id]===void 0)continue;let J=W[w.id];for(let K in J)d(J[K].object),delete J[K];delete W[w.id]}}function F(){A(),a=!0,r!==n&&(r=n,c(r.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:F,resetDefaultState:A,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:g,disableUnusedAttributes:E}}function H1(s,t,e){let i;function n(c){i=c}function r(c,d){s.drawArrays(i,c,d),e.update(d,i,1)}function a(c,d,u){u!==0&&(s.drawArraysInstanced(i,c,d,u),e.update(d,i,u))}function o(c,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,u);let f=0;for(let m=0;m<u;m++)f+=d[m];e.update(f,i,1)}function l(c,d,u,h){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],d[m],h[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,d,0,h,0,u);let m=0;for(let x=0;x<u;x++)m+=d[x]*h[x];e.update(m,i,1)}}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function G1(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(I){return!(I!==Ci&&i.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let F=I===Jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Xi&&i.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==nn&&!F)}function l(I){if(I==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let u=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,C=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:E,maxVaryings:T,maxFragmentUniforms:M,vertexTextures:R,maxSamples:C}}function W1(s){let t=this,e=null,i=0,n=!1,r=!1,a=new cn,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let f=u.length!==0||h||i!==0||n;return n=h,i=u.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=d(u,h,0)},this.setState=function(u,h,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!n||m===null||m.length===0||r&&!g)r?d(null):c();else{let E=r?0:i,T=E*4,M=p.clippingState||null;l.value=M,M=d(m,h,T,f);for(let R=0;R!==T;++R)M[R]=e[R];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(u,h,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,E=h.matrixWorldInverse;o.getNormalMatrix(E),(g===null||g.length<p)&&(g=new Float32Array(p));for(let T=0,M=f;T!==x;++T,M+=4)a.copy(u[T]).applyMatrix4(E,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function X1(s){let t=new WeakMap;function e(a,o){return o===Po?a.mapping=Ss:o===Io&&(a.mapping=ws),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Po||o===Io)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ho(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",n),e(c.texture,a.mapping)}else return null}}return a}function n(a){let o=a.target;o.removeEventListener("dispose",n);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var gr=4,Ad=[.125,.215,.35,.446,.526,.582],Rs=20,$c=new Ms,Ed=new be,jc=null,Qc=0,th=0,eh=!1,Cs=(1+Math.sqrt(5))/2,mr=1/Cs,Cd=[new O(-Cs,mr,0),new O(Cs,mr,0),new O(-mr,0,Cs),new O(mr,0,Cs),new O(0,Cs,-mr),new O(0,Cs,mr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],q1=new O,xl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=q1}=r;jc=this._renderer.getRenderTarget(),Qc=this._renderer.getActiveCubeFace(),th=this._renderer.getActiveMipmapLevel(),eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,n,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Id(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(jc,Qc,th),this._renderer.xr.enabled=eh,t.scissorTest=!1,ml(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ss||t.mapping===ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),jc=this._renderer.getRenderTarget(),Qc=this._renderer.getActiveCubeFace(),th=this._renderer.getActiveMipmapLevel(),eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:Jn,format:Ci,colorSpace:vs,depthBuffer:!1},n=Rd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rd(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Y1(r)),this._blurMaterial=Z1(r,t,e)}return n}_compileMaterial(t){let e=new Oe(this._lodPlanes[0],t);this._renderer.compile(e,$c)}_sceneToCubeUV(t,e,i,n,r){let l=new di(90,1,e,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Ed),u.toneMapping=Dn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null));let x=new jr({name:"PMREM.Background",side:Mi,depthWrite:!1,depthTest:!1}),g=new Oe(new ar,x),p=!1,E=t.background;E?E.isColor&&(x.color.copy(E),t.background=null,p=!0):(x.color.copy(Ed),p=!0);for(let T=0;T<6;T++){let M=T%3;M===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[T],r.y,r.z)):M===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[T]));let R=this._cubeSize;ml(n,M*R,T>2?R:0,R,R),u.setRenderTarget(n),p&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=E}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===Ss||t.mapping===ws;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Id()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pd());let r=n?this._cubemapMaterial:this._equirectMaterial,a=new Oe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;ml(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,$c)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Cd[(n-r-1)%Cd.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,n,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",r),this._halfBlur(a,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,u=new Oe(this._lodPlanes[n],c),h=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Rs-1),x=r/m,g=isFinite(r)?1+Math.floor(d*x):Rs;g>Rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Rs}`);let p=[],E=0;for(let I=0;I<Rs;++I){let F=I/x,A=Math.exp(-F*F/2);p.push(A),I===0?E+=A:I<g&&(E+=2*A)}for(let I=0;I<p.length;I++)p[I]=p[I]/E;h.envMap.value=t.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:T}=this;h.dTheta.value=m,h.mipInt.value=T-i;let M=this._sizeLods[n],R=3*M*(n>T-gr?n-T+gr:0),C=4*(this._cubeSize-M);ml(e,R,C,3*M,2*M),l.setRenderTarget(e),l.render(u,$c)}};function Y1(s){let t=[],e=[],i=[],n=s,r=s-gr+1+Ad.length;for(let a=0;a<r;a++){let o=Math.pow(2,n);e.push(o);let l=1/o;a>s-gr?l=Ad[a-s+gr-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),d=-c,u=1+c,h=[d,d,u,d,u,u,d,d,u,u,d,u],f=6,m=6,x=3,g=2,p=1,E=new Float32Array(x*m*f),T=new Float32Array(g*m*f),M=new Float32Array(p*m*f);for(let C=0;C<f;C++){let I=C%3*2/3-1,F=C>2?0:-1,A=[I,F,0,I+2/3,F,0,I+2/3,F+1,0,I,F,0,I+2/3,F+1,0,I,F+1,0];E.set(A,x*m*C),T.set(h,g*m*C);let w=[C,C,C,C,C,C];M.set(w,p*m*C)}let R=new fi;R.setAttribute("position",new Ai(E,x)),R.setAttribute("uv",new Ai(T,g)),R.setAttribute("faceIndex",new Ai(M,p)),t.push(R),n>gr&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Rd(s,t,e){let i=new Fi(s,t,e);return i.texture.mapping=ua,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ml(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function Z1(s,t,e){let i=new Float32Array(Rs),n=new O(0,1,0);return new We({name:"SphericalGaussianBlur",defines:{n:Rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:uh(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function Pd(){return new We({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uh(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function Id(){return new We({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function uh(){return`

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
	`}function J1(s){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Po||l===Io,d=l===Ss||l===ws;if(c||d){let u=t.get(o),h=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return e===null&&(e=new xl(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||d&&f&&n(f)?(e===null&&(e=new xl(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function n(o){let l=0,c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function K1(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&ir("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function $1(s,t,e,i){let n={},r=new WeakMap;function a(u){let h=u.target;h.index!==null&&t.remove(h.index);for(let m in h.attributes)t.remove(h.attributes[m]);h.removeEventListener("dispose",a),delete n[h.id];let f=r.get(h);f&&(t.remove(f),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(u,h){return n[h.id]===!0||(h.addEventListener("dispose",a),n[h.id]=!0,e.memory.geometries++),h}function l(u){let h=u.attributes;for(let f in h)t.update(h[f],s.ARRAY_BUFFER)}function c(u){let h=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let E=f.array;x=f.version;for(let T=0,M=E.length;T<M;T+=3){let R=E[T+0],C=E[T+1],I=E[T+2];h.push(R,C,C,I,I,R)}}else if(m!==void 0){let E=m.array;x=m.version;for(let T=0,M=E.length/3-1;T<M;T+=3){let R=T+0,C=T+1,I=T+2;h.push(R,C,C,I,I,R)}}else return;let g=new(qc(h)?ta:Qr)(h,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function d(u){let h=r.get(u);if(h){let f=u.index;f!==null&&h.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:d}}function j1(s,t,e){let i;function n(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){s.drawElements(i,f,r,h*a),e.update(f,i,1)}function c(h,f,m){m!==0&&(s.drawElementsInstanced(i,f,r,h*a,m),e.update(f,i,m))}function d(h,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,i,1)}function u(h,f,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)c(h[p]/a,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,h,0,x,0,m);let p=0;for(let E=0;E<m;E++)p+=f[E]*x[E];e.update(p,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function Q1(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function tg(s,t,e){let i=new WeakMap,n=new Ee;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0,h=i.get(o);if(h===void 0||h.count!==u){let A=function(){I.dispose(),i.delete(o),o.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],T=0;f===!0&&(T=1),m===!0&&(T=2),x===!0&&(T=3);let M=o.attributes.position.count*T,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let C=new Float32Array(M*R*4*u),I=new Kr(C,M,R,u);I.type=nn,I.needsUpdate=!0;let F=T*4;for(let w=0;w<u;w++){let U=g[w],W=p[w],J=E[w],K=M*R*4*w;for(let rt=0;rt<U.count;rt++){let k=rt*F;f===!0&&(n.fromBufferAttribute(U,rt),C[K+k+0]=n.x,C[K+k+1]=n.y,C[K+k+2]=n.z,C[K+k+3]=0),m===!0&&(n.fromBufferAttribute(W,rt),C[K+k+4]=n.x,C[K+k+5]=n.y,C[K+k+6]=n.z,C[K+k+7]=0),x===!0&&(n.fromBufferAttribute(J,rt),C[K+k+8]=n.x,C[K+k+9]=n.y,C[K+k+10]=n.z,C[K+k+11]=J.itemSize===4?n.w:1)}}h={count:u,texture:I,size:new ge(M,R)},i.set(o,h),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function eg(s,t,e,i){let n=new WeakMap;function r(l){let c=i.render.frame,d=l.geometry,u=t.get(l,d);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;n.get(h)!==c&&(h.update(),n.set(h,c))}return u}function a(){n=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Kd=new oi,Dd=new qn(1,1),$d=new Kr,jd=new sr,Qd=new ia,Ld=[],Ud=[],Fd=new Float32Array(16),Nd=new Float32Array(9),Od=new Float32Array(4);function vr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Ld[n];if(r===void 0&&(r=new Float32Array(n),Ld[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Qe(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function ti(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function yl(s,t){let e=Ud[t];e===void 0&&(e=new Int32Array(t),Ud[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function ig(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function ng(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;s.uniform2fv(this.addr,t),ti(e,t)}}function sg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;s.uniform3fv(this.addr,t),ti(e,t)}}function rg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;s.uniform4fv(this.addr,t),ti(e,t)}}function ag(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ti(e,t)}else{if(Qe(e,i))return;Od.set(i),s.uniformMatrix2fv(this.addr,!1,Od),ti(e,i)}}function og(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ti(e,t)}else{if(Qe(e,i))return;Nd.set(i),s.uniformMatrix3fv(this.addr,!1,Nd),ti(e,i)}}function lg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ti(e,t)}else{if(Qe(e,i))return;Fd.set(i),s.uniformMatrix4fv(this.addr,!1,Fd),ti(e,i)}}function cg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function hg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;s.uniform2iv(this.addr,t),ti(e,t)}}function ug(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;s.uniform3iv(this.addr,t),ti(e,t)}}function dg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;s.uniform4iv(this.addr,t),ti(e,t)}}function fg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function pg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;s.uniform2uiv(this.addr,t),ti(e,t)}}function mg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;s.uniform3uiv(this.addr,t),ti(e,t)}}function gg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;s.uniform4uiv(this.addr,t),ti(e,t)}}function xg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(Dd.compareFunction=Hc,r=Dd):r=Kd,e.setTexture2D(t||r,n)}function vg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||jd,n)}function yg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Qd,n)}function _g(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||$d,n)}function bg(s){switch(s){case 5126:return ig;case 35664:return ng;case 35665:return sg;case 35666:return rg;case 35674:return ag;case 35675:return og;case 35676:return lg;case 5124:case 35670:return cg;case 35667:case 35671:return hg;case 35668:case 35672:return ug;case 35669:case 35673:return dg;case 5125:return fg;case 36294:return pg;case 36295:return mg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return _g}}function Mg(s,t){s.uniform1fv(this.addr,t)}function Sg(s,t){let e=vr(t,this.size,2);s.uniform2fv(this.addr,e)}function wg(s,t){let e=vr(t,this.size,3);s.uniform3fv(this.addr,e)}function Tg(s,t){let e=vr(t,this.size,4);s.uniform4fv(this.addr,e)}function Ag(s,t){let e=vr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Eg(s,t){let e=vr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Cg(s,t){let e=vr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Rg(s,t){s.uniform1iv(this.addr,t)}function Pg(s,t){s.uniform2iv(this.addr,t)}function Ig(s,t){s.uniform3iv(this.addr,t)}function Dg(s,t){s.uniform4iv(this.addr,t)}function Lg(s,t){s.uniform1uiv(this.addr,t)}function Ug(s,t){s.uniform2uiv(this.addr,t)}function Fg(s,t){s.uniform3uiv(this.addr,t)}function Ng(s,t){s.uniform4uiv(this.addr,t)}function Og(s,t,e){let i=this.cache,n=t.length,r=yl(e,n);Qe(i,r)||(s.uniform1iv(this.addr,r),ti(i,r));for(let a=0;a!==n;++a)e.setTexture2D(t[a]||Kd,r[a])}function kg(s,t,e){let i=this.cache,n=t.length,r=yl(e,n);Qe(i,r)||(s.uniform1iv(this.addr,r),ti(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||jd,r[a])}function Bg(s,t,e){let i=this.cache,n=t.length,r=yl(e,n);Qe(i,r)||(s.uniform1iv(this.addr,r),ti(i,r));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||Qd,r[a])}function zg(s,t,e){let i=this.cache,n=t.length,r=yl(e,n);Qe(i,r)||(s.uniform1iv(this.addr,r),ti(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||$d,r[a])}function Vg(s){switch(s){case 5126:return Mg;case 35664:return Sg;case 35665:return wg;case 35666:return Tg;case 35674:return Ag;case 35675:return Eg;case 35676:return Cg;case 5124:case 35670:return Rg;case 35667:case 35671:return Pg;case 35668:case 35672:return Ig;case 35669:case 35673:return Dg;case 5125:return Lg;case 36294:return Ug;case 36295:return Fg;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return kg;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return zg}}var nh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=bg(e.type)}},sh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vg(e.type)}},rh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},ih=/(\w+)(\])?(\[|\.)?/g;function kd(s,t){s.seq.push(t),s.map[t.id]=t}function Hg(s,t,e){let i=s.name,n=i.length;for(ih.lastIndex=0;;){let r=ih.exec(i),a=ih.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){kd(e,c===void 0?new nh(o,s,t):new sh(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new rh(o),kd(e,u)),e=u}}}var xr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=t.getActiveUniform(e,n),a=t.getUniformLocation(e,r.name);Hg(r,a,this)}}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Bd(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Gg=37297,Wg=0;function Xg(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var zd=new Qt;function qg(s){me._getMatrix(zd,me.workingColorSpace,s);let t=`mat3( ${zd.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(s)){case Yr:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Vd(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Xg(s.getShaderSource(t),o)}else return r}function Yg(s,t){let e=qg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Zg(s,t){let e;switch(t){case id:e="Linear";break;case nd:e="Reinhard";break;case sd:e="Cineon";break;case rd:e="ACESFilmic";break;case od:e="AgX";break;case ld:e="Neutral";break;case ad:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gl=new O;function Jg(){me.getLuminanceCoefficients(gl);let s=gl.x.toFixed(4),t=gl.y.toFixed(4),e=gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function $g(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function jg(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function xa(s){return s!==""}function Hd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ah(s){return s.replace(Qg,ex)}var tx=new Map;function ex(s,t){let e=re[t];if(e===void 0){let i=tx.get(t);if(i!==void 0)e=re[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ah(e)}var ix=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wd(s){return s.replace(ix,nx)}function nx(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Xd(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function sx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Pc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Fu?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===mn&&(t="SHADOWMAP_TYPE_VSM"),t}function rx(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ss:case ws:t="ENVMAP_TYPE_CUBE";break;case ua:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ax(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ws&&(t="ENVMAP_MODE_REFRACTION"),t}function ox(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Lc:t="ENVMAP_BLENDING_MULTIPLY";break;case td:t="ENVMAP_BLENDING_MIX";break;case ed:t="ENVMAP_BLENDING_ADD";break}return t}function lx(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function cx(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=sx(e),c=rx(e),d=ax(e),u=ox(e),h=lx(e),f=Kg(e),m=$g(r),x=n.createProgram(),g,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(xa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(xa).join(`
`),p.length>0&&(p+=`
`)):(g=[Xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),p=[Xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Dn?"#define TONE_MAPPING":"",e.toneMapping!==Dn?re.tonemapping_pars_fragment:"",e.toneMapping!==Dn?Zg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,Yg("linearToOutputTexel",e.outputColorSpace),Jg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xa).join(`
`)),a=ah(a),a=Hd(a,e),a=Gd(a,e),o=ah(o),o=Hd(o,e),o=Gd(o,e),a=Wd(a),o=Wd(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=E+g+a,M=E+p+o,R=Bd(n,n.VERTEX_SHADER,T),C=Bd(n,n.FRAGMENT_SHADER,M);n.attachShader(x,R),n.attachShader(x,C),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function I(U){if(s.debug.checkShaderErrors){let W=n.getProgramInfoLog(x)||"",J=n.getShaderInfoLog(R)||"",K=n.getShaderInfoLog(C)||"",rt=W.trim(),k=J.trim(),tt=K.trim(),H=!0,pt=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,x,R,C);else{let ft=Vd(n,R,"vertex"),Pt=Vd(n,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+rt+`
`+ft+`
`+Pt)}else rt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",rt):(k===""||tt==="")&&(pt=!1);pt&&(U.diagnostics={runnable:H,programLog:rt,vertexShader:{log:k,prefix:g},fragmentShader:{log:tt,prefix:p}})}n.deleteShader(R),n.deleteShader(C),F=new xr(n,x),A=jg(n,x)}let F;this.getUniforms=function(){return F===void 0&&I(this),F};let A;this.getAttributes=function(){return A===void 0&&I(this),A};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=n.getProgramParameter(x,Gg)),w},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=C,this}var hx=0,oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new lh(t),e.set(t,i)),i}},lh=class{constructor(t){this.id=hx++,this.code=t,this.usedTimes=0}};function ux(s,t,e,i,n,r,a){let o=new rr,l=new oh,c=new Set,d=[],u=n.logarithmicDepthBuffer,h=n.vertexTextures,f=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(A){return c.add(A),A===0?"uv":`uv${A}`}function g(A,w,U,W,J){let K=W.fog,rt=J.geometry,k=A.isMeshStandardMaterial?W.environment:null,tt=(A.isMeshStandardMaterial?e:t).get(A.envMap||k),H=tt&&tt.mapping===ua?tt.image.height:null,pt=m[A.type];A.precision!==null&&(f=n.getMaxPrecision(A.precision),f!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",f,"instead."));let ft=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Pt=ft!==void 0?ft.length:0,Ht=0;rt.morphAttributes.position!==void 0&&(Ht=1),rt.morphAttributes.normal!==void 0&&(Ht=2),rt.morphAttributes.color!==void 0&&(Ht=3);let ee,pe,se,nt;if(pt){let ce=gn[pt];ee=ce.vertexShader,pe=ce.fragmentShader}else ee=A.vertexShader,pe=A.fragmentShader,l.update(A),se=l.getVertexShaderID(A),nt=l.getFragmentShaderID(A);let vt=s.getRenderTarget(),y=s.state.buffers.depth.getReversed(),et=J.isInstancedMesh===!0,X=J.isBatchedMesh===!0,at=!!A.map,ct=!!A.matcap,_=!!tt,mt=!!A.aoMap,At=!!A.lightMap,xt=!!A.bumpMap,ht=!!A.normalMap,D=!!A.displacementMap,B=!!A.emissiveMap,q=!!A.metalnessMap,z=!!A.roughnessMap,ut=A.anisotropy>0,b=A.clearcoat>0,v=A.dispersion>0,L=A.iridescence>0,Y=A.sheen>0,it=A.transmission>0,Z=ut&&!!A.anisotropyMap,lt=b&&!!A.clearcoatMap,N=b&&!!A.clearcoatNormalMap,st=b&&!!A.clearcoatRoughnessMap,bt=L&&!!A.iridescenceMap,j=L&&!!A.iridescenceThicknessMap,Rt=Y&&!!A.sheenColorMap,Bt=Y&&!!A.sheenRoughnessMap,Dt=!!A.specularMap,Mt=!!A.specularColorMap,St=!!A.specularIntensityMap,P=it&&!!A.transmissionMap,dt=it&&!!A.thicknessMap,wt=!!A.gradientMap,Ut=!!A.alphaMap,yt=A.alphaTest>0,ot=!!A.alphaHash,Vt=!!A.extensions,jt=Dn;A.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(jt=s.toneMapping);let fe={shaderID:pt,shaderType:A.type,shaderName:A.name,vertexShader:ee,fragmentShader:pe,defines:A.defines,customVertexShaderID:se,customFragmentShaderID:nt,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:f,batching:X,batchingColor:X&&J._colorsTexture!==null,instancing:et,instancingColor:et&&J.instanceColor!==null,instancingMorph:et&&J.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:vt===null?s.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:vs,alphaToCoverage:!!A.alphaToCoverage,map:at,matcap:ct,envMap:_,envMapMode:_&&tt.mapping,envMapCubeUVHeight:H,aoMap:mt,lightMap:At,bumpMap:xt,normalMap:ht,displacementMap:h&&D,emissiveMap:B,normalMapObjectSpace:ht&&A.normalMapType===fd,normalMapTangentSpace:ht&&A.normalMapType===dd,metalnessMap:q,roughnessMap:z,anisotropy:ut,anisotropyMap:Z,clearcoat:b,clearcoatMap:lt,clearcoatNormalMap:N,clearcoatRoughnessMap:st,dispersion:v,iridescence:L,iridescenceMap:bt,iridescenceThicknessMap:j,sheen:Y,sheenColorMap:Rt,sheenRoughnessMap:Bt,specularMap:Dt,specularColorMap:Mt,specularIntensityMap:St,transmission:it,transmissionMap:P,thicknessMap:dt,gradientMap:wt,opaque:A.transparent===!1&&A.blending===En&&A.alphaToCoverage===!1,alphaMap:Ut,alphaTest:yt,alphaHash:ot,combine:A.combine,mapUv:at&&x(A.map.channel),aoMapUv:mt&&x(A.aoMap.channel),lightMapUv:At&&x(A.lightMap.channel),bumpMapUv:xt&&x(A.bumpMap.channel),normalMapUv:ht&&x(A.normalMap.channel),displacementMapUv:D&&x(A.displacementMap.channel),emissiveMapUv:B&&x(A.emissiveMap.channel),metalnessMapUv:q&&x(A.metalnessMap.channel),roughnessMapUv:z&&x(A.roughnessMap.channel),anisotropyMapUv:Z&&x(A.anisotropyMap.channel),clearcoatMapUv:lt&&x(A.clearcoatMap.channel),clearcoatNormalMapUv:N&&x(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&x(A.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&x(A.iridescenceMap.channel),iridescenceThicknessMapUv:j&&x(A.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&x(A.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&x(A.sheenRoughnessMap.channel),specularMapUv:Dt&&x(A.specularMap.channel),specularColorMapUv:Mt&&x(A.specularColorMap.channel),specularIntensityMapUv:St&&x(A.specularIntensityMap.channel),transmissionMapUv:P&&x(A.transmissionMap.channel),thicknessMapUv:dt&&x(A.thicknessMap.channel),alphaMapUv:Ut&&x(A.alphaMap.channel),vertexTangents:!!rt.attributes.tangent&&(ht||ut),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!rt.attributes.uv&&(at||Ut),fog:!!K,useFog:A.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:y,skinning:J.isSkinnedMesh===!0,morphTargets:rt.morphAttributes.position!==void 0,morphNormals:rt.morphAttributes.normal!==void 0,morphColors:rt.morphAttributes.color!==void 0,morphTargetsCount:Pt,morphTextureStride:Ht,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:A.dithering,shadowMapEnabled:s.shadowMap.enabled&&U.length>0,shadowMapType:s.shadowMap.type,toneMapping:jt,decodeVideoTexture:at&&A.map.isVideoTexture===!0&&me.getTransfer(A.map.colorSpace)===Te,decodeVideoTextureEmissive:B&&A.emissiveMap.isVideoTexture===!0&&me.getTransfer(A.emissiveMap.colorSpace)===Te,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===je,flipSided:A.side===Mi,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Vt&&A.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&A.extensions.multiDraw===!0||X)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return fe.vertexUv1s=c.has(1),fe.vertexUv2s=c.has(2),fe.vertexUv3s=c.has(3),c.clear(),fe}function p(A){let w=[];if(A.shaderID?w.push(A.shaderID):(w.push(A.customVertexShaderID),w.push(A.customFragmentShaderID)),A.defines!==void 0)for(let U in A.defines)w.push(U),w.push(A.defines[U]);return A.isRawShaderMaterial===!1&&(E(w,A),T(w,A),w.push(s.outputColorSpace)),w.push(A.customProgramCacheKey),w.join()}function E(A,w){A.push(w.precision),A.push(w.outputColorSpace),A.push(w.envMapMode),A.push(w.envMapCubeUVHeight),A.push(w.mapUv),A.push(w.alphaMapUv),A.push(w.lightMapUv),A.push(w.aoMapUv),A.push(w.bumpMapUv),A.push(w.normalMapUv),A.push(w.displacementMapUv),A.push(w.emissiveMapUv),A.push(w.metalnessMapUv),A.push(w.roughnessMapUv),A.push(w.anisotropyMapUv),A.push(w.clearcoatMapUv),A.push(w.clearcoatNormalMapUv),A.push(w.clearcoatRoughnessMapUv),A.push(w.iridescenceMapUv),A.push(w.iridescenceThicknessMapUv),A.push(w.sheenColorMapUv),A.push(w.sheenRoughnessMapUv),A.push(w.specularMapUv),A.push(w.specularColorMapUv),A.push(w.specularIntensityMapUv),A.push(w.transmissionMapUv),A.push(w.thicknessMapUv),A.push(w.combine),A.push(w.fogExp2),A.push(w.sizeAttenuation),A.push(w.morphTargetsCount),A.push(w.morphAttributeCount),A.push(w.numDirLights),A.push(w.numPointLights),A.push(w.numSpotLights),A.push(w.numSpotLightMaps),A.push(w.numHemiLights),A.push(w.numRectAreaLights),A.push(w.numDirLightShadows),A.push(w.numPointLightShadows),A.push(w.numSpotLightShadows),A.push(w.numSpotLightShadowsWithMaps),A.push(w.numLightProbes),A.push(w.shadowMapType),A.push(w.toneMapping),A.push(w.numClippingPlanes),A.push(w.numClipIntersection),A.push(w.depthPacking)}function T(A,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),A.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),A.push(o.mask)}function M(A){let w=m[A.type],U;if(w){let W=gn[w];U=wd.clone(W.uniforms)}else U=A.uniforms;return U}function R(A,w){let U;for(let W=0,J=d.length;W<J;W++){let K=d[W];if(K.cacheKey===w){U=K,++U.usedTimes;break}}return U===void 0&&(U=new cx(s,w,A,r),d.push(U)),U}function C(A){if(--A.usedTimes===0){let w=d.indexOf(A);d[w]=d[d.length-1],d.pop(),A.destroy()}}function I(A){l.remove(A)}function F(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:R,releaseProgram:C,releaseShaderCache:I,programs:d,dispose:F}}function dx(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function fx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function qd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Yd(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u,h,f,m,x,g){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:h,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},s[t]=p):(p.id=u.id,p.object=u,p.geometry=h,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function o(u,h,f,m,x,g){let p=a(u,h,f,m,x,g);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function l(u,h,f,m,x,g){let p=a(u,h,f,m,x,g);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function c(u,h){e.length>1&&e.sort(u||fx),i.length>1&&i.sort(h||qd),n.length>1&&n.sort(h||qd)}function d(){for(let u=t,h=s.length;u<h;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:o,unshift:l,finish:d,sort:c}}function px(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Yd,s.set(i,[a])):n>=r.length?(a=new Yd,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function mx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new be};break;case"SpotLight":e={position:new O,direction:new O,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new be,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new be,groundColor:new be};break;case"RectAreaLight":e={color:new be,position:new O,halfWidth:new O,halfHeight:new O};break}return s[t.id]=e,e}}}function gx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var xx=0;function vx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function yx(s){let t=new mx,e=gx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let n=new O,r=new Ie,a=new Ie;function o(c){let d=0,u=0,h=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,E=0,T=0,M=0,R=0,C=0,I=0;c.sort(vx);for(let A=0,w=c.length;A<w;A++){let U=c[A],W=U.color,J=U.intensity,K=U.distance,rt=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)d+=W.r*J,u+=W.g*J,h+=W.b*J;else if(U.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(U.sh.coefficients[k],J);I++}else if(U.isDirectionalLight){let k=t.get(U);if(k.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let tt=U.shadow,H=e.get(U);H.shadowIntensity=tt.intensity,H.shadowBias=tt.bias,H.shadowNormalBias=tt.normalBias,H.shadowRadius=tt.radius,H.shadowMapSize=tt.mapSize,i.directionalShadow[f]=H,i.directionalShadowMap[f]=rt,i.directionalShadowMatrix[f]=U.shadow.matrix,E++}i.directional[f]=k,f++}else if(U.isSpotLight){let k=t.get(U);k.position.setFromMatrixPosition(U.matrixWorld),k.color.copy(W).multiplyScalar(J),k.distance=K,k.coneCos=Math.cos(U.angle),k.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),k.decay=U.decay,i.spot[x]=k;let tt=U.shadow;if(U.map&&(i.spotLightMap[R]=U.map,R++,tt.updateMatrices(U),U.castShadow&&C++),i.spotLightMatrix[x]=tt.matrix,U.castShadow){let H=e.get(U);H.shadowIntensity=tt.intensity,H.shadowBias=tt.bias,H.shadowNormalBias=tt.normalBias,H.shadowRadius=tt.radius,H.shadowMapSize=tt.mapSize,i.spotShadow[x]=H,i.spotShadowMap[x]=rt,M++}x++}else if(U.isRectAreaLight){let k=t.get(U);k.color.copy(W).multiplyScalar(J),k.halfWidth.set(U.width*.5,0,0),k.halfHeight.set(0,U.height*.5,0),i.rectArea[g]=k,g++}else if(U.isPointLight){let k=t.get(U);if(k.color.copy(U.color).multiplyScalar(U.intensity),k.distance=U.distance,k.decay=U.decay,U.castShadow){let tt=U.shadow,H=e.get(U);H.shadowIntensity=tt.intensity,H.shadowBias=tt.bias,H.shadowNormalBias=tt.normalBias,H.shadowRadius=tt.radius,H.shadowMapSize=tt.mapSize,H.shadowCameraNear=tt.camera.near,H.shadowCameraFar=tt.camera.far,i.pointShadow[m]=H,i.pointShadowMap[m]=rt,i.pointShadowMatrix[m]=U.shadow.matrix,T++}i.point[m]=k,m++}else if(U.isHemisphereLight){let k=t.get(U);k.skyColor.copy(U.color).multiplyScalar(J),k.groundColor.copy(U.groundColor).multiplyScalar(J),i.hemi[p]=k,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Lt.LTC_FLOAT_1,i.rectAreaLTC2=Lt.LTC_FLOAT_2):(i.rectAreaLTC1=Lt.LTC_HALF_1,i.rectAreaLTC2=Lt.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=h;let F=i.hash;(F.directionalLength!==f||F.pointLength!==m||F.spotLength!==x||F.rectAreaLength!==g||F.hemiLength!==p||F.numDirectionalShadows!==E||F.numPointShadows!==T||F.numSpotShadows!==M||F.numSpotMaps!==R||F.numLightProbes!==I)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=M+R-C,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=I,F.directionalLength=f,F.pointLength=m,F.spotLength=x,F.rectAreaLength=g,F.hemiLength=p,F.numDirectionalShadows=E,F.numPointShadows=T,F.numSpotShadows=M,F.numSpotMaps=R,F.numLightProbes=I,i.version=xx++)}function l(c,d){let u=0,h=0,f=0,m=0,x=0,g=d.matrixWorldInverse;for(let p=0,E=c.length;p<E;p++){let T=c[p];if(T.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(T.matrixWorld),n.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(g),u++}else if(T.isSpotLight){let M=i.spot[f];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(T.matrixWorld),n.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(g),f++}else if(T.isRectAreaLight){let M=i.rectArea[m];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(g),a.identity(),r.copy(T.matrixWorld),r.premultiply(g),a.extractRotation(r),M.halfWidth.set(T.width*.5,0,0),M.halfHeight.set(0,T.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),m++}else if(T.isPointLight){let M=i.point[h];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(g),h++}else if(T.isHemisphereLight){let M=i.hemi[x];M.direction.setFromMatrixPosition(T.matrixWorld),M.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:i}}function Zd(s){let t=new yx(s),e=[],i=[];function n(d){c.camera=d,e.length=0,i.length=0}function r(d){e.push(d)}function a(d){i.push(d)}function o(){t.setup(e)}function l(d){t.setupView(e,d)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function _x(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Zd(s),t.set(n,[o])):r>=a.length?(o=new Zd(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var bx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mx=`uniform sampler2D shadow_pass;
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
}`;function Sx(s,t,e){let i=new _s,n=new ge,r=new ge,a=new Ee,o=new cr({depthPacking:ud}),l=new uo,c={},d=e.maxTextureSize,u={[An]:Mi,[Mi]:An,[je]:je},h=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:bx,fragmentShader:Mx}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let m=new fi;m.setAttribute("position",new Ai(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Oe(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pc;let p=this.type;this.render=function(C,I,F){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let A=s.getRenderTarget(),w=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),W=s.state;W.setBlending(Pn),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let J=p!==mn&&this.type===mn,K=p===mn&&this.type!==mn;for(let rt=0,k=C.length;rt<k;rt++){let tt=C[rt],H=tt.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);let pt=H.getFrameExtents();if(n.multiply(pt),r.copy(H.mapSize),(n.x>d||n.y>d)&&(n.x>d&&(r.x=Math.floor(d/pt.x),n.x=r.x*pt.x,H.mapSize.x=r.x),n.y>d&&(r.y=Math.floor(d/pt.y),n.y=r.y*pt.y,H.mapSize.y=r.y)),H.map===null||J===!0||K===!0){let Pt=this.type!==mn?{minFilter:ri,magFilter:ri}:{};H.map!==null&&H.map.dispose(),H.map=new Fi(n.x,n.y,Pt),H.map.texture.name=tt.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();let ft=H.getViewportCount();for(let Pt=0;Pt<ft;Pt++){let Ht=H.getViewport(Pt);a.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),W.viewport(a),H.updateMatrices(tt,Pt),i=H.getFrustum(),M(I,F,H.camera,tt,this.type)}H.isPointLightShadow!==!0&&this.type===mn&&E(H,F),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(A,w,U)};function E(C,I){let F=t.update(x);h.defines.VSM_SAMPLES!==C.blurSamples&&(h.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Fi(n.x,n.y)),h.uniforms.shadow_pass.value=C.map.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(I,null,F,h,x,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(I,null,F,f,x,null)}function T(C,I,F,A){let w=null,U=F.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(U!==void 0)w=U;else if(w=F.isPointLight===!0?l:o,s.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let W=w.uuid,J=I.uuid,K=c[W];K===void 0&&(K={},c[W]=K);let rt=K[J];rt===void 0&&(rt=w.clone(),K[J]=rt,I.addEventListener("dispose",R)),w=rt}if(w.visible=I.visible,w.wireframe=I.wireframe,A===mn?w.side=I.shadowSide!==null?I.shadowSide:I.side:w.side=I.shadowSide!==null?I.shadowSide:u[I.side],w.alphaMap=I.alphaMap,w.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,w.map=I.map,w.clipShadows=I.clipShadows,w.clippingPlanes=I.clippingPlanes,w.clipIntersection=I.clipIntersection,w.displacementMap=I.displacementMap,w.displacementScale=I.displacementScale,w.displacementBias=I.displacementBias,w.wireframeLinewidth=I.wireframeLinewidth,w.linewidth=I.linewidth,F.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let W=s.properties.get(w);W.light=F}return w}function M(C,I,F,A,w){if(C.visible===!1)return;if(C.layers.test(I.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&w===mn)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,C.matrixWorld);let J=t.update(C),K=C.material;if(Array.isArray(K)){let rt=J.groups;for(let k=0,tt=rt.length;k<tt;k++){let H=rt[k],pt=K[H.materialIndex];if(pt&&pt.visible){let ft=T(C,pt,A,w);C.onBeforeShadow(s,C,I,F,J,ft,H),s.renderBufferDirect(F,null,J,ft,C,H),C.onAfterShadow(s,C,I,F,J,ft,H)}}}else if(K.visible){let rt=T(C,K,A,w);C.onBeforeShadow(s,C,I,F,J,rt,null),s.renderBufferDirect(F,null,J,rt,C,null),C.onAfterShadow(s,C,I,F,J,rt,null)}}let W=C.children;for(let J=0,K=W.length;J<K;J++)M(W[J],I,F,A,w)}function R(C){C.target.removeEventListener("dispose",R);for(let F in c){let A=c[F],w=C.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}var wx={[So]:wo,[To]:Co,[Ao]:Ro,[xs]:Eo,[wo]:So,[Co]:To,[Ro]:Ao,[Eo]:xs};function Tx(s,t){function e(){let P=!1,dt=new Ee,wt=null,Ut=new Ee(0,0,0,0);return{setMask:function(yt){wt!==yt&&!P&&(s.colorMask(yt,yt,yt,yt),wt=yt)},setLocked:function(yt){P=yt},setClear:function(yt,ot,Vt,jt,fe){fe===!0&&(yt*=jt,ot*=jt,Vt*=jt),dt.set(yt,ot,Vt,jt),Ut.equals(dt)===!1&&(s.clearColor(yt,ot,Vt,jt),Ut.copy(dt))},reset:function(){P=!1,wt=null,Ut.set(-1,0,0,0)}}}function i(){let P=!1,dt=!1,wt=null,Ut=null,yt=null;return{setReversed:function(ot){if(dt!==ot){let Vt=t.get("EXT_clip_control");ot?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),dt=ot;let jt=yt;yt=null,this.setClear(jt)}},getReversed:function(){return dt},setTest:function(ot){ot?vt(s.DEPTH_TEST):y(s.DEPTH_TEST)},setMask:function(ot){wt!==ot&&!P&&(s.depthMask(ot),wt=ot)},setFunc:function(ot){if(dt&&(ot=wx[ot]),Ut!==ot){switch(ot){case So:s.depthFunc(s.NEVER);break;case wo:s.depthFunc(s.ALWAYS);break;case To:s.depthFunc(s.LESS);break;case xs:s.depthFunc(s.LEQUAL);break;case Ao:s.depthFunc(s.EQUAL);break;case Eo:s.depthFunc(s.GEQUAL);break;case Co:s.depthFunc(s.GREATER);break;case Ro:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ut=ot}},setLocked:function(ot){P=ot},setClear:function(ot){yt!==ot&&(dt&&(ot=1-ot),s.clearDepth(ot),yt=ot)},reset:function(){P=!1,wt=null,Ut=null,yt=null,dt=!1}}}function n(){let P=!1,dt=null,wt=null,Ut=null,yt=null,ot=null,Vt=null,jt=null,fe=null;return{setTest:function(ce){P||(ce?vt(s.STENCIL_TEST):y(s.STENCIL_TEST))},setMask:function(ce){dt!==ce&&!P&&(s.stencilMask(ce),dt=ce)},setFunc:function(ce,Ji,yi){(wt!==ce||Ut!==Ji||yt!==yi)&&(s.stencilFunc(ce,Ji,yi),wt=ce,Ut=Ji,yt=yi)},setOp:function(ce,Ji,yi){(ot!==ce||Vt!==Ji||jt!==yi)&&(s.stencilOp(ce,Ji,yi),ot=ce,Vt=Ji,jt=yi)},setLocked:function(ce){P=ce},setClear:function(ce){fe!==ce&&(s.clearStencil(ce),fe=ce)},reset:function(){P=!1,dt=null,wt=null,Ut=null,yt=null,ot=null,Vt=null,jt=null,fe=null}}}let r=new e,a=new i,o=new n,l=new WeakMap,c=new WeakMap,d={},u={},h=new WeakMap,f=[],m=null,x=!1,g=null,p=null,E=null,T=null,M=null,R=null,C=null,I=new be(0,0,0),F=0,A=!1,w=null,U=null,W=null,J=null,K=null,rt=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,tt=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=tt>=1):H.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=tt>=2);let pt=null,ft={},Pt=s.getParameter(s.SCISSOR_BOX),Ht=s.getParameter(s.VIEWPORT),ee=new Ee().fromArray(Pt),pe=new Ee().fromArray(Ht);function se(P,dt,wt,Ut){let yt=new Uint8Array(4),ot=s.createTexture();s.bindTexture(P,ot),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Vt=0;Vt<wt;Vt++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(dt,0,s.RGBA,1,1,Ut,0,s.RGBA,s.UNSIGNED_BYTE,yt):s.texImage2D(dt+Vt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,yt);return ot}let nt={};nt[s.TEXTURE_2D]=se(s.TEXTURE_2D,s.TEXTURE_2D,1),nt[s.TEXTURE_CUBE_MAP]=se(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[s.TEXTURE_2D_ARRAY]=se(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),nt[s.TEXTURE_3D]=se(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(s.DEPTH_TEST),a.setFunc(xs),xt(!1),ht(Rc),vt(s.CULL_FACE),mt(Pn);function vt(P){d[P]!==!0&&(s.enable(P),d[P]=!0)}function y(P){d[P]!==!1&&(s.disable(P),d[P]=!1)}function et(P,dt){return u[P]!==dt?(s.bindFramebuffer(P,dt),u[P]=dt,P===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=dt),P===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=dt),!0):!1}function X(P,dt){let wt=f,Ut=!1;if(P){wt=h.get(dt),wt===void 0&&(wt=[],h.set(dt,wt));let yt=P.textures;if(wt.length!==yt.length||wt[0]!==s.COLOR_ATTACHMENT0){for(let ot=0,Vt=yt.length;ot<Vt;ot++)wt[ot]=s.COLOR_ATTACHMENT0+ot;wt.length=yt.length,Ut=!0}}else wt[0]!==s.BACK&&(wt[0]=s.BACK,Ut=!0);Ut&&s.drawBuffers(wt)}function at(P){return m!==P?(s.useProgram(P),m=P,!0):!1}let ct={[Xn]:s.FUNC_ADD,[Ou]:s.FUNC_SUBTRACT,[ku]:s.FUNC_REVERSE_SUBTRACT};ct[Bu]=s.MIN,ct[zu]=s.MAX;let _={[Vu]:s.ZERO,[Hu]:s.ONE,[Gu]:s.SRC_COLOR,[no]:s.SRC_ALPHA,[Ju]:s.SRC_ALPHA_SATURATE,[Yu]:s.DST_COLOR,[Xu]:s.DST_ALPHA,[Wu]:s.ONE_MINUS_SRC_COLOR,[so]:s.ONE_MINUS_SRC_ALPHA,[Zu]:s.ONE_MINUS_DST_COLOR,[qu]:s.ONE_MINUS_DST_ALPHA,[Ku]:s.CONSTANT_COLOR,[$u]:s.ONE_MINUS_CONSTANT_COLOR,[ju]:s.CONSTANT_ALPHA,[Qu]:s.ONE_MINUS_CONSTANT_ALPHA};function mt(P,dt,wt,Ut,yt,ot,Vt,jt,fe,ce){if(P===Pn){x===!0&&(y(s.BLEND),x=!1);return}if(x===!1&&(vt(s.BLEND),x=!0),P!==Nu){if(P!==g||ce!==A){if((p!==Xn||M!==Xn)&&(s.blendEquation(s.FUNC_ADD),p=Xn,M=Xn),ce)switch(P){case En:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case In:s.blendFunc(s.ONE,s.ONE);break;case Ic:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Dc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case En:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case In:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ic:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}E=null,T=null,R=null,C=null,I.set(0,0,0),F=0,g=P,A=ce}return}yt=yt||dt,ot=ot||wt,Vt=Vt||Ut,(dt!==p||yt!==M)&&(s.blendEquationSeparate(ct[dt],ct[yt]),p=dt,M=yt),(wt!==E||Ut!==T||ot!==R||Vt!==C)&&(s.blendFuncSeparate(_[wt],_[Ut],_[ot],_[Vt]),E=wt,T=Ut,R=ot,C=Vt),(jt.equals(I)===!1||fe!==F)&&(s.blendColor(jt.r,jt.g,jt.b,fe),I.copy(jt),F=fe),g=P,A=!1}function At(P,dt){P.side===je?y(s.CULL_FACE):vt(s.CULL_FACE);let wt=P.side===Mi;dt&&(wt=!wt),xt(wt),P.blending===En&&P.transparent===!1?mt(Pn):mt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let Ut=P.stencilWrite;o.setTest(Ut),Ut&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),B(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?vt(s.SAMPLE_ALPHA_TO_COVERAGE):y(s.SAMPLE_ALPHA_TO_COVERAGE)}function xt(P){w!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),w=P)}function ht(P){P!==Lu?(vt(s.CULL_FACE),P!==U&&(P===Rc?s.cullFace(s.BACK):P===Uu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):y(s.CULL_FACE),U=P}function D(P){P!==W&&(k&&s.lineWidth(P),W=P)}function B(P,dt,wt){P?(vt(s.POLYGON_OFFSET_FILL),(J!==dt||K!==wt)&&(s.polygonOffset(dt,wt),J=dt,K=wt)):y(s.POLYGON_OFFSET_FILL)}function q(P){P?vt(s.SCISSOR_TEST):y(s.SCISSOR_TEST)}function z(P){P===void 0&&(P=s.TEXTURE0+rt-1),pt!==P&&(s.activeTexture(P),pt=P)}function ut(P,dt,wt){wt===void 0&&(pt===null?wt=s.TEXTURE0+rt-1:wt=pt);let Ut=ft[wt];Ut===void 0&&(Ut={type:void 0,texture:void 0},ft[wt]=Ut),(Ut.type!==P||Ut.texture!==dt)&&(pt!==wt&&(s.activeTexture(wt),pt=wt),s.bindTexture(P,dt||nt[P]),Ut.type=P,Ut.texture=dt)}function b(){let P=ft[pt];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function v(){try{s.compressedTexImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function L(){try{s.compressedTexImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Y(){try{s.texSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function it(){try{s.texSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Z(){try{s.compressedTexSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function lt(){try{s.compressedTexSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function N(){try{s.texStorage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function st(){try{s.texStorage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function bt(){try{s.texImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function j(){try{s.texImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Rt(P){ee.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),ee.copy(P))}function Bt(P){pe.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),pe.copy(P))}function Dt(P,dt){let wt=c.get(dt);wt===void 0&&(wt=new WeakMap,c.set(dt,wt));let Ut=wt.get(P);Ut===void 0&&(Ut=s.getUniformBlockIndex(dt,P.name),wt.set(P,Ut))}function Mt(P,dt){let Ut=c.get(dt).get(P);l.get(dt)!==Ut&&(s.uniformBlockBinding(dt,Ut,P.__bindingPointIndex),l.set(dt,Ut))}function St(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},pt=null,ft={},u={},h=new WeakMap,f=[],m=null,x=!1,g=null,p=null,E=null,T=null,M=null,R=null,C=null,I=new be(0,0,0),F=0,A=!1,w=null,U=null,W=null,J=null,K=null,ee.set(0,0,s.canvas.width,s.canvas.height),pe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:vt,disable:y,bindFramebuffer:et,drawBuffers:X,useProgram:at,setBlending:mt,setMaterial:At,setFlipSided:xt,setCullFace:ht,setLineWidth:D,setPolygonOffset:B,setScissorTest:q,activeTexture:z,bindTexture:ut,unbindTexture:b,compressedTexImage2D:v,compressedTexImage3D:L,texImage2D:bt,texImage3D:j,updateUBOMapping:Dt,uniformBlockBinding:Mt,texStorage2D:N,texStorage3D:st,texSubImage2D:Y,texSubImage3D:it,compressedTexSubImage2D:Z,compressedTexSubImage3D:lt,scissor:Rt,viewport:Bt,reset:St}}function Ax(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,d=new WeakMap,u,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(b,v){return f?new OffscreenCanvas(b,v):Jr("canvas")}function x(b,v,L){let Y=1,it=ut(b);if((it.width>L||it.height>L)&&(Y=L/Math.max(it.width,it.height)),Y<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let Z=Math.floor(Y*it.width),lt=Math.floor(Y*it.height);u===void 0&&(u=m(Z,lt));let N=v?m(Z,lt):u;return N.width=Z,N.height=lt,N.getContext("2d").drawImage(b,0,0,Z,lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Z+"x"+lt+")."),N}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),b;return b}function g(b){return b.generateMipmaps}function p(b){s.generateMipmap(b)}function E(b){return b.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?s.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(b,v,L,Y,it=!1){if(b!==null){if(s[b]!==void 0)return s[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let Z=v;if(v===s.RED&&(L===s.FLOAT&&(Z=s.R32F),L===s.HALF_FLOAT&&(Z=s.R16F),L===s.UNSIGNED_BYTE&&(Z=s.R8)),v===s.RED_INTEGER&&(L===s.UNSIGNED_BYTE&&(Z=s.R8UI),L===s.UNSIGNED_SHORT&&(Z=s.R16UI),L===s.UNSIGNED_INT&&(Z=s.R32UI),L===s.BYTE&&(Z=s.R8I),L===s.SHORT&&(Z=s.R16I),L===s.INT&&(Z=s.R32I)),v===s.RG&&(L===s.FLOAT&&(Z=s.RG32F),L===s.HALF_FLOAT&&(Z=s.RG16F),L===s.UNSIGNED_BYTE&&(Z=s.RG8)),v===s.RG_INTEGER&&(L===s.UNSIGNED_BYTE&&(Z=s.RG8UI),L===s.UNSIGNED_SHORT&&(Z=s.RG16UI),L===s.UNSIGNED_INT&&(Z=s.RG32UI),L===s.BYTE&&(Z=s.RG8I),L===s.SHORT&&(Z=s.RG16I),L===s.INT&&(Z=s.RG32I)),v===s.RGB_INTEGER&&(L===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),L===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),L===s.UNSIGNED_INT&&(Z=s.RGB32UI),L===s.BYTE&&(Z=s.RGB8I),L===s.SHORT&&(Z=s.RGB16I),L===s.INT&&(Z=s.RGB32I)),v===s.RGBA_INTEGER&&(L===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),L===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),L===s.UNSIGNED_INT&&(Z=s.RGBA32UI),L===s.BYTE&&(Z=s.RGBA8I),L===s.SHORT&&(Z=s.RGBA16I),L===s.INT&&(Z=s.RGBA32I)),v===s.RGB&&(L===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),L===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),v===s.RGBA){let lt=it?Yr:me.getTransfer(Y);L===s.FLOAT&&(Z=s.RGBA32F),L===s.HALF_FLOAT&&(Z=s.RGBA16F),L===s.UNSIGNED_BYTE&&(Z=lt===Te?s.SRGB8_ALPHA8:s.RGBA8),L===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),L===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function M(b,v){let L;return b?v===null||v===en||v===ur?L=s.DEPTH24_STENCIL8:v===nn?L=s.DEPTH32F_STENCIL8:v===hr&&(L=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===en||v===ur?L=s.DEPTH_COMPONENT24:v===nn?L=s.DEPTH_COMPONENT32F:v===hr&&(L=s.DEPTH_COMPONENT16),L}function R(b,v){return g(b)===!0||b.isFramebufferTexture&&b.minFilter!==ri&&b.minFilter!==ai?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function C(b){let v=b.target;v.removeEventListener("dispose",C),F(v),v.isVideoTexture&&d.delete(v)}function I(b){let v=b.target;v.removeEventListener("dispose",I),w(v)}function F(b){let v=i.get(b);if(v.__webglInit===void 0)return;let L=b.source,Y=h.get(L);if(Y){let it=Y[v.__cacheKey];it.usedTimes--,it.usedTimes===0&&A(b),Object.keys(Y).length===0&&h.delete(L)}i.remove(b)}function A(b){let v=i.get(b);s.deleteTexture(v.__webglTexture);let L=b.source,Y=h.get(L);delete Y[v.__cacheKey],a.memory.textures--}function w(b){let v=i.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),i.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(v.__webglFramebuffer[Y]))for(let it=0;it<v.__webglFramebuffer[Y].length;it++)s.deleteFramebuffer(v.__webglFramebuffer[Y][it]);else s.deleteFramebuffer(v.__webglFramebuffer[Y]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[Y])}else{if(Array.isArray(v.__webglFramebuffer))for(let Y=0;Y<v.__webglFramebuffer.length;Y++)s.deleteFramebuffer(v.__webglFramebuffer[Y]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Y=0;Y<v.__webglColorRenderbuffer.length;Y++)v.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[Y]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let L=b.textures;for(let Y=0,it=L.length;Y<it;Y++){let Z=i.get(L[Y]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),a.memory.textures--),i.remove(L[Y])}i.remove(b)}let U=0;function W(){U=0}function J(){let b=U;return b>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+n.maxTextures),U+=1,b}function K(b){let v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function rt(b,v){let L=i.get(b);if(b.isVideoTexture&&q(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&L.__version!==b.version){let Y=b.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(L,b,v);return}}else b.isExternalTexture&&(L.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,L.__webglTexture,s.TEXTURE0+v)}function k(b,v){let L=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&L.__version!==b.version){nt(L,b,v);return}e.bindTexture(s.TEXTURE_2D_ARRAY,L.__webglTexture,s.TEXTURE0+v)}function tt(b,v){let L=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&L.__version!==b.version){nt(L,b,v);return}e.bindTexture(s.TEXTURE_3D,L.__webglTexture,s.TEXTURE0+v)}function H(b,v){let L=i.get(b);if(b.version>0&&L.__version!==b.version){vt(L,b,v);return}e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+v)}let pt={[dn]:s.REPEAT,[un]:s.CLAMP_TO_EDGE,[ro]:s.MIRRORED_REPEAT},ft={[ri]:s.NEAREST,[cd]:s.NEAREST_MIPMAP_NEAREST,[da]:s.NEAREST_MIPMAP_LINEAR,[ai]:s.LINEAR,[Do]:s.LINEAR_MIPMAP_NEAREST,[tn]:s.LINEAR_MIPMAP_LINEAR},Pt={[pd]:s.NEVER,[_d]:s.ALWAYS,[md]:s.LESS,[Hc]:s.LEQUAL,[gd]:s.EQUAL,[yd]:s.GEQUAL,[xd]:s.GREATER,[vd]:s.NOTEQUAL};function Ht(b,v){if(v.type===nn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===ai||v.magFilter===Do||v.magFilter===da||v.magFilter===tn||v.minFilter===ai||v.minFilter===Do||v.minFilter===da||v.minFilter===tn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(b,s.TEXTURE_WRAP_S,pt[v.wrapS]),s.texParameteri(b,s.TEXTURE_WRAP_T,pt[v.wrapT]),(b===s.TEXTURE_3D||b===s.TEXTURE_2D_ARRAY)&&s.texParameteri(b,s.TEXTURE_WRAP_R,pt[v.wrapR]),s.texParameteri(b,s.TEXTURE_MAG_FILTER,ft[v.magFilter]),s.texParameteri(b,s.TEXTURE_MIN_FILTER,ft[v.minFilter]),v.compareFunction&&(s.texParameteri(b,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(b,s.TEXTURE_COMPARE_FUNC,Pt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===ri||v.minFilter!==da&&v.minFilter!==tn||v.type===nn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let L=t.get("EXT_texture_filter_anisotropic");s.texParameterf(b,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,n.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function ee(b,v){let L=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",C));let Y=v.source,it=h.get(Y);it===void 0&&(it={},h.set(Y,it));let Z=K(v);if(Z!==b.__cacheKey){it[Z]===void 0&&(it[Z]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,L=!0),it[Z].usedTimes++;let lt=it[b.__cacheKey];lt!==void 0&&(it[b.__cacheKey].usedTimes--,lt.usedTimes===0&&A(v)),b.__cacheKey=Z,b.__webglTexture=it[Z].texture}return L}function pe(b,v,L){return Math.floor(Math.floor(b/L)/v)}function se(b,v,L,Y){let Z=b.updateRanges;if(Z.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,v.width,v.height,L,Y,v.data);else{Z.sort((j,Rt)=>j.start-Rt.start);let lt=0;for(let j=1;j<Z.length;j++){let Rt=Z[lt],Bt=Z[j],Dt=Rt.start+Rt.count,Mt=pe(Bt.start,v.width,4),St=pe(Rt.start,v.width,4);Bt.start<=Dt+1&&Mt===St&&pe(Bt.start+Bt.count-1,v.width,4)===Mt?Rt.count=Math.max(Rt.count,Bt.start+Bt.count-Rt.start):(++lt,Z[lt]=Bt)}Z.length=lt+1;let N=s.getParameter(s.UNPACK_ROW_LENGTH),st=s.getParameter(s.UNPACK_SKIP_PIXELS),bt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,v.width);for(let j=0,Rt=Z.length;j<Rt;j++){let Bt=Z[j],Dt=Math.floor(Bt.start/4),Mt=Math.ceil(Bt.count/4),St=Dt%v.width,P=Math.floor(Dt/v.width),dt=Mt,wt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,St),s.pixelStorei(s.UNPACK_SKIP_ROWS,P),e.texSubImage2D(s.TEXTURE_2D,0,St,P,dt,wt,L,Y,v.data)}b.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,N),s.pixelStorei(s.UNPACK_SKIP_PIXELS,st),s.pixelStorei(s.UNPACK_SKIP_ROWS,bt)}}function nt(b,v,L){let Y=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Y=s.TEXTURE_3D);let it=ee(b,v),Z=v.source;e.bindTexture(Y,b.__webglTexture,s.TEXTURE0+L);let lt=i.get(Z);if(Z.version!==lt.__version||it===!0){e.activeTexture(s.TEXTURE0+L);let N=me.getPrimaries(me.workingColorSpace),st=v.colorSpace===Ln?null:me.getPrimaries(v.colorSpace),bt=v.colorSpace===Ln||N===st?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let j=x(v.image,!1,n.maxTextureSize);j=z(v,j);let Rt=r.convert(v.format,v.colorSpace),Bt=r.convert(v.type),Dt=T(v.internalFormat,Rt,Bt,v.colorSpace,v.isVideoTexture);Ht(Y,v);let Mt,St=v.mipmaps,P=v.isVideoTexture!==!0,dt=lt.__version===void 0||it===!0,wt=Z.dataReady,Ut=R(v,j);if(v.isDepthTexture)Dt=M(v.format===dr,v.type),dt&&(P?e.texStorage2D(s.TEXTURE_2D,1,Dt,j.width,j.height):e.texImage2D(s.TEXTURE_2D,0,Dt,j.width,j.height,0,Rt,Bt,null));else if(v.isDataTexture)if(St.length>0){P&&dt&&e.texStorage2D(s.TEXTURE_2D,Ut,Dt,St[0].width,St[0].height);for(let yt=0,ot=St.length;yt<ot;yt++)Mt=St[yt],P?wt&&e.texSubImage2D(s.TEXTURE_2D,yt,0,0,Mt.width,Mt.height,Rt,Bt,Mt.data):e.texImage2D(s.TEXTURE_2D,yt,Dt,Mt.width,Mt.height,0,Rt,Bt,Mt.data);v.generateMipmaps=!1}else P?(dt&&e.texStorage2D(s.TEXTURE_2D,Ut,Dt,j.width,j.height),wt&&se(v,j,Rt,Bt)):e.texImage2D(s.TEXTURE_2D,0,Dt,j.width,j.height,0,Rt,Bt,j.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){P&&dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ut,Dt,St[0].width,St[0].height,j.depth);for(let yt=0,ot=St.length;yt<ot;yt++)if(Mt=St[yt],v.format!==Ci)if(Rt!==null)if(P){if(wt)if(v.layerUpdates.size>0){let Vt=Kc(Mt.width,Mt.height,v.format,v.type);for(let jt of v.layerUpdates){let fe=Mt.data.subarray(jt*Vt/Mt.data.BYTES_PER_ELEMENT,(jt+1)*Vt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,yt,0,0,jt,Mt.width,Mt.height,1,Rt,fe)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,yt,0,0,0,Mt.width,Mt.height,j.depth,Rt,Mt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,yt,Dt,Mt.width,Mt.height,j.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?wt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,yt,0,0,0,Mt.width,Mt.height,j.depth,Rt,Bt,Mt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,yt,Dt,Mt.width,Mt.height,j.depth,0,Rt,Bt,Mt.data)}else{P&&dt&&e.texStorage2D(s.TEXTURE_2D,Ut,Dt,St[0].width,St[0].height);for(let yt=0,ot=St.length;yt<ot;yt++)Mt=St[yt],v.format!==Ci?Rt!==null?P?wt&&e.compressedTexSubImage2D(s.TEXTURE_2D,yt,0,0,Mt.width,Mt.height,Rt,Mt.data):e.compressedTexImage2D(s.TEXTURE_2D,yt,Dt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?wt&&e.texSubImage2D(s.TEXTURE_2D,yt,0,0,Mt.width,Mt.height,Rt,Bt,Mt.data):e.texImage2D(s.TEXTURE_2D,yt,Dt,Mt.width,Mt.height,0,Rt,Bt,Mt.data)}else if(v.isDataArrayTexture)if(P){if(dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ut,Dt,j.width,j.height,j.depth),wt)if(v.layerUpdates.size>0){let yt=Kc(j.width,j.height,v.format,v.type);for(let ot of v.layerUpdates){let Vt=j.data.subarray(ot*yt/j.data.BYTES_PER_ELEMENT,(ot+1)*yt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ot,j.width,j.height,1,Rt,Bt,Vt)}v.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,Rt,Bt,j.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Dt,j.width,j.height,j.depth,0,Rt,Bt,j.data);else if(v.isData3DTexture)P?(dt&&e.texStorage3D(s.TEXTURE_3D,Ut,Dt,j.width,j.height,j.depth),wt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,Rt,Bt,j.data)):e.texImage3D(s.TEXTURE_3D,0,Dt,j.width,j.height,j.depth,0,Rt,Bt,j.data);else if(v.isFramebufferTexture){if(dt)if(P)e.texStorage2D(s.TEXTURE_2D,Ut,Dt,j.width,j.height);else{let yt=j.width,ot=j.height;for(let Vt=0;Vt<Ut;Vt++)e.texImage2D(s.TEXTURE_2D,Vt,Dt,yt,ot,0,Rt,Bt,null),yt>>=1,ot>>=1}}else if(St.length>0){if(P&&dt){let yt=ut(St[0]);e.texStorage2D(s.TEXTURE_2D,Ut,Dt,yt.width,yt.height)}for(let yt=0,ot=St.length;yt<ot;yt++)Mt=St[yt],P?wt&&e.texSubImage2D(s.TEXTURE_2D,yt,0,0,Rt,Bt,Mt):e.texImage2D(s.TEXTURE_2D,yt,Dt,Rt,Bt,Mt);v.generateMipmaps=!1}else if(P){if(dt){let yt=ut(j);e.texStorage2D(s.TEXTURE_2D,Ut,Dt,yt.width,yt.height)}wt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Rt,Bt,j)}else e.texImage2D(s.TEXTURE_2D,0,Dt,Rt,Bt,j);g(v)&&p(Y),lt.__version=Z.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function vt(b,v,L){if(v.image.length!==6)return;let Y=ee(b,v),it=v.source;e.bindTexture(s.TEXTURE_CUBE_MAP,b.__webglTexture,s.TEXTURE0+L);let Z=i.get(it);if(it.version!==Z.__version||Y===!0){e.activeTexture(s.TEXTURE0+L);let lt=me.getPrimaries(me.workingColorSpace),N=v.colorSpace===Ln?null:me.getPrimaries(v.colorSpace),st=v.colorSpace===Ln||lt===N?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let bt=v.isCompressedTexture||v.image[0].isCompressedTexture,j=v.image[0]&&v.image[0].isDataTexture,Rt=[];for(let ot=0;ot<6;ot++)!bt&&!j?Rt[ot]=x(v.image[ot],!0,n.maxCubemapSize):Rt[ot]=j?v.image[ot].image:v.image[ot],Rt[ot]=z(v,Rt[ot]);let Bt=Rt[0],Dt=r.convert(v.format,v.colorSpace),Mt=r.convert(v.type),St=T(v.internalFormat,Dt,Mt,v.colorSpace),P=v.isVideoTexture!==!0,dt=Z.__version===void 0||Y===!0,wt=it.dataReady,Ut=R(v,Bt);Ht(s.TEXTURE_CUBE_MAP,v);let yt;if(bt){P&&dt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ut,St,Bt.width,Bt.height);for(let ot=0;ot<6;ot++){yt=Rt[ot].mipmaps;for(let Vt=0;Vt<yt.length;Vt++){let jt=yt[Vt];v.format!==Ci?Dt!==null?P?wt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt,0,0,jt.width,jt.height,Dt,jt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt,St,jt.width,jt.height,0,jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?wt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt,0,0,jt.width,jt.height,Dt,Mt,jt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt,St,jt.width,jt.height,0,Dt,Mt,jt.data)}}}else{if(yt=v.mipmaps,P&&dt){yt.length>0&&Ut++;let ot=ut(Rt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ut,St,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(j){P?wt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Rt[ot].width,Rt[ot].height,Dt,Mt,Rt[ot].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,St,Rt[ot].width,Rt[ot].height,0,Dt,Mt,Rt[ot].data);for(let Vt=0;Vt<yt.length;Vt++){let fe=yt[Vt].image[ot].image;P?wt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt+1,0,0,fe.width,fe.height,Dt,Mt,fe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt+1,St,fe.width,fe.height,0,Dt,Mt,fe.data)}}else{P?wt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Dt,Mt,Rt[ot]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,St,Dt,Mt,Rt[ot]);for(let Vt=0;Vt<yt.length;Vt++){let jt=yt[Vt];P?wt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt+1,0,0,Dt,Mt,jt.image[ot]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt+1,St,Dt,Mt,jt.image[ot])}}}g(v)&&p(s.TEXTURE_CUBE_MAP),Z.__version=it.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function y(b,v,L,Y,it,Z){let lt=r.convert(L.format,L.colorSpace),N=r.convert(L.type),st=T(L.internalFormat,lt,N,L.colorSpace),bt=i.get(v),j=i.get(L);if(j.__renderTarget=v,!bt.__hasExternalTextures){let Rt=Math.max(1,v.width>>Z),Bt=Math.max(1,v.height>>Z);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,Z,st,Rt,Bt,v.depth,0,lt,N,null):e.texImage2D(it,Z,st,Rt,Bt,0,lt,N,null)}e.bindFramebuffer(s.FRAMEBUFFER,b),B(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,it,j.__webglTexture,0,D(v)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,it,j.__webglTexture,Z),e.bindFramebuffer(s.FRAMEBUFFER,null)}function et(b,v,L){if(s.bindRenderbuffer(s.RENDERBUFFER,b),v.depthBuffer){let Y=v.depthTexture,it=Y&&Y.isDepthTexture?Y.type:null,Z=M(v.stencilBuffer,it),lt=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,N=D(v);B(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,N,Z,v.width,v.height):L?s.renderbufferStorageMultisample(s.RENDERBUFFER,N,Z,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,Z,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,lt,s.RENDERBUFFER,b)}else{let Y=v.textures;for(let it=0;it<Y.length;it++){let Z=Y[it],lt=r.convert(Z.format,Z.colorSpace),N=r.convert(Z.type),st=T(Z.internalFormat,lt,N,Z.colorSpace),bt=D(v);L&&B(v)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,bt,st,v.width,v.height):B(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,bt,st,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,st,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function X(b,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(v.depthTexture);Y.__renderTarget=v,(!Y.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),rt(v.depthTexture,0);let it=Y.__webglTexture,Z=D(v);if(v.depthTexture.format===tr)B(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0);else if(v.depthTexture.format===dr)B(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function at(b){let v=i.get(b),L=b.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==b.depthTexture){let Y=b.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Y){let it=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Y.removeEventListener("dispose",it)};Y.addEventListener("dispose",it),v.__depthDisposeCallback=it}v.__boundDepthTexture=Y}if(b.depthTexture&&!v.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");let Y=b.texture.mipmaps;Y&&Y.length>0?X(v.__webglFramebuffer[0],b):X(v.__webglFramebuffer,b)}else if(L){v.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[Y]),v.__webglDepthbuffer[Y]===void 0)v.__webglDepthbuffer[Y]=s.createRenderbuffer(),et(v.__webglDepthbuffer[Y],b,!1);else{let it=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=v.__webglDepthbuffer[Y];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,Z)}}else{let Y=b.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),et(v.__webglDepthbuffer,b,!1);else{let it=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,Z)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ct(b,v,L){let Y=i.get(b);v!==void 0&&y(Y.__webglFramebuffer,b,b.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),L!==void 0&&at(b)}function _(b){let v=b.texture,L=i.get(b),Y=i.get(v);b.addEventListener("dispose",I);let it=b.textures,Z=b.isWebGLCubeRenderTarget===!0,lt=it.length>1;if(lt||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=v.version,a.memory.textures++),Z){L.__webglFramebuffer=[];for(let N=0;N<6;N++)if(v.mipmaps&&v.mipmaps.length>0){L.__webglFramebuffer[N]=[];for(let st=0;st<v.mipmaps.length;st++)L.__webglFramebuffer[N][st]=s.createFramebuffer()}else L.__webglFramebuffer[N]=s.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){L.__webglFramebuffer=[];for(let N=0;N<v.mipmaps.length;N++)L.__webglFramebuffer[N]=s.createFramebuffer()}else L.__webglFramebuffer=s.createFramebuffer();if(lt)for(let N=0,st=it.length;N<st;N++){let bt=i.get(it[N]);bt.__webglTexture===void 0&&(bt.__webglTexture=s.createTexture(),a.memory.textures++)}if(b.samples>0&&B(b)===!1){L.__webglMultisampledFramebuffer=s.createFramebuffer(),L.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let N=0;N<it.length;N++){let st=it[N];L.__webglColorRenderbuffer[N]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,L.__webglColorRenderbuffer[N]);let bt=r.convert(st.format,st.colorSpace),j=r.convert(st.type),Rt=T(st.internalFormat,bt,j,st.colorSpace,b.isXRRenderTarget===!0),Bt=D(b);s.renderbufferStorageMultisample(s.RENDERBUFFER,Bt,Rt,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+N,s.RENDERBUFFER,L.__webglColorRenderbuffer[N])}s.bindRenderbuffer(s.RENDERBUFFER,null),b.depthBuffer&&(L.__webglDepthRenderbuffer=s.createRenderbuffer(),et(L.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),Ht(s.TEXTURE_CUBE_MAP,v);for(let N=0;N<6;N++)if(v.mipmaps&&v.mipmaps.length>0)for(let st=0;st<v.mipmaps.length;st++)y(L.__webglFramebuffer[N][st],b,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+N,st);else y(L.__webglFramebuffer[N],b,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+N,0);g(v)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(lt){for(let N=0,st=it.length;N<st;N++){let bt=it[N],j=i.get(bt),Rt=s.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Rt=b.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Rt,j.__webglTexture),Ht(Rt,bt),y(L.__webglFramebuffer,b,bt,s.COLOR_ATTACHMENT0+N,Rt,0),g(bt)&&p(Rt)}e.unbindTexture()}else{let N=s.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(N=b.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(N,Y.__webglTexture),Ht(N,v),v.mipmaps&&v.mipmaps.length>0)for(let st=0;st<v.mipmaps.length;st++)y(L.__webglFramebuffer[st],b,v,s.COLOR_ATTACHMENT0,N,st);else y(L.__webglFramebuffer,b,v,s.COLOR_ATTACHMENT0,N,0);g(v)&&p(N),e.unbindTexture()}b.depthBuffer&&at(b)}function mt(b){let v=b.textures;for(let L=0,Y=v.length;L<Y;L++){let it=v[L];if(g(it)){let Z=E(b),lt=i.get(it).__webglTexture;e.bindTexture(Z,lt),p(Z),e.unbindTexture()}}}let At=[],xt=[];function ht(b){if(b.samples>0){if(B(b)===!1){let v=b.textures,L=b.width,Y=b.height,it=s.COLOR_BUFFER_BIT,Z=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=i.get(b),N=v.length>1;if(N)for(let bt=0;bt<v.length;bt++)e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer);let st=b.texture.mipmaps;st&&st.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let bt=0;bt<v.length;bt++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),N){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,lt.__webglColorRenderbuffer[bt]);let j=i.get(v[bt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,j,0)}s.blitFramebuffer(0,0,L,Y,0,0,L,Y,it,s.NEAREST),l===!0&&(At.length=0,xt.length=0,At.push(s.COLOR_ATTACHMENT0+bt),b.depthBuffer&&b.resolveDepthBuffer===!1&&(At.push(Z),xt.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,xt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,At))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),N)for(let bt=0;bt<v.length;bt++){e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,lt.__webglColorRenderbuffer[bt]);let j=i.get(v[bt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,j,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){let v=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function D(b){return Math.min(n.maxSamples,b.samples)}function B(b){let v=i.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function q(b){let v=a.render.frame;d.get(b)!==v&&(d.set(b,v),b.update())}function z(b,v){let L=b.colorSpace,Y=b.format,it=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||L!==vs&&L!==Ln&&(me.getTransfer(L)===Te?(Y!==Ci||it!==Xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),v}function ut(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=W,this.setTexture2D=rt,this.setTexture2DArray=k,this.setTexture3D=tt,this.setTextureCube=H,this.rebindTextures=ct,this.setupRenderTarget=_,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=y,this.useMultisampledRTT=B}function Ex(s,t){function e(i,n=Ln){let r,a=me.getTransfer(n);if(i===Xi)return s.UNSIGNED_BYTE;if(i===Uo)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Fo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Oc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===kc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Fc)return s.BYTE;if(i===Nc)return s.SHORT;if(i===hr)return s.UNSIGNED_SHORT;if(i===Lo)return s.INT;if(i===en)return s.UNSIGNED_INT;if(i===nn)return s.FLOAT;if(i===Jn)return s.HALF_FLOAT;if(i===Bc)return s.ALPHA;if(i===zc)return s.RGB;if(i===Ci)return s.RGBA;if(i===tr)return s.DEPTH_COMPONENT;if(i===dr)return s.DEPTH_STENCIL;if(i===No)return s.RED;if(i===Oo)return s.RED_INTEGER;if(i===Vc)return s.RG;if(i===ko)return s.RG_INTEGER;if(i===Bo)return s.RGBA_INTEGER;if(i===fa||i===pa||i===ma||i===ga)if(a===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zo||i===Vo||i===Ho||i===Go)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ho)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wo||i===Xo||i===qo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Wo||i===Xo)return a===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===qo)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Yo||i===Zo||i===Jo||i===Ko||i===$o||i===jo||i===Qo||i===tl||i===el||i===il||i===nl||i===sl||i===rl||i===al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Yo)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zo)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jo)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ko)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$o)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jo)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Qo)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===el)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===il)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===al)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ol||i===ll||i===cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ol)return a===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hl||i===ul||i===dl||i===fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===dl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ur?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var Cx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rx=`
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

}`,ch=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new aa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new We({vertexShader:Cx,fragmentShader:Rx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Oe(new pn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hh=class extends Cn{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,u=null,h=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new ch,p={},E=e.getContextAttributes(),T=null,M=null,R=[],C=[],I=new ge,F=null,A=new di;A.viewport=new Ee;let w=new di;w.viewport=new Ee;let U=[A,w],W=new Mo,J=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let vt=R[nt];return vt===void 0&&(vt=new or,R[nt]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(nt){let vt=R[nt];return vt===void 0&&(vt=new or,R[nt]=vt),vt.getGripSpace()},this.getHand=function(nt){let vt=R[nt];return vt===void 0&&(vt=new or,R[nt]=vt),vt.getHandSpace()};function rt(nt){let vt=C.indexOf(nt.inputSource);if(vt===-1)return;let y=R[vt];y!==void 0&&(y.update(nt.inputSource,nt.frame,c||a),y.dispatchEvent({type:nt.type,data:nt.inputSource}))}function k(){n.removeEventListener("select",rt),n.removeEventListener("selectstart",rt),n.removeEventListener("selectend",rt),n.removeEventListener("squeeze",rt),n.removeEventListener("squeezestart",rt),n.removeEventListener("squeezeend",rt),n.removeEventListener("end",k),n.removeEventListener("inputsourceschange",tt);for(let nt=0;nt<R.length;nt++){let vt=C[nt];vt!==null&&(C[nt]=null,R[nt].disconnect(vt))}J=null,K=null,g.reset();for(let nt in p)delete p[nt];t.setRenderTarget(T),f=null,h=null,u=null,n=null,M=null,se.stop(),i.isPresenting=!1,t.setPixelRatio(F),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(nt){if(n=nt,n!==null){if(T=t.getRenderTarget(),n.addEventListener("select",rt),n.addEventListener("selectstart",rt),n.addEventListener("selectend",rt),n.addEventListener("squeeze",rt),n.addEventListener("squeezestart",rt),n.addEventListener("squeezeend",rt),n.addEventListener("end",k),n.addEventListener("inputsourceschange",tt),E.xrCompatible!==!0&&await e.makeXRCompatible(),F=t.getPixelRatio(),t.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let y=null,et=null,X=null;E.depth&&(X=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,y=E.stencil?dr:tr,et=E.stencil?ur:en);let at={colorFormat:e.RGBA8,depthFormat:X,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(at),n.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new Fi(h.textureWidth,h.textureHeight,{format:Ci,type:Xi,depthTexture:new qn(h.textureWidth,h.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,y),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let y={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,y),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Fi(f.framebufferWidth,f.framebufferHeight,{format:Ci,type:Xi,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),se.setContext(n),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function tt(nt){for(let vt=0;vt<nt.removed.length;vt++){let y=nt.removed[vt],et=C.indexOf(y);et>=0&&(C[et]=null,R[et].disconnect(y))}for(let vt=0;vt<nt.added.length;vt++){let y=nt.added[vt],et=C.indexOf(y);if(et===-1){for(let at=0;at<R.length;at++)if(at>=C.length){C.push(y),et=at;break}else if(C[at]===null){C[at]=y,et=at;break}if(et===-1)break}let X=R[et];X&&X.connect(y)}}let H=new O,pt=new O;function ft(nt,vt,y){H.setFromMatrixPosition(vt.matrixWorld),pt.setFromMatrixPosition(y.matrixWorld);let et=H.distanceTo(pt),X=vt.projectionMatrix.elements,at=y.projectionMatrix.elements,ct=X[14]/(X[10]-1),_=X[14]/(X[10]+1),mt=(X[9]+1)/X[5],At=(X[9]-1)/X[5],xt=(X[8]-1)/X[0],ht=(at[8]+1)/at[0],D=ct*xt,B=ct*ht,q=et/(-xt+ht),z=q*-xt;if(vt.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(z),nt.translateZ(q),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),X[10]===-1)nt.projectionMatrix.copy(vt.projectionMatrix),nt.projectionMatrixInverse.copy(vt.projectionMatrixInverse);else{let ut=ct+q,b=_+q,v=D-z,L=B+(et-z),Y=mt*_/b*ut,it=At*_/b*ut;nt.projectionMatrix.makePerspective(v,L,Y,it,ut,b),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function Pt(nt,vt){vt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(vt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(n===null)return;let vt=nt.near,y=nt.far;g.texture!==null&&(g.depthNear>0&&(vt=g.depthNear),g.depthFar>0&&(y=g.depthFar)),W.near=w.near=A.near=vt,W.far=w.far=A.far=y,(J!==W.near||K!==W.far)&&(n.updateRenderState({depthNear:W.near,depthFar:W.far}),J=W.near,K=W.far),W.layers.mask=nt.layers.mask|6,A.layers.mask=W.layers.mask&3,w.layers.mask=W.layers.mask&5;let et=nt.parent,X=W.cameras;Pt(W,et);for(let at=0;at<X.length;at++)Pt(X[at],et);X.length===2?ft(W,A,w):W.projectionMatrix.copy(A.projectionMatrix),Ht(nt,W,et)};function Ht(nt,vt,y){y===null?nt.matrix.copy(vt.matrixWorld):(nt.matrix.copy(y.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(vt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(vt.projectionMatrix),nt.projectionMatrixInverse.copy(vt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=er*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(nt){l=nt,h!==null&&(h.fixedFoveation=nt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=nt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(W)},this.getCameraTexture=function(nt){return p[nt]};let ee=null;function pe(nt,vt){if(d=vt.getViewerPose(c||a),m=vt,d!==null){let y=d.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let et=!1;y.length!==W.cameras.length&&(W.cameras.length=0,et=!0);for(let _=0;_<y.length;_++){let mt=y[_],At=null;if(f!==null)At=f.getViewport(mt);else{let ht=u.getViewSubImage(h,mt);At=ht.viewport,_===0&&(t.setRenderTargetTextures(M,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(M))}let xt=U[_];xt===void 0&&(xt=new di,xt.layers.enable(_),xt.viewport=new Ee,U[_]=xt),xt.matrix.fromArray(mt.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(mt.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(At.x,At.y,At.width,At.height),_===0&&(W.matrix.copy(xt.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),et===!0&&W.cameras.push(xt)}let X=n.enabledFeatures;if(X&&X.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let _=u.getDepthInformation(y[0]);_&&_.isValid&&_.texture&&g.init(_,n.renderState)}if(X&&X.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let _=0;_<y.length;_++){let mt=y[_].camera;if(mt){let At=p[mt];At||(At=new aa,p[mt]=At);let xt=u.getCameraImage(mt);At.sourceTexture=xt}}}}for(let y=0;y<R.length;y++){let et=C[y],X=R[y];et!==null&&X!==void 0&&X.update(et,vt,c||a)}ee&&ee(nt,vt),vt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:vt}),m=null}let se=new Jd;se.setAnimationLoop(pe),this.setAnimationLoop=function(nt){ee=nt},this.dispose=function(){}}},Es=new Ei,Px=new Ie;function Ix(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Yc(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function n(g,p,E,T,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),d(g,p)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&f(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,E,T):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Mi&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Mi&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let E=t.get(p),T=E.envMap,M=E.envMapRotation;T&&(g.envMap.value=T,Es.copy(M),Es.x*=-1,Es.y*=-1,Es.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),g.envMapRotation.value.setFromMatrix4(Px.makeRotationFromEuler(Es)),g.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,E,T){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*E,g.scale.value=T*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,E){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Mi&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let E=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Dx(s,t,e,i){let n={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,T){let M=T.program;i.uniformBlockBinding(E,M)}function c(E,T){let M=n[E.id];M===void 0&&(m(E),M=d(E),n[E.id]=M,E.addEventListener("dispose",g));let R=T.program;i.updateUBOMapping(E,R);let C=t.render.frame;r[E.id]!==C&&(h(E),r[E.id]=C)}function d(E){let T=u();E.__bindingPointIndex=T;let M=s.createBuffer(),R=E.__size,C=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,R,C),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,T,M),M}function u(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(E){let T=n[E.id],M=E.uniforms,R=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let C=0,I=M.length;C<I;C++){let F=Array.isArray(M[C])?M[C]:[M[C]];for(let A=0,w=F.length;A<w;A++){let U=F[A];if(f(U,C,A,R)===!0){let W=U.__offset,J=Array.isArray(U.value)?U.value:[U.value],K=0;for(let rt=0;rt<J.length;rt++){let k=J[rt],tt=x(k);typeof k=="number"||typeof k=="boolean"?(U.__data[0]=k,s.bufferSubData(s.UNIFORM_BUFFER,W+K,U.__data)):k.isMatrix3?(U.__data[0]=k.elements[0],U.__data[1]=k.elements[1],U.__data[2]=k.elements[2],U.__data[3]=0,U.__data[4]=k.elements[3],U.__data[5]=k.elements[4],U.__data[6]=k.elements[5],U.__data[7]=0,U.__data[8]=k.elements[6],U.__data[9]=k.elements[7],U.__data[10]=k.elements[8],U.__data[11]=0):(k.toArray(U.__data,K),K+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,W,U.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(E,T,M,R){let C=E.value,I=T+"_"+M;if(R[I]===void 0)return typeof C=="number"||typeof C=="boolean"?R[I]=C:R[I]=C.clone(),!0;{let F=R[I];if(typeof C=="number"||typeof C=="boolean"){if(F!==C)return R[I]=C,!0}else if(F.equals(C)===!1)return F.copy(C),!0}return!1}function m(E){let T=E.uniforms,M=0,R=16;for(let I=0,F=T.length;I<F;I++){let A=Array.isArray(T[I])?T[I]:[T[I]];for(let w=0,U=A.length;w<U;w++){let W=A[w],J=Array.isArray(W.value)?W.value:[W.value];for(let K=0,rt=J.length;K<rt;K++){let k=J[K],tt=x(k),H=M%R,pt=H%tt.boundary,ft=H+pt;M+=pt,ft!==0&&R-ft<tt.storage&&(M+=R-ft),W.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=M,M+=tt.storage}}}let C=M%R;return C>0&&(M+=R-C),E.__size=M,E.__cache={},this}function x(E){let T={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(T.boundary=4,T.storage=4):E.isVector2?(T.boundary=8,T.storage=8):E.isVector3||E.isColor?(T.boundary=16,T.storage=12):E.isVector4?(T.boundary=16,T.storage=16):E.isMatrix3?(T.boundary=48,T.storage=48):E.isMatrix4?(T.boundary=64,T.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),T}function g(E){let T=E.target;T.removeEventListener("dispose",g);let M=a.indexOf(T.__bindingPointIndex);a.splice(M,1),s.deleteBuffer(n[T.id]),delete n[T.id],delete r[T.id]}function p(){for(let E in n)s.deleteBuffer(n[E]);a=[],n={},r={}}return{bind:l,update:c,dispose:p}}var vl=class{constructor(t={}){let{canvas:e=bd(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,E=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,R=!1;this._outputColorSpace=Ui;let C=0,I=0,F=null,A=-1,w=null,U=new Ee,W=new Ee,J=null,K=new be(0),rt=0,k=e.width,tt=e.height,H=1,pt=null,ft=null,Pt=new Ee(0,0,k,tt),Ht=new Ee(0,0,k,tt),ee=!1,pe=new _s,se=!1,nt=!1,vt=new Ie,y=new O,et=new Ee,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ct(){return F===null?H:1}let _=i;function mt(S,V){return e.getContext(S,V)}try{let S={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",yt,!1),_===null){let V="webgl2";if(_=mt(V,S),_===null)throw mt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let At,xt,ht,D,B,q,z,ut,b,v,L,Y,it,Z,lt,N,st,bt,j,Rt,Bt,Dt,Mt,St;function P(){At=new K1(_),At.init(),Dt=new Ex(_,At),xt=new G1(_,At,t,Dt),ht=new Tx(_,At),xt.reversedDepthBuffer&&h&&ht.buffers.depth.setReversed(!0),D=new Q1(_),B=new dx,q=new Ax(_,At,ht,B,xt,Dt,D),z=new X1(M),ut=new J1(M),b=new rm(_),Mt=new V1(_,b),v=new $1(_,b,D,Mt),L=new eg(_,v,b,D),j=new tg(_,xt,q),N=new W1(B),Y=new ux(M,z,ut,At,xt,Mt,N),it=new Ix(M,B),Z=new px,lt=new _x(At),bt=new z1(M,z,ut,ht,L,f,l),st=new Sx(M,L,xt),St=new Dx(_,D,xt,ht),Rt=new H1(_,At,D),Bt=new j1(_,At,D),D.programs=Y.programs,M.capabilities=xt,M.extensions=At,M.properties=B,M.renderLists=Z,M.shadowMap=st,M.state=ht,M.info=D}P();let dt=new hh(M,_);this.xr=dt,this.getContext=function(){return _},this.getContextAttributes=function(){return _.getContextAttributes()},this.forceContextLoss=function(){let S=At.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=At.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(S){S!==void 0&&(H=S,this.setSize(k,tt,!1))},this.getSize=function(S){return S.set(k,tt)},this.setSize=function(S,V,$=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=S,tt=V,e.width=Math.floor(S*H),e.height=Math.floor(V*H),$===!0&&(e.style.width=S+"px",e.style.height=V+"px"),this.setViewport(0,0,S,V)},this.getDrawingBufferSize=function(S){return S.set(k*H,tt*H).floor()},this.setDrawingBufferSize=function(S,V,$){k=S,tt=V,H=$,e.width=Math.floor(S*$),e.height=Math.floor(V*$),this.setViewport(0,0,S,V)},this.getCurrentViewport=function(S){return S.copy(U)},this.getViewport=function(S){return S.copy(Pt)},this.setViewport=function(S,V,$,Q){S.isVector4?Pt.set(S.x,S.y,S.z,S.w):Pt.set(S,V,$,Q),ht.viewport(U.copy(Pt).multiplyScalar(H).round())},this.getScissor=function(S){return S.copy(Ht)},this.setScissor=function(S,V,$,Q){S.isVector4?Ht.set(S.x,S.y,S.z,S.w):Ht.set(S,V,$,Q),ht.scissor(W.copy(Ht).multiplyScalar(H).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(S){ht.setScissorTest(ee=S)},this.setOpaqueSort=function(S){pt=S},this.setTransparentSort=function(S){ft=S},this.getClearColor=function(S){return S.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(S=!0,V=!0,$=!0){let Q=0;if(S){let G=!1;if(F!==null){let Et=F.texture.format;G=Et===Bo||Et===ko||Et===Oo}if(G){let Et=F.texture.type,Ft=Et===Xi||Et===en||Et===hr||Et===ur||Et===Uo||Et===Fo,Gt=bt.getClearColor(),zt=bt.getClearAlpha(),Jt=Gt.r,Kt=Gt.g,Wt=Gt.b;Ft?(m[0]=Jt,m[1]=Kt,m[2]=Wt,m[3]=zt,_.clearBufferuiv(_.COLOR,0,m)):(x[0]=Jt,x[1]=Kt,x[2]=Wt,x[3]=zt,_.clearBufferiv(_.COLOR,0,x))}else Q|=_.COLOR_BUFFER_BIT}V&&(Q|=_.DEPTH_BUFFER_BIT),$&&(Q|=_.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),_.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),bt.dispose(),Z.dispose(),lt.dispose(),B.dispose(),z.dispose(),ut.dispose(),L.dispose(),Mt.dispose(),St.dispose(),Y.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",yi),dt.removeEventListener("sessionend",Jh),cs.stop()};function wt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let S=D.autoReset,V=st.enabled,$=st.autoUpdate,Q=st.needsUpdate,G=st.type;P(),D.autoReset=S,st.enabled=V,st.autoUpdate=$,st.needsUpdate=Q,st.type=G}function yt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ot(S){let V=S.target;V.removeEventListener("dispose",ot),Vt(V)}function Vt(S){jt(S),B.remove(S)}function jt(S){let V=B.get(S).programs;V!==void 0&&(V.forEach(function($){Y.releaseProgram($)}),S.isShaderMaterial&&Y.releaseShaderCache(S))}this.renderBufferDirect=function(S,V,$,Q,G,Et){V===null&&(V=X);let Ft=G.isMesh&&G.matrixWorld.determinant()<0,Gt=ip(S,V,$,Q,G);ht.setMaterial(Q,Ft);let zt=$.index,Jt=1;if(Q.wireframe===!0){if(zt=v.getWireframeAttribute($),zt===void 0)return;Jt=2}let Kt=$.drawRange,Wt=$.attributes.position,he=Kt.start*Jt,Ae=(Kt.start+Kt.count)*Jt;Et!==null&&(he=Math.max(he,Et.start*Jt),Ae=Math.min(Ae,(Et.start+Et.count)*Jt)),zt!==null?(he=Math.max(he,0),Ae=Math.min(Ae,zt.count)):Wt!=null&&(he=Math.max(he,0),Ae=Math.min(Ae,Wt.count));let He=Ae-he;if(He<0||He===1/0)return;Mt.setup(G,Q,Gt,$,zt);let Ue,Ce=Rt;if(zt!==null&&(Ue=b.get(zt),Ce=Bt,Ce.setIndex(Ue)),G.isMesh)Q.wireframe===!0?(ht.setLineWidth(Q.wireframeLinewidth*ct()),Ce.setMode(_.LINES)):Ce.setMode(_.TRIANGLES);else if(G.isLine){let qt=Q.linewidth;qt===void 0&&(qt=1),ht.setLineWidth(qt*ct()),G.isLineSegments?Ce.setMode(_.LINES):G.isLineLoop?Ce.setMode(_.LINE_LOOP):Ce.setMode(_.LINE_STRIP)}else G.isPoints?Ce.setMode(_.POINTS):G.isSprite&&Ce.setMode(_.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)ir("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ce.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(At.get("WEBGL_multi_draw"))Ce.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let qt=G._multiDrawStarts,Be=G._multiDrawCounts,_e=G._multiDrawCount,Pi=zt?b.get(zt).bytesPerElement:1,Os=B.get(Q).currentProgram.getUniforms();for(let Ii=0;Ii<_e;Ii++)Os.setValue(_,"_gl_DrawID",Ii),Ce.render(qt[Ii]/Pi,Be[Ii])}else if(G.isInstancedMesh)Ce.renderInstances(he,He,G.count);else if($.isInstancedBufferGeometry){let qt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Be=Math.min($.instanceCount,qt);Ce.renderInstances(he,He,Be)}else Ce.render(he,He)};function fe(S,V,$){S.transparent===!0&&S.side===je&&S.forceSinglePass===!1?(S.side=Mi,S.needsUpdate=!0,Pa(S,V,$),S.side=An,S.needsUpdate=!0,Pa(S,V,$),S.side=je):Pa(S,V,$)}this.compile=function(S,V,$=null){$===null&&($=S),p=lt.get($),p.init(V),T.push(p),$.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),S!==$&&S.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();let Q=new Set;return S.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let Et=G.material;if(Et)if(Array.isArray(Et))for(let Ft=0;Ft<Et.length;Ft++){let Gt=Et[Ft];fe(Gt,$,G),Q.add(Gt)}else fe(Et,$,G),Q.add(Et)}),p=T.pop(),Q},this.compileAsync=function(S,V,$=null){let Q=this.compile(S,V,$);return new Promise(G=>{function Et(){if(Q.forEach(function(Ft){B.get(Ft).currentProgram.isReady()&&Q.delete(Ft)}),Q.size===0){G(S);return}setTimeout(Et,10)}At.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let ce=null;function Ji(S){ce&&ce(S)}function yi(){cs.stop()}function Jh(){cs.start()}let cs=new Jd;cs.setAnimationLoop(Ji),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(S){ce=S,dt.setAnimationLoop(S),S===null?cs.stop():cs.start()},dt.addEventListener("sessionstart",yi),dt.addEventListener("sessionend",Jh),this.render=function(S,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(V),V=dt.getCamera()),S.isScene===!0&&S.onBeforeRender(M,S,V,F),p=lt.get(S,T.length),p.init(V),T.push(p),vt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),pe.setFromProjectionMatrix(vt,Qi,V.reversedDepth),nt=this.localClippingEnabled,se=N.init(this.clippingPlanes,nt),g=Z.get(S,E.length),g.init(),E.push(g),dt.enabled===!0&&dt.isPresenting===!0){let Et=M.xr.getDepthSensingMesh();Et!==null&&Xl(Et,V,-1/0,M.sortObjects)}Xl(S,V,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(pt,ft),at=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,at&&bt.addToRenderList(g,S),this.info.render.frame++,se===!0&&N.beginShadows();let $=p.state.shadowsArray;st.render($,S,V),se===!0&&N.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=g.opaque,G=g.transmissive;if(p.setupLights(),V.isArrayCamera){let Et=V.cameras;if(G.length>0)for(let Ft=0,Gt=Et.length;Ft<Gt;Ft++){let zt=Et[Ft];$h(Q,G,S,zt)}at&&bt.render(S);for(let Ft=0,Gt=Et.length;Ft<Gt;Ft++){let zt=Et[Ft];Kh(g,S,zt,zt.viewport)}}else G.length>0&&$h(Q,G,S,V),at&&bt.render(S),Kh(g,S,V);F!==null&&I===0&&(q.updateMultisampleRenderTarget(F),q.updateRenderTargetMipmap(F)),S.isScene===!0&&S.onAfterRender(M,S,V),Mt.resetDefaultState(),A=-1,w=null,T.pop(),T.length>0?(p=T[T.length-1],se===!0&&N.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function Xl(S,V,$,Q){if(S.visible===!1)return;if(S.layers.test(V.layers)){if(S.isGroup)$=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(V);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||pe.intersectsSprite(S)){Q&&et.setFromMatrixPosition(S.matrixWorld).applyMatrix4(vt);let Ft=L.update(S),Gt=S.material;Gt.visible&&g.push(S,Ft,Gt,$,et.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||pe.intersectsObject(S))){let Ft=L.update(S),Gt=S.material;if(Q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),et.copy(S.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),et.copy(Ft.boundingSphere.center)),et.applyMatrix4(S.matrixWorld).applyMatrix4(vt)),Array.isArray(Gt)){let zt=Ft.groups;for(let Jt=0,Kt=zt.length;Jt<Kt;Jt++){let Wt=zt[Jt],he=Gt[Wt.materialIndex];he&&he.visible&&g.push(S,Ft,he,$,et.z,Wt)}}else Gt.visible&&g.push(S,Ft,Gt,$,et.z,null)}}let Et=S.children;for(let Ft=0,Gt=Et.length;Ft<Gt;Ft++)Xl(Et[Ft],V,$,Q)}function Kh(S,V,$,Q){let G=S.opaque,Et=S.transmissive,Ft=S.transparent;p.setupLightsView($),se===!0&&N.setGlobalState(M.clippingPlanes,$),Q&&ht.viewport(U.copy(Q)),G.length>0&&Ra(G,V,$),Et.length>0&&Ra(Et,V,$),Ft.length>0&&Ra(Ft,V,$),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function $h(S,V,$,Q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new Fi(1,1,{generateMipmaps:!0,type:At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float")?Jn:Xi,minFilter:tn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));let Et=p.state.transmissionRenderTarget[Q.id],Ft=Q.viewport||U;Et.setSize(Ft.z*M.transmissionResolutionScale,Ft.w*M.transmissionResolutionScale);let Gt=M.getRenderTarget(),zt=M.getActiveCubeFace(),Jt=M.getActiveMipmapLevel();M.setRenderTarget(Et),M.getClearColor(K),rt=M.getClearAlpha(),rt<1&&M.setClearColor(16777215,.5),M.clear(),at&&bt.render($);let Kt=M.toneMapping;M.toneMapping=Dn;let Wt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),se===!0&&N.setGlobalState(M.clippingPlanes,Q),Ra(S,$,Q),q.updateMultisampleRenderTarget(Et),q.updateRenderTargetMipmap(Et),At.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let Ae=0,He=V.length;Ae<He;Ae++){let Ue=V[Ae],Ce=Ue.object,qt=Ue.geometry,Be=Ue.material,_e=Ue.group;if(Be.side===je&&Ce.layers.test(Q.layers)){let Pi=Be.side;Be.side=Mi,Be.needsUpdate=!0,jh(Ce,$,Q,qt,Be,_e),Be.side=Pi,Be.needsUpdate=!0,he=!0}}he===!0&&(q.updateMultisampleRenderTarget(Et),q.updateRenderTargetMipmap(Et))}M.setRenderTarget(Gt,zt,Jt),M.setClearColor(K,rt),Wt!==void 0&&(Q.viewport=Wt),M.toneMapping=Kt}function Ra(S,V,$){let Q=V.isScene===!0?V.overrideMaterial:null;for(let G=0,Et=S.length;G<Et;G++){let Ft=S[G],Gt=Ft.object,zt=Ft.geometry,Jt=Ft.group,Kt=Ft.material;Kt.allowOverride===!0&&Q!==null&&(Kt=Q),Gt.layers.test($.layers)&&jh(Gt,V,$,zt,Kt,Jt)}}function jh(S,V,$,Q,G,Et){S.onBeforeRender(M,V,$,Q,G,Et),S.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),G.onBeforeRender(M,V,$,Q,S,Et),G.transparent===!0&&G.side===je&&G.forceSinglePass===!1?(G.side=Mi,G.needsUpdate=!0,M.renderBufferDirect($,V,Q,G,S,Et),G.side=An,G.needsUpdate=!0,M.renderBufferDirect($,V,Q,G,S,Et),G.side=je):M.renderBufferDirect($,V,Q,G,S,Et),S.onAfterRender(M,V,$,Q,G,Et)}function Pa(S,V,$){V.isScene!==!0&&(V=X);let Q=B.get(S),G=p.state.lights,Et=p.state.shadowsArray,Ft=G.state.version,Gt=Y.getParameters(S,G.state,Et,V,$),zt=Y.getProgramCacheKey(Gt),Jt=Q.programs;Q.environment=S.isMeshStandardMaterial?V.environment:null,Q.fog=V.fog,Q.envMap=(S.isMeshStandardMaterial?ut:z).get(S.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&S.envMap===null?V.environmentRotation:S.envMapRotation,Jt===void 0&&(S.addEventListener("dispose",ot),Jt=new Map,Q.programs=Jt);let Kt=Jt.get(zt);if(Kt!==void 0){if(Q.currentProgram===Kt&&Q.lightsStateVersion===Ft)return tu(S,Gt),Kt}else Gt.uniforms=Y.getUniforms(S),S.onBeforeCompile(Gt,M),Kt=Y.acquireProgram(Gt,zt),Jt.set(zt,Kt),Q.uniforms=Gt.uniforms;let Wt=Q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Wt.clippingPlanes=N.uniform),tu(S,Gt),Q.needsLights=sp(S),Q.lightsStateVersion=Ft,Q.needsLights&&(Wt.ambientLightColor.value=G.state.ambient,Wt.lightProbe.value=G.state.probe,Wt.directionalLights.value=G.state.directional,Wt.directionalLightShadows.value=G.state.directionalShadow,Wt.spotLights.value=G.state.spot,Wt.spotLightShadows.value=G.state.spotShadow,Wt.rectAreaLights.value=G.state.rectArea,Wt.ltc_1.value=G.state.rectAreaLTC1,Wt.ltc_2.value=G.state.rectAreaLTC2,Wt.pointLights.value=G.state.point,Wt.pointLightShadows.value=G.state.pointShadow,Wt.hemisphereLights.value=G.state.hemi,Wt.directionalShadowMap.value=G.state.directionalShadowMap,Wt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Wt.spotShadowMap.value=G.state.spotShadowMap,Wt.spotLightMatrix.value=G.state.spotLightMatrix,Wt.spotLightMap.value=G.state.spotLightMap,Wt.pointShadowMap.value=G.state.pointShadowMap,Wt.pointShadowMatrix.value=G.state.pointShadowMatrix),Q.currentProgram=Kt,Q.uniformsList=null,Kt}function Qh(S){if(S.uniformsList===null){let V=S.currentProgram.getUniforms();S.uniformsList=xr.seqWithValue(V.seq,S.uniforms)}return S.uniformsList}function tu(S,V){let $=B.get(S);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function ip(S,V,$,Q,G){V.isScene!==!0&&(V=X),q.resetTextureUnits();let Et=V.fog,Ft=Q.isMeshStandardMaterial?V.environment:null,Gt=F===null?M.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:vs,zt=(Q.isMeshStandardMaterial?ut:z).get(Q.envMap||Ft),Jt=Q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Kt=!!$.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Wt=!!$.morphAttributes.position,he=!!$.morphAttributes.normal,Ae=!!$.morphAttributes.color,He=Dn;Q.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(He=M.toneMapping);let Ue=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ce=Ue!==void 0?Ue.length:0,qt=B.get(Q),Be=p.state.lights;if(se===!0&&(nt===!0||S!==w)){let _i=S===w&&Q.id===A;N.setState(Q,S,_i)}let _e=!1;Q.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Be.state.version||qt.outputColorSpace!==Gt||G.isBatchedMesh&&qt.batching===!1||!G.isBatchedMesh&&qt.batching===!0||G.isBatchedMesh&&qt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&qt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&qt.instancing===!1||!G.isInstancedMesh&&qt.instancing===!0||G.isSkinnedMesh&&qt.skinning===!1||!G.isSkinnedMesh&&qt.skinning===!0||G.isInstancedMesh&&qt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&qt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&qt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&qt.instancingMorph===!1&&G.morphTexture!==null||qt.envMap!==zt||Q.fog===!0&&qt.fog!==Et||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==N.numPlanes||qt.numIntersection!==N.numIntersection)||qt.vertexAlphas!==Jt||qt.vertexTangents!==Kt||qt.morphTargets!==Wt||qt.morphNormals!==he||qt.morphColors!==Ae||qt.toneMapping!==He||qt.morphTargetsCount!==Ce)&&(_e=!0):(_e=!0,qt.__version=Q.version);let Pi=qt.currentProgram;_e===!0&&(Pi=Pa(Q,V,G));let Os=!1,Ii=!1,Ur=!1,ze=Pi.getUniforms(),zi=qt.uniforms;if(ht.useProgram(Pi.program)&&(Os=!0,Ii=!0,Ur=!0),Q.id!==A&&(A=Q.id,Ii=!0),Os||w!==S){ht.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ze.setValue(_,"projectionMatrix",S.projectionMatrix),ze.setValue(_,"viewMatrix",S.matrixWorldInverse);let Ti=ze.map.cameraPosition;Ti!==void 0&&Ti.setValue(_,y.setFromMatrixPosition(S.matrixWorld)),xt.logarithmicDepthBuffer&&ze.setValue(_,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&ze.setValue(_,"isOrthographic",S.isOrthographicCamera===!0),w!==S&&(w=S,Ii=!0,Ur=!0)}if(G.isSkinnedMesh){ze.setOptional(_,G,"bindMatrix"),ze.setOptional(_,G,"bindMatrixInverse");let _i=G.skeleton;_i&&(_i.boneTexture===null&&_i.computeBoneTexture(),ze.setValue(_,"boneTexture",_i.boneTexture,q))}G.isBatchedMesh&&(ze.setOptional(_,G,"batchingTexture"),ze.setValue(_,"batchingTexture",G._matricesTexture,q),ze.setOptional(_,G,"batchingIdTexture"),ze.setValue(_,"batchingIdTexture",G._indirectTexture,q),ze.setOptional(_,G,"batchingColorTexture"),G._colorsTexture!==null&&ze.setValue(_,"batchingColorTexture",G._colorsTexture,q));let Vi=$.morphAttributes;if((Vi.position!==void 0||Vi.normal!==void 0||Vi.color!==void 0)&&j.update(G,$,Pi),(Ii||qt.receiveShadow!==G.receiveShadow)&&(qt.receiveShadow=G.receiveShadow,ze.setValue(_,"receiveShadow",G.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(zi.envMap.value=zt,zi.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&V.environment!==null&&(zi.envMapIntensity.value=V.environmentIntensity),Ii&&(ze.setValue(_,"toneMappingExposure",M.toneMappingExposure),qt.needsLights&&np(zi,Ur),Et&&Q.fog===!0&&it.refreshFogUniforms(zi,Et),it.refreshMaterialUniforms(zi,Q,H,tt,p.state.transmissionRenderTarget[S.id]),xr.upload(_,Qh(qt),zi,q)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(xr.upload(_,Qh(qt),zi,q),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&ze.setValue(_,"center",G.center),ze.setValue(_,"modelViewMatrix",G.modelViewMatrix),ze.setValue(_,"normalMatrix",G.normalMatrix),ze.setValue(_,"modelMatrix",G.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let _i=Q.uniformsGroups;for(let Ti=0,ql=_i.length;Ti<ql;Ti++){let hs=_i[Ti];St.update(hs,Pi),St.bind(hs,Pi)}}return Pi}function np(S,V){S.ambientLightColor.needsUpdate=V,S.lightProbe.needsUpdate=V,S.directionalLights.needsUpdate=V,S.directionalLightShadows.needsUpdate=V,S.pointLights.needsUpdate=V,S.pointLightShadows.needsUpdate=V,S.spotLights.needsUpdate=V,S.spotLightShadows.needsUpdate=V,S.rectAreaLights.needsUpdate=V,S.hemisphereLights.needsUpdate=V}function sp(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(S,V,$){let Q=B.get(S);Q.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),B.get(S.texture).__webglTexture=V,B.get(S.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:$,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,V){let $=B.get(S);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0};let rp=_.createFramebuffer();this.setRenderTarget=function(S,V=0,$=0){F=S,C=V,I=$;let Q=!0,G=null,Et=!1,Ft=!1;if(S){let zt=B.get(S);if(zt.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(_.FRAMEBUFFER,null),Q=!1;else if(zt.__webglFramebuffer===void 0)q.setupRenderTarget(S);else if(zt.__hasExternalTextures)q.rebindTextures(S,B.get(S.texture).__webglTexture,B.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Wt=S.depthTexture;if(zt.__boundDepthTexture!==Wt){if(Wt!==null&&B.has(Wt)&&(S.width!==Wt.image.width||S.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");q.setupDepthRenderbuffer(S)}}let Jt=S.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Ft=!0);let Kt=B.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Kt[V])?G=Kt[V][$]:G=Kt[V],Et=!0):S.samples>0&&q.useMultisampledRTT(S)===!1?G=B.get(S).__webglMultisampledFramebuffer:Array.isArray(Kt)?G=Kt[$]:G=Kt,U.copy(S.viewport),W.copy(S.scissor),J=S.scissorTest}else U.copy(Pt).multiplyScalar(H).floor(),W.copy(Ht).multiplyScalar(H).floor(),J=ee;if($!==0&&(G=rp),ht.bindFramebuffer(_.FRAMEBUFFER,G)&&Q&&ht.drawBuffers(S,G),ht.viewport(U),ht.scissor(W),ht.setScissorTest(J),Et){let zt=B.get(S.texture);_.framebufferTexture2D(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_CUBE_MAP_POSITIVE_X+V,zt.__webglTexture,$)}else if(Ft){let zt=V;for(let Jt=0;Jt<S.textures.length;Jt++){let Kt=B.get(S.textures[Jt]);_.framebufferTextureLayer(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0+Jt,Kt.__webglTexture,$,zt)}}else if(S!==null&&$!==0){let zt=B.get(S.texture);_.framebufferTexture2D(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_2D,zt.__webglTexture,$)}A=-1},this.readRenderTargetPixels=function(S,V,$,Q,G,Et,Ft,Gt=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=B.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ft!==void 0&&(zt=zt[Ft]),zt){ht.bindFramebuffer(_.FRAMEBUFFER,zt);try{let Jt=S.textures[Gt],Kt=Jt.format,Wt=Jt.type;if(!xt.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=S.width-Q&&$>=0&&$<=S.height-G&&(S.textures.length>1&&_.readBuffer(_.COLOR_ATTACHMENT0+Gt),_.readPixels(V,$,Q,G,Dt.convert(Kt),Dt.convert(Wt),Et))}finally{let Jt=F!==null?B.get(F).__webglFramebuffer:null;ht.bindFramebuffer(_.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(S,V,$,Q,G,Et,Ft,Gt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=B.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ft!==void 0&&(zt=zt[Ft]),zt)if(V>=0&&V<=S.width-Q&&$>=0&&$<=S.height-G){ht.bindFramebuffer(_.FRAMEBUFFER,zt);let Jt=S.textures[Gt],Kt=Jt.format,Wt=Jt.type;if(!xt.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let he=_.createBuffer();_.bindBuffer(_.PIXEL_PACK_BUFFER,he),_.bufferData(_.PIXEL_PACK_BUFFER,Et.byteLength,_.STREAM_READ),S.textures.length>1&&_.readBuffer(_.COLOR_ATTACHMENT0+Gt),_.readPixels(V,$,Q,G,Dt.convert(Kt),Dt.convert(Wt),0);let Ae=F!==null?B.get(F).__webglFramebuffer:null;ht.bindFramebuffer(_.FRAMEBUFFER,Ae);let He=_.fenceSync(_.SYNC_GPU_COMMANDS_COMPLETE,0);return _.flush(),await Md(_,He,4),_.bindBuffer(_.PIXEL_PACK_BUFFER,he),_.getBufferSubData(_.PIXEL_PACK_BUFFER,0,Et),_.deleteBuffer(he),_.deleteSync(He),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,V=null,$=0){let Q=Math.pow(2,-$),G=Math.floor(S.image.width*Q),Et=Math.floor(S.image.height*Q),Ft=V!==null?V.x:0,Gt=V!==null?V.y:0;q.setTexture2D(S,0),_.copyTexSubImage2D(_.TEXTURE_2D,$,0,0,Ft,Gt,G,Et),ht.unbindTexture()};let ap=_.createFramebuffer(),op=_.createFramebuffer();this.copyTextureToTexture=function(S,V,$=null,Q=null,G=0,Et=null){Et===null&&(G!==0?(ir("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=G,G=0):Et=0);let Ft,Gt,zt,Jt,Kt,Wt,he,Ae,He,Ue=S.isCompressedTexture?S.mipmaps[Et]:S.image;if($!==null)Ft=$.max.x-$.min.x,Gt=$.max.y-$.min.y,zt=$.isBox3?$.max.z-$.min.z:1,Jt=$.min.x,Kt=$.min.y,Wt=$.isBox3?$.min.z:0;else{let Vi=Math.pow(2,-G);Ft=Math.floor(Ue.width*Vi),Gt=Math.floor(Ue.height*Vi),S.isDataArrayTexture?zt=Ue.depth:S.isData3DTexture?zt=Math.floor(Ue.depth*Vi):zt=1,Jt=0,Kt=0,Wt=0}Q!==null?(he=Q.x,Ae=Q.y,He=Q.z):(he=0,Ae=0,He=0);let Ce=Dt.convert(V.format),qt=Dt.convert(V.type),Be;V.isData3DTexture?(q.setTexture3D(V,0),Be=_.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(q.setTexture2DArray(V,0),Be=_.TEXTURE_2D_ARRAY):(q.setTexture2D(V,0),Be=_.TEXTURE_2D),_.pixelStorei(_.UNPACK_FLIP_Y_WEBGL,V.flipY),_.pixelStorei(_.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),_.pixelStorei(_.UNPACK_ALIGNMENT,V.unpackAlignment);let _e=_.getParameter(_.UNPACK_ROW_LENGTH),Pi=_.getParameter(_.UNPACK_IMAGE_HEIGHT),Os=_.getParameter(_.UNPACK_SKIP_PIXELS),Ii=_.getParameter(_.UNPACK_SKIP_ROWS),Ur=_.getParameter(_.UNPACK_SKIP_IMAGES);_.pixelStorei(_.UNPACK_ROW_LENGTH,Ue.width),_.pixelStorei(_.UNPACK_IMAGE_HEIGHT,Ue.height),_.pixelStorei(_.UNPACK_SKIP_PIXELS,Jt),_.pixelStorei(_.UNPACK_SKIP_ROWS,Kt),_.pixelStorei(_.UNPACK_SKIP_IMAGES,Wt);let ze=S.isDataArrayTexture||S.isData3DTexture,zi=V.isDataArrayTexture||V.isData3DTexture;if(S.isDepthTexture){let Vi=B.get(S),_i=B.get(V),Ti=B.get(Vi.__renderTarget),ql=B.get(_i.__renderTarget);ht.bindFramebuffer(_.READ_FRAMEBUFFER,Ti.__webglFramebuffer),ht.bindFramebuffer(_.DRAW_FRAMEBUFFER,ql.__webglFramebuffer);for(let hs=0;hs<zt;hs++)ze&&(_.framebufferTextureLayer(_.READ_FRAMEBUFFER,_.COLOR_ATTACHMENT0,B.get(S).__webglTexture,G,Wt+hs),_.framebufferTextureLayer(_.DRAW_FRAMEBUFFER,_.COLOR_ATTACHMENT0,B.get(V).__webglTexture,Et,He+hs)),_.blitFramebuffer(Jt,Kt,Ft,Gt,he,Ae,Ft,Gt,_.DEPTH_BUFFER_BIT,_.NEAREST);ht.bindFramebuffer(_.READ_FRAMEBUFFER,null),ht.bindFramebuffer(_.DRAW_FRAMEBUFFER,null)}else if(G!==0||S.isRenderTargetTexture||B.has(S)){let Vi=B.get(S),_i=B.get(V);ht.bindFramebuffer(_.READ_FRAMEBUFFER,ap),ht.bindFramebuffer(_.DRAW_FRAMEBUFFER,op);for(let Ti=0;Ti<zt;Ti++)ze?_.framebufferTextureLayer(_.READ_FRAMEBUFFER,_.COLOR_ATTACHMENT0,Vi.__webglTexture,G,Wt+Ti):_.framebufferTexture2D(_.READ_FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_2D,Vi.__webglTexture,G),zi?_.framebufferTextureLayer(_.DRAW_FRAMEBUFFER,_.COLOR_ATTACHMENT0,_i.__webglTexture,Et,He+Ti):_.framebufferTexture2D(_.DRAW_FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_2D,_i.__webglTexture,Et),G!==0?_.blitFramebuffer(Jt,Kt,Ft,Gt,he,Ae,Ft,Gt,_.COLOR_BUFFER_BIT,_.NEAREST):zi?_.copyTexSubImage3D(Be,Et,he,Ae,He+Ti,Jt,Kt,Ft,Gt):_.copyTexSubImage2D(Be,Et,he,Ae,Jt,Kt,Ft,Gt);ht.bindFramebuffer(_.READ_FRAMEBUFFER,null),ht.bindFramebuffer(_.DRAW_FRAMEBUFFER,null)}else zi?S.isDataTexture||S.isData3DTexture?_.texSubImage3D(Be,Et,he,Ae,He,Ft,Gt,zt,Ce,qt,Ue.data):V.isCompressedArrayTexture?_.compressedTexSubImage3D(Be,Et,he,Ae,He,Ft,Gt,zt,Ce,Ue.data):_.texSubImage3D(Be,Et,he,Ae,He,Ft,Gt,zt,Ce,qt,Ue):S.isDataTexture?_.texSubImage2D(_.TEXTURE_2D,Et,he,Ae,Ft,Gt,Ce,qt,Ue.data):S.isCompressedTexture?_.compressedTexSubImage2D(_.TEXTURE_2D,Et,he,Ae,Ue.width,Ue.height,Ce,Ue.data):_.texSubImage2D(_.TEXTURE_2D,Et,he,Ae,Ft,Gt,Ce,qt,Ue);_.pixelStorei(_.UNPACK_ROW_LENGTH,_e),_.pixelStorei(_.UNPACK_IMAGE_HEIGHT,Pi),_.pixelStorei(_.UNPACK_SKIP_PIXELS,Os),_.pixelStorei(_.UNPACK_SKIP_ROWS,Ii),_.pixelStorei(_.UNPACK_SKIP_IMAGES,Ur),Et===0&&V.generateMipmaps&&_.generateMipmap(Be),ht.unbindTexture()},this.initRenderTarget=function(S){B.get(S).__webglFramebuffer===void 0&&q.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?q.setTextureCube(S,0):S.isData3DTexture?q.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?q.setTexture2DArray(S,0):q.setTexture2D(S,0),ht.unbindTexture()},this.resetState=function(){C=0,I=0,F=null,ht.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var Ne=[{model:"dragon",name:"\u5E94\u9F99",role:"\u7A81\u51FB",accent:"#98eaff",skill:"\u5929\u7A79\u65AD\u88C2",duration:0,cool:12,wind:.71,delay:.42,shield:340,regen:7,speed:53,boost:111,side:29,accel:2.26,coast:1.68,turn:10.6,bank:.33,dash:3.2,ports:[[-1.82,.61,-5.73],[1.82,.61,-5.73]],vents:[[6.25,-.38,4.08],[7.76,-.26,4.94]],drift:.32,mass:1,cadence:.255,power:1,voice:"shot",tone:1,nose:14.19,light:[.36,1.83,4.21]},{model:"swift",name:"\u6731\u96C0",role:"\u622A\u51FB",accent:"#ffab89",skill:"\u8D64\u7FBD\u8D85\u9891",duration:5,cool:16,wind:.53,delay:.32,shield:255,regen:8,speed:71,boost:141,side:42,accel:3.5,coast:2.35,turn:15.7,bank:.49,dash:2.35,ports:[[-3.34,.42,-5.12],[3.34,.42,-5.12]],vents:[[5.52,-.62,4.46],[6.94,-.54,5.41]],drift:.215,mass:.82,cadence:.202,power:1,voice:"swift",tone:1.38,nose:11.8,light:[4.8,1.18,.34],jets:[[-1.43,0,6.46,.86],[1.43,0,6.46,.86]]},{model:"bastion",name:"\u7384\u6B66",role:"\u91CD\u88C5",accent:"#f6ce86",skill:"\u7384\u7532\u58C1\u5792",duration:5.5,cool:19,wind:.89,delay:.58,shield:485,regen:6,speed:41,boost:81,side:21,accel:1.45,coast:1.13,turn:6.35,bank:.19,dash:4.5,ports:[[-3.68,.27,-11.72],[3.68,.27,-11.72]],vents:[[6.17,-.82,3.92],[7.57,-.61,3.41]],drift:.49,mass:1.47,cadence:.49,power:2,voice:"heavy",tone:.72,nose:12.35,light:[4.9,2.94,.78],jets:[-1,1].flatMap(s=>[[s*3.68,0,7.2,1.26],[s*6.07,0,6.23,.79]])},{model:"oracle",name:"\u767D\u6CFD",role:"\u652F\u63F4",accent:"#91f5cd",skill:"\u661F\u9716\u4FEE\u590D",duration:5,cool:22,wind:.77,delay:.44,shield:385,regen:9,speed:49,boost:99,side:34,accel:1.95,coast:1.37,turn:8.5,bank:.29,dash:3.5,ports:[[-9.31,.05,-6.26],[9.31,.05,-6.26]],vents:[[5.45,-.72,3.56],[7.61,-.04,2.08]],drift:.372,mass:1.13,cadence:.32,power:1,voice:"arc",tone:1.13,nose:13.1,light:[.31,3.9,2.44],jets:[[0,0,5.55,1.13],[-5.05,.32,4.88,.73],[5.05,.32,4.88,.73]]}],fh=[["\u62A4\u4F4F\u6606\u4ED1","\u62E6\u622A\u5148\u5934\u90E8\u961F\uFF0C\u63A9\u62A4\u5DF1\u65B9\u6BCD\u8230"],["\u7A81\u5165\u654C\u9635","\u8DDF\u968F\u7A81\u51FB\u7F16\u961F\uFF0C\u5411\u65AD\u73AF\u6BCD\u8230\u63A8\u8FDB"],["\u74E6\u89E3\u62A4\u76FE","\u5206\u522B\u51FB\u7834\u4E09\u5904\u91D1\u8272\u8282\u70B9\uFF0C\u6467\u6BC1\u62A4\u76FE"],["\u6467\u6BC1\u6BCD\u8230","\u62A4\u76FE\u5DF2\u7834\uFF0C\u653B\u51FB\u4EFB\u610F\u8230\u4F53\u3002\u5269\u4F59 10% \u65F6\u53CD\u5E94\u5806\u66B4\u9732"]],ph={alien:{range:160,pace:1.2,drift:12,speed:502,hit:48,gap:1,voice:"foe",color:[1.43,.64,3.18]},sickle:{range:75,pace:2.25,drift:36,speed:620,hit:27,gap:.75,voice:"slash",color:[3.1,.34,1.56]},spire:{range:395,pace:.69,drift:6,speed:375,hit:94,gap:1.31,voice:"pierce",color:[2.65,1.52,4.55]},halo:{range:234,pace:1.4,drift:21,speed:454,hit:54,gap:1.16,voice:"drain",color:[.65,1.36,4.85]}};var Je=new O,Kn=Je.clone(),yr=Je.clone(),$n=Je.clone(),_l=Je.clone(),tf=Je.clone(),mh=Je.clone(),{sin:va,cos:ya}=Math;function ef(s,t,e,i,n,r,a){let o=_l.subVectors(e,t).length();_l.normalize(),mh.set(0,1,0).cross(_l).normalize(),tf.crossVectors(_l,mh);let l=Math.min(o*.045,24);yr.copy(t);for(let c=1;c<=a;c++){let d=c/a,u=l*va(d*Math.PI),h=c*7.13+i;$n.lerpVectors(t,e,d).addScaledVector(mh,u*(.61*va(h*.39+n*12)+.34*va(h*2.74+n*41))).addScaledVector(tf,u*(.63*ya(h*.61+i)+.38*ya(h*3.8+n*27))),s.fx(yr,$n,1.19,0,.43*r,4.41*r,3.17*r),s.fx(yr,$n,.44,0,2.54*r,4.29*r,3.72*r),s.fx($n,null,1.09,1,.16*r,1.48*r,.98*r),yr.copy($n)}}function nf(s,t,e,i){let n=i-e.born,r=e.slot;if(n<0||n>.34)return;let a=e.port>=0&&s.slot===r&&s.alive&&i>=s.switchedAt,o=e.miss?.313:[.142,.139,.249,.213][r],l=n/o;if(l>=1)return;let[c,d,u]=Ne[r].light,h=e.intensity*(1-l)**1.4;if(a&&(!e.miss||n<.043)?s.port(Je,e.port):Je.copy(e.start),n<.133&&!s.inSeat){let f=(1-n/.133)**2;t.fx(Je,null,r===2?6.7:3.7,1,c*f,d*f,u*f),t.fx(Je,null,r===2?13:7,4,c*.43*f,d*.43*f,u*.43*f)}if(r===1||e.miss)for(let f=0;f<(r===1?3:1);f++){let m=l*1.29-f*.149;m<=0||m>1.09||(yr.lerpVectors(Je,e.end,Math.max(0,m-(r===1?.081:.13))),$n.lerpVectors(Je,e.end,Math.min(1,m)),t.fx(yr,$n,r===2?3.4:1.48,0,c*h,d*h,u*h,0,1),t.fx($n,null,r===2?5:2.5,1,c*h,d*h,u*h))}else if(r===3)ef(t,Je,e.end,e.seed,i,h,e.port<0?8:21);else{let f=r===2;if(t.fx(Je,e.end,f?4.12:1.37,0,c*h,d*h,u*h),t.fx(Je,e.end,f?1.28:.39,0,4.6*h,5.4*h,5.9*h),f){let m=Math.min(1,l*2.9);Kn.lerpVectors(Je,e.end,m),t.fx(Kn,null,9,1,3.14*h,1.63*h,.35*h),t.fx(Kn,null,11+l*26,3,1.2*h,.71*h,.18*h,l)}}e.miss||t.fx(e.end,null,r===2?24:11,1,c*h*.68,d*h*.68,u*h*.68)}function sf(s,t,e){let i=t.scale,n=(1-e/2.1)**2;if(Kn.copy(t.p).addScaledVector(t.v,e*.76),t.style===2)for(let r=0;r<2;r++)s.fx(Kn,null,i*(9+e*(36+r*16)),3,1.7*n,.72*n,.21*n,Math.min(.91,e*.44+r*.11));else if(t.style===3){let r=t.tilt*28+e;for(let a=0;a<4;a++)Je.set(9*va(a*2+r),5*ya(r*5+a),9*ya(a+r)).multiplyScalar(i).applyQuaternion(t.rot).add(Kn),ef(s,Kn,Je,r+a,e,n,8)}else if(t.style===1)for(let r=0;r<7;r++)Je.set((r-3)*(2.93+e*4),va(r*8+e)*3,ya(r*4)*2).multiplyScalar(i).applyQuaternion(t.rot).add(Kn),s.fx(Je,null,4.55*i,1,3.5*n,1.3*n,.12*n)}var jn=220,gh=2400,bl=1.6,Lx=23,Ux=new Ge,Ml=new O,_r=new O,rf=new O,Sl=class{constructor(){this.origin=new O,this.local=new O,this.target=new O,this.axis=new O,this.right=new O,this.up=new O,this.offset=new O,this.reset()}reset(){this.next=0,this.cancel()}cancel(){this.active=this.warn=this.hit=!1,this.shock=this.loss=0,this.part=null}arm(t,e){if(e<this.next||t.phase<1||!t.alive||t.returning||t.docked||t.transferAt||t.ray.until>-1.4||t.nextPulse-e<bl+1||t.ray.light.live||t.fleet.rift.open||t.incoming?.end>e||e<t.jamUntil||e<t.coverUntil)return;this.next=e+2.5+Math.random()*2;let i=t.field.distance(t.pos,gh);i>=gh||i<=jn||!t.field.nearPart||(this.part=t.field.nearPart,this.local.subVectors(t.field.nearest,this.part.p).applyQuaternion(Ux.copy(this.part.rot).invert()).multiplyScalar(1/this.part.scale),this.target.copy(t.pos).addScaledVector(t.velocity,bl),this.active=this.warn=!0,this.slot=t.slot,this.at=e,this.fire=e+bl,this.next=this.fire+20+Math.random()*12,t.s.sound("arcWarn",.67))}step(t,e){if(this.active||this.arm(t,e),!this.active)return;let i=e-this.fire;if(i>.86||!t.alive||t.slot!==this.slot||!t.boss.active||this.part.active===!1||t.ray.until>0||e<t.jamUntil||t.transferAt){this.cancel();return}this.origin.copy(this.local).multiplyScalar(this.part.scale).applyQuaternion(this.part.rot).add(this.part.p),this.axis.subVectors(this.target,this.origin),this.length=this.axis.length(),this.axis.normalize();let n=this.offset.subVectors(t.pos,this.origin).dot(this.axis),r=this.offset.addScaledVector(this.axis,-n).length();if(this.safe=r>=Lx||n<=0||n>gh||n>this.length+115,this.warn&&i>=0){if(this.warn=!1,i>.2){this.cancel();return}if(this.hit=!this.safe&&e-t.lastDash>=.57&&e>=t.coverUntil&&!(t.slot===2&&t.skillEnd>e),this.hit){let a=t.barrier;a>0&&t.damage(32,!1,this.origin,!0),this.loss=a-t.barrier,t.s.sound("static",.79)}else t.evadedAt=e;t.s.sound("arcSnap",this.hit?.88:.46)}this.shock=this.hit?Math.max(0,1-i/.86)**2:0}draw(t,e){if(!this.active)return;let i=t.t-this.fire;if(i>.52)return;let n=Math.min(1,1+i/bl),r=i<0?.25+.75*n:Math.max(0,1-i/.52),a=Math.min(245,63+this.length*.095);e.fx(this.origin,null,a,1,.5*r,1.55*r,2.5*r),e.fx(this.origin,null,a*1.82,4,.23*r,.83*r,1.51*r),this.warn&&e.fx(this.origin,null,a*(1.4-n),3,.43,1.35,1.84,n),this.right.set(0,1,0),Math.abs(this.axis.y)>.95&&this.right.set(1,0,0),this.right.cross(this.axis).normalize(),this.up.crossVectors(this.axis,this.right);let o=Math.floor(t.t*19),l=this.warn?12:32,c=this.warn?.06+.22*n:1,d=Math.min(134,this.length*.13)*(this.warn?.43:1);Ml.copy(this.origin);for(let u=1;u<=l;u++){let h=u/l,f=h*c,m=d*Math.sin(h*Math.PI),x=.5*Math.sin(h*11+o*.6)+.17*Math.sin(u*4.71+o),g=.36*Math.cos(h*16-o*.36)+.21*Math.cos(u*8.19+o*.82);_r.lerpVectors(this.origin,this.target,f).addScaledVector(this.right,m*x).addScaledVector(this.up,m*g);let p=(1-f)*Math.min(11,2+this.length*.004)+.95;e.fx(Ml,_r,p,0,2.4*r,4.3*r,5.4*r),e.fx(Ml,_r,p*4.2,0,.09*r,.43*r,1.4*r),u%5===2&&(rf.copy(_r).addScaledVector(this.right,m*Math.sin(u)*.52).addScaledVector(this.axis,m*.55),e.fx(_r,rf,p*.73,0,.51*r,1.43*r,2.25*r)),Ml.copy(_r)}}};var _a=s=>Math.min(1,Math.max(0,s)),wl=new O,af=new O,Tl=class{constructor(t=Math.random){this.random=t,this.light=new xh,this.arc=new Sl,this.source=new O,this.direction=new O(0,0,1),this.target=new O,this.offset=new O,this.reset()}reset(){this.power=this.charge=0,this.radius=44,this.locked=this.hit=this.passed=!1,this.until=-10,this.range=0,this.duration=2.82,this.freeze=1.21,this.offset.setScalar(0),this.safe=!0,this.reach=8200,this.pair=this.second=this.followup=!1,this.light.reset(),this.arc.reset()}firstWarning(t){return this.light.next=t+4.2,t+13.3+this.random()*3.6}begin(t,e){this.second=this.followup,this.pair=this.second||this.random()<.5,this.followup=this.pair&&!this.second,this.hit=this.locked=this.passed=!1,this.freeze=[1.26,1.14,1.51,1.3][t.slot],this.radius=[43,50,35,46][t.slot],this.duration=this.second?this.freeze+.61:2.82,this.charge=this.power=0,t.lastPulse=e;let i=this.followup?.26:(10+this.random()*10)*(t.bossOpen?.5:1);t.nextPulse=e+this.duration+1.55+i,t.s.sound("track",this.second?.82:.73)}get dangerRadius(){return this.radius+3}measure(t){this.offset.subVectors(t,this.source);let e=this.offset.dot(this.direction);this.range=this.offset.addScaledVector(this.direction,-e).length(),this.safe=e<=0||e>=this.reach||this.range>=this.dangerRadius}step(t,e,i){e>=t.nextPulse&&t.alive&&!t.transferAt&&t.boss.active&&this.begin(t,e),this.until=this.duration-(e-t.lastPulse),this.arc.step(t,e),this.arc.active||this.light.step(t,e,i);let n=-this.until;if(n>1.55||n<-this.duration-.001){this.power=this.charge=0;return}if(this.locked||(this.source.set(0,0,t.bossOpen?684:568).applyQuaternion(i).add(t.boss.p),this.target.copy(t.pos),this.direction.subVectors(this.target,this.source),this.reach=Math.max(8200,this.direction.length()+2200),this.direction.normalize(),this.until<=this.freeze&&(this.locked=!0,t.s.sound("fixed",.81))),this.charge=_a((this.duration-this.until)/this.duration)*(1-_a((n-.83)/.69)),this.measure(t.pos),n<0){this.power=0;return}!this.power&&n<.25&&(t.s.sound("sweep",.95),t.kick=Math.max(t.kick,.27),t.ripple=.39),this.power=(.17+.83*_a(n/.08))*(1-_a((n-1.06)/.49))**2,!this.hit&&!this.safe&&n<1.26&&t.alive&&this.range<this.dangerRadius-this.radius*.48*(1-this.power)&&(this.hit=!0,e>=t.coverUntil&&!(t.slot===2&&t.skillEnd>e)&&(t.damage(t.bossOpen?74:119,!1,this.source,!0),t.kick=.65,t.ripple=.94,t.s.sound("rend",.42))),!this.hit&&!this.passed&&n>=1.26&&t.alive&&(this.passed=!0,t.evadedAt=e,t.s.sound("pass",.37))}draw(t,e){this.arc.draw(t,e),this.light.draw(t,e);let i=t.t,n=this.charge;if(n<=0)return;e.fx(this.source,null,114+215*n,1,1.2*n,.29*n,2.65*n),e.fx(this.source,null,260+394*n,4,.91*n,.39*n,1.61*n);let r=this.until>0?this.until/this.duration:0;for(let a=0;a<3;a++)e.fx(this.source,null,71+(r+a*.052)*386,3,.64*n,.22*n,1.5*n,(i*.38+a/3)%1);if(this.until>0)for(let a=0;a<32;a++){let o=(a*.618+i*.89)%1,l=a*2.4+i*.57;wl.set(Math.cos(l),Math.sin(l),.46*Math.sin(a*8)).applyQuaternion(t.field.crown.rot),af.copy(this.source).addScaledVector(wl,231*o*o+9),wl.multiplyScalar(231*o*o+29).add(this.source),e.fx(wl,af,3.8,0,.68*n,.28*n,1.59*n)}}},xh=class{constructor(){this.shots=Array.from({length:3},()=>({src:new O,end:new O,dir:new O})),this.lead=new O,this.across=new O,this.delta=new O}reset(){this.next=1/0,this.live=this.warn=!1,this.side=-1}step(t,e,i){if(this.live&&(!t.alive||t.slot!==this.slot||t.ray.until>0||e<t.jamUntil)&&(this.live=this.warn=!1),!this.live){if(e<this.next||!t.alive||t.transferAt||e<t.jamUntil||t.incoming?.end>e||t.ray.until>-1.38||t.nextPulse-e<1.9)return;this.next=e+(t.bossOpen?2.4:3.25)+Math.random()*1.24,this.live=!0,this.hit=!1,this.slot=t.slot,this.side*=-1,this.at=e,this.fire=e+(t.phase<2?1.04:.87),this.lead.copy(t.pos).addScaledVector(t.velocity,(this.fire-e)*.67),this.across.set(1,0,0).applyQuaternion(t.control);for(let n=0;n<3;n++){let r=this.shots[n],a=n-1;r.src.set(this.side*(670+93*a),-68+67*a,588).applyQuaternion(i).add(t.boss.p),r.end.copy(this.lead).addScaledVector(this.across,a*22),r.dir.subVectors(r.end,r.src),r.length=r.dir.length(),r.dir.normalize(),r.end.addScaledVector(r.dir,115),r.fired=!1}t.s.sound("auxWarn",.39,this.side*.32)}this.warn=e<this.fire;for(let n=0;n<3;n++){let r=this.shots[n],a=e-this.fire-n*.155;if(a<0||r.fired||(r.fired=!0,a>.18))continue;t.s.sound("auxBeam",.47,this.side*.37),this.delta.subVectors(t.pos,r.src);let o=this.delta.dot(r.dir);!this.hit&&o>0&&o<r.length+115&&this.delta.addScaledVector(r.dir,-o).lengthSq()<9**2&&(this.hit=!0,t.damage(t.phase<2?6:10,!1,r.src))}e>this.fire+.56&&(this.live=this.warn=!1)}draw(t,e){if(!(!this.live||!t.alive))for(let i=0;i<3;i++){let n=this.shots[i],r=t.t-this.fire-i*.155;if(r>.24)continue;let a=r<0?_a(1+r)*.72:1-r/.24,o=Math.min(91,22+n.length*.013);if(e.fx(n.src,null,o,1,2.3*a,.46*a,1.18*a),r<0)continue;let l=a*a;e.fx(n.src,n.end,1.48,0,4.9*l,.62*l,1.82*l),e.fx(n.src,n.end,4.8,0,.66*l,.054*l,.33*l)}}};var Ot=0,Si=1,Nt=2,ei=3;var vh=7,Qn=9;var yh=11,of=12,Fx=Math.PI*2;var lf=Math.sin,ts=[];for(let s of[-1,1])for(let[t,e,i,n]of[[1.02,.01,7.82,.936],[2.78,-.038,7.45,.677],[4.04,-.17,7.03,.486]])ts.push([s*t,e,i,n]);function cf(s){let t=new s(1946),e=t.rand;function i(a,o){t.skin(a,o)}function n(a,o,l,c,d,u,h,f=36){t.ring(a,o,l,c,d,u,h,f)}function r(a,o,l,c){let d=(u,h,f,m,x,g=!1,p=40)=>t.tube([a,o,l+c*u],[a,o,l+c*h],f*c,m*c,x,p,g);d(-4.4,-2.17,.83,1.14,Nt,!0,16),d(-2.18,-1.37,1.13,1.11,Ot),d(-1.38,-.12,1.08,1,Nt),d(-.12,0,1,.94,Ot),d(0,-.21,.94,.86,Nt),d(-.21,-.49,.85,.66,Ot),d(-.49,-.74,.66,.57,Nt),d(-.74,-.72,.57,.57,vh,!0),d(-.68,-.67,.365,.365,yh,!0),d(-.713,-.643,.398,.374,Nt);for(let[u,h,f,m,x]of[[-2.13,1.16,1.08,.11,Nt],[-1.47,1.14,1.07,.09,Ot],[-1.32,1.14,1.05,.064,ei],[-1.22,1.13,1.04,.117,Nt],[-.98,1.09,1.01,.021,Ot],[-.18,1.03,.95,.038,Ot],[-.04,.992,.94,.039,Nt],[-.27,.83,.786,.028,Ot],[-.46,.663,.628,.026,vh],[-.57,.599,.55,.027,Ot],[-.62,.53,.474,.038,Nt],[-.65,.367,.319,.021,yh]])n(a,o,l+u*c,h*c,f*c,m*c,x,40);for(let u=0;u<40;u++){t.orient(a,o,l,u*Fx/40);let h=(f,m,x,g,p,E,T=0)=>t.box(c*m,c*T,c*f,c*g,c*p,c*x,E);h(-.84,1.064,.73,.072,.172,u%4?Ot:Nt),h(-.67,1.104,.23,.03,.09,Nt),h(-1.85,1.139,.42,.05,.082,Nt),h(-.33,.757,.16,.088,.047,Nt),h(-.11,.895,.17,.04,.035,Ot),h(-.31,.743,.03,.014,.038,u%3?Ot:Nt),h(-.78,1.119,.161,.024,.041,Ot,.042),h(-1.71,1.196,.23,.082,.083,Nt),h(-1.76,1.248,.061,.04,.084,u%7?Ot:ei),h(-.028,.932,.081,.087,.02,Nt),h(-.044,.914,.016,.036,.082,Ot),h(-.413,.701,.061,.073,.019,Ot,.012),h(-.492,.609,.083,.051,.023,Nt),h(-.569,.552,.082,.028,.012,u%2?Ot:Nt),h(-.448,.653,.055,.068,.016,u%5?Nt:Ot),h(-1.81,1.249,.057,.047,.041,Nt,-.033),h(-.74,1.122,.158,.031,.021,u%8?Nt:ei,-.076),h(-.193,1.081,.13,.022,.012,Ot,-.036),u%2===0&&(h(-.39,1.067,.61,.062,.147,Nt),h(-.33,1.102,.253,.026,.087,Ot),h(-.16,1.119,.015,.005,.046,u%4?ei:Qn),h(-.031,.99,.037,.044,.015,Ot))}t.orient()}t.body([[-11.4,0,-.13,.18,.12],[-7,0,-.15,.83,.42],[-3.1,0,-.14,1.63,.68],[1,0,-.17,2.84,1.06],[4.7,0,-.12,3.2,1.03],[6.52,0,-.09,2.18,.74]],[Nt,Ot,Nt,Nt,Ot,Nt,Nt,Ot]),t.body([[-7,0,.17,.191,.074],[-1.3,0,.72,.61,.33],[2.87,0,1.01,.79,.42],[5.6,0,.84,.68,.25]],[Ot,Nt,Nt,Nt]);for(let a of[-1,1]){let c=function(u,h,f,m,x,g){for(let p=0;p<g;p++){let E=u+(e()-.5)*m,T=f+(e()-.5)*x,M=.017+e()**2*.149,R=.021+e()*.105,C=.036+e()*.293;t.box(a*E,h+M/2,T,R,M,C,e()>.45?Nt:Ot),p%3===0&&t.box(a*E,h+M+.004,T,R*.7,.024,C*.74,p%17===0?ei:Nt),p%12===0&&t.box(a*E,h+M+.018,T+.09,.027,.011,.031,p%48?Qn:vh)}},o=(u,h,f,m,x=-.046,g=0,p=.043)=>{let E=0,T=0;for(let C of u)E+=C[0]/u.length,T+=C[1]/u.length;let M=u.map(([C,I])=>[a*C,h+C*x+I*g,I]),R=u.map(([C,I])=>[a*(C+(E-C)*p),h+f+C*x+I*g,I+(T-I)*p]);for(let C=0;C<u.length;C++){let I=(C+1)%u.length;t.face([M[C],M[I],R[I],R[C]],m,C%2?.63:.8)}t.face(R,m,1),t.face(M,Nt,.38)},l=(u,h,f,m,x=f,g=6)=>t.tube([u[0]*a,u[1],u[2]],[h[0]*a,h[1],h[2]],f,x,m,g);t.body([[-7.42,a*.91,0,.114,.07],[-2.12,a*2.21,-.11,1.05,.58],[2.8,a*3.99,-.2,2.42,.51],[5.1,a*6.13,-.313,2.46,.326],[5.61,a*6.78,-.42,1.81,.22]],[Ot,Nt,Nt,Ot,Ot,Nt]),t.body([[-8.61,a*.68,.02,.26,.18],[-2.16,1.61*a,.18,.75,.56],[.92,2.43*a,.132,1.24,.71],[4.97,a*2.81,.06,1.57,.79],[6.21,a*2.56,.04,1.23,.57]],[Nt,Ot,Nt,Ot,Nt]);for(let u=0;u<6;u++){let h=2.39+u*.61;l([h-.84,.067,-3.97+u*1.14],[h+1.96,-.09,4.95+u*.075],.17,Ot,.12)}for(let u=0;u<5;u++){let h=-7.82+u*1.97,f=1.21+u*.69,m=4.24+u*1.69,x=-2.08+u*2.129,g=[[f,h],[f+.76,h+.58],[m-.68,x-1.06],[m,x],[m-1.62,x-.545],[f+.17,h+2.56]],p=.394+.03*u;o(g,p-.39,.28,Nt,-.058),o(g,p-.097,.084,Ot,-.058),o([[f+.08,h+.014],[f+.71,h+.61],[m-.66,x-1.018],[m-.08,x-.068],[m-1.57,x-.634],[f+.256,h+2.04]],p,.091,Si,-.058,0,.028);let E=[f+.57,p+.119-.058*(f+.57),h+.654],T=[m-.5,p+.119-.058*(m-.5),x-.598];l(E,T,.046,ei,.017,5);for(let M=0;M<7;M++){let R=(M+.6)/8.5,C=(f+.29)*(1-R)+(m-1.564)*R,I=(h+2.12)*(1-R)+(x-.49)*R;t.box(a*C,p-.058*C-.033,I,.146,.081,.204,M%3?Ot:Nt),M%3===0&&t.box(a*C,p-.058*C+.012,I+.09,.069,.026,.049,Qn)}}for(let u=0;u<4;u++){let h=2.11+u*.641,f=-5.98+u*2.053,m=5.37+u*1.63,x=-.552+u*2.173,g=.87+.073*u,p=[[h,f],[h+.583,f+.527],[m-.394,x-.707],[m,x],[m-1.254,x-.468],[h+.36,f+2.41]];o(p,g-.197,.167,Nt,-.086,.013,.018),o(p,g-.025,.023,Ot,-.086,.013,.042),o([[h+.102,f+.141],[h+.55,f+.581],[m-.444,x-.711],[m-.145,x-.117],[m-1.242,x-.546],[h+.442,f+2.18]],g+.011,.053,Si,-.086,.013,.032);let E=(T,M)=>g+.074-.086*T+M*.013;l([h+.549,E(h+.549,f+.686),f+.686],[m-.541,E(m-.541,x-.731),x-.731],.014,ei,.011);for(let T=0;T<7;T++){let M=h+.49+(m-h-1.86)*T/7,R=f+2.29+(x-f-2.8)*T/7;t.box(a*M,E(M,R)-.124,R,.125,.071,.101,Ot),T%3===0&&t.box(a*M,E(M,R)-.112,R+.056,.066,.014,.014,Qn)}}o([[2.15,-4.46],[3.08,-3.28],[6.93,2.92],[7.81,4.86],[5.26,4.5],[3.24,1.42]],.397,.21,Ot,-.074);for(let u=0;u<6;u++){let h=4.53+u*.797,f=5.26+u*.126,m=[[h-.67,1.56+u*.615],[h+.18,2.15+u*.531],[h+.76,f+.44],[h-.05,f-.19]];o(m,.026,.22,Nt,-.047),o(m,.25,.086,u===0?Ot:Si,-.047,0,.065),l([h+.04,.217-.047*h,f-.14],[h+.57,.18-.047*h,f+.28],.039,Ot);for(let x=0;x<4;x++)t.box(a*(h+.046+x*.128),.128-.047*h,f+.105*x-.114,.068,.07,.076,Nt)}o([[3.71,-.14],[5.62,1.77],[9.66,5.705],[7.7,5.37],[4.54,3.06]],.704,.112,Ot,-.071),o([[3.83,.042],[5.76,2.11],[8.98,5.25],[7.54,4.78],[4.82,3.03]],.822,.065,Si,-.071),l([4.3,.531,1.2],[7.93,.329,4.85],.036,ei,.014),l([4.86,.396,3.64],[7.89,.12,5.59],.054,Nt,.024);for(let[u,h,f,m,x,g]of[[.72,1.01,2.72,.52,5.38,251],[1.93,.88,2.45,.54,5.91,202],[2.99,.691,3.71,.93,4.62,243],[3.89,.463,4.74,.67,3.08,157],[4.79,.241,3.79,.7,1.61,71],[.83,.614,-4.37,.52,3.87,146]]){t.box(a*u,h-.086,f,m+.01,.166,x,Nt),c(u,h,f,m,x,g);for(let p=0;p<4;p++){let E=u+(.2-.125*p)*m;l([E,h+.14,f-.46*x],[E,h+.141,f+.47*x],.018,p===1?Ot:Nt)}}for(let[u,h,f,m,x]of[[.49,1.452,2.96,.18,2.24],[1.02,1.046,5.08,.45,.94],[2.8,.77,1.59,.31,3.05],[3.62,.536,3.84,.42,1.46],[.51,.94,-3.341,.218,1.96],[.478,.623,-6.894,.172,1.11]])t.box(a*u,h-.082,f,m,.165,x,Nt),c(u,h,f,m,x,82);for(let u=0;u<3;u++){let h=1.326+.647*u,f=-3.58+u*1.69;l([h,.693,f],[h+.657,.732,f+2.49],.046,Ot,.047);for(let m=1;m<12;m++){let x=m/12,g=h+.657*x;t.box(a*g,.764,f+2.49*x,.154,.061,.079,Nt),t.box(a*g,.796,f+2.49*x,.078,.014,.046,m%4?Ot:ei)}}for(let u=0;u<19;u++){let h=2.137+u*.008,f=-.93+.341*u;l([h-.117,.913,f],[h+.53,.774,f+.61],.068,u%4?Ot:Nt),l([h-.117,.967,f],[h+.52,.844,f+.61],.024,u%6?Nt:ei)}t.body([[-14.25,a*.204,-.132,.047,.067],[-10,a*.514,.04,.362,.307],[-5.6,a*.964,.27,.628,.496],[-.94,a*1.384,.507,.793,.652],[2.35,a*1.419,.52,.72,.678],[5.71,a*1.35,.187,.748,.83]],[Si,Si,Ot,Nt,Ot,Nt,Ot,Si]),l([.159,-.093,-13.8],[.326,.551,-7.62],.021,Ot,.028),l([.198,-.084,-14.03],[1.89,.83,-3.16],.021,ei,.048),o([[.46,-11.28],[.94,-8.81],[1.18,-6.72],[.58,-7.25]],1.136,.052,Si,0,.088),o([[.57,-7.16],[1.25,-6.67],[1.91,-2.71],[1.27,-1.99],[.84,-2.32]],1.198,.074,Si,0,.062),o([[.835,-2.27],[1.19,-1.932],[1.74,-2.46],[1.83,1.43],[1.05,1.12]],1.219,.091,Si),o([[1.072,1.22],[1.87,1.54],[1.943,4.815],[1.36,5.43],[.89,4.6]],1.235,.081,Si,-.03,-.023),l([1.42,.967,-3.72],[1.61,1.248,1.16],.041,ei,.032),t.body([[-5.67,a*1.84,.408,.052,.088],[-2.27,a*2.421,.656,.393,.305],[.21,a*3.11,.632,.49,.349],[2.71,a*3.91,.423,.313,.291],[3.94,a*4.433,.236,.036,.035]],[Si,Si,Ot,Nt,Nt,Ot,Ot,Si]),l([2,.65,-4.84],[4.332,.573,2.96],.053,Ot,.027),l([2.36,.998,-1.53],[3.54,.955,.795],.031,ei);let d=(u,h,f=.081)=>i([-f,f].map(m=>u.map(([x,g])=>[a*(2.16+x*.589+m),x,g])),h);d([[.63,-.28],[2.57,3.02],[3.22,4.87],[3.05,5.6],[.66,4.9]],Nt),d([[.88,.35],[2.51,3.06],[3.16,4.86],[2.74,4.98],[.94,3.96]],Si,.109),d([[1.11,1.08],[1.352,1.67],[2.813,4.59],[2.64,4.52]],ei,.122),l([2.67,.867,.039],[4.041,3.23,4.93],.041,Ot),l([2.79,.75,2.06],[3.861,2.7,4.82],.115,Nt,.055,7);for(let u=0;u<16;u++){let h=1.99+.256*u;t.box(1.89*a,1.11,h,.42,.071,.129,u%4===0?ei:Nt)}for(let u=0;u<5;u++){let h=4.24+u*1.69,f=-2.08+u*2.129,m=1.39+.91*u,x=.502+.03*u,g=h-.69,p=g-.87;o([[p,f-.911],[p+.18,f-.867],[g,f-.203],[g-.24,f-.301]],x,.018,Ot,-.058);for(let E=0;E<5;E++){let T=p+.213+E*.121;t.box(T*a,x-T*.058+.025,f-.815+E*.099,.093,.008,.061,E%3?Nt:ei)}l([h-.28,x-h*.058-.199,f-.174],[m,x-m*.058-.245,f-(2.6+.57*u)],.035,Ot)}for(let u=0;u<3;u++){let[h,f,m,x]=ts[u+(a===1?3:0)];for(let g=0;g<9;g++){let p=m-(3.63-.201*g)*x;t.box(h,f+x*1.044,p,x*1.319,.11,x*.15,Nt),t.box(h,f+x*1.141,p,x*1.226,.091,x*.1,g===7?ei:Ot)}}t.orb(a*10.83,-.156,6.25,.038,.045,.066,a===1?yh:Qn,8)}t.body([[-7.24,0,.59,.116,.067],[-3.26,0,1.025,.355,.187],[-.32,0,1.228,.431,.201],[2.69,0,1.334,.512,.214],[5.96,0,1.01,.33,.163]],[Ot,Ot,Nt,Nt,Ot]),t.body([[-2.94,0,1.227,.102,.049],[-.652,0,1.473,.362,.186],[.41,0,1.559,.346,.156],[1.46,0,1.481,.34,.06]],[of,of,Ot,Nt]);for(let a=0;a<13;a++){let o=1.69+a*.28,l=1.57-Math.max(0,o-2.67)*.104;t.box(0,l,o,.82,.054,.165,Nt),t.box(0,l+.037,o+.067,.29,.031,.042,a%3?Ot:ei)}for(let a of[-1,1]){let o=(l,c,d,u,h,f,m,x)=>t.tube([l*a,c,d],[u*a,h,f],m,m*.8,x,6);for(let l=0;l<20;l++){let c=-2.66+l*.246,d=1.39+Math.min(.2,(c+2.9)*.091),u=.37+.05*lf(l*.256),h=.056+.138*e();t.box(u*a,d-.07,c,h,.22,.237,l%4?Nt:Ot),l%6<3&&t.box(u*a,d+.026,c,.068,.018,.055,Qn)}for(let l=0;l<3;l++)o(.338+.055*l,1.24,-2.86,.33+.055*l,1.57,1.77,.023,l==1?ei:Ot);for(let l=0;l<6;l++){let c=.44+.031*l;o(c,1.28,3.2,c,1.11,5.52,.019,l%2?Ot:Nt)}for(let l=0;l<3;l++){let[c,d,u,h]=ts[3+l],f=d+h*1.16;for(let m=0;m<8;m++){let x=c+(.12*m-.43)*h;t.box(x*a,f,u-h*1.49,.095*h,.096*h,.234*h,m%3?Nt:Ot),m%3&&t.box(x*a,f,u-h*1.36,.035*h,.024*h,.014*h,Qn)}o(c-.47*h,f+.042,u-h*1.59,c+.49*h,f+.042,u-h*1.59,.025*h,Ot)}for(let l=0;l<5;l++){let c=2.84+.065*l;o(c,1.03,2.49,c+.16,1.655,3.73,.021,Ot),o(c+.16,1.655,3.73,c+.22,1.542,4.81,.015,Nt)}}t.body([[-1.94,0,1.47,.09,.031],[-.55,0,1.71,.38,.168],[.54,0,1.732,.47,.244],[1.67,0,1.548,.28,.08]],[Ot,Nt,Ot,Nt]);for(let a=0;a<3;a++){let o=1.817+a*.127;t.box(0,o,.08,.985-.13*a,.118,.61,Nt),t.box(0,o+.049,.08,1.09-.13*a,.037,.711,Ot);for(let l of[-1,1])for(let c=0;c<9;c++)e()>.31&&t.box(l*(.494-.065*a),o,.06+(c-4)*.061,.015,.018,.045,Qn)}for(let a=0;a<8;a++){let o=.085*(a-4),l=.13+.22*lf(a*2.1),c=2.27+.42*e()+(a===4?.471:0);t.tube([o,1.93,l],[o,c,l+.062],.027,.008,Ot,7),a%3||t.box(o,c,l+.061,.122,.029,.03,Nt)}for(let a of ts)r(...a);return t.end()}var De=Math.PI*2;function Yi(s=1761){return()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296)}var Un=Math.cos,sn=Math.sin,es=Math.PI,br=s=>new O(...s),Ct=0,xe=1,Tt=2,is=3,Mr=4,It=5,Yt=6,qi=7,Re=8,Ke=9,Ps=10,Mh=11,xn=12,Nx=[[.27,.314,.36,0],[.73,.758,.781,0],[.072,.088,.107,0],[.7,.415,.146,0],[.45,.066,.035,1],[.052,.048,.088,0],[.173,.168,.244,0],[.2,1.95,6.7,2],[1.95,.37,5.8,2],[3.1,1.13,.32,2],[.48,.079,.041,0],[2.4,5.8,9,2],[.048,.124,.154,3]],$e=class{constructor(t=999){this.p=[],this.n=[],this.m=[],this.rand=Yi(t),this.origin=[0,0,0],this.angle=0}orient(t=0,e=0,i=0,n=0){this.origin=[t,e,i],this.angle=n}point([t,e,i]){let n=Un(this.angle),r=sn(this.angle),[a,o,l]=this.origin;return[a+t*n-e*r,o+t*r+e*n,l+i]}face(t,e,i=1){let n=br(t[0]),r=br(t[1]).sub(n),a=br(t[2]).sub(n),o=r.cross(a).normalize(),[l,c,d,u]=Nx[e];u==2&&(i=1);for(let h=2;h<t.length;h++)for(let f of[t[0],t[h-1],t[h]])this.p.push(...f),this.n.push(o.x,o.y,o.z),this.m.push(l*i,c*i,d*i,u)}skin(t,e,i=!0){let n=t.map(a=>a.map(o=>this.point(o))),r=n[0].length;for(let a=1;a<n.length;a++)for(let o=0;o<r;o++){let l=(o+1)%r;this.face([n[a-1][o],n[a-1][l],n[a][l],n[a][o]],Array.isArray(e)?e[o%e.length]:e,.85+this.rand()*.25)}if(i)for(let a of[n[0],n[n.length-1]])this.face(a,Array.isArray(e)?e[0]:e)}box(t,e,i,n,r,a,o=Ct){let l=n/2,c=r/2;this.skin([i-a/2,i+a/2].map(d=>[[t-l,e-c,d],[t+l,e-c,d],[t+l,e+c,d],[t-l,e+c,d]]),o)}body(t,e){this.skin(t.map(([i,n,r,a,o])=>[[-.65,1],[.65,1],[1,.32],[1,-.4],[.62,-1],[-.62,-1],[-1,-.4],[-1,.32]].map(([l,c])=>[n+l*a,r+c*o,i])),e)}plate(t,e,i,n,r=0){this.skin([-.5,.5].map(a=>t.map(([o,l])=>[o,e+a*i+Math.abs(o)*r,l])),n)}tube(t,e,i,n,r,a=12,o=!0){let l=br(e).sub(br(t)).normalize(),c=new O(Math.abs(l.y)>.85?1:0,Math.abs(l.y)>.85?0:1,0).cross(l).normalize(),d=l.clone().cross(c);this.skin([t,e].map((u,h)=>Array.from({length:a},(f,m)=>{let x=m/a*De,g=h?n:i;return br(u).addScaledVector(c,g*Un(x)).addScaledVector(d,g*sn(x)).toArray()})),r,o)}ring(t,e,i,n,r,a,o,l=40,c=0,d=De){let u=[];for(let h=0;h<=l;h++){let f=c+(d-c)*h/l;u.push([[n,i-a/2],[n,i+a/2],[r,i+a/2],[r,i-a/2]].map(([m,x])=>[t+m*Un(f),e+m*sn(f),x]))}this.skin(u,o,d-c<De-.001)}orb(t,e,i,n,r,a,o,l=12){let c=[];for(let d=0;d<=l/2;d++){let u=Math.max(.01,Math.min(es-.01,De*d/l));c.push(Array.from({length:l},(h,f)=>[t+n*sn(u)*Un(f*De/l),e+r*Un(u),i+a*sn(u)*sn(f*De/l)]))}this.skin(c,o)}details(t,e,i,n,r,a,o,l=[Ct,Tt,Ct,Tt,xe]){let c=this.rand;for(let d=0;d<o;d++)this.box(t+(c()-.5)*n,e+(c()-.5)*r,i+(c()-.5)*a,n*(.025+c()*.15),.03+r*c()*.36,a*(.008+c()*.11),l[c()*l.length|0])}end(){let t=new fi;for(let[e,i,n]of[["position",this.p,3],["normal",this.n,3],["paint",this.m,4]])t.setAttribute(e,new Ve(i,n));return t.computeBoundingSphere(),t}},Sh=ts;function ba(s,t,e,i,n,r=20){let a=(o,l,c,d,u,h=!0)=>s.tube([t,e,i+o*n],[t,e,i+l*n],c*n,d*n,u,r,h);if(a(-4,-1,1.12,1.14,Tt),a(-1,-.66,1.14,1,Ct),a(-.66,-.15,1,1.02,Tt),a(-.14,-.03,1.02,.94,Ct,!1),a(-.035,-.24,.94,.73,Tt,!1),a(-.245,-.235,.76,.76,qi),a(-.235,-.219,.54,.54,Mh),s.ring(t,e,i-n*.16,.815*n,.775*n,.036*n,qi,r),r>11)for(let o=0;o<r;o++){let l=De*o/r;s.orient(t,e,i,l),s.box(n*1.022,0,-.58*n,n*.105,n*.22,n*.79,o%3?Ct:Tt)}s.orient()}function Ox(){return cf($e)}function kx(s){let t=new $e(308+s.shield),e=s.model==="bastion",i=s.model==="swift",n=i?Mr:e?is:xn,r=i?Ct:e?Tt:xe,a=[r,Ct,Tt,Ct,Tt,Tt,Ct,r],o=e?2.57:i?1.54:1.39;t.body([[-s.nose,0,0,.1,.08],[-7,0,0,o*.68,.66],[-2,0,0,o,1.12],[3,0,0,o,1.06],[5,0,0,o*.66,.74]],a),t.body([[-8,0,.48,.22,.1],[-5,0,.81,.77,.59],[-3.3,0,.91,.83,.67],[-1,0,1.03,.43,.23]],[xn,xn,Ct,Tt]),t.body([[-3.7,0,1.4,.82,.04],[-2.9,0,1.25,.96,.35],[-.23,0,1.03,.76,.42],[3.91,0,1,.44,.16]],[r,n,Tt]),t.details(0,1.06,2.31,.93,.34,4,104);for(let l of[-1,1]){let c=(u,h,f,m,x=0)=>t.plate(u.map(([g,p])=>[g*l,p]),h,f,m,x),d=(u,h,f,m,x,g,p)=>t.box(l*u,h,f,m,x,g,p);if(i){c([[.8,-7.2],[2.4,-4.3],[10,6.6],[5.4,5.24],[1,2]],.01,.43,Tt,.055),c([[1.3,-6.1],[2.23,-4.2],[9.8,6.23],[5,3.47],[2,-.04]],.28,.24,xe,.055),c([[2,-4.21],[3.5,-1.62],[9.77,6.27],[8.64,5.63]],.416,.066,Mr,.056),c([[1.4,-2.1],[4.9,2.53],[7.36,7.95],[2.2,4.12]],-.59,.24,Mr,-.045),c([[1,-9.24],[4,-4.8],[1,-5.9]],.18,.21,Mr),t.body([[-5.61,1.25*l,.13,.3,.25],[-.35,1.46*l,.1,.98,.94],[4.96,1.43*l,0,1,1]],a),t.body([[.13,1.85*l,.68,.16,.1],[3.98,2.88*l,1.73,.17,1.65],[6.32,3.58*l,3.1,.053,.4]],[xe,Mr,Tt]);for(let u=0;u<9;u++)d(1.46,.98,.29+u*.39,.87,.082,.219,u===7?Ke:Tt)}else if(e){c([[0,-5.9],[4,-8],[8.35,-1.57],[8.55,3.8],[5.16,5.29],[0,4]],-.18,1.42,Tt);for(let u=0;u<2;u++){let h=u?6.07:3.68,f=u?4.57:5.25,m=u?1:1.6;t.body([[-10.6+3.8*u,h*l,0,m*.58,.51],[-4,h*l,0,m,1.19],[1.55,h*l,0,m,1.54],[f,h*l,0,m*.89,1.04]],a);for(let x=0;x<6;x++){let g=-5+u*1.1+x*1.54;t.body([[g,h*l,1.19,m*.7,.15],[g+.34,h*l,1.42,m*.85,.22],[g+1.43,h*l,1.36,m*.84,.23]],[x===1?n:x%2?Ct:Tt,Ct,Tt]),d(h,1.657,g+.54,1.24*m,.057,.084,x===4?Ke:Tt)}t.details(h*l,1.09,f-.27,1.45*m,.55,1.55,87);for(let x of[-.32,.32])t.tube([(h+x)*l,.27,-11.7+u*3],[(h+x)*l,.27,-6],.22,.3,Ct,10)}t.body([[-3,7.27*l,.32,.6,.41],[1.48,7.82*l,.32,.78,1.03],[4,7.85*l,.75,.41,1.39]],[is,Tt,Ct]),d(1.46,1.3,.25,.57,.52,7.7,Ct),t.details(1.46*l,1.65,.24,.64,.34,6.64,122)}else{c([[1,-4.7],[5.35,-.4],[8.86,-5.83],[7.87,2.68],[1,3.67]],.13,.53,Ct),c([[1,-3.16],[4.8,-.11],[7.86,2.38],[1.1,2.8]],.44,.22,xe),t.body([[-10.67,l*3.41,0,.051,.12],[-4,l*4.59,.24,.83,.65],[.4,l*5.05,.32,1.17,1.14],[3.61,l*5.05,.32,.81,.77]],[xe,xn,Ct,Tt]),t.body([[-6.25,l*9.31,.05,.058,.06],[-1.14,l*8.22,.34,.55,.58],[2.79,l*7.84,.67,.59,.72],[5.75,l*6.45,1.36,.18,.16]],[xe,is,Tt]);for(let u=0;u<7;u++)d(5.03,1.42-u*.045,.32+u*.39,1.18,.073,.13,u===3?qi:xn);for(let u=0;u<13;u++){let h=u*.191-.98,f=h+.177,m=x=>[l*(2.46+1.26*Un(x)),1.07+.75*Un(x),2.37+3.03*sn(x)];t.tube(m(h),m(f),.235,.229,u%4?Ct:is,8),t.tube([l*1.28,1,2.4],m(h),.047,.022,u%3?xn:qi,6)}}for(let u=0;u<16;u++)d(.68,.99,-3.19+u*.43,.088,.089,.27,u%4===0?Mh:Ct);for(let u=0;u<5;u++)d(.23,.55,-10+u*.36,.09,.09,.28,u%2?n:xe)}for(let[l,c,d,u]of s.jets){ba(t,l,c,d,u,28);for(let h=0;h<22;h++)t.orient(l,c,d,De*h/22),t.box(1.135*u,0,-1.94*u,.107*u,.246*u,1.82*u,h%5===0?n:Ct),t.box(1.174*u,0,-1.52*u,.066*u,.195*u,.31*u,h%3?Tt:is);t.orient()}return t.end()}function _h(s){let t=new $e(871),e=s===2;t.body([[-11,0,.1,.28,.18],[-7,0,.06,1.15,.6],[-2,0,0,1.82,.92],[4,0,.06,1.92,1.07],[8,0,0,1.43,.77]],[Ct,xe,Tt,Ct,Tt]);for(let i of[-1,1])if(t.body([[-8,i*.53,.18,.11,.17],[-2,i*1.7,.13,.47,.41],[4,i*1.96,.12,.57,.65],[6,i*2.1,.14,.45,.55]],[xe,Ct,Ct,Tt,Tt]),t.box(i*1.38,.11,-1.5,.24,.09,9.9,Ke),s>0){for(let n=0;n<10;n++){let r=(1.25+Math.min(1,n/5)*1.09)*i;t.box(r,.32,-6.7+1.27*n,.25,.28,1.1,n===6?Ps:Ct),t.box(r*1.06,.078,-6.6+1.27*n,.041,.067,.41,Ke)}for(let n of[-1,1])e?ba(t,i*.83,n*.56,8.7,.572,12):t.tube([i*.81,n*.51,7.3],[i*.81,n*.51,8.32],.64,.52,qi,7);if(t.box(i*1.21,1.3,1.9,.22,.26,2.4,Tt),e){t.details(i*1.48,.98,1.3,.74,.4,9.4,96);for(let n=0;n<14;n++){let r=-5.96+n*.804,a=r<-2?1.38+(r+6)*.2:2.2+.046*(r+2),o=(.78+t.rand()*.31)*Math.min(1,(r+9)/6);t.box(i*a,-.125,r,.42,o,.765,Tt),t.box(i*(a+.216),-.33,r,.092,o*.62,.72,n===10||n===11?Ps:Ct);for(let l=0;l<5;l++){let c=r-.302+l*.15;t.box(i*(a+.28),-.32,c,.06,.31+.196*t.rand(),.071,Tt),t.rand()>.33&&t.box(i*(a+.278),-.11,c,.094,.014,.057,Ke)}t.box(i*(a+.23),.06,r,.15,.04,.812,Ct),t.box(i*(a+.11),.29,r,.29,.29,.066,xe),n%3===0&&t.box(i*a,-.55,r,.25,.43,.432,Ct),t.details(i*(a-.13),-.53,r,.35,.41,.64,8)}for(let n=0;n<4;n++){let r=1.33*n-1.05;t.body([[r-1,1.15*i,-.51,.24,.01],[r,1.2*i,-.91,.3,.31],[r+.57,1.2*i,-.94,.28,.26]],[Ct,xe,Tt,Ct]),t.tube([i*1.3,-.89,r+.4],[i*1.3,-1.53-t.rand()*.65,r+.66],.036,.013,Ct,5)}}}else t.box(i*.77,.02,8.01,.93,.83,.015,qi);if(t.body([[-6,0,.74,.42,.12],[-.4,0,.98,.79,.53],[5.5,0,1.14,.93,.51],[7,0,1,.75,.12]],[Ct,Ct,Tt]),t.box(0,1.79,2.62,1.15,.95,1.84,Ct),t.box(0,2.22,2.44,1.59,.2,1.57,Tt),t.box(0,2.245,2.4,1.64,.055,1.58,Ke),t.box(0,2.4,2.46,1.55,.16,1.41,xe),s>0){for(let i=0;i<5;i++){let n=t.rand()-.5;t.box(n,2.81,2.3+t.rand(),.053,.75+t.rand()*1.57,.055,Ct)}e&&(t.details(0,1.57,2.5,1.87,.3,5.9,124),t.details(0,-.82,.8,2.44,.31,9.8,88))}return t.end()}function Bx(){let s=new $e(8271),t=s.rand,e=i=>t()<i?Ke:Tt;for(let i of[-1,1]){for(let n=0;n<9;n++){let r=1+n,a=-2.7+i*r,o=i<0?1-.047*r:1+.014*r,l=o*1.375,c=o*.977;if(n!==0){s.body([[a-.55,0,0,l,c],[a+.56,0,0,l,c]],[Tt,Ct,Tt,Tt,Ct]);for(let d of[-1,1]){for(let h=0;h<3;h++){let f=d*l*(h===1?1.14:1.022),m=(h-1)*c*.646,x=t()<.24?Tt:t()<.24?xe:Ct;if(s.box(f*.97,m,a,.311,.493*o,.989,Tt),(n!==1||t()>.45)&&(s.box(f,m+.027,a+.028,.32,.381*o,.947,x),s.box(f*1.13,m+.039,a+.029,.031,.336*o,.843,x),s.box(f*1.148,m+.118,a-.032,.024,.014,.547,Tt)),h!==2)for(let g=0;g<13;g++){let p=a-.48+g*.078;s.box(f*1.097,m+.295*o,p,.08,.069,.066,Tt),t()<.66&&s.box(f*1.13,m+.293*o,p,.031,.027,.052,e(.81))}for(let g=0;g<7;g++)s.box(f*1.16,m+(t()-.52)*.346,a+(t()-.5)*.92,.017,.017+.031*t(),t()*.173+.046,t()<.67?Tt:Ct)}for(let h=0;h<5;h++){let f=a+(t()-.5)*.91,m=d*(c+.054);s.box((t()-.5)*l,m,f,t()*.83+.08,.13+.24*t(),.07+.26*t(),t()>.49?Ct:Tt)}if(n===3||n===5||n===7||n===9){let h=1.37*l*d,f=i>0?1:-1;s.body([[a-.87*f,h*.87,.006,.126,.51*o],[a-.54*f,h,.103,.181,.764*o],[a+.89*f,h,.087,.206,.71*o],[a+.98*f,h,.166,.167,.61*o]],[Ct,xe,Ct,Ct,Tt]);for(let m=0;m<4;m++){let x=a-.52+m*.385;s.box(h+d*.207,.14,x,.052,.49*o,.361,n===7&&m===1?Ps:Ct),m===2&&s.box(h+d*.247,.13,x,.047,.216*o,.102,Tt)}s.box(h+d*.184,-.362*o,a,.029,.094,.764,Tt);for(let m=0;m<11;m++)t()<.77&&s.box(h+d*.208,-.356*o,a+.06*m-.31,.024,.053,.041,Ke)}if(n===5||n===8){let h=d*c;s.box(0,h*1.32,a,l*1.9,c*.91,1.85,Ct),s.box(0,h*1.74,a,l*1.48,.27,1.41,Tt),s.details(0,h*1.89,a,l*1.3,.45,1.33,20)}let u=n%4===3?Ps:Ct;if(s.box(d*l*1.037,-.013,a-.471,.56,1.43*o,.092,u),n%4===1){s.box(0,1.4*c,a,1.074,c*.716,.84,Tt),s.box(0,1.805*c,a,1.242,.054,.91,Ct);for(let h=0;h<15;h++)s.box(.603*d,1.75*c,a-.39+h*.055,.04,.026,.03,e(.66));for(let h=0;h<3;h++)s.tube([.25*d,1.68*c,a+.23*h],[.26*d,1.98*c+.75*t(),a+.23*h],.025,.008,Ct,5)}}}}if(i<0)for(let n=0;n<14;n++){let r=t()-.5,a=(t()-.5)*1.34,o=-11.98-t()*1.54;s.box(a,r,o,.045+t()*.17,.13+t()*.21,1.5+t()*2.89,n%3?Ct:Tt)}for(let n=0;n<202;n++){let r=(t()-.5)*2.77,a=(t()-.5)*1.94,o=-2.7+i*(.89+t()*1.33),l=.125+t()**2*1.2;s.box(r,a,o,.09+t()*.213,.067+t()*.226,l,t()<.5?Ct:Tt),t()<.14&&s.box(r,a,o-i*l*.5,.106,.054,.067,Ke),n%3===0&&s.tube([r,a,o],[r*1.3,a*1.23,o-i*(.33+t()*.81)],.033,.017,Tt,5)}}for(let i=0;i<12;i++){let n=(t()-.5)*1.46,r=(t()-.5)*1.45;s.tube([n,r,-4.81],[n-.16,r+.19,-.38],.064,.09,Tt,6)}return s.end()}function bh(s){let t=new $e(556),e=s==2;t.body([[-11.4,0,.11,.027,.028],[-3,0,.18,1.44,.57],[1,0,.08,2.31,.93],[4.3,0,.04,1.47,.77],[6,0,0,.24,.15]],[Yt,It,It,Yt,It]);for(let i of[-1,1]){let n=(r,a,o,l,c)=>t.plate(r.map(([d,u])=>[d*i,u]),a,o,l,c);if(n([[.22,-8],[3.8,-.88],[6.2,6.17],[1.14,2.1]],.035,.34,It,.016),n([[.48,-7.36],[2.43,-2.52],[5.91,5.65],[1.88,2.3]],.48,.24,Yt,-.034),n([[.66,-4.5],[2.69,-1.02],[3.34,3.2],[1.13,2.32]],.75,.15,It,-.018),t.tube([i*.47,.56,-6],[i*4.8,.48,3.35],.019,.062,Re,4),t.tube([i*.59,-.32,-6],[i*4.2,-.15,2.74],.014,.048,Re,4),s){for(let r=0;r<5;r++){let a=.6+.34*r;n([[a,-3.6+r*.79],[a+.49,-1.8+r*.6],[a+.93,4+r*.57],[a-.08,2.4+r*.4]],.97-r*.066,.118,r%2?Yt:It,-.045)}t.tube([i*.6,.3,2.4],[i*1.97,2.55,5.83],.39,.009,It,5),e&&t.details(i*1.7,.77,1.04,1.14,.28,4.8,88,[It,It,Yt,It,Yt,Tt])}}return t.orb(0,1,1,.46,.19,.61,Re,s?12:6),t.orb(0,-.63,1,.72,.43,1.16,Re,s?10:6),t.end()}function zx(){let s=new $e(805);for(let t=0;t<8;t++){let e=De*t/8;s.orient(0,0,0,e),s.box(7.2,0,-.28,10.8,.5,.55,Tt),s.box(6.45,0,.16,8.35,.178,.205,xe);for(let i of[-1,1]){let n=[[3.92,.33],[5.3,1.82],[11.41,3.52],[12.9,2.18],[12.9,.33]].map(([r,a])=>[r,a*i]);s.skin([-.22,-.11].map(r=>n.map(([a,o])=>[a,o,r])),Mr);for(let r=0;r<n.length;r++)s.tube([...n[r],-.09],[...n[(r+1)%5],-.09],.102,.098,Ct,6);for(let r=0;r<6;r++){let a=5.3+r*1.205,o=1.82+r*.34;s.tube([a,.19*i,-.085],[a,o*i,-.085],.041,.041,Tt,4),s.tube([a,.19*i,-.069],[a+.96,(o+.19)*i,-.069],.024,.024,Ct,4)}s.tube([2.08,i*.81,5],[12,i*.19,.1],.016,.016,Ct,4);for(let r=0;r<8;r++)s.tube([3.11+r*1.09,i*.35,-.35],[3.61+r*1.09,i*.35,.31],.054,.054,xe,6)}s.details(2.91,0,.36,1.95,2.26,.62,36),s.box(3.21,0,.44,1.28,.43,.59,Ct)}s.orient(),s.tube([0,0,-5.4],[0,0,6.56],1.85,1.04,Tt,26);for(let[t,e,i]of[[.22,3.56,1.13],[2,2.91,.94],[-2,3.17,1.06],[4.46,2.1,.59],[-4.1,2.28,.57],[6.3,1.3,.51]]){s.ring(0,0,t,e,e*.48,i,Ct,48);for(let n of[-1,1])s.ring(0,0,t+i*.56*n,e*1.012,e*.78,.106,xe,48);for(let n=0;n<32;n++)s.orient(0,0,t,De*n/32),s.box(e,0,0,.14,.079*e,i*.68,Tt),n%3&&s.box(e+.072,0,0,.02,.072*e,.034,n%5?Ke:Mh);s.orient()}for(let t=0;t<10;t++)s.orient(0,0,0,De*t/10),s.box(.84,0,7.15,.32,.46,1+s.rand()*3.9,Ct),s.box(.84,0,9.14,.06,.06,3.35,Tt);return s.end()}function Vx(){let s=new $e(47);for(let t=0;t<2;t++)for(let e=0;e<3;e++){let i=e*1.65-1.2,n=11.24-e*.58,r=es-.39-e*.245,a=(o,l=1)=>{let c=.018+(.68-e*.135)*Math.pow(sn(es*o),.72)*l,d=es*t+.16+r*o,u=n+.62*sn(o*es*2.1),h=i+1.65*Un(o*es)-.93*sn(o*es);return[[1,.12],[.27,1.18],[-.48,.83],[-1,-.2],[-.43,-1.07],[.55,-.9]].map(([f,m])=>[(u+f*c)*Un(d),(u+f*c)*sn(d),h+m*c])};s.skin(Array.from({length:65},(o,l)=>a(l/64)),[Yt,It,It,Yt,It,It]);for(let o=1;o<36;o++){let l=o/38,c=[a(l,1.05),a(l+.009,1.151),a(l+.024,1.04)];s.skin(c,[It,Yt,It,It,Yt,It]),o%4&&s.tube(c[0][2],c[2][2],.034,.009,Re,4)}}return s.end()}function Hx(){let s=new $e(1135);s.body([[-11.6,0,.12,.025,.012],[-5,0,.15,1.31,.37],[-1,0,.2,2.63,.82],[2.8,0,.23,2.55,.91],[5.6,0,.43,1,.51],[7,0,.51,.28,.07]],[Yt,It,It,Yt,It]);for(let t of[-1,1]){let e=(i,n,r,a,o=0)=>s.plate(i.map(([l,c])=>[l*t,c]),n,r,a,o);for(let i=0;i<4;i++){let n=1.72+i*.87;s.body([[-9.5+i*2.45,.16*t,.13,.012,.02],[-1.3+i*1.38,t*n,.1,.85,.43],[3+i*.43,(n+.16)*t,.25,.64,.31],[6.7+i*.31,t*(n+.95),.88,.011,.016]],[Yt,It,Yt,It,It]),s.tube([t*.14,.19,-9+i*2.45],[t*n,.26,-1+i*1.38],.014,.026,Re,5),e([[.3,-8+i*1.93],[n+.08,-.74+i*1.16],[n+.78,6+i*.22],[n-.27,3.44]],.69-.067*i,.11,i%2?It:Yt,-.017),s.details(t*n,.51,i*1.4,.76,.28,3.41,35,[Yt,It,It])}for(let i of[-1,1])for(let n=0;n<3;n++){let r=1.76+n*1.02,a=4.22-.87*n;s.body([[r-1.78,t*1.14,0,.18,.12],[r-.2,t*1.51,i*.68,.52,.91],[r+.82,t*1.56,i*a*.62,.28,.73],[r+2,t*1.33,i*a*.92,.079,.27],[r+2.79,t*1.24,i*a,.006,.035]],[Yt,It,It,Yt,It]),s.tube([t*2,i*.53,r-.17],[t*1.805,i*a*.66,r+.93],.043,.013,Re,4)}s.body([[-10.7,.04*t,.125,.036,.029],[-3,.59*t,.7,.34,.17],[.2,.74*t,1.08,.52,.38],[4,.49*t,1.27,.23,.26],[6,.25*t,1.47,.02,.01]],[It,Yt,It,It])}for(let t of[-1,1]){for(let e=0;e<27;e++){let i=e*.292-4.47,n=(.95+.185*(i+4.47))*t;s.body([[i-.32,n,.49,.08,.042],[i,n,.57,.42,.21],[i+.38,n,.63,.26,.16],[i+.8,n,.59,.036,.022]],[It,Yt,It,It]),e%4===0&&s.tube([n,.61,i],[n+.46*t,.72,i+1.6],.034,.004,Re,4)}s.body([[-7,.22*t,.11,.013,.04],[-1,1.78*t,-.33,.28,.34],[2,2*t,-.84,.41,.47],[4.81,1.69*t,-1.42,.018,.022]],[It,Yt,It,It]);for(let e=0;e<6;e++)s.tube([t*(.25+e*.21),-.85,.1+e*.26],[t*(.21+e*.16),-2.7+e*.23,1.3+e*.51],.13,.009,It,6)}for(let t of[-1,1])for(let e=0;e<30;e++){let i=e*.32-6.6,n=Math.min(2.43,1.61+.231*i+.47),r=-Math.min(.58,.43+.061*i);s.body([[i-.219,n*t,r,.05,.027],[i,n*t,r,.23,.139],[i+.42,(n+.086)*t,r+.032,.128,.092]],[It,Yt,It,It]),e%3!==1&&s.tube([(n+.192)*t,r-.048,i-.032],[(n+.182)*t,r-.059,i+.133],.011,.006,Re,4);for(let a=0;a<5;a++){let o=s.rand()*.237,l=(n-.513+s.rand()*.35)*t;s.box(l,r-.047,i-.132+a*.054,.116,.066+o,.039,It)}}return s.orb(0,-.46,.52,.81,.65,.86,Re,22),s.orb(0,.9,.79,.41,.53,1.17,Re,18),s.end()}function Gx(){let s=new $e(62);for(let t=0;t<6;t++){s.orient(0,0,0,De*t/6);let e=7.48;s.body([[.27,8.97,1.33,.41,.36],[1.87,8.07,.58,.73,.32],[5.08,e,0,.52,.49],[5.45,e,0,.37,.32]],[It,Yt,It,Yt]);for(let i of[-1,1]){s.tube([8.95,1.29+i*.28,.31],[e+.26,i*.31,5.27],.08,.031,Yt,7),s.tube([8.95,1.28+i*.31,.39],[e+.26,i*.33,5.27],.024,.02,Re,5);for(let n=0;n<10;n++){let r=n/11;s.box(8.7-1.17*r,1.2-r*1.24+i*.42,.83+4.31*r,.34,.11,.15,Yt)}}s.ring(e,0,5.27,.78,.48,.22,It,24),s.ring(e,0,5.39,.65,.6,.031,Re,24),s.ring(0,0,5.13,1.84,1.16,.41,It,17,.018,.991),s.ring(0,0,5.35,1.73,1.69,.09,Re,18,.12,.93);for(let i=0;i<7;i++)s.box(1.58-i*.119,.19+.153*i,5.37,.31,.145,.31-i*.014,Yt)}s.orient(),s.tube([0,0,.4],[0,0,5.2],2.32,1.44,It,24),s.orb(0,0,5.19,.31,.31,.53,Re,28);for(let t=0;t<6;t++){let e=1.38-t*.189,i=5.27+.062*t;s.ring(0,0,i,e,e-.171,.134,Yt,60),s.ring(0,0,i+.073,e-.028,e-.051,.018,t%2?It:Re,60)}for(let t=0;t<36;t++){s.orient(0,0,0,De*t/36);let e=t%3===0;s.body([[5.18,1.39,0,.28,.068],[5.42,1.26,.15,.27,.096],[5.65,.71,.27,.083,.045],[5.72,.34,.14,.022,.014]],[It,Yt,It,Ct]),s.box(1.36,.09,5.48,.32,.092,.152,Yt),e&&(s.tube([1.49,.07,5.61],[.72,.24,5.73],.038,.013,Re,5),s.body([[5.13,1.52,0,.26,.21],[5.57,1.48,0,.219,.152],[5.92,1.23,.14,.02,.021]],[It,Yt,It]))}return s.orient(),s.ring(0,0,.49,9.38,8.92,.42,It,96),s.ring(0,0,.72,9.16,9.12,.12,Re,96),s.end()}function Wx(){let s=new $e(397);s.tube([0,0,-3.9],[0,0,-.14],.48,1.05,It,40);for(let t=0;t<9;t++)s.ring(0,0,-.16-t*.29,1.13-t*.063,.69-t*.031,.19,t%3?Yt:Re,40);s.tube([0,0,-.23],[0,0,.09],1.34,1.26,Tt,52),s.ring(0,0,.115,1.33,1.26,.115,is,72),s.ring(0,0,.18,1.152,1.13,.078,Ke,72),s.ring(0,0,.246,.76,.55,.32,It,60),s.ring(0,0,.424,.69,.626,.039,Ke,60),s.orb(0,0,.204,.54,.54,.52,Re,36);for(let t=0;t<24;t++){let e=t*De/24;s.orient(0,0,0,e),s.box(.978,0,.212,.38,.165,.198,t%3?Ct:Yt);for(let i=0;i<4;i++)s.box(.861+i*.077,0,.328,.045,.13,.052,i===0&&!(t%2)?Ke:Tt);s.box(.72,0,.425,.126,.079,.132,t%3?Ct:is),s.tube([.58,.013,.445],[.241,.017,.665],.033,.018,Yt,6),t%3===0&&(s.body([[-1.24,1.37,0,.08,.06],[-.12,1.4,0,.288,.22],[.53,1.31,0,.156,.147],[.94,1.13,0,.025,.023]],[It,Yt,Ct,Tt]),s.box(1.59,0,.035,.078,.12,.56,Re),s.details(1.37,0,.27,.37,.39,.27,25,[Tt,Ct,is,It]))}return s.end()}function Xx(){let s=new $e;s.orb(0,0,0,.56,.56,.56,Re);for(let t=0;t<4;t++)s.orient(0,0,0,es*.5*t),s.body([[-1.25,.23,0,.02,.01],[0,.76,0,.28,.33],[1.24,.48,0,.17,.21],[1.85,.31,0,.035,.041]],[Yt,It,Yt]);s.orient(),s.ring(0,0,0,1.52,1.37,.19,Yt,36),s.ring(0,0,.21,.89,.62,.16,Yt,36);for(let t=0;t<24;t++)s.orient(0,0,0,De*t/24),s.box(1.39,0,.08,.21,.25,.16,It),s.box(1.37,0,.16,.104,.24,.025,t%4?Ct:Re),s.tube([1.32,0,.04],[.72,.13,.37],.083,.037,Yt,5);return s.end()}function qx(){let s=new $e(67);s.orb(0,1.63,0,.226,.244,.235,xe,20),s.orb(0,1.651,-.11,.214,.187,.184,xn,18),s.tube([0,1.32,0],[0,1.47,0],.205,.197,Tt),s.orb(0,1.112,0,.254,.34,.211,Ct),s.box(0,1.125,.19,.412,.578,.207,Tt),s.box(0,1.17,.291,.385,.43,.091,xe),s.box(0,1.223,.344,.24,.09,.008,Tt),s.box(0,1.241,.352,.125,.012,.008,qi),s.orb(0,.795,0,.241,.205,.18,Tt);for(let t of[-1,1])s.orb(t*.237,1.279,0,.092,.139,.142,xe),s.tube([t*.239,1.253,0],[t*.332,.98,.033],.099,.085,Ct),s.tube([t*.332,.992,.033],[t*.32,.756,-.017],.074,.091,xe),s.orb(t*.323,.695,-.054,.069,.128,.087,Tt),s.tube([t*.115,.777,0],[t*.15,.416,t*.064],.118,.095,Ct),s.orb(t*.15,.436,t*.064,.101,.099,.112,Tt),s.tube([t*.155,.394,t*.064],[t*.204,.105,t*.131],.107,.096,xe),s.box(t*.204,.084,t*.132-.042,.19,.156,.279,Tt),s.box(t*.116,.644,t*.077+.066,.151,.146,.128,Tt);return s.end()}function Yx(){let s=new $e(113);s.box(0,-.13,1.8,16,.24,5.8,Tt);for(let t=-10;t<11;t++)s.box(t*.775,-.027,1.8,.75,.048,5.75,t%3?Ct:Tt),s.tube([t*.8,0,-.84],[t*.8,.73,-.84],.029,.029,Ct,6),t%4===0&&s.box(t*.8,.045,-.73,.25,.08,.12,Ke);for(let t of[.73,.273])s.box(0,t,-.84,16,.051,.054,Ct);return s.box(-3,1.9,.6,1.35,9.65,2.4,Ct),s.details(-2.31,1.83,0,.66,5.5,2.56,92),s.end()}function Zx(){let s=new $e;return s.body([[-.9,0,0,.12,.03],[0,.21,0,.66,.29],[1,.09,.13,.23,.06]],[Ct,Tt,Ct,xe]),s.end()}function Jx(s){let t=new $e(139);t.body([[-7,0,-.15,.42,.38],[-3,0,0,1.3,.82],[5,0,0,1.54,1.14],[9,0,-.2,1.12,.66]],[Ct,Tt,xe,Tt,Ct]);for(let e of[-1,1]){let i=e*3.16;if(t.body([[-12.7,i*.9,.04,.32,.27],[-10.3,i,.1,1.04,.75],[-4.5,i,.15,1.31,1.19],[5,i,.2,1.45,1.33],[8.5,i*.94,.22,1.15,.98]],[Ct,xe,Ct,Tt,Tt,Ct]),t.box(i,.46,-3.2,2.58,1.72,1.28,Ps),t.box(1.66*e,-.2,3.6,3.4,.98,6.72,Tt),t.box(1.72*e,.14,-2.14,2.67,.69,1.6,Ct),t.box(i*1.44,.2,.82,.12,.31,8.3,Tt),t.box(i*1.47,.24,.78,.04,.068,6.8,Ke),s){for(let n of[-.42,.63])ba(t,i*.957,n,9.27,.486,10);for(let n=0;n<13;n++){let r=-7.1+n*1.12;t.box(i,1.31-Math.max(0,-r-4)*.08,r,1.84,.23,1.01,n===3?Ps:n%4===0?Tt:Ct),t.box(i-.62*e,1.45,r,.051,.018,.55,n%4?xe:Ke),t.box(i+e*1.18,-.32,r,.31,.63,.84,n%3?Ct:Tt),t.box(i+e*1.355,-.25,r,.04,.053,.37,n%3?Ke:xe)}t.details(i,1.48,3,1.65,.54,6,55),t.details(i*.61,.18,2.27,1.4,1.16,7.9,46),t.box(i,.55,-10.44,1.56,.14,.14,xn),t.box(i,.58,-10.54,1.07,.035,.04,Ke),t.tube([i,1.26,5.1],[i,3,5.38],.13,.024,Tt,6)}else t.box(i,.14,8.58,1.42,.58,.1,qi)}if(t.body([[-.45,0,.94,.6,.45],[1.7,0,1.67,1,1.13],[4.2,0,1.72,.87,1.09],[6,0,1.07,.4,.36]],[Ct,xe,Tt]),t.box(0,2.82,2.72,2.73,.49,1.55,Ct),t.box(0,2.8,1.93,2.21,.109,.12,Ke),t.box(0,3.51,3.15,.46,1.39,.8,Tt),s){t.details(0,1.34,-1.13,2.21,.45,5.24,54);for(let e=-2;e<=2;e++)t.tube([e*.28,2.87,3.22],[e*.31,4.98-Math.abs(e)*.59,3.45],.053,.016,Ct,5);for(let e of[-1,1])ba(t,.58*e,-.17,9.52,.45,10)}return t.end()}function Kx(s){let t=new $e(429);t.body([[-9,0,0,.13,.1],[-3,0,0,.88,.53],[2,0,.18,1.4,.93],[7,0,.17,.62,.45]],[xe,Tt,Ct,Tt]);for(let e of[-1,1]){let i=(n,r,a,o,l)=>t.plate(n.map(([c,d])=>[c*e,d]),r,a,o,l);i([[.58,-3.99],[6.91,4.48],[6.39,5.41],[1.14,3.63]],.21,.31,Ct,-.08),i([[1,-2.5],[5.88,4.12],[3.91,3.6],[1,1.5]],.43,.13,xe,-.08),i([[3.89,1.1],[4.41,1.8],[4.41,4.18],[3.89,4.04]],.5,.12,Ps,-.08),t.body([[-3.9,1.54*e,0,.14,.15],[1,2.12*e,.02,.58,.71],[6.4,2.26*e,.13,.58,.51]],[Tt,Ct,xe]),s?(ba(t,e*2.26,.08,7,.5,10),t.body([[1.1,2.22*e,.16,.14,.18],[4.2,2.42*e,1,.12,1.11],[5.7,2.82*e,2.07,.05,.25]],[Ct,xe,Tt]),t.details(1.89*e,.62,2.9,.97,.36,5.63,25),t.box(6.51*e,-.25,4.42,.17,.1,.61,qi)):t.box(2.26*e,.04,6.4,.72,.57,.17,qi)}return t.body([[-4.17,0,.37,.21,.21],[-1.21,0,.72,.61,.63],[1.27,0,.67,.59,.36]],[xn,Tt,xn]),t.end()}function $x(s,t){let e=new $e(981);if(e.body([[-7,0,0,.018,.05],[-2,0,.03,1.11,.71],[1,0,0,1.62,1.39],[5,0,.04,.52,.74],[6.52,0,0,.02,.13]],[Yt,It,It,Yt,It]),s==="sickle")for(let i of[-1,1])for(let n=0;n<2;n++){let r=t?13:5,a=(o,l)=>[1.9-1.1*o*o-7.95*o**3+n*(1.6+3*o),i*(.48+(8.35-2.1*n)*Math.sin(1.39*o)),n*.86+.81*o*o-.45*Math.sin(3.6*o),l*(1-o**3+.012),l*(.47-.458*o)];e.body(Array.from({length:r+1},(o,l)=>a(l/r,1.48-n*.41)),[It,Yt,It,It,Yt]);for(let o=0;o<r;o++){let l=c=>{let[d,u,h,f,m]=a(c,1.48-n*.41);return[u+i*f*.62,h+m,d]};(t||!n)&&e.tube(l(o/r),l((o+1)/r),.043,.024,Re,4)}}else if(s==="halo")for(let i=0;i<3;i++){let n=i*De/3;e.ring(0,0,1.77,5.65,4.36,1.28,[Yt,It,Yt,It],t?19:7,n+.063,n+De/3-.14),e.ring(0,0,1.11,4.68,4.55,.05,Re,t?19:7,n+.23,n+De/3-.33),e.orient(0,0,0,n),e.body([[-8.48,4.96,0,.034,.016],[-1,4.5,0,.69,.43],[2,4.22,0,.83,.89],[5.46,2,0,.43,.29],[6.18,.17,0,.16,.15]],[Yt,It,It]),e.orient()}else for(let i of[-1,1]){e.body([[-12,i*1.61,0,.021,.014],[-2,i*1.94,0,.6,.7],[3,i*2.82,0,.56,1.13],[8,i*3.41,.14,.02,.05]],[It,Yt,It]),e.tube([i*1.61,.036,-11],[i*2,.68,-2],.016,.052,Re,4);for(let n of[-1,1])e.body([[-3,i*.96,0,.062,.11],[1,i*1.4,n*.66,1,.63],[4,i*1.65,n*2,.58,.72],[6.21,i*1.32,n*4.31,.02,.06]],[Yt,It,It])}if(t){for(let i=0;i<4;i++)e.ring(0,0,2.98+i*.46,1.63-i*.16,1.47-i*.17,.19,It,14);e.details(0,1.17,.35,1.6,.31,3.1,36,[It,Yt,It])}return e.orb(0,.05,1.01,.56,1.49,.89,Re,t?12:6),e.end()}var Al=["carrier","kestrel","sickle","halo","spire"];function hf(){let s={dragon:Ox(),station:zx(),wreck:Bx(),arch:Vx(),crown:Gx(),reactor:Wx(),sovereign:Hx(),anchor:Xx(),deck:Yx(),eva:qx(),shard:Zx(),human2:_h(2),human1:_h(1),human0:_h(0),alien2:bh(2),alien1:bh(1),alien0:bh(0)};s.sovereign.scale(.49,.69,1);for(let t of Ne){let e=s[t.model]||kx(t),i=new $e(581);for(let r of[-1,1])for(let[a,o,l]of t.vents){let c=[a*r,o+.31,l-.36],d=[(a+.27)*r,o-.06,l+.12];i.tube(c,d,.43,.31,Tt,12),i.tube(d,[(a+.31)*r,o-.11,l+.2],.32,.29,Ct,12),i.tube([(a+.31)*r,o-.11,l+.2],[(a+.32)*r,o-.12,l+.21],.185,.18,qi,12)}for(let[r,a,o]of t.ports)i.tube([r,a,o+1.32],[r,a,o+.13],.24,.18,Tt,10),i.tube([r,a,o+.14],[r,a,o+.02],.2,.2,Ct,10),i.tube([r,a,o+.02],[r,a,o],.13,.15,t.model==="swift"?Ke:qi,10);let n=i.end();for(let r of["position","paint","normal"]){let a=e.attributes[r],o=n.attributes[r],l=new Float32Array(a.array.length+o.array.length);l.set(a.array),l.set(o.array,a.array.length),e.setAttribute(r,new Ve(l,a.itemSize))}e.computeBoundingSphere(),s[t.model]=e}for(let t of Al)for(let e=0;e<2;e++)s[t+e]=t==="carrier"?Jx(e):t==="kestrel"?Kx(e):$x(t,e);return s}var jx=new Ei,{sin:rn,cos:Is}=Math,Qx={sickle:"\u6708\u9570\u7A81\u88AD\u8230",halo:"\u68F1\u73AF\u62A4\u536B\u8230",spire:"\u957F\u68D8\u5DE1\u6D0B\u8230",alien:"\u65AD\u73AF\u622A\u51FB\u8230",human:"\u5DE1\u6D0B\u8230",carrier:"\u53CC\u4F53\u822A\u6BCD",kestrel:"\u6E38\u96BC\u62A4\u822A\u673A"},tv=["alien","sickle","spire","halo"],ev=["human","kestrel","carrier"],pf=11.55,wh=200*22.08/19.23,Th=wh/(16.1*6.24),ii=new O,uf=new Ge,df=new O(0,0,-1),ff=(s,t,e)=>Math.max(t,Math.min(e,s)),Cl=class{constructor(){this.rnd=Yi(571),this.ships=[],this.hostiles=[],this.allies=[],this.rift={p:new O,rot:new Ge,born:-100,flash:-100,open:!1,next:8.6,side:1,queue:[]};for(let t=0;t<28;t++)for(let e of[!1,!0]){if(t>=22&&!e)continue;let i={id:t,screen:t>=10&&t<22,jumper:t>=22,alien:e,kind:e?"alien":"support",formation:!0,active:!1,wing:t%3,p:new O,v:new O,rot:new Ge,aim:new O,phase:this.rnd()*6.28,ready:0,until:-100,depart:-100,born:-100,attackedAt:-100,serial:0};this.ships.push(i),(e?this.hostiles:this.allies).push(i)}}spawn(t,e,i){let n=t.id,r=t.alien?1:-1,a=n%2?-1:1,o=t.alien?e.boss:e.home;if(t.serial++,t.active=!0,t.born=e.t,t.depart=e.t,t.attackedAt=-100,t.enemy=null,t.wounds=[],t.fxAt=-10,t.hull=t.alien?tv[(n+t.serial-1)%4]:ev[(n+t.serial-1)%3],t.screen&&(t.wing=(n-10)%4,t.group=Math.floor((n-10)/4),t.hull=t.wing===0?t.alien?["spire","halo","spire"][t.group]:["human","carrier","human"][t.group]:t.alien?["alien","sickle","halo","alien"][(n+t.serial)%4]:n%2?"human":"kestrel"),t.name=Qx[t.hull],t.scale={human:1.56,kestrel:1.04,carrier:2.46,sickle:1.04,halo:1.45,alien:1.17,spire:1.89}[t.hull]*(1+this.rnd()*.19),t.screen&&(t.scale=t.wing===0?[3.84,5.59,6.95][t.group]:1.37+this.rnd()*.94),t.hit=t.scale*(t.hull==="sickle"?6:5.3),t.hp=t.max=t.scale>2?4:t.hull==="halo"?3:t.hull==="sickle"?1:2,t.lane=t.alien?t.jumper||n<2?"hunter":n===9?"guard":n===2||n===5?"attack":"sweep":n%3===1?"guard":"attack",t.screen&&(t.lane="screen"),t.next=e.t+(t.screen?.05+this.rnd()*1.82:(i?1.3:.7)+this.rnd()*1.64+n*.12),t.until=-100,t.p.copy(o.p).add(ii.set(r*(74+23*n),a*(53+n*9),t.alien?-865:115)),i&&t.screen)this.position(t,e,e.t-e.startAt),t.p.copy(ii);else if(i)if(t.alien){let l=[382,640,956,1320,1810,2450,3010][n];t.p.set(.32*l+a*(72+n*31),.1*l+a*(48+n*19),-l)}else t.p.set(-64-n*45,17+a*25*(n+1),-126-n*105);t.v.set(-r*14,a*3,r*28),t.rot.setFromUnitVectors(df,ii.copy(t.v).normalize())}incursions(t,e){let i=this.rift,n=t.t;if(!i.open&&e>=i.next&&t.alive&&!t.returning&&!t.docked&&!t.ray.arc.active&&t.ray.until<=-1.26&&t.nextPulse-n>4.3){let a=this.hostiles.filter(l=>l.jumper&&!l.active&&e>=l.ready);if(i.next=e+4,!a.length)return;let o=Math.min(538+this.rnd()*173,Math.max(368,t.pos.distanceTo(t.boss.p)-1300));if(i.side*=-1,i.rot.copy(t.control),i.p.set(i.side*o*(.24+.19*this.rnd()),o*(this.rnd()*.18-.123),-o).applyQuaternion(i.rot).add(t.pos),t.field.distance(i.p,146)<146)return;i.born=n,i.open=!0,i.size=o*.117,i.queue=a.slice(0,t.phase===0?2:3),i.next=e+17+this.rnd()*10,t.s.sound("rift",.68,i.side*.59)}if(!i.open)return;let r=n-i.born;for(let a=0;a<i.queue.length;a++){let o=i.queue[a];if(!o||r<1.23+a*.41)continue;this.spawn(o,t,!1);let l=[0,-1,1][a];o.p.copy(i.p).add(ii.set(l*i.size*.26,(a-1)*i.size*.14,6).applyQuaternion(i.rot)),o.v.set(l*29,(a-1)*11,113).applyQuaternion(i.rot),o.aim.copy(o.p).add(ii.set(l*161,(a-1)*67,305).applyQuaternion(i.rot)),o.rot.setFromUnitVectors(df,ii.copy(o.v).normalize()),o.next=n+2.15+.23*a,i.queue[a]=null,i.flash=n,t.s.sound("pass",.21,i.side*.52)}r>3.31&&(i.open=!1,i.queue.length=0)}position(t,e,i){let n=t.group,r=t.wing,a=t.alien?1:-1,o=r===0,l=i*(.072+n*.011)+n*1.7+(t.alien?.41:0)+r*.09,c=[434,1030,1750][n],d=[46,44,40][n],u=26*Math.min(24,i)+Math.max(0,i-24)*d,h=u<2460?u:2460+860*(1-Math.exp(-(u-2460)/860)),f=c+h+rn(l*.94)*91*a+(o?0:[0,-69,94,41][r])+a*[136,228,311][n],m=[164,293,512][n]+[0,74,42,-58][r]+65*rn(l)+a*19*Is(l*1.73),x=[-25,-104,151][n]+[0,29,-49,51][r]+43*Is(l)+39*a;ii.set(h*.46+c*.13+a*m,x+h*.155,-f)}step(t,e,i){this.incursions(t,i);let n=i<18?7:t.phase<2?9:10;for(let r of this.ships){let a=r.id,o=r.alien?1:-1,l=a%2?-1:1;if(!r.active){if(r.jumper||!r.screen&&a>=(r.alien?n:8)||i<r.ready)continue;this.spawn(r,t,!r.serial&&(r.screen||a<7)&&i<6)}let c=r.phase+i*(r.hull==="sickle"?.57:.24+a*.013),d=r.alien?t.home:t.boss,u=r.alien?t.boss:t.home,h=r.lane==="hunter",f=r.lane==="guard",m={human:65,kestrel:97,carrier:51,alien:75,sickle:110,spire:60,halo:73}[r.hull],x=r.p.distanceTo(u.p);if(r.jumper&&t.t-r.born<2.82)ii.copy(r.aim);else if(!r.jumper&&r.born>t.startAt+5&&t.t-r.born<3.6)ii.copy(u.p).add(El(250*o+14*a,l*(r.alien?605:163),525*o));else if(r.screen)this.position(r,t,i);else if(r.lane==="sweep"){let p=ff(-t.pos.z+630+135*(a%3)+187*rn(c*.66),670,4100);ii.set(p*.46+l*(192+121*Is(c)),p*.15+l*(90+85*rn(c*.83)),-p)}else if(h&&!t.docked&&(!r.jumper||t.t-r.born<18)){let p=r.hull==="sickle"?111:r.hull==="spire"?391:189;ii.copy(t.pos).add(El(p*Is(c),l*55+57*rn(c*1.43),p*rn(c)))}else if(f)ii.copy(u.p).add(El(-o*(178+126*Is(c)),l*123+93*rn(c*1.2),o*(r.alien?1070:350)+128*rn(c)));else{let p=175+37*a+104*rn(c*.61);ii.copy(d.p).add(El(o*p+107*Is(c),l*(68+a*13)+84*rn(c),-o*((r.alien?209:994)+83*Is(c)))),!r.alien&&r.p.distanceToSquared(d.p)>1500**2&&(ii.x-=340)}x<315&&r.hp<r.max&&t.t-r.fxAt>2.2&&(r.hp=Math.min(r.max,r.hp+e*.61)),ii.sub(r.p).multiplyScalar(.79);let g=ii.lengthSq()>1650**2&&r.serial>0&&r.born>t.startAt+5&&!r.jumper;if(ii.clampLength(0,g?m*2.08:r.screen?Math.max(72,m):m),r.v.lerp(ii,1-Math.exp(-e*(r.hull==="sickle"?2.08:1.19))),r.p.addScaledVector(r.v,e),r.v.lengthSq()>.04){let p=ii.copy(r.v).normalize();uf.setFromEuler(jx.set(Math.asin(ff(p.y,-.96,.96)),Math.atan2(-p.x,-p.z),.23*rn(c),"YXZ")),r.rot.slerp(uf,1-Math.exp(-e*2.25))}}}},iv=new O;function El(s,t,e){return iv.set(s,t,e)}var wr=()=>new O,mf=new O(0,0,1),Sr=wr(),Ah=wr(),gf=wr(),nv=new Ge,xf=new hn;function vf(s){let t={};for(let e of["sovereign","arch","crown","anchor","reactor","carrier1"]){let i=s[e],n=i.attributes.position,r=[];i.computeBoundingBox();for(let a=0;a<n.count;a+=72){let o=new Gi,l=Math.min(a+72,n.count);for(let c=a;c<l;c++)o.expandByPoint(Sr.fromBufferAttribute(n,c));r.push({bounds:o,i:a,end:l})}t[e]={vertices:n,boxes:r,box:i.boundingBox}}return(e,i,n,r)=>{let{vertices:a,boxes:o,box:l}=t[e.hull],c=n/e.scale;if(Sr.subVectors(i,e.p).applyQuaternion(nv.copy(e.rot).invert()).multiplyScalar(1/e.scale),l.distanceToPoint(Sr)>c)return n;for(let{bounds:u,i:h,end:f}of o)if(!(u.distanceToPoint(Sr)>c))for(let m=h;m<f;m+=3){xf.setFromAttributeAndIndices(a,m,m+1,m+2),xf.closestPointToPoint(Sr,Ah);let x=Ah.distanceTo(Sr);x<c&&(c=x,gf.copy(Ah))}let d=c*e.scale;return d<n-1e-6?(r.copy(gf).multiplyScalar(e.scale).applyQuaternion(e.rot).add(e.p),d):n}}var Rl=class{constructor(t){this.r=t,this.waves=Array.from({length:5},()=>new Ee),this.contact=wr(),this.nearest=wr(),this.tmp=wr(),this.rim={hull:"arch",rot:new Ge,scale:101.6},this.crown={hull:"crown",rot:new Ge,scale:100},this.reset()}reset(){this.broken=this.last=-10,this.next=0,this.crown.wounds=[],this.rim.wounds=[],this.hitPart=null;for(let t of this.waves)t.set(0,0,0,-10)}bind(t){this.g=t,this.rim.p=this.crown.p=t.boss.p,this.parts=[t.boss,this.crown,this.rim,...t.nodes,t.reactor]}center(t,e){let i=this.g;this.rim.rot.setFromAxisAngle(mf,.32+i.t*.013).premultiply(e),this.crown.rot.setFromAxisAngle(mf,.21+i.t*.008).premultiply(e),i.boss.rot.copy(e).multiply(i.hullTilt),i.boss.scale=wh}distance(t,e=jn){if(this.nearPart=null,!this.r.closest||this.g.boss.p.distanceToSquared(t)>(2400+e)**2)return e;for(let i of this.parts)if(i.active!==!1){let n=this.r.closest(i,t,e,this.nearest);n<e&&(this.nearPart=i,e=n)}return e}intersect(t,e,i){if(this.hitPart=null,!this.r.trace||!this.g.boss.active)return null;let n=t.distanceTo(e)+6,r=null;for(let a of i?[i]:this.parts){if(a.active===!1)continue;let o=this.r.trace(a.hull,a.p,a.rot,a.scale,t,e,!0);if(!o)continue;o.multiplyScalar(a.scale).applyQuaternion(a.rot).add(a.p);let l=t.distanceTo(o);l<n&&(n=l,r=this.contact.copy(o),this.hitPart=a)}return r}ripple(t,e){this.waves[this.next].set(t.x,t.y,t.z,e),this.next=(this.next+1)%this.waves.length,this.last=e}};var sv=new O(0,1,0),rv=`
varying vec2 st;
varying vec3 viewDir,wall;
void main(){
 st=uv;
 vec4 p=modelMatrix*vec4(position,1.);
 viewDir=cameraPosition-p.xyz;
 wall=mat3(modelMatrix)*normal;
 gl_Position=projectionMatrix*viewMatrix*p;
}`,av=`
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
}`,ov=`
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
}`,yf=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s));function _f(s){let t=new wn,e={t:s.t,noiseMap:s.noiseMap,age:{value:0},burst:{value:0},fixedAxis:{value:0},beamLength:{value:8200}};function i(a,o,l){let c=new We({uniforms:e,vertexShader:rv,fragmentShader:o,transparent:!0,depthWrite:!1,side:je});c.forceSinglePass=!0,l&&(c.blending=In);let d=new Oe(a,c);return d.renderOrder=1.35,t.add(d),d}let n=i(new oa(1,1,1,64,1,!0),av,!0),r=i(new pn(2,2),ov,!1);return t.sync=a=>{let o=a.ray,l=a.fleet.rift;if(n.visible=o.until>0&&a.alive,r.visible=l.open,t.visible=(n.visible||r.visible)&&!a.solved&&!a.failed,n.visible&&(n.position.copy(o.source).addScaledVector(o.direction,o.reach*.5),n.quaternion.setFromUnitVectors(sv,o.direction),n.scale.set(o.dangerRadius,o.reach,o.dangerRadius),e.beamLength.value=o.reach,e.fixedAxis.value=o.locked?1:0),r.visible){let c=a.t-l.born;r.position.copy(l.p),r.quaternion.copy(l.rot),r.scale.setScalar(l.size*1.72*yf(c/.88)*yf((3.31-c)/.92)),e.age.value=c,e.burst.value=Math.exp(-Math.max(0,a.t-l.flash)*5.8)+.65*Math.exp(-Math.abs(c-.81)*7)}},t}var Tr={value:.39},Ar=`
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
`;function bf(s){let t=[],e=[],i=[],n=[];function r(m,x){let g=-1,p=(E,T,M)=>{t.push((E/836-1)*M,(1-T/470.5)*M,-M),e.push(Math.max(.001,Math.min(.999,E/1672)),Math.max(.001,1-T/941)),n.push(x)};for(let[E,T,M,R,C,I=C]of m){let F=n.length;p(E,T,C),p(M,R,I),g!==-1&&i.push(g,g+1,F,F,g+1,F+1),g=F}}let a=[[-67,-25,354,1.54],[-34,6,410,1.47],[-7,29,460,1.44],[4,48,505,1.4],[31,74,560,1.36],[64,101,615,1.31],[95,126,675,1.24],[119,150,725,1.2],[130,163,755,1.17],[143,176,782,1.13],[150,182,800,1.11],[153,184,815,1.1],[153,185,830,1.08],[148,184,841,1.06],[129,181,865,1.04]];r(a.map(([m,x,g,p])=>[x,g,m,g,p]),1),r(a.map(([m,x,g,p])=>[1672-x,g,1672-m,g,p]),1),r([[-42,920],[0,902],[68,880],[120,855],[156,846],[186,841],[287,847],[330,843],[400,833],[510,817],[605,846],[681,862],[721,859],[775,859],[782,846],[870,846],[882,858],[967,860],[1039,856],[1143,822],[1307,840],[1379,847],[1463,844],[1513,841],[1566,862],[1672,897],[1715,912]].map(([m,x])=>[m,x,m,991,.96+.08*Math.abs(m-836)/836,.62]),2);let l=new fi;l.setIndex(i),l.setAttribute("position",new Ve(t,3)),l.setAttribute("uv",new Ve(e,2)),l.setAttribute("zone",new Ve(n,1)),s.wrapS=un;let c=new O,d=new Ee,u=new O,h=new We({uniforms:{goldAmount:Tr,skin:{value:s},head:{value:c},lamp:{value:d},lightDir:{value:u}},depthTest:!1,depthWrite:!1,side:je,vertexShader:`
    attribute float zone;
    varying vec2 tex;varying float rim;
    uniform vec3 head;
    void main(){
      tex=uv;rim=zone;
      vec3 a=position-head;
      gl_Position=vec4(a.xy,0.,-a.z);
    }`,fragmentShader:Ar+`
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
    }`}),f=new Oe(l,h);return f.frustumCulled=!1,f.sync=(m,x)=>{let{t:g,strafe:p,recoil:E,bank:T,shift:M,barrier:R,shipSpec:C}=m;c.set(p*.008+T*.009,.002*Math.sin(g*1.8)+.005*E,.005*E-.021*M),u.copy(m.sun).transformDirection(x.matrixWorldInverse);let I=R<=.4*C.shield;d.set(E,m.drive,Math.min(1,m.hurt+(I?.36+.16*Math.sin(g*5.1):0)),g)},f}function Mf(){let t=new Uint8Array(1048576),e=Yi(338143);for(let n=0;n<3;n++){let r=[6,14,31][n],a=Float32Array.from({length:r**3},e),o=0;for(let l=0;l<64;l++)for(let c=0;c<64;c++)for(let d=0;d<64;d++){let u=d*r/64,h=c*r/64,f=l*r/64,m=u|0,x=h|0,g=f|0;u-=m,h-=x,f-=g,u*=u*(3-2*u),h*=h*(3-2*h),f*=f*(3-2*f);let p=0;for(let E=0;E<8;E++){let T=E&1,M=E>>1&1,R=E>>2;p+=a[(m+T)%r+r*((x+M)%r+r*((g+R)%r))]*(T?u:1-u)*(M?h:1-h)*(R?f:1-f)}t[o+n]=Math.round(p*255),t[o+3]=255,o+=4}}let i=new sr(t,64,64,64);return i.format=Ci,i.minFilter=i.magFilter=ai,i.wrapS=i.wrapT=i.wrapR=dn,i.needsUpdate=!0,i}var Sf=`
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
}`,wf=`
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
}`;function Tf(s,t=ts,e=[]){let i=[],n=[],r=[];function a(u,h,f,m,x,g=0){for(let p=0;p<3;p++){let E=i.length/3;for(let T=0;T<=18;T++)for(let M=0;M<=32;M++)if(i.push(u,h,f),n.push(M/32,T/18,m,x+p*.1),M<32&&T<18){let R=E+T*33+M;r.push(R,R+1,R+33,R+33,R+1,R+34)}}}t.forEach((u,h)=>a(...u,h));for(let u of[-1,1])e.forEach(([h,f,m],x)=>a(u*(h+.31),f-.12,m+.21,.56,(u>0?20:10)+x));let o=new fi;o.setAttribute("position",new Ve(i,3)),o.setAttribute("chamber",new Ve(n,4)),o.setIndex(r);let l=`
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
 }`,c=`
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
 }`,d=new Oe(o,new We({uniforms:s,vertexShader:l,fragmentShader:c,transparent:!0,blending:In,side:je,depthTest:!0,depthWrite:!1}));return d.material.forceSinglePass=!0,d.frustumCulled=!1,d.renderOrder=3,d}var Af="varying vec2 screen;void main(){screen=uv;gl_Position=vec4(position.xy,0.,1.);}",Ef=`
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
`,Cf=Ef+`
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
}`,Rf=`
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
}`,Pf=`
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
}`,If=`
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
}`,Df=`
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
}`,Lf=`varying vec2 screen;uniform sampler2D tex;uniform float first;uniform vec2 px;
void main(){
 vec3 c=texture2D(tex,screen+px*vec2(.5,.5)).rgb+texture2D(tex,screen+px*vec2(-.5,.5)).rgb+texture2D(tex,screen+px*vec2(.5,-.5)).rgb+texture2D(tex,screen+px*vec2(-.5,-.5)).rgb;
 c*=.25;
 float m=max(c.r,max(c.g,c.b));
 gl_FragColor=vec4(min(c*mix(1.,smoothstep(.42,1.71,m),first),vec3(6.2)),1.);
}`,Uf=Ef+Ar+`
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
}`;var Xe=O,Ff=Ge,Ph=Ei,Zb=new Xe(1,1,1),Eh=new Ie,lv=new Xe,Jb=new Xe,Ch=new _s,Er=new Xe,Nf=Xc.clamp;function cv(){let t=new Uint8Array(262144),e=Yi(53),i=Float32Array.from({length:256*256},e);for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=0,l=a+r*256;for(let c=1;c<=64;c*=2){let d=a/c,u=r/c,h=256/c,f=Math.floor(d),m=Math.floor(u);d-=f,u-=m,d=d*d*(3-2*d),u=u*u*(3-2*u);let x=m*256,g=(m+1)%h*256,p=(f+1)%h;o+=((i[x+f]*(1-d)+i[x+p]*d)*(1-u)+(i[g+f]*(1-d)+i[g+p]*d)*u-.5)*Math.pow(c/64,.59)}t[l*4]=i[l]*255,t[l*4+1]=Nf(128+o*123,0,255),t[l*4+2]=e()*255,t[l*4+3]=255}let n=new lr(t,256,256);return n.wrapS=n.wrapT=dn,n.generateMipmaps=!0,n.magFilter=ai,n.minFilter=tn,n.needsUpdate=!0,n}function hv(){let s=document.createElement("canvas");s.width=s.height=2048;let t=s.getContext("2d",{alpha:!1}),e=Yi(51),i=a=>Math.floor(e()*a);t.scale(2,2);function n(a,o,l,c,d,u=0,h=112+i(81)){t.fillStyle=`rgb(${d},${u},${h})`,t.fillRect(a,o,l,c)}n(0,0,1024,1024,47);for(let a=0;a<16;a++){let o=0,l=a*64;for(;o<1024;){let c=Math.min(1024-o,(2+i(6))*24),d=122+i(53),u=81+i(114);if(c<7){n(o,l,c,64,79),o+=c;continue}if(n(o+.5,l+.5,c-1,63,d,0,u),n(o+.5,l+.5,c-.6,.55,d+55),n(o+.5,l+1,.5,62,d+33),n(o+c-1.5,l+1,.75,62,d-42),n(o+1,l+62.5,c-2,.5,d-42),e()<.51){let h=i(29)+4;n(o+.5,l+h,c-1,.5,61),n(o+.5,l+1,c-1,h-1,d+i(53)-28,0,u-21),e()<.28&&n(o+.5,l+h-2,c-1,.5,92)}if(e()<.41){let h=o+3+i(Math.max(c-26,1)),f=l+7+i(34);if(n(h,f,18,12,53),e()>.54)n(h+.5,f+.5,17,11,d+11),n(h+1,f+1,16,.5,d+44),n(h+5,f+10,7,.5,52);else for(let m=0;m<6;m++)n(h+.5,f+m*2,17,1,86+i(63))}for(let h=0;h<c/26;h++){let f=o+Math.floor(e()*(c-12))+2,m=l+i(48)+3;n(f,m,i(7)+1,i(5)+1,i(101)+76),n(f+.5,m+.5,2,.5,59)}if(e()<.32)for(let h=0;h<c/7-1;h++)e()<.73&&n(o+5+h*7,l+53,i(2)+2,1.5,206,i(113)+142);for(let h of[l+2.5,l+60])for(let f=o+3;f<o+c-1;f+=9.5)n(f,h,1,1,54),n(f,h+1,1,.5,d+48);o+=c}}let r=new ra(s);return r.wrapS=r.wrapT=dn,r.anisotropy=8,r}function Rh(s,t){let e=new ca,i=new pn(1,1);e.index=i.index,e.setAttribute("position",i.attributes.position),e.setAttribute("uv",i.attributes.uv);let n=(d,u=3)=>{let h=new Rn(new Float32Array(s*u),u).setUsage(fr);return e.setAttribute(d,h),h},r=n("startP"),a=n("endP"),o=n("energy"),l=n("param",4);e.instanceCount=0;function c(d,u,h,f,m,x,g,p=0,E=0){let T=e.instanceCount;T>=s||(r.setXYZ(T,d.x,d.y,d.z),u&&a.setXYZ(T,u.x,u.y,u.z),o.setXYZ(T,m,x,g),l.setXYZW(T,h,f,p,E),e.instanceCount++)}return{g:e,add:c,opacity:t,reset(){e.instanceCount=0},commit(){for(let d of[r,a,o,l])e.instanceCount&&(d.clearUpdateRanges(),d.addUpdateRange(0,e.instanceCount*d.itemSize),d.needsUpdate=!0)}}}async function Of(s,t,e=!1){let i=new vl({canvas:s,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});i.debug.onShaderError=(D,B,q,z)=>{throw new Error([D.getProgramInfoLog(B),D.getShaderInfoLog(q),D.getShaderInfoLog(z)].join(`
`))},i.info.autoReset=!1,i.autoClear=!1;let n=i.getContext(),r=n.getExtension("EXT_color_buffer_float")&&n.getExtension("EXT_float_blend")||n.getExtension("EXT_color_buffer_half_float")||n.getExtension("EXT_color_buffer_float"),a={goldAmount:Tr};for(let D of"t timeFlight ratio tanFov drive gate fold back opening heat kick pulse fade bars quality flashPower shine shadow blast shift first".split(" "))a[D]={value:0};let o=D=>{for(let B in D)a[B]?a[B].value=D[B]:a[B]={value:D[B]}};o({vapor:Mf(),panels:hv(),noiseMap:cv(),sun:new Xe(-.69,.234,-.73).normalize(),planet:new Xe(-.13,-.935,-.302),flashAt:new Xe,cam:new Qt,flare:new Xe,lightVP:new Ie,px:new ge}),await Promise.all(Object.entries(window.maps).map(async([D,B])=>{let q=await t(D,B,i.capabilities.maxTextureSize),z=new oi(q);z.wrapS=dn,z.minFilter=tn,z.anisotropy=2,z.needsUpdate=!0,a[D]={value:z}}));let l=new na,c=new di(56,16/9,.12,12100),d=new Ms(-1,1,1,-1,0,2),u=new pn(2,2),h=(D,B=a)=>{let q=new Oe(u,new We({vertexShader:Af,fragmentShader:D,uniforms:B,depthTest:!1,depthWrite:!1}));return q.frustumCulled=!1,q},f=h(Cf),m=h(Uf),x=a.canopy?bf(a.canopy.value):null,g=new We({uniforms:a,vertexShader:Rf,fragmentShader:Pf,side:je}),p={},E=hf(),T={wreck:1,station:6,dragon:2,eva:5,deck:2,arch:7,crown:1,reactor:3,sovereign:4,anchor:8,shard:440,human2:14,alien2:22,human1:128,alien1:128,human0:450,alien0:450},M=new Set(Al);for(let D of Ne)T[D.model]=2;let R=["shard","human0","alien0","human1","alien1"];for(let D of Al)T[D+0]=205,T[D+1]=30,R.push(D+0);for(let[D,B]of Object.entries(E)){let q=new sa(B,g,T[D]);q.frustumCulled=!1,q.instanceColor=new Rn(new Float32Array(T[D]*3),3).setUsage(fr),q.instanceMatrix.setUsage(fr),q.count=0,q.scars=Array.from({length:5},(z,ut)=>{let b=new Rn(new Float32Array(T[D]*4),4).setUsage(fr);return B.setAttribute("scar"+ut,b),b}),q.hasScars=!1,p[D]=q,l.add(q)}let C=vf(E),I=_f(a);l.add(I),o({ripples:Array.from({length:5},()=>new Ee),shieldLoss:0,collapse:-1,ion:0,beam:0,beamPower:0,beamStart:new Xe,beamHead:new Xe,beamAxis:new Xe(0,0,1),beamRadius:35,beamLength:8200,jetSide:0,airBrake:0,sight:new Xe});let F=new Map;for(let D of Ne){let B=Tf(a,D.jets,D.vents);B.visible=!1,F.set(D.model,B),l.add(B)}let A=null,w=Rh(3400),U=Rh(210,!0),W=Rh(32,!0),J=[U,W,w];for(let D of J){let B=new Oe(D.g,new We({uniforms:a,vertexShader:D===W?Sf:If,fragmentShader:D===W?wf:Df,depthWrite:!1,transparent:!0,blending:D.opacity?En:In}));B.frustumCulled=!1,B.renderOrder=D===W?2.5:D.opacity?2:3,l.add(B),D.mesh=B}let K=new Ms(-22,22,22,-22,1,380),rt=new cr({side:je}),k=e?768:1536,tt=new Fi(k,k,{minFilter:ri,magFilter:ri});tt.depthTexture=new qn(k,k,en),a.shadowTex={value:tt.depthTexture};let H=[1,3,8,22].map((D,B)=>new Fi(8,8,{depthBuffer:B===0,type:r?Jn:Xi,minFilter:ai,magFilter:ai}));H[0].depthTexture=new qn(8,8,en),a.surfaceZ={value:H[0].depthTexture};let pt=H.slice(0,3).map((D,B)=>h(Lf,{tex:{value:D.texture},first:{value:B?0:1},px:{value:new ge}}));o({frame:H[0].texture,b1:H[1].texture,b2:H[2].texture,b3:H[3].texture});let ft,Pt=1,Ht,ee;function pe(D,B,q){Ht=D,ee=B,ft=Ht/ee,Pt=q,i.setSize(Ht,ee,!1);for(let z=0;z<4;z++){let ut=[1,3,8,22][z],b=Math.ceil(Ht/ut),v=Math.ceil(ee/ut);H[z].setSize(b,v),z<3&&pt[z].material.uniforms.px.value.set(1.32/b,1.32/v)}a.px.value.set(1/Ht,1/ee),o({ratio:ft,quality:q}),c.aspect=ft,c.updateProjectionMatrix()}let se=new Xe,nt=22,vt=0;function y(D,B,q,z,ut){if(!Pt||q>=.97||W.g.instanceCount>=32)return!1;let b=c.position.distanceTo(D),v=B/b;return v<.013||v>.43||vt+v*v>(e?.047:Pt===2?.124:.087)||(at.center.copy(D),at.radius=B,!Ch.intersectsSphere(at))?!1:(vt+=v*v,W.add(D,null,B,7,ut,0,0,q,z),!0)}function et(D,B,q,z){i.info.reset(),c.position.copy(D),c.quaternion.copy(B),c.fov=q,c.updateProjectionMatrix(),c.updateMatrixWorld(),Ch.setFromProjectionMatrix(Eh.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse)),a.cam.value.setFromMatrix4(c.matrixWorld),o(z),a.tanFov.value=Math.tan(q*.00872664626),Er.copy(a.sun.value).applyMatrix3(new Qt().copy(a.cam.value).transpose()),a.flare.value.set(-Er.x/(Er.z*2*a.tanFov.value*ft),-Er.y/(Er.z*2*a.tanFov.value),Nf(-Er.z*6-3.3,0,1)),A&&(A.visible=!1),A=null;for(let ut in p)p[ut].count=0;for(let ut of J)ut.reset();nt=0,vt=0}function X(D,B=22){se.copy(D),nt=B}let at=new fn,ct=new Oe(E.anchor,g),_=new ha,mt=new Xe;function At(D,B,q,z,ut,b,v=!1){let L=M.has(D)?D+"1":D==="alien"?"alien1":D;if(E[L]){ct.geometry=E[L],ct.position.copy(B),ct.quaternion.copy(q),ct.scale.setScalar(z),ct.updateMatrixWorld(!0);for(let Y of v?[b]:[b,B]){_.set(ut,mt.subVectors(Y,ut).normalize());let it=_.intersectObject(ct,!1)[0];if(it)return ct.worldToLocal(it.point)}}}function xt(D,B,q,z=1,ut=0,b=0,v=0,L=null){let Y=M.has(D),it=Y?14:D=="human"||D=="alien"?11:E[D].boundingSphere.radius;if(D!=="deck"&&D!=="eva"&&(at.center.copy(B),at.radius=it*z*1.15,!Ch.intersectsSphere(at)))return-1;let Z=2;if(Y){let st=c.position.distanceToSquared(B)/(z*z);if(st>16e6)return-1;Z=+(st<(Pt===2?325:Pt?246:174)**2&&p[D+"1"].count<T[D+"1"]),D+=Z}else if(D==="alien"||D==="human"){let st=c.position.distanceToSquared(B)/(z*z);if(Z=st<(Pt===2?142:94)**2?2:st<(Pt?380:245)**2?1:0,!Z&&st>11e6)return-1;Z===2&&p[D+"2"].count>=T[D+"2"]&&(Z=1),b=D==="alien"?1:0,D+=Z}let lt=p[D],N=lt.count;if(N>=T[D])return-1;if(v===1&&F.has(D)&&(A=F.get(D),A.position.copy(B),A.quaternion.copy(q)),Eh.compose(B,q,lv.setScalar(z)),L?.length||lt.hasScars){lt.hasScars=!0;for(let st=0;st<5;st++){let bt=L?.[st],j=bt?.local;lt.scars[st].setXYZW(N,j?.x||0,j?.y||0,j?.z||0,bt?.radius||0)}}return lt.setMatrixAt(N,Eh),lt.instanceColor.setXYZ(N,ut||.29,b,v),lt.count++,Z}function ht(D){for(let q in p){let z=p[q];if(z.visible=!!z.count,z.count)for(let ut of z.hasScars?[z.instanceMatrix,z.instanceColor,...z.scars]:[z.instanceMatrix,z.instanceColor])ut.clearUpdateRanges(),ut.addUpdateRange(0,ut.itemSize*z.count),ut.needsUpdate=!0}A&&(A.visible=!1),I.visible=!1;let B=nt>0&&Pt>0;if(a.shadow.value=B?1:0,B){K.left=K.bottom=-nt,K.right=K.top=nt,K.position.copy(se).addScaledVector(a.sun.value,155),K.lookAt(se),K.updateProjectionMatrix(),K.updateMatrixWorld(),a.lightVP.value.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),l.overrideMaterial=rt;for(let q of R)p[q].visible=!1;for(let q of J)q.mesh.visible=!1;i.setRenderTarget(tt),i.clear(),i.render(l,K),l.overrideMaterial=null;for(let q of R)p[q].visible=!!p[q].count}if(D?.field){I.sync(D);let q=D.field,z=D.ray;a.ripples.value=q.waves,a.shieldLoss.value=1-D.boss.hp/D.boss.max,a.collapse.value=D.bossOpen?D.t-q.broken:-1,a.beam.value=z.power,a.beamPower.value=z.charge,a.beamStart.value.copy(z.source),a.beamHead.value.subVectors(z.source,c.position),a.beamAxis.value.copy(z.direction),a.beamRadius.value=z.radius,a.beamLength.value=z.reach,a.ion.value=Math.sqrt(D.interference),a.jetSide.value=D.jet,a.airBrake.value=D.lateralFX||0}A&&(A.visible=!0);for(let q of J)q.commit(),q.mesh.visible=!!q.g.instanceCount;i.setRenderTarget(H[0]),i.clear(),i.render(f,d),i.render(l,c);for(let q=0;q<3;q++)i.setRenderTarget(H[q+1]),i.render(pt[q],d);i.setRenderTarget(null),i.render(m,d),D?.inSeat&&x&&(x.sync(D,c),i.render(x,d))}return{renderer:i,cam:c,trace:At,closest:C,draw:xt,begin:et,render:ht,volume:y,fx:w.add,smoke:U.add,target:X,u:a,val:o,resize:pe,stats:()=>({w:Ht,h:ee,gpu:n.getExtension("WEBGL_debug_renderer_info")?n.getParameter(n.getExtension("WEBGL_debug_renderer_info").UNMASKED_RENDERER_WEBGL):"WebGL 2",calls:i.info.render.calls,tris:i.info.render.triangles})}}var ve=Math.sin,li=Math.cos,Ds=Math.PI,Fn=Math.abs,kf=Math.pow,Le=(s,t,e)=>s+(t-s)*e,ie=(s,t=0,e=1)=>Math.min(e,Math.max(s,t)),Pr=3,Uh=430,Ih=670,Bf=Pr*Uh,zf=5,uv=[28.65,27.9,26.7,25.1],ne=(s,t,e)=>{let i=ie((e-s)/(t-s));return i*i*(3-2*i)},Xt=(...s)=>new Xe(...s),we=(s=0,t=0,e=0)=>new Ff().setFromEuler(new Ph(s,t,e,"YXZ")),Dh=Xt(),dv=Xt(0,1,0),fv=Xt(1,0,0),Cr=Xt(0,0,1),Lh=Xt(0,0,-1),pv=we(),gt=Xt(),ye=Xt(),Fh=Xt(),Pe=Xt(),te=Xt(),oe=Xt(),de=we(),wi=new Ph,ns=919/60,a3=934/60,Zt=977/60,mv=[[.14,"wake",.44,-.55],[1.89,"fly",.66,.87],[2.74,"wake",.87,-.6],[4.55,"fly",.93,-.85],[4.87,"fly",.53,-.73],[5.65,"strain",.58,.47],[6.24,"fly",.33,.57],[7.58,"wake",.44,-.56],[9.47,"charge",.67,.41],[10.48,"rend",.86,.4],[10.58,"boom",1.06,-.2],[10.87,"strain",.73,-.06],[11.21,"boom",.65,.15],[11.71,"boom",.38,-.32],[12.42,"pass",.36],[14.68,"fold",1],[15.56,"jump",.84],[Zt,"boom",1],[16.54,"pass",.75],[18.22,"pass",.63],[22.1,"pass",.74],[27.9,"fold",.74]],Rr=we(-.51,1.659,-.371),Nn=Xt(-188,5,-237),Ma=Xt(223,78,-475),Pl=Xt(-105,3,-170),Vf=we(.045,-1.29,-.065),gv=we(.107,1.085,.384),mi=we(.06,.49,.075),Hf=[],Zi=[],xv=[],qe=Yi(917);for(let s=0;s<29;s++){let t=392+qe()**.89*1500,e=.164+qe()*.82,i=(qe()-.41)*.42,n=qe()*.19-.095,r=qe()+.28,a=qe()*De,o=qe()-.5,l=qe()-.5;for(let c=0;c<5;c++)for(let d=0;d<=1;d++){let u=d?1:-1,h=c+1>>1,f=t*(1+h*.092+d*.048+(qe()-.5)*.049),m=e+(c%2?1:-1)*h*.068,x=Xt(u*f*(m+d*.036),f*(i+d*n+.013*c+(qe()-.5)*.011),-f),g=we(o*.119+.024*qe(),u*(1.31+o*.56+qe()*.11),l*.37+qe()*.13);Hf.push({p:x,rot:g,scale:(c===0?1.64+qe()*1.43:.43+qe()*.81)*Math.min(1.29,f/786),alien:!!d,phase:a+d*2.27+c*.047,pace:r})}}function vv(s,t,e){let{p:i,alien:n,phase:r,pace:a}=s,o=n?-1:1;return e.copy(i),e.x+=o*(Math.min(t,10.5)*1.13+a*34*(Math.sin(r+.037*t)-Math.sin(r))),e.z+=Math.sin(t*.028+r)*34,e.y+=2.2*Math.cos(r+t*.103),e}var Nh=class{constructor(){this.slots=Array.from({length:96},()=>({origin:Xt(),dest:Xt(),vel:Xt(),spread:Xt(),lead:Xt()})),this.reset()}reset(){this.random=Yi(31824),this.nextThreat=Zt+6;for(let t of this.slots)t.pending=!1,t.start=-80,t.time=0,t.salvo=0}update(t,e){e.incoming=null;for(let r of this.slots)if(r.pending){if(r.aimed&&r.pilot!==e.slot){r.aimed=!1,r.pending=!1,r.salvo=0;continue}if(r.aimed&&t<r.start&&(!r.from.active||r.from.serial!==r.fromLife||e.jamUntil>t)){r.pending=!1,r.salvo=0;continue}if(r.aimed&&(!e.incoming||r.end<e.incoming.end)&&(e.incoming=r),!(t<r.end)&&(r.pending=!1,r.aimed?(e.incoming=null,gt.subVectors(e.pos,r.dest).length()>r.radius||t-e.lastDash<.57||t<e.jamUntil?e.transferAt||(e.evadedAt=t,e.s.sound("pass",.32)):e.damage(r.harm,r.model==="halo",r.origin)):r.to.active&&r.to.serial===r.life&&(r.to===e.home||r.to===e.boss?e.capitalHit(r.to,r.harm,r.dest):e.strike(r.to,r.harm,!1)),e.solved||e.failed))return}let i=this.random,n=e.phase;for(let r of e.fleet.ships){if(!r.active||t<r.next)continue;r.next=t+.25;let a=r.alien,o=a?e.home:e.boss,l=r.p.distanceTo(e.pos),c=r.p.distanceTo(o.p),d=!e.ray.arc.active&&!e.ray.light.live&&e.ray.until<=-1.26&&e.nextPulse-t>2.4,u=a&&!r.screen&&l<780&&d&&t>=this.nextThreat&&!e.transferAt&&t>=e.jamUntil&&(r.lane==="hunter"||n>=2||l<364),h=u?e.me:null;if(r.screen){let p=a?e.fleet.allies:e.foes,E=2650**2;for(let T of p){if(!T.active)continue;let M=T.p.distanceToSquared(r.p);if(M>2650**2)continue;let R=M*(T.screen?T.group===r.group?.58:.71:1.66)*(.89+.31*i());R<E&&(h=T,E=R)}if(!h)continue}if(!h&&r.lane==="attack"&&c<(a?615:1230)&&(h=o),!h){let p=(r.lane==="guard"?1450:1720)**2;for(let E of a?e.fleet.allies:e.foes){if(!E.active)continue;let T=E.p.distanceToSquared(r.p)*(E.screen?1.3:1);T<p&&(p=T,h=E)}}if(!h&&c<(a?513:1090)&&(h=o),!h||r.p.distanceToSquared(h.p)<24**2)continue;let f=this.slots.find(p=>!p.pending&&t>p.start+p.time+(p.salvo-1)*(p.interval||0)+.16);if(!f)break;f.pending=!0,f.pilot=e.slot,f.aimed=u,f.enemy=a,f.from=r,f.fromLife=r.serial,f.to=h,f.life=h.serial,f.model=r.hull,f.type=ph[f.model]||ph.alien;let m=u?[1.08,.96,.88,.78][n]+(e.slot===2?.48:e.slot===1?-.08:.12):0;f.origin.copy(r.p),f.dest.copy(h.p),f.start=t+m,f.warn=t,f.spread.set(0,0,0),f.lead.set(0,0,0);let x=u?f.type.speed*1.38:787+150*i(),g=f.origin.distanceTo(f.dest)/x;if(h.v&&f.dest.addScaledVector(h.v,g+m),h===o)if(a){f.dest.add(gt.set((i()-.5)*59,(i()-.5)*24,(i()-.5)*74));let p=e.r.trace?.("carrier1",o.p,o.rot,o.scale,f.origin,f.dest);p&&f.dest.copy(p).multiplyScalar(o.scale).applyQuaternion(o.rot).add(o.p)}else{let p=e.nodes[r.id%Pr],E=p.active?p:e.current;if(f.dest.copy(E.p),!e.bossOpen){let T=e.field.intersect(f.origin,f.dest,E);T&&f.dest.copy(T)}}if(f.vel.subVectors(f.dest,f.origin),f.len=Math.max(1,f.vel.length()),f.vel.normalize(),f.time=u?ie(f.len/x,.25,.76):f.len/x,f.end=f.start+f.time,f.salvo=u?1:r.screen?i()<.46?3:2:i()<.68?2:1,f.interval=.117+i()*.085,f.nearMiss=u,f.salvo>1&&(f.spread.copy(r.v).multiplyScalar(f.interval),f.spread.add(gt.set((i()-.5)*r.scale*2.4,(i()-.5)*r.scale*.69,0).applyQuaternion(r.rot)),h.v&&f.lead.copy(h.v).multiplyScalar(f.interval),f.lead.add(gt.set(i()-.5,i()-.5,i()-.5).multiplyScalar(Math.min(13,h.hit*.48)))),f.strength=r.screen?a?.97:.85:u?1.41:a?1.08:.94,f.width=u?1.46:ie(l*.0023,1.03,4.7),f.trail=Math.min(f.len*.28,x*(u?.047:.088+i()*.079)),f.harm=h===o?a?[1.1,2.4,3.6,4.8][n]:1.35:r.screen||h.screen?.135:f.len>850?.28:.64,u){r.attackedAt=t,f.radius=[7,9,11,12][n],f.harm=Math.round(f.type.hit*[.46,.64,.83,.99][n]),this.nextThreat=t+[6.3,4.85,3.9,3.18][n]+i()*.84;let p=gt.subVectors(r.p,e.pos).applyQuaternion(de.copy(e.camQ).invert()).normalize().x;e.s.sound(f.type.voice,.67,ie(p,-.89,.89))}r.next=t+(u||h===o?3.25+i()*1.51:r.screen?1.57+i()*1.21:1.81+i()*1.49)}}render(t,e){this.visible=0,this.hostileVisible=0;for(let i of this.slots)for(let n=0;n<i.salvo;n++){let r=t-i.start-n*i.interval;if(r<0||r>i.time+.135||i.time<=0)continue;let a=Fh.copy(i.origin).addScaledVector(i.spread,n),o=Pe.copy(i.dest).addScaledVector(i.lead,n),l=i.type.color,c=i.enemy?l[0]:2.55,d=i.enemy?l[1]:1.39,u=i.enemy?l[2]:.55;if(r<.076){let h=(1-r/.076)**2*i.strength;e.fx(a,null,8.6*i.width,1,c*h,d*h,u*h)}if(r<i.time){let h=r/i.time*i.len;if(gt.copy(a).lerp(o,Math.max(0,h-i.trail)/i.len),ye.copy(a).lerp(o,h/i.len),ye.distanceToSquared(e.cam.position)<441||!i.aimed&&ye.distanceToSquared(e.cam.position)<5329)continue;let f=i.strength*2.1;e.fx(gt,ye,i.width,0,c*f,d*f,u*f,0,1),i.enemy&&e.fx(gt,ye,i.width*2.68,0,.175*f,.052*f,.558*f,0,1),e.fx(ye,null,3.18*i.width,1,.86*f,.716*f,(i.enemy?1.61:.56)*f),i.enemy&&this.hostileVisible++,this.visible++}else if(!i.nearMiss&&i.to.active!==!1&&i.life===i.to.serial){let h=i.strength*(1-(r-i.time)/.135)**2;e.fx(o,null,i.width*10,1,3.24*h,1.72*h,.75*h),e.fx(o,null,i.width*17,4,1.51*h,.96*h,.41*h)}}}};for(let s=0;s<255;s++)Zi.push({x:qe()*2-1,y:qe()*1.4-.7,z:qe(),dx:qe()-.5,dy:qe()-.5,a:qe()*De});for(let s=0;s<3;s++)xv.push(we(.1,.68,s*De/3));var Il=class{constructor(t,e,i){this.r=t,this.s=e,this.io=i,this.exchange=new Nh,this.control=we(),this.camQ=we(),this.camP=Xt(),this.sun=Xt(),this.earth=Xt(),this.hero=we(),this.muzzle=Xt(),this.rear=Xt(),this.field=new Rl(t),this.hullTilt=we(.015,Math.PI*.5,.032),this.ray=new Tl,this.impactAxis=Xt(),this.deflection=Xt(),this.ex=Array.from({length:40},()=>({p:Xt(),v:Xt(),born:-30,life:0,r:1,seed:0,power:0})),this.wrecks=Array.from({length:24},()=>({p:Xt(),v:Xt(),rot:we(),scale:1,born:-50})),this.beams=Array.from({length:36},()=>({start:Xt(),end:Xt(),born:-30,age:0,intensity:1})),this.reset()}reset(){mi.copy(we(.06,.49,.075)),this.exchange.reset(),this.engineLoad=0,this.t=0,this.wid=0,this.xp=0,this.bp=0,this.cd=0,this.lastDash=-10,this.lastUlt=-20,this.energy=1,this.recoil=0,this.heat=0,this.shift=0,this.ripple=0,this.kick=0,this.hitmark=0,this.pos=Xt(),this.velocity=Xt(),this.hitsOnHull=[],this.speed=0,this.yaw=this.pitch=this.bank=this.roll=this.wantRoll=this.strafe=0,this.impactAxis.set(0,0,0),this.deflection.set(0,0,0),this.slip=0,this.field.reset(),this.ray.reset(),this.ion=this.jet=this.lateralFX=0,this.hullHint=-10,this.nearHull=jn,this.jetSound=-10,this.cockpit=!1,this.inSeat=!1,this.bore=.052,this.mode=0,this.lift=.435,this.dist=1,this.solved=!1,this.solvedAt=0,this.score=0,this.rescued=0,this.lost=0,this.chain=0,this.best=0,this.lastKill=-9,this.zoom=this.zoomTarget=1,this.target=null,this.lastCollide=-1,this.contacted=0,this.msg="",this.msgUntil=0,this.rnd=Yi(715),this.freeUntil=0,this.dashCooling=this.ultCooling=!1,this.homeHit=-10,this.phase=0,this.phaseAt=Zt,this.startAt=Zt,this.current=this.route=null,this.pilot=!0,this.returning=this.docked=!1,this.hurt=0,this.lastDamage=-10;let t=[[0,0,0],[-85,-21,-155],[97,6,-218],[-117,28,-269]];this.roster=Ne.map((i,n)=>({alive:!0,barrier:i.shield,ready:0,dashAt:-10,shotAt:0,p:Xt(...t[n]),v:Xt(7,0,-18),rot:we(.08,-.4,.11*n),yaw:-.4,pitch:.08,repair:!1,nextFire:Zt+3+n*.81})),this.slot=0,this.shipSpec=Ne[0],this.alive=!0,this.barrier=Ne[0].shield,this.turnX=this.turnY=this.pivotEnd=0,this.skillEnd=this.coverUntil=this.jamUntil=0,this.destroyedAt=-10,this.transferAt=0,this.relay=-1,this.switchedAt=-10,this.nextSwitch=0,this.dashAt=this.ultAt=0,this.jumpPower=this.skillPower=1,this.dashGlow=this.ultGlow=-10,this.jumpDir=Xt(),this.incoming=null,this.packets=[],this.progress=this.progressTo=0,this.progressAt=0,this.oldCam=Xt(),this.oldRot=we(),this.swapRange=0,this.swapDuration=.64,this.originSlot=-1,this.lastPulse=this.evadedAt=-100,this.nextPulse=this.ray.firstWarning(Zt),this.ended=!1,this.failed=!1,this.failedAt=0,this.shots=0,this.hits=0,this.bossOpen=!1,this.shield=1,this.boss={p:Ma.clone(),v:Xt(),active:!0,hull:"sovereign",kind:"core",hit:63,scale:6*Th,rot:we(),hp:Bf,max:Bf,name:"\u65AD\u73AF\u6BCD\u8230"},this.home={p:Xt(-236,68,432),v:Xt(),active:!0,kind:"port",hit:66,scale:15.4,rot:we(.085,-.41,.13),hp:1560,max:1560,name:"\u6606\u4ED1\u53F7",hull:"carrier1",wounds:[]};let e=this.body={p:Xt(),active:!1,kind:"body",hit:90,hp:336,max:336,name:"\u65AD\u73AF\u8230\u4F53"};this.reactor={p:Xt(),active:!1,kind:"reactor",hit:88,scale:72,rot:we(),get hp(){return e.hp},max:e.max*.1,name:"\u53CD\u5E94\u5806\u5F31\u70B9",hull:"reactor",alien:!0,wounds:[]},this.nodes=Array.from({length:Pr},(i,n)=>({p:Xt(),active:!0,kind:"node",hit:66,scale:44,id:n,rot:we(),hp:Uh,max:Uh,name:"\u62A4\u76FE\u8282\u70B9 0"+(n+1),hull:"anchor",wounds:[]})),this.field.bind(this),this.fleet=new Cl,this.foes=this.fleet.hostiles,this.interceptors=this.foes,this.actors=[...this.foes,...this.nodes,e,this.reactor],this.me={p:this.pos,rot:this.hero,v:this.velocity,scale:1,active:!0},this.hitValue=0,this.hitTime=-10,this.tookHit=-10,this.focusId=0,this.hitWeak=!1,this.lowWarn=this.staticAt=this.exposedAt=-10,this.brokenNodes=0;for(let i of this.wrecks)i.born=-100;for(let i of this.ex)i.born=-100;for(let i of this.beams)i.born=-100;this.control.identity(),this.io.clear(),this.step(0,0)}changePhase(t){if(!(t<=this.phase||this.failed||this.solved)&&(this.phase=t,this.phaseAt=this.t,this.progress=this.progressTo=0,this.progressAt=this.t,this.s.sound("stage",.67),t===3)){this.bossOpen=!0,this.shield=this.boss.hp=0,this.field.broken=this.t,this.body.active=!0,this.current=this.route=this.body,this.brokenNodes=Pr;for(let i of this.nodes)i.active=!1,i.hp=0;let e=Math.max(this.t,this.lastPulse+this.ray.duration+1.55);!this.ray.followup&&Number.isFinite(this.nextPulse)&&(this.nextPulse-=.5*Math.max(0,this.nextPulse-e)),this.target=null,this.ripple=.92,this.s.sound("break")}}travel(t=!1){this.t<Zt||this.solved||this.failed||(this.pilot=t?!0:!!this.returning||!this.pilot,this.returning=t,this.note(t?"\u8FD4\u822A\u8865\u76FE   /   \u6606\u4ED1\u53F7":this.pilot?"\u81EA\u52A8\u7A81\u8FDB    /    WASD \u63A5\u7BA1":"\u624B\u52A8\u822A\u884C",1.4))}turnAround(){this.t<Zt||this.solved||this.failed||!this.alive||(this.pilot=this.returning=!1,this.turnX=this.turnY=0,this.pivotFor=.32+3.1/this.shipSpec.turn,this.pivotEnd=this.t+this.pivotFor,this.pivotYaw=this.yaw,this.pivotPitch=this.pitch,this.pivotSide=this.io.keys.KeyD?-1:1,this.s.sound("pass",.48))}updateWing(t,e){for(let i=0;i<Ne.length;i++){let n=this.roster[i],r=Ne[i];if(i===this.slot||!n.alive)continue;n.barrier<=r.shield*.4&&(n.repair=!0);let a=n.p.distanceToSquared(this.home.p)<349**2;(a||this.slot===3&&this.skillEnd>t&&n.p.distanceToSquared(this.pos)<480**2)&&(n.barrier=Math.min(r.shield,n.barrier+e*(a?90:23)),n.barrier>=r.shield&&(n.repair=!1));let o=i%2===1?-1:1,l=t*(.17+i*.02)+1.7*i;n.repair?Pe.copy(this.home.p).add(gt.set(o*(122+i*20),68+25*ve(l),71*li(l))):(Pe.copy(this.pos).add(gt.set(o*(98+29*i+36*ve(l)),(i%3-1)*43+21*li(l*1.3),-92-32*i+42*li(l))),this.phase>=2&&this.current&&(ye.subVectors(this.current.p,this.pos).normalize(),Pe.lerp(gt.copy(this.pos).addScaledVector(ye,119+i*26).add(Fh.set(o*(141+54*ve(l)),63*li(l+i),36*ve(l))),.75)));let c=Pe.sub(n.p).length(),d=n.repair?151:c>455?172:Math.max(87,r.boost);Pe.multiplyScalar(.98).clampLength(0,d),n.repair||Pe.addScaledVector(this.velocity,ie((440-c)/350)*.57),n.v.lerp(Pe,1-Math.exp(-e*r.accel*.69)),n.p.addScaledVector(n.v,e);let u=n.repair?this.home:this.boss;if(gt.subVectors(u.p,n.p).normalize().lerp(ye.copy(n.v).normalize(),.41).normalize(),n.yaw=Math.atan2(-gt.x,-gt.z),n.pitch=Math.asin(ie(gt.y,-.88,.88)),n.rot.slerp(de.setFromEuler(wi.set(n.pitch,n.yaw,.21*ve(l),"YXZ")),1-Math.exp(-e*1.97)),!n.repair&&t>=n.nextFire){n.nextFire=t+3.8+this.rnd()*2.9;let h=null,f=630**2;for(let m of this.foes)if(m.active){let x=m.p.distanceToSquared(n.p);x<f&&(h=m,f=x)}h&&(this.lance(n.p,h.p,.47,0,!1,i),this.strike(h,1))}}}wingRender(t,e){for(let i=0;i<Ne.length;i++){let n=this.roster[i],r=Ne[i];if(i===this.slot||!n.alive||e.draw(r.model,n.p,n.rot,1,.146,0,0)<0)continue;let a=ie(n.v.length()/102);for(let[o,l,c,d]of r.jets||Sh)gt.set(o,l,c).applyQuaternion(n.rot).add(n.p),ye.set(0,0,d*(.4+2.2*a)).applyQuaternion(n.rot).add(gt),e.fx(gt,ye,d*.86,0,.31,.78,1.41),e.fx(gt,null,d*(2.11+a),1,.59,.93,1.32)}}spare(){let t=[];for(let o=0;o<Ne.length;o++)o!==this.slot&&this.roster[o].alive&&t.push(o);if(!t.length)return-1;let e=t.filter(o=>this.roster[o].barrier>Ne[o].shield*.4),i=t.filter(o=>this.roster[o].barrier>0),n=e.length?e:i.length?i:t,r=n.filter(o=>this.roster[o].p.distanceToSquared(this.pos)>60**2),a=r.length?r:n;return a[Math.floor(Math.random()*a.length)]}swap(){if(this.transferAt||this.solved||this.failed||this.t<Zt)return;if(this.t<this.nextSwitch){this.note("\u63A5\u7BA1\u51C6\u5907\u4E2D",.8);return}let t=this.spare();if(t<0){this.note("\u65E0\u53EF\u7528\u53CB\u8230    /    B \u8FD4\u822A\u8865\u76FE");return}this.switchShip(t)}switchShip(t,e=!1){if(this.t<Zt||this.failed||this.solved||t===this.slot||!this.roster[t]?.alive)return;let i=this.roster[this.slot],n=this.roster[t],r=Ne[t];i.alive=this.alive,i.barrier=this.barrier,i.dashAt=this.lastDash,i.shotAt=this.t+this.cd,i.p.copy(this.pos),i.v.copy(this.velocity),i.rot.copy(this.hero),i.yaw=this.yaw,i.pitch=this.pitch,i.repair=i.barrier<=this.shipSpec.shield*.4,i.nextFire=this.t+1.8,this.originSlot=this.slot,this.swapRange=i.p.distanceTo(n.p),this.oldCam.copy(this.camP),this.oldRot.copy(this.camQ),this.swapDuration=this.swapRange>700?.35:.64,this.pos.copy(n.p),this.velocity.copy(n.v),this.hero.copy(n.rot),this.yaw=n.yaw,this.pitch=n.pitch,this.control.setFromEuler(wi.set(this.pitch,this.yaw,0,"YXZ")),this.speed=this.velocity.dot(gt.copy(Lh).applyQuaternion(this.control)),this.strafe=this.bank=this.roll=this.wantRoll=this.turnX=this.turnY=this.engineLoad=this.slip=0,this.hitsOnHull=[],this.impactAxis.set(0,0,0),this.deflection.set(0,0,0),this.dashGlow=this.ultGlow=-10,this.tookHit=-10,this.hurt=0,this.io.mx=this.io.my=0,this.target=null,this.returning=!1,this.freeUntil=0,this.slot=t,this.shipSpec=r,this.alive=!0,this.dashCooling=this.ultCooling=!1,this.barrier=n.barrier,this.docked=this.pos.distanceToSquared(this.home.p)<349**2,this.skillEnd=this.dashAt=this.ultAt=this.pivotEnd=0,this.lastDash=n.dashAt,this.lastUlt=-15,this.nextSwitch=this.t+2.3,this.energy=ie(1-(n.ready-this.t)/r.cool),this.cd=Math.max(this.swapDuration,n.shotAt-this.t),this.transferAt=0,this.relay=-1,this.jet=this.lateralFX=this.ion=0,this.shift=0,this.kick=.21,this.ripple=.52,this.ray.arc.cancel(),this.switchedAt=this.t,this.lastDamage=this.t,this.hurt=0,this.coverUntil=this.t+(e?2.6:this.swapDuration+.18),this.s.sound("relay",.85),this.note("\u5DF2\u63A5\u7BA1 "+r.name+"\u53F7    /    \u8DE8\u8D8A "+(this.swapRange*.0173).toFixed(1)+" km",2.34)}damage(t,e=!1,i=null,n=!1){if(this.solved||this.failed||!this.alive||this.t<this.coverUntil||this.slot===2&&this.skillEnd>this.t||!n&&this.t-this.tookHit<.42)return;this.tookHit=this.lastDamage=this.t,this.hurt=1,this.ripple=Math.max(this.ripple,.31);let r=this.impactAxis;i?r.subVectors(this.pos,i).normalize():r.set(0,0,1).applyQuaternion(this.control);let a=ie(.48+t/113,.56,1.27)/this.shipSpec.mass;if(this.velocity.addScaledVector(r,a*12.8),this.barrier>0){let o=r.clone().negate().applyQuaternion(de.copy(this.hero).invert()).multiplyScalar(3.1);this.hitsOnHull=[{local:o,radius:-(this.t+1)}]}if(r.applyQuaternion(de.copy(this.control).invert()).multiplyScalar(a),this.kick=Math.max(this.kick,.26*a),this.barrier>0){this.barrier=Math.max(0,this.barrier-t-(e?28:0)),this.s.sound(this.barrier?"hit":"break",this.barrier?.39:.81),this.barrier<=this.shipSpec.shield*.4&&(!this.barrier||this.t-this.lowWarn>4)&&(this.lowWarn=this.t,this.s.sound("alarm",this.barrier?.68:1));return}this.alive=this.roster[this.slot].alive=!1,this.target=null,this.kick=1,this.chain=0,this.ultAt=this.dashAt=this.skillEnd=this.ion=this.jet=0,this.fracture(this.me,this.shipSpec.model,!0),this.destroyedAt=this.t,this.relay=this.spare(),this.relay>=0?this.transferAt=this.t+1.06:this.fail("\u7F16\u961F\u5168\u635F")}fail(t){this.solved||this.failed||(this.ray.reset(),this.ion=0,this.cancelCharge(),this.failed=t,this.failedAt=this.t,this.pilot=!1,this.transferAt=0,this.note(t,3),this.s.sound("hit"))}note(t,e=1.64){this.msg=t,this.msgUntil=this.t+e}jump(){this.t<Zt||this.dashAt||this.t<this.lastDash+this.shipSpec.dash||this.solved||this.failed||!this.alive||(this.dashGlow=-10,this.dashAt=this.t+this.shipSpec.delay,this.s.sound("wind",.73))}changeView(){this.mode=(this.mode+1)%3,this.note(["\u540E\u4E0A\u65B9\u4FEF\u89C6","\u9AD8\u4F4D\u4FEF\u89C6","\u8230\u5C3E\u8FFD\u968F"][this.mode],1.05)}zoomView(t){this.t<Zt||this.inSeat||this.failed||this.solved||!this.alive||(this.zoomTarget=ie(this.zoomTarget+ie(t*48e-5,-.05,.05),.86,1.32))}fireUltimate(){this.t<Zt||this.energy<.999||this.ultAt||this.failed||this.solved||!this.alive||(this.ultGlow=-10,this.ultAt=this.t+this.shipSpec.wind,this.s.sound("charged",.81))}cancelCharge(){this.dashAt=this.ultAt=0}chargeFraction(t){let e=t?this.ultAt:this.dashAt;return e?ie(1-(e-this.t)/(t?this.shipSpec.wind:this.shipSpec.delay)):0}releaseCharge(t){if(this.solved||this.failed||!this.alive||!(t?this.ultAt:this.dashAt))return;let e=this.chargeFraction(t);if(t){this.ultAt=0,this.skillPower=.46+.54*e,this.unleash();return}this.jumpPower=.44+.56*e,this.dashAt=0,this.lastDash=this.t,this.dashCooling=!0,this.shift=1,this.ripple=this.jumpPower,this.kick=.48*this.jumpPower;let i=+!!this.io.keys.KeyD-+!!this.io.keys.KeyA;this.jumpDir.set(i*1.72,0,-1).normalize().applyQuaternion(this.control),this.s.sound("jump",.45+.55*this.jumpPower,i*.31)}unleash(){let t=this.shipSpec,e=this.castShot(),i=this.skillPower;this.energy=0,this.ultCooling=!0,this.lastUlt=this.t,this.kick=.62*i,this.ripple=.92*i,this.roster[this.slot].ready=this.t+t.cool,this.skillEnd=this.t+t.duration*i,this.s.sound(["ultimate","overdrive","wall","mend"][this.slot],.62+.25*i),this.slot===1&&this.note("\u8D64\u7FBD\u8D85\u9891    /    \u5C04\u901F\u52A0\u500D \xB7 \u63A8\u529B\u63D0\u5347"),this.slot===2&&(this.barrier=Math.min(t.shield,this.barrier+t.shield*i),this.note("\u7384\u7532\u58C1\u5792    /    \u4FEE\u590D\u62A4\u76FE \xB7 \u514D\u75AB\u4F24\u5BB3")),this.slot===3&&(this.jamUntil=this.t+3*i,this.note("\u661F\u9716\u4FEE\u590D    /    \u8865\u5145\u62A4\u76FE \xB7 \u5E72\u6270\u654C\u673A"));let n=[5,2,2,2][this.slot];for(let r=0;r<n;r++)this.packets.push({shot:e,slot:this.slot,side:r%2?1:-1,start:this.t+r*.127,origin:Xt(),pos:Xt(),prev:Xt(),life:0,power:i*(this.slot===0?1.55:1),color:t.light})}abilities(t){let e=this.shipSpec;this.dashCooling&&t>=this.lastDash+e.dash&&(this.dashGlow=t,this.dashCooling=!1,this.s.sound("ready",.74)),this.dashCooling=t<this.lastDash+e.dash,this.ultCooling&&this.energy>=.999&&(this.ultGlow=t,this.s.sound("armed",.82)),this.ultCooling=this.energy<.999;for(let i=this.packets.length-1;i>=0;i--){let n=this.packets[i],r=n.shot;if(this.solved||this.failed){this.packets.splice(i,1);continue}if(t<n.start)continue;let a=n.slot===this.slot?this.me:this.roster[n.slot];if(!n.life){if(n.slot===this.slot?!this.alive:!a.alive){this.packets.splice(i,1);continue}n.origin.fromArray(Ne[n.slot].ports[n.side>0?1:0]).applyQuaternion(a.rot).add(a.p),n.life=ie(r.point.distanceTo(n.origin)/2470,.16,.52),n.pos.copy(n.origin),n.arc=Xt(n.side*21,13,0).applyQuaternion(a.rot)}let o=ie((t-n.start)/n.life);if(n.prev.copy(n.pos),n.pos.lerpVectors(n.origin,r.point,o),n.pos.addScaledVector(n.arc,ve(Ds*o)),o>=1){this.packets.splice(i,1);let l=r.object;if(l&&l.active!==!1&&l.serial===r.serial){let c=this.r.trace?.(l.hull,l.p,l.rot,l.scale,r.origin,r.point,!0);if(c&&(c.multiplyScalar(l.scale).applyQuaternion(l.rot).add(l.p),c.distanceToSquared(r.point)<=(l.hit||42)**2)){this.resolveHit(l,c,n.power,!0);continue}}this.boom(r.point,6.9,.41,.53)}}}boom(t,e=7,i=1.36,n=1,r=null){let a=this.ex[this.xp++%this.ex.length];return a.p.copy(t),a.v.copy(r||Dh),a.r=e,a.life=i,a.born=this.t,a.seed=this.rnd(),a.power=n,a}lance(t,e,i=1,n=0,r=!1,a=this.slot,o=-1){let l=this.beams[this.bp++%this.beams.length];l.start.copy(t),l.end.copy(e),l.born=this.t+n,l.intensity=i,l.miss=r,l.slot=a,l.port=o,l.seed=this.shots*.795+this.bp*.334}fracture(t,e,i=!1){let n=this.wrecks[this.wid++%this.wrecks.length],r=this.rnd;n.p.copy(t.p),n.v.copy(t.v||Dh).multiplyScalar(i?.28:.75),n.rot.copy(t.rot),n.hull=e,n.born=this.t,n.scale=t.scale||1,n.player=i,n.friendly=i||!t.alien,n.style=i?2:(this.wid+Math.floor(r()*3)+this.slot)%4,n.life=i?3.15:7.7+r()*4.2,n.tilt=r()*.44+.016,n.spin=Xt(.43+r(),r()-.5,r()-.5);let a=t.wounds?.at(-1);n.axis=a?a.local.clone().normalize():Xt(1,.41,.12),n.axis.x+=n.axis.x<0?-.86:.86,n.axis.normalize(),n.wounds=t.wounds||[];let o=n.scale;this.boom(t.p,[6.14,5.42,8.16,4.86][n.style]*o,1.72+r()*.86,1.29,n.v);for(let l=0;l<4;l++){let c=l*([.24,.125,.068,.17][n.style]+.091*r());gt.set(n.style===1?l*3-4.5:r()*7-3.5,r()*3-1.5,n.style===0?l*4-6:(r()-.5)*13).multiplyScalar(o).applyQuaternion(t.rot).add(t.p).addScaledVector(n.v,c*.65),this.boom(gt,o*(2.19+r()*4.3),1.45+r()*1.2,1.18,n.v).born+=c}(i||t.p.distanceToSquared(this.pos)<1100**2)&&this.s.sound(i?"rend":"boom",i?.96:.7,ie((t.p.x-this.pos.x)/560,-.8,.8))}finishBattle(){if(!(this.solved||this.failed)){this.fracture(this.reactor,"reactor"),this.endCam=this.camP.clone(),this.endRot=this.camQ.clone(),this.ray.reset(),this.ion=0,this.cancelCharge(),this.solved=!0,this.solvedAt=this.t,this.kick=1,this.pilot=!1,this.ripple=1,this.s.sound("ultimate"),this.current=this.route=this.target=null,this.boss.active=this.body.active=this.reactor.active=!1,this.nextPulse=1/0,this.lastPulse=-100;for(let t=0;t<24;t++){let e=t*2.4;gt.set(li(e)*t*22,ve(e)*t*22,this.rnd()*130).applyQuaternion(mi).add(this.boss.p),this.boom(gt,105+this.rnd()*151,3.63,1.53).born+=t*.167}}}closestNode(t){let e=null,i=1/0;for(let n of this.nodes)if(n.active){let r=t.distanceToSquared(n.p);r<i&&(e=n,i=r)}return e}capitalHit(t,e,i,n=null){if(!(this.solved||this.failed)){if(t===this.home)this.home.hp=Math.max(0,this.home.hp-e),this.homeHit=this.t,i&&(this.home.wounds=[{local:i.clone().sub(t.p).applyQuaternion(de.copy(t.rot).invert()).multiplyScalar(1/t.scale),radius:-(this.t+1)}]),this.home.hp<=0&&(this.fracture(t,t.hull),t.active=!1,this.fail("\u6606\u4ED1\u53F7\u5931\u5B88"));else if(this.bossOpen)this.damageBody(e*.71,!1);else{let r=n||this.closestNode(i||this.pos);if(!r?.active)return;if(r.hp=Math.max(n?0:Math.min(1,r.hp),r.hp-e),this.boss.hp=this.nodes.reduce((a,o)=>a+o.hp,0),!r.hp){r.active=!1,this.brokenNodes++,this.boom(r.p,68,2.18,1.19),this.s.sound("break",.7),this.target===r&&(this.target=null);let a=this.closestNode(this.pos);a?(this.focusId=a.id,this.current=this.route=a,this.note("\u8282\u70B9 0"+(r.id+1)+" \u5DF2\u51FB\u7834    /    \u5269\u4F59 "+(Pr-this.brokenNodes)+" \u5904",1.4)):this.changePhase(3)}}i&&(t===this.boss&&!this.bossOpen?this.field.ripple(i,this.t):this.boom(i,t===this.home?8:23,.61,.67))}}damageBody(t,e){let i=this.body;if(i.hp=Math.max(e?0:1,i.hp-t),!i.hp){this.finishBattle();return}!this.reactor.active&&i.hp<=this.reactor.max+1e-7&&(this.exposedAt=this.t,this.reactor.active=!0,this.current=this.route=this.reactor,this.ripple=.66,this.s.sound("break",.84),this.boom(this.reactor.p,58,1.41,1.12),this.note("\u53CD\u5E94\u5806\u66B4\u9732    /    \u5F31\u70B9\u4F24\u5BB3 \xD7"+zf,2.8))}hullHit(t,e,i,n=!1){if(!this.bossOpen||!t||this.solved||this.failed)return;let r=t===this.reactor&&t.active,a=i*Le(2.35,1.28,ie((e.distanceTo(this.pos)-485)/665))*(r?zf:1),o=e.clone().sub(t.p).applyQuaternion(de.copy(t.rot).invert()).multiplyScalar(1/t.scale),l=(n?32:19)*(.84+.32*this.rnd());return t.wounds??=[],t.wounds.push({local:o,radius:l/t.scale,at:this.t}),t.wounds.length>5&&t.wounds.shift(),this.boom(e,l*1.62,.61,r?1.48:1),this.s.sound("impact",r?.99:n?.87:.62),this.hitmark=.18,this.heat=.23,this.hits++,this.hitTime=this.t,this.hitValue=a,this.hitCapital=!0,this.hitWeak=r,this.damageBody(a,!0),e}impact(t,e,i){let n=t.scale||1,r=this.rnd,a=i.clone().sub(t.p).applyQuaternion(de.copy(t.rot).invert()).multiplyScalar(1/n),o=.7*(e?1.55:1)*(.77+r()*.44),l=i;if(t.hp>0)return t.wounds=[{local:a,radius:-(this.t+1),at:this.t}],this.s.sound("shield",.39),l;t.wounds?.[0]?.radius<0&&(t.wounds=[]),t.wounds??=[],t.wounds.push({local:a,radius:o,at:this.t}),t.wounds.length>5&&t.wounds.shift();let c=n*o;return this.boom(l,c*1.7,.41+r()*.31,.97),this.s.sound("impact",e?.92:.67,ie((l.x-this.pos.x)/760,-.55,.55)),l}strike(t,e,i=!1,n=!1,r=null){if(!t?.active||this.solved||this.failed)return;let a=t.kind==="alien"||t.kind==="support";if(i&&(this.hitWeak=!1),t===this.body||t===this.reactor)return i?r?this.hullHit(t,r,e,n):null:(this.damageBody(e,!1),t.p);if(!a&&t.kind!=="node")return;let o=t.p;if(i?(t.kind==="node"?(o=r,this.field.ripple(o,this.t),this.s.sound("shield",n?.81:.56)):o=this.impact(t,n,r),this.hitmark=.18,this.heat=.23,this.hits++,a||(e*=Le(2.35,1.28,ie((t.p.distanceTo(this.pos)-485)/665))),this.hitTime=this.t,this.hitValue=e,this.hitCapital=!a):!a&&t.p.distanceToSquared(this.pos)<980**2&&this.boom(t.p,t.scale*1.9,.64,.7,t.v),t.fxAt=this.t,!a)return this.capitalHit(this.boss,e,null,t),o;if(t.hp>0){if(!i&&t.scale>1){let l=gt.subVectors(t.alien?this.home.p:this.boss.p,t.p).normalize().applyQuaternion(de.copy(t.rot).invert()).multiplyScalar(2);t.wounds=[{local:l.clone(),radius:-(this.t+1),at:this.t}]}return t.hp=Math.max(0,t.hp-e),!t.hp&&i&&this.s.sound("break",.48),o}return t.active=!1,t.ready=this.t-Zt+(t.alien?[17,14,11,9][this.phase]:13)+this.rnd()*3,i&&(this.score++,this.lastKill+3.8<this.t?this.chain=1:this.chain++,this.lastKill=this.t,this.best=Math.max(this.chain,this.best),this.hitmark=.24,this.kick=.38),this.fracture(t,t.hull),this.target===t&&(this.target=null),o}inRange(t){return t?.active?t.p.distanceToSquared(this.pos)<=(t.kind==="alien"?1510:1150)**2:!1}canHit(t){return t?.active&&(t.kind==="alien"||t.kind==="node"&&!this.bossOpen||this.bossOpen&&(t===this.reactor||t===this.body))&&this.inRange(t)}priority(){if(this.returning)return this.home;if(this.bossOpen)return this.current;if(this.phase>=2)return this.current;let t=null,e=1220**2;for(let i of this.foes)if(i.active){let n=i.p.distanceToSquared(this.pos);n<e&&(e=n,t=i)}return t||this.current}underReticle(){let t=Pe.set(0,this.bore,-1).normalize().applyQuaternion(this.camQ),e=null,i=1/0;for(let n of this.actors){if(n===this.body||!this.canHit(n))continue;gt.subVectors(n.p,this.camP);let r=gt.dot(t);r<=0||r>=i||gt.lengthSq()-r*r>n.hit*n.hit||(e=n,i=r)}return e}castShot(){let t=this.camP.clone(),e=Pe.set(0,this.bore,-1).normalize().applyQuaternion(this.camQ),i=t.distanceTo(this.pos),n=null,r=null,a=1510+i;if(this.phase>=2&&this.boss.p.distanceToSquared(this.pos)<=3800**2){let o=this.field.intersect(t,oe.copy(t).addScaledVector(e,1150+i));o&&o.distanceToSquared(this.pos)<=1150**2&&(r=o.clone(),n=this.field.hitPart,a=t.distanceTo(r))}oe.copy(t).addScaledVector(e,1510+i);for(let o of this.foes){if(!this.inRange(o)||this.t<o.depart)continue;let l=gt.subVectors(o.p,t),c=l.dot(e),d=o.scale*16;if(c<=0||c>a+d||l.lengthSq()-c*c>d*d)continue;let u=this.r.trace?.(o.hull,o.p,o.rot,o.scale,t,oe,!0);if(!u)continue;let h=u.multiplyScalar(o.scale).applyQuaternion(o.rot).add(o.p),f=t.distanceTo(h);f<a&&(a=f,r=h,n=o)}return r||(r=t.clone().addScaledVector(e,1150+i)),{origin:t,point:r,object:n,serial:n?.serial}}resolveHit(t,e,i,n=!1){if(t.kind==="alien"||t.kind==="node")return this.strike(t,i,!0,n,e);if(this.bossOpen)return this.hullHit(t,e,i,n);let r=this.boss.hp;return this.s.sound("shield",n?.59:.51),this.capitalHit(this.boss,i*.24,e),this.hitValue=r-this.boss.hp,this.hitmark=.13,this.hitTime=this.t,this.hitCapital=!0,this.t-this.hullHint>5&&!this.bossOpen&&(this.note("\u7784\u51C6\u91D1\u8272\u8282\u70B9    /    \u51FB\u7A7F\u62A4\u76FE",1.47),this.hullHint=this.t),e}fire(){let t=this.shipSpec,e=this.slot===1&&this.skillEnd>this.t;this.shots++,this.cd=t.cadence*(e?.55:1),this.recoil=this.slot===2?1.36:this.slot===1?.56:1,this.kick=.27*this.recoil,this.s.sound(t.voice,e?.49:.78,this.shots%2?-.16:.16);let{object:i,point:n}=this.castShot();i&&this.resolveHit(i,n,t.power);let r=this.slot===1?this.shots%2:-1;for(let a=0;a<2;a++)r>=0&&r!==a||(this.port(gt,a),this.lance(gt,n,this.slot===2?1.52:e?.77:1,0,!i,this.slot,a))}port(t,e){let[i,n,r]=this.shipSpec.ports[e];return this.inSeat?t.set(i*.8,-.69,Math.min(-6,r)).applyQuaternion(this.control).add(this.pos):t.set(i,n,r).applyQuaternion(this.hero).add(this.pos)}contact(t,e,i=1){let n=gt.subVectors(this.pos,t),r=n.length(),a=e+4.4;if(r<a){r<.001?n.set(0,1,0):n.divideScalar(r),this.pos.addScaledVector(n,a-r+.001);let o=n.dot(this.velocity);o<0&&this.velocity.addScaledVector(n,-o*1.23),this.t-this.lastCollide>.68&&(this.lastCollide=this.t,this.damage(74,!1,t),this.speed*=i,this.shift=0,this.kick=.89,this.ripple=.67,this.contacted++,this.s.sound("hit",.78),this.boom(ye.copy(n).multiplyScalar(e).add(t),4.3,.62,.71),this.note("\u504F\u8F6C\u62A4\u76FE\u5DF2\u63A5\u89E6",.72))}}contacts(){for(let t=0;t<this.roster.length;t++)t!==this.slot&&this.roster[t].alive&&this.contact(this.roster[t].p,8,.61);this.home.active&&this.pos.distanceToSquared(this.home.p)<260**2&&this.r.closest&&this.r.closest(this.home,this.pos,10,this.field.tmp)<9&&this.contact(this.field.tmp,4.6,.32);for(let t of this.fleet.ships){if(!t.active||t.p.distanceToSquared(this.pos)>(t.scale*15+6)**2)continue;let e=gt.subVectors(this.pos,t.p).applyQuaternion(de.copy(t.rot).invert()),i=ie(e.z,-7*t.scale,5*t.scale);this.contact(Pe.set(0,0,i).applyQuaternion(t.rot).add(t.p),t.scale*(t.hull==="carrier"?3.41:2.43),.51)}if(this.contact(Nn,15,.24),this.pos.distanceToSquared(Nn)<3900){let t=gt.subVectors(this.pos,Nn).applyQuaternion(de.copy(Rr).invert()),e=Math.round(Math.atan2(t.y,t.x)*8/De)*De/8,i=ie(Math.hypot(t.x,t.y),13,48);this.contact(Pe.set(li(e)*i,ve(e)*i,0).applyQuaternion(Rr).add(Nn),4,.3)}if(this.boss.active&&(this.nearHull=this.field.distance(this.pos))<10&&this.contact(this.field.nearest,5.6,.29),this.pos.length()>8190){this.pos.setLength(8188);let t=gt.copy(this.pos).normalize();this.velocity.addScaledVector(t,-Math.max(0,t.dot(this.velocity)*1.6)),this.speed=-9,this.shift=0,this.note("\u63A5\u8FD1\u8F68\u9053\u8FB9\u754C  \xB7  \u8BF7\u8F6C\u5411\u6218\u573A",1.23)}}updateActors(t,e){let i=t-Zt;if(this.hurt*=Math.exp(-e*3.6),this.failed||this.solved){this.ended=this.failed?t>this.failedAt+3:t>this.solvedAt+8.5;return}this.transferAt&&t>=this.transferAt&&this.switchShip(this.relay,!0),this.boss.p.copy(Ma).multiplyScalar(pf),this.boss.p.x+=92*ve(i*.024),this.boss.p.y+=56*ve(i*.037),this.boss.p.z+=63*(1-li(i*.023)),mi.setFromEuler(wi.set(.141,-.439,.065,"YXZ")),this.field.center(this.boss.p,mi);for(let o of this.nodes){let l=o.id*De/Pr;o.p.set(li(l)*748,ve(l)*748,Ih).applyQuaternion(this.field.crown.rot).add(this.boss.p),o.rot.setFromAxisAngle(Cr,t*.114+l).premultiply(this.field.crown.rot)}this.body.p.set(0,0,559).applyQuaternion(mi).add(this.boss.p),this.reactor.p.set(0,0,569+(this.reactor.active?109*ne(0,.92,t-this.exposedAt):0)).applyQuaternion(mi).add(this.boss.p),this.reactor.rot.copy(mi).multiply(de.setFromAxisAngle(Cr,t*.07));let n=this.home;this.docked=this.pos.distanceToSquared(n.p)<349**2,this.phase===0&&(i>=24||!this.returning&&this.pos.length()>1210)&&this.changePhase(1),this.phase<2&&(this.pos.distanceTo(this.boss.p)<1940||this.nodes.some(o=>this.inRange(o)))&&this.changePhase(2),this.bossOpen?this.current=this.reactor.active?this.reactor:this.body:(this.current=this.nodes[this.focusId],(!this.current.active||this.phase>=2&&!this.inRange(this.current))&&(this.current=this.closestNode(this.pos),this.focusId=this.current.id));let r=this.shipSpec,a=this.slot===3&&this.skillEnd>t;if(this.alive){let o=this.docked?109:a?64:this.barrier>0&&this.ion<.025&&t-this.lastDamage>6?r.regen:0;this.barrier=Math.min(r.shield,this.barrier+e*o),this.docked&&this.returning&&this.barrier>=r.shield&&(this.returning=!1,this.pilot=!0,this.note("\u8865\u7ED9\u5B8C\u6210    /    \u6062\u590D\u7A81\u8FDB",1.6))}this.updateWing(t,e),this.fleet.step(this,e,i),this.route=this.priority(),this.ray.step(this,t,mi),this.exchange.update(t,this)}steer(t,e){let i=this.io,n=i.keys,r=(I,F)=>+!!n[I]-+!!n[F],a=this.shipSpec,o=this.slot===1&&this.skillEnd>e,l=o?1.32:1,c=r("KeyD","KeyA"),d=this.pivotEnd>e;if((c||n.KeyW||n.KeyS||n.KeyC||n.KeyX||n.ShiftLeft||n.ShiftRight)&&(this.pilot=this.returning=!1),d){let I=ne(0,1,1-(this.pivotEnd-e)/this.pivotFor);this.yaw=this.pivotYaw+Ds*this.pivotSide*I,this.pitch=this.pivotPitch*(1-2*I),this.velocity.multiplyScalar(Math.exp(-t*1.85))}else{this.pivotEnd&&(this.yaw=this.pivotYaw+Ds*this.pivotSide,this.pitch=-this.pivotPitch,this.pivotEnd=0);let I=1-Math.exp(-t*a.turn*.91),F=ie(Math.abs(i.mx)/(Math.max(.004,t)*3300));this.turnX+=i.mx*.00192*(1+.42*F),this.turnY+=i.my*.00196,this.yaw-=this.turnX*I,this.pitch=ie(this.pitch-this.turnY*I,-1.49,1.49),this.turnX*=1-I,this.turnY*=1-I,Math.abs(i.mx)+Math.abs(i.my)>1&&(this.freeUntil=e+1.17);let A=this.pilot&&this.returning&&e>=this.freeUntil&&!i.left&&!i.tapped&&!this.ultAt?this.home:null;if(A){let w=gt.subVectors(A.p,this.pos),U=Math.atan2(-w.x,-w.z)-this.yaw,W=1-Math.exp(-t*(3.28+a.turn*.31));this.yaw+=Math.atan2(ve(U),li(U))*W,this.pitch=Le(this.pitch,ie(Math.atan2(w.y-(this.cockpit?2.6:8),Math.hypot(w.x,w.z))+(this.cockpit?0:.08),-1.42,1.42),W)}}i.mx=i.my=0,e<Zt&&(this.yaw=ie(this.yaw,-.118,.118),this.pitch=ie(this.pitch,-.08,.08)),this.control.setFromEuler(wi.set(this.pitch,this.yaw,0,"YXZ"));let u=this.strafe,h=c?(c*u<0?1.62:2.24)*a.accel:1/a.drift;this.strafe=Le(u,c,1-Math.exp(-t*h)),!c&&Fn(this.strafe)<.001&&(this.strafe=0);let f=ie((li(this.yaw)*this.velocity.x-ve(this.yaw)*this.velocity.z)/a.side,-1.15,1.15);this.slip=Le(this.slip,f,1-Math.exp(-t*7.3));let m=r("KeyW","KeyS"),x=n.ShiftLeft||n.ShiftRight,g=(x&&(!c||m>0)?a.boost:m*a.speed*(m>0?1:.48))*l,p=this.pilot&&e>=Zt;if(p){if(this.returning)Pe.copy(this.home.p).add(gt.set(119,76,88)).sub(this.pos).multiplyScalar(.89).clampLength(0,236);else if(!this.phase)Pe.set(12,1,-26);else{let I=this.current;Pe.set(0,0,this.phase===3?1264:Ih+509).applyQuaternion(mi).add(this.boss.p),this.phase!==3&&Pe.addScaledVector(ye.subVectors(I.p,this.boss.p).addScaledVector(Fh.copy(Cr).applyQuaternion(mi),-Ih),.84),Pe.sub(this.pos).multiplyScalar(.87).clampLength(0,Math.min(this.phase===1?53:97,a.boost*.76*l))}g=Pe.length(),g>3&&(m=1)}e<Zt+.08&&(this.speed=17),this.dashAt&&(g*=.57);let E=m<0?a.accel*1.58:g?a.accel*.88:a.coast*.79;this.speed=Le(this.speed,g,1-Math.exp(-t*E)),this.roll=Le(this.roll,this.wantRoll,1-Math.exp(-t*a.turn*.54)),this.bank=Le(this.bank,d?.46*this.pivotSide:-a.bank*ie(.48*c+.38*this.strafe+.14*this.slip+this.turnX*1.59,-1.1,1.1),1-Math.exp(-t*a.turn*.39)),this.lift=Le(this.lift,[.435,.85,.055][this.mode],1-Math.exp(-t*5)),this.dist=Le(this.dist,[1,1.226,.947][this.mode],1-Math.exp(-t*5)),this.zoom=Le(this.zoom,this.zoomTarget,1-Math.exp(-t*11)),this.shift=Math.max(0,1-(e-this.lastDash)/.54);let T=this.jumpPower*(276+a.boost*1.89)*ne(0,.62,this.shift),M=x&&c&&!d,R=M?c:0;R&&e-this.jetSound>.53&&R*this.jet<.15&&(this.s.sound("vector",.53,-c*.71),this.jetSound=e),this.jet=Le(this.jet,R,1-Math.exp(-t*(R?17:9))),this.lateralFX=Fn(this.jet)*ie(Fn(f)*.67);let C=this.dashAt?.23:x?c&&!m?.68:1.63:m>0?.43+ie(1-this.speed/54)*.36:0;if(this.engineLoad=Le(this.engineLoad,C,1-Math.exp(-t*(C>this.engineLoad?11.1:6.2))),this.drive=this.engineLoad+this.shift*1.25+(e<Zt?.24:.27*(1-ne(Zt,Zt+1.26,e))),gt.set((this.strafe+1.93*this.jet)*a.side,r("KeyX","KeyC")*a.side*.76,-this.speed).applyQuaternion(this.control),p&&gt.copy(Pe).multiplyScalar(this.dashAt?.53:1),T&&gt.addScaledVector(this.jumpDir,T),this.velocity.lerp(gt,1-Math.exp(-t*(this.shift>0?21:e-this.lastDash<.89?8.5:M?a.accel*2.8:a.accel*1.54))),e>=Zt){let I=Math.ceil(Math.max(.01,this.velocity.length()*t)/3);for(let F=0;F<I&&this.alive;F++)this.pos.addScaledVector(this.velocity,t/I),this.contacts()}}get interference(){return Math.max(this.ion,this.ray.arc.shock)}step(t,e){let i=this.t;this.t=t;let n=this.io;t<Zt&&(n.tapped=!1);for(let a of mv)i<a[0]&&t>=a[0]&&e>0&&t-i<.28&&this.s.sound(a[1],a[2],a[3]);this.recoil*=Math.exp(-e*10.4),this.kick*=Math.exp(-e*8.7),this.heat*=Math.exp(-e*7.3),this.hitmark=Math.max(0,this.hitmark-e),this.ripple=Math.max(0,this.ripple-e*1.95),this.cd=Math.max(0,this.cd-e),this.energy=ie(1-(this.roster[this.slot].ready-t)/this.shipSpec.cool),t>=Zt&&(this.updateActors(t,e),!this.failed&&!this.solved&&this.abilities(t));let r=!this.solved&&!this.failed&&!this.transferAt;if(t>=ns&&r){if(this.steer(e,t),this.ray.locked&&this.ray.until>0&&this.ray.measure(this.pos),t>=Zt&&this.alive){let a=this.nearHull<jn?.028+.972*ne(0,1,(jn-this.nearHull)/(jn-16)):0;a>.02&&t-this.staticAt>(this.ion<=.02?.55:2.25-a*1.15)&&(this.staticAt=t,this.s.sound("static",.32+.4*a)),this.ion=a,a>0&&t>=this.coverUntil&&!(this.slot===2&&this.skillEnd>t)&&(this.lastDamage=t,this.barrier=Math.max(0,this.barrier-(9+55*a)*e),!this.barrier&&t-this.lowWarn>3&&(this.lowWarn=t,this.s.sound("alarm",.68)))}}else n.tapped=!1,n.mx=n.my=0,this.drive=.012+.135*ne(12.72,14.81,t);if(this.camera(t),t>=Zt&&r&&!this.transferAt&&!this.failed&&(this.target=this.underReticle(),(n.left||n.tapped)&&!this.cd&&!this.ultAt&&this.fire(),n.tapped=!1),t>=Zt){let a=this.pos.distanceTo(this.boss.p),o=this.solved?1:this.phase===0?ie((t-Zt)/24):this.phase===1?ie((5600-a)/3660):this.phase===2?1-this.boss.hp/this.boss.max:1-this.body.hp/this.body.max;o>this.progressTo&&(this.progressAt=t,this.progressTo=o),this.progress=Le(this.progress,this.progressTo,1-Math.exp(-e*5.1))}e>0&&this.s.hum(t<12.42?.06+.04*ve(t):t<ns?ne(12.42,15.32,t)*.72:this.drive,this.fold+this.shift,this.shipSpec.tone)}camera(t){let e=this.camP,i=this.camQ,n=t-Zt,r=0,a=this.r.cam.aspect,o=53;this.inSeat=!!(this.cockpit&&n>=0&&this.alive&&!this.solved&&!this.failed),this.bore=this.inSeat?0:.052;let l=(d,u,h,f,m,x,g,p,E,T,M,R=0)=>{let C=ie((t-d)/(u-d));e.set(Le(h,x,C),Le(f,g,C),Le(m,p,C)),gt.set(E,T,M).sub(e),i.setFromUnitVectors(Lh,gt.normalize()).multiply(de.setFromAxisAngle(Cr,R))};this.sun.set(-.8,.301,-.61).normalize(),this.earth.set(-.192,-.95,-.376);let c=t>=12.42&&t<Zt;if(t<2.74)l(0,2.74,-5.2,-.37,6.35,1.14,1.19,8.9,1.42,-1.53,-10,-.116+.019*t),this.sun.set(.64,.107,-1).normalize(),this.earth.set(.13,-.969,-.346),o=61;else if(t<4.68){let d=t-2.74;l(2.74,4.68,.26,1.45,1.72,.06,1.7,3.1,.14,1.52,-11,.035),i.multiply(de.setFromAxisAngle(fv,.122*ne(3.06,4.68,t))),this.sun.set(-.73+.02*d,.29,-1).normalize(),this.earth.set(.02,-.92,-.39),o=58}else if(t<6.61)l(4.68,6.61,-3.3,2.3,5,-.6,2.1,12,6,3,-36,-.16),this.sun.set(-.63,.21,-1).normalize(),this.earth.set(-.22,-.92,-.363),o=63;else if(t<8.55)l(6.61,8.55,153,3,-150,98,18,-94,187,49,-388,.099),this.sun.set(-.73,.12,-.6).normalize(),this.earth.set(.23,-1,-.223),o=43+ne(6.61,8.55,t)*11;else if(t<10.48)l(8.55,10.48,-3.9,-.4,16,3.35,1.6,31,-1,3.52,-160,.01),this.earth.set(-.136,-.974,-.411),this.sun.set(-.87,.24,-1).normalize(),o=55;else if(t<12.42){let d=t-10.48;l(10.48,12.42,-36,6,-45,-66,9,-75,-86,2,-165,-.036+d*.092),o=57+5*d,r=2.1*ne(10.53,10.68,t)*(1-ne(10.8,11.77,t))+.38,this.earth.set(-.03,-.952,-.409)}else{let d=ne(13.58,15.29,t),u=1-d,h=ne(15.71,16.46,t),f=ne(17.06,19.96,t),m=h*(1-f),x=ie((1-this.zoom)/.14),g=t-this.tookHit,p=this.impactAxis,E=this.deflection,T=g<1.25?Math.exp(-g*4.65)*ve(g*21):0;E.set((.052*p.z+.047*p.y)*T,.026*p.x*T,(-.116*p.x+.034*p.z)*T);let M=Le(.317-.194*h,.222-.038*x,f)*d+.006*ve(t*1.52)+this.recoil*.022,R=-.044*this.strafe-.015*this.slip;this.hero.copy(this.control).multiply(de.setFromEuler(wi.set(M+E.x,R+E.y,this.bank+this.roll+E.z,"YXZ"))),this.muzzle.set(this.slot===2?this.shots%2?3.68:-3.68:0,.013,-this.shipSpec.nose).applyQuaternion(this.hero).add(this.pos);let C=ie((this.lift-.435)/.415),I=ie((.435-this.lift)/.38),F=u*(1.076-.392*(t-12.42)),A=.335+.303*C-.257*I-x*(.035+.013*C-.023*I),w=Le(Le(.409+(this.lift-.435)*.772-.128*h,.402-.044*(t-13.44),u),A,f),U=Math.max(1,1.46/a),W=Le(37.98-14.76*h,uv[this.slot]*this.zoom,f),J=Le(W*U*this.dist*(1+this.shift*.055),21.34+.81*(t-13.46),u);this.io.mobile&&a<.7&&(J*=1+ie((.7-a)/.25)*(.065+.21*m+.19*u)),e.set(ve(F)*li(w)*J-this.slip*1.62-this.strafe*.94+E.y*7.4,ve(w)*J+.102*ve(t*.92)+E.x*3.3,li(F)*li(w)*J+this.recoil*.86+1.64*u);let K=.151+.281*C-.278*I-x*(.018+.004*C-.015*I),rt=Le(Le(.175+(this.lift-.435)*.724-.059*h,w+.058,u),K,f);i.setFromEuler(wi.set(-rt,F+.019*this.strafe,this.bank*.106+E.z*.145-.137*u+.005*ne(15.6,16.3,t)*(1-ne(17.3,19.02,t)),"YXZ")).premultiply(this.control),e.applyQuaternion(this.control).add(this.pos),o=Le(54.5,36.6,u)+Fn(this.speed)*.067+this.shift*15-(this.dashAt?4.8*ie(1-(this.dashAt-t)/this.shipSpec.delay):0)+ne(15.31,15.94,t)*9.7*(1-ne(16.24,16.99,t)),this.inSeat&&(e.set(0,2.6+.03*ve(t*1.8),-2.6+this.recoil*.18).applyQuaternion(this.control).add(this.pos),i.copy(this.control).multiply(de.setFromAxisAngle(Cr,this.bank*.63+this.roll+E.z*.39)),i.multiply(de.setFromEuler(wi.set(E.x*.182,E.y*.21,0))),o=60+ie(Fn(this.speed)/100)*4.4+this.shift*13-(this.dashAt?3.2*ie(1-(this.dashAt-t)/this.shipSpec.delay):0),this.muzzle.set(this.slot===2?this.shots%2?3.68:-3.68:this.shots%2?1.9:-1.9,-1.2,-this.shipSpec.nose).applyQuaternion(this.control).add(this.pos)),c?this.sun.set(-.748,.419,-.677).normalize():(this.sun.set(-.712,.349,-.89).normalize(),this.earth.set(-.129,-.95,-.358)),n>=0&&n<.81&&(r=(1-n/.81)*1.15)}if(this.solved){let d=t-this.solvedAt,u=ne(0,2.38,d);gt.subVectors(this.boss.p,this.pos).normalize(),ye.copy(gt).cross(dv).normalize(),e.copy(this.endCam).addScaledVector(gt,-u*(210+d*71)).addScaledVector(ye,(51+d*21)*u),e.y+=u*(46+d*10),Pe.subVectors(this.boss.p,e).normalize(),de.setFromUnitVectors(Lh,Pe),i.copy(this.endRot).slerp(de,u),o=Le(o,69+1.13*d,u)}if(!this.solved&&t>=this.switchedAt&&t<this.switchedAt+this.swapDuration){let d=ne(0,this.swapDuration,t-this.switchedAt),u=ve(Ds*d);this.swapRange<700?(e.lerp(this.oldCam,1-d),e.y+=u*Math.min(91,14+this.swapRange*.25),i.slerp(this.oldRot,1-d)):d<.5&&(e.copy(this.oldCam),i.copy(this.oldRot)),o+=u*19}a<1.57&&(o=Math.min(102,2*Math.atan(Math.tan(o*Ds/360)*1.57/a)*180/Ds)),r+=this.kick,r&&i.multiply(de.setFromEuler(wi.set(ve(t*93.6)*r*.004,li(t*121.1)*r*.0044,ve(t*112.4)*r*.0062))),this.fov=o,this.back=c,this.fold=c?ne(15.31,16.32,t):0,this.aperture=c?ne(13.89,15.29,t):0,this.bars=.128*(1-ne(12.23,13.33,t))}start(){let t=this.t,e=t-Zt,i=.36*Math.exp(-Math.abs(t-10.64)*16)+.19*Math.exp(-Fn(t-11.71)*15);t>=15.95&&(i+=e<0?kf(ne(-.31,.01,e),3)*1.72:1.55*Math.exp(-e*11.52)),this.swapRange>=700&&t>=this.switchedAt&&t<this.switchedAt+this.swapDuration&&(i+=.92*ve(Ds*(t-this.switchedAt)/this.swapDuration)**4),this.solved&&(i+=.39*Math.exp(-Fn(t-this.solvedAt-2.38)*7));let n=1-ne(11.96,12.42,t)+ne(12.42,12.87,t);this.r.begin(this.camP,this.camQ,this.fov,{t,sun:this.sun,planet:this.earth,fade:ne(0,.38,t)*n,bars:this.bars,kick:this.kick,pulse:this.ripple,heat:this.heat,gate:this.aperture,back:this.back?1:0,fold:this.fold,blast:i,shift:this.shift,shine:ne(12.38,13.57,t),drive:this.drive+this.fold*2,flashPower:0}),this.light=0}illuminate(t,e){let i=e/(this.camP.distanceToSquared(t)+369);i>this.light&&(this.light=i,this.r.u.flashAt.value.copy(t),this.r.u.flashPower.value=e)}dragon(t){let e=this.r,i=this.pos,n=this.hero,r=this.drive+this.fold*1.85,a=this.shipSpec;e.target(i,14.83),e.draw(a.model,i,n,1,.146,0,1,this.hitsOnHull);for(let[l,c,d,u]of a.jets||Sh){let h=((this.slot?.092:.035)+.2*r)*ne(12.48,13.31,t);gt.set(l,c,d-.074*u).applyQuaternion(n).add(i),e.fx(gt,null,u*(2.92+r*.64),1,.135*h,.48*h,.94*h),e.fx(gt,null,u*1.48,1,.32*h,.907*h,1.36*h),r>.47&&e.fx(gt,null,u*7.1,4,.064*h,.146*h,.23*h)}let o=Fn(this.jet);if(o>.055)for(let[l,c,d]of a.vents)gt.set(-Math.sign(this.jet)*(l+.31),c-.12,d+.21).applyQuaternion(n).add(i),e.fx(gt,null,2.08*o,1,.42*o,1.01*o,1.82*o),e.fx(gt,null,4.41,4,.12*o,.39*o,.74*o);if(this.skillEnd>t||this.coverUntil>t||t-this.switchedAt<.74){let[l,c,d]=a.light;for(let[u,h,f]of a.ports){gt.set(u,h,f).applyQuaternion(n).add(i);let m=.27+.09*ve(t*12);e.fx(gt,null,2.81,1,l*m,c*m,d*m)}}if(t-this.lastUlt<1.18)for(let l of[-1,1]){gt.set(l*5.8,1.1,3).applyQuaternion(n).add(i);let c=1-ne(.08,1.12,t-this.lastUlt);e.fx(gt,null,8,1,.53*c,1*c,2.63*c),e.fx(gt,null,13,4,.3*c,1.1*c,1.66*c)}}ship(t,e,i,n=!1,r=n?"alien":"human",a=null){let o=this.r,l=o.draw(r,t,e,i,n?.153:.188,n?1:0,0,a);if(!(l<0))if(n)gt.set(0,-.54,.72).multiplyScalar(i).applyQuaternion(e).add(t),o.fx(gt,null,i*3.34,1,.223,.055,.46),l>0&&(o.fx(gt,null,i*4.8,4,.15,.055,.28),gt.set(0,1.21,1).multiplyScalar(i).applyQuaternion(e).add(t),o.fx(gt,null,i*3.3,1,.39,.079,.84));else if(gt.copy(Cr).applyQuaternion(e),ye.subVectors(this.camP,t),ye.dot(gt)>5*i&&(r==="carrier"||r==="kestrel")){let c=r==="carrier";for(let d of[-1,1])gt.set((c?3.04:2.26)*d,.11,c?9.23:7).multiplyScalar(i).applyQuaternion(e).add(t),o.fx(gt,null,i*(c?4.65:3.1),1,.38,.88,1.87),l>0&&(ye.set(0,0,i*(c?1.06:1.66)).applyQuaternion(e).add(gt),o.fx(gt,ye,i*.73,0,.13,.48,.94),o.fx(gt,null,i*6,4,.18,.45,.84))}else ye.dot(gt)>5*i&&(gt.multiplyScalar(i*8.7).add(t),o.fx(gt,null,i*5.76,1,.37,.89,2.12),ye.set(0,0,9.71*i).applyQuaternion(e).add(t),o.fx(gt,ye,i*.93,0,.098,.34,.51),l>0&&o.fx(gt,null,i*10,4,.36,.85,1.79))}carrier(t){let e=this.boss.p,i=this.r,n=this.boss.active,r=n?0:Math.min(.998,ie((t-this.solvedAt)/8.1)),a=t>=Zt?this.boss.rot:gv,o=t>=Zt?6.24*Th:1,l=(1-ne(.45,1,r))*o,c=this.phase>=2?ne(this.phaseAt,this.phaseAt+1.5,t):0;if(this.phase===3&&(c=1),de.copy(mi).multiply(we(0,0,t*.023+r)).normalize(),te.set(0,r*r*-365,0).add(e),t>=Zt){let u=l/o;i.draw("arch",te,this.field.rim.rot,this.field.rim.scale*u,.54,1,-.14,this.field.rim.wounds),i.draw("crown",te,this.field.crown.rot,this.field.crown.scale*u,.62,1,-.14,this.field.crown.wounds)}else i.draw("arch",te,de,l*8.38,.284,1),de.copy(mi).multiply(we(.04,c*.34,t*-.027-.36)),i.draw("arch",te,de,l*(c*5.3+3.41),.65,1);if(n||r<.12)i.draw("sovereign",te,a,16.1*l,t>=Zt?.97:.298,1,t>=Zt?-.14:0,this.boss.wounds);else for(let u of[-1,1]){let h=r-.12;oe.set(u*h*537,u*h*338,-232*h).applyQuaternion(a).add(te),de.setFromEuler(wi.set(.1*h,.51*u*h,-u*h*.88)).premultiply(a),i.draw("sovereign",oe,de,16.1*o*(1-h*.15),.298,1,(u>0?-2:-1)-.27)}for(let u of[-1,1])oe.set(-1.27,u*1.26,.59).multiplyScalar(16.1*l).applyQuaternion(a).add(te),i.fx(oe,null,25*o,1,.16,.047,.33),i.fx(oe,null,38*o,4,.11,.047,.21);if(!n)return;let d=.845+.18*ve(t*3.06);if(gt.set(0,3,21).multiplyScalar(o).applyQuaternion(mi).add(e),i.fx(gt,null,114*o,1,.27*d,.114*d,.57*d),i.fx(gt,null,122*o,4,.39*d,.22*d,.64*d),gt.set(0,0,-41).multiplyScalar(o).applyQuaternion(mi).add(e),i.fx(gt,null,158*l,6,.22,.087,.39,t*.067,1.5),t>=Zt&&!this.reactor.active){oe.set(0,0,575).applyQuaternion(mi).add(e);let u=.65+.12*ve(t*4.6)+this.ray.charge*1.41;i.fx(oe,null,167,1,.81*u,.38*u,1.7*u),i.fx(oe,null,466,4,.61*u,.28*u,1.01*u)}if(t>=Zt){for(let u of this.nodes)if(u.active){let h=u===this.current?.86:.53;i.draw("anchor",u.p,u.rot,u.scale,.4,1,-.14,u.wounds),i.fx(u.p,null,107,1,h,.59*h,.17*h),i.fx(u.p,null,159,4,h,.4*h,.08*h)}if(this.reactor.active){i.draw("reactor",this.reactor.p,this.reactor.rot,this.reactor.scale,.19,1,0,this.reactor.wounds),oe.set(0,0,52).applyQuaternion(mi).add(this.reactor.p);let u=1+.26*ve(t*6.5);i.fx(oe,null,196,1,1.24*u,.43*u,.08),i.fx(oe,null,160,3,1.2,.65,.12,t*.5%1)}}}background(t,e){let i=this.r;for(let n of Hf)if(this.ship(vv(n,t,te),n.rot,n.scale,n.alien),e){let r=(t*(.33+.06*n.pace)+n.phase*6.4+n.p.x*.117)%4;if(r<0&&(r+=4),r<.341){let a=1-r/.341,o=n.scale*(n.alien?5.1:6.7);oe.set(n.alien?-1.3:1.3,.83,2.2).multiplyScalar(n.scale).applyQuaternion(n.rot).add(te),i.fx(oe,null,o*(1.2+r),2,1.17,.83,.54,r*2.91,n.phase),i.fx(oe,null,o*3.2,1,a*1.53,a*.49,a*.107),a>.66&&i.fx(oe,null,o*5,4,a*1.61,a*.72,a*.291)}}}fireball(t,e,i,n,r,a=!1){if(i>=1||i<0)return;let o=this.r,l=e*(.43+.94*ne(0,.61,i)),c=r*(1-ne(.24,.93,i)),d=o.volume(t,l*1.17,i,n,r);if(d||(o.smoke(t,null,l*2.45,5,.42,.16,.079,i,n*11.4),o.fx(t,null,l*2.19,2,r,r,r,i,n*21)),o.fx(t,null,l*3.8,1,(d?.44:.77)*c,.128*c,.018*c),i<.38){let h=Math.max(0,1-i*2.64);o.fx(t,null,e*6.5,4,1.27*h,.62*h,.21*h),a&&o.fx(t,null,e*(1+i*11),3,.34*h,.118*h,.022*h,i)}this.illuminate(t,c*1.54);let u=a?42:6;for(let h=0;h<u;h++){let f=Zi[(h+(n*67|0))%Zi.length];Pe.set(f.x,f.y,f.dx).multiplyScalar(e*(1+1.95*f.z)),gt.copy(t).addScaledVector(Pe,i+.015),ye.copy(gt).addScaledVector(Pe,.002+.015*f.z),h%4===1?o.fx(gt,ye,e*(.028+f.z*.021),0,3.9*c,(.66+f.z)*c,.14*c):o.fx(gt,null,e*(.041+f.z*.094),1,1.61*c,(.39+.43*f.z)*c,.057*c),a&&h%3===0&&(de.setFromEuler(wi.set(f.a+i*4.7,f.dx*3+i*6.77,i*2.22+f.dy)),o.draw("shard",gt,de,e*(.039+f.z*.108)*(1-.77*i),.57))}}trails(t,e){if(e<.07||t>=Zt)return;let i=this.r;for(let n of Zi){if(n.dx<.18)continue;let r=(n.z+e*.56+t*.082)%1,a=7+(1-r)*121;gt.set(n.x*72,n.y*68,-a).applyQuaternion(this.camQ).add(this.camP),ye.set(0,0,3+e*(6+7*n.z)).applyQuaternion(this.camQ).add(gt);let o=e*(.18+n.dy*.21)*ne(0,.33,r)*(1-ne(.8,.99,r));i.fx(gt,ye,.071+n.z*.13,0,.54*o,.79*o,1.12*o)}}intro(t){let e=this.r;if(t<2.74){te.set(-8.84,-1.64,-7.28),e.draw("station",te,we(.3,.58,.22+t*.025),1.26,.61),e.target(te,19);for(let i=0;i<8;i++)this.ship(te.set(18+i*8-2*t,-10+i*.7,-53-8*i),we(.02,1.51,.06),.19+.035*(i%3))}else if(t<4.68)e.draw("deck",Dh,pv,1,.47),e.draw("eva",te.set(-.89,0,0),we(0,-.47,.012),1,.64),e.target(te,4.25),e.draw("station",Nn,Rr,2.45,.62),this.ship(Pl,Vf,4.14),this.carrier(t),this.background(t,!1),e.u.fade.value*=1-.29*ne(3.28,3.91,t);else if(t<6.61){let i=t-4.68;this.ship(te.set(-1+14*i,9+5*i,-7-i*37),we(.115,-.43,.154),4.03),e.target(te,44);for(let n=0;n<8;n++)this.ship(te.set(-51+n*11+t,1+n%3*5,-21-n*10-i*15),we(.009,-.83,.02),.54+.21*(n%4));e.draw("station",Nn,Rr,3.66,.61),this.background(t,!1)}else if(this.carrier(t),this.background(t,t>10.51),e.draw("station",Nn,Rr,3.63,.62),this.ship(Pl,Vf,4.6),this.ship(te.set(-52,-13,-85),we(.016,-1.25,-.031),2.31),t<8.55)e.u.fade.value*=.37+.63*ne(6.61,7.72,t),e.target(Ma,130);else if(t<10.48)e.target(Pl,55),this.ship(te.set(-41+t*1.33,-7,-38),we(.11,-1.24,.02),1.67);else{e.target(Pl,55);let i=t-10.48,n=Xt(-93,5,-164);if(i<1.26){let r=(1-ne(.26,1.26,i))*1.7;e.fx(Ma,n,5.3,0,3*r,1.35*r,6*r),e.fx(Ma,n,1.25,0,7*r,6*r,8*r),e.fx(n,null,111,1,1.4*r,.32*r,1.6*r)}this.fireball(n,27,(i-.07)/2.02,.7,1.51,!0),this.fireball(te.set(-116,8,-170),21,(i-.29)/1.71,.2,1.25,!0),this.fireball(te.set(-73,4,-167),14,(i-.81)/1.54,.52,1.27,!0),this.fireball(te.set(-141,4,-183),26,(i-1.11)/1.76,.89,1.4,!0)}}aftermath(t,e){for(let n of this.wrecks){let r=t-n.born,a=r/n.life;if(!n.life||a>1||a<0)continue;let o=1-ne(.79,1,a),l=n.scale*(1-Math.exp(-r*.87));for(let d of[-1,1]){let u=d*r*(.39+.54*n.tilt);de.setFromEuler(wi.set(u*n.spin.x,u*n.spin.y,u*n.spin.z)).premultiply(n.rot),te.copy(n.p).addScaledVector(n.v,r*.76).addScaledVector(gt.copy(n.axis).applyQuaternion(n.rot),d*l*(6+r*1.74)),e.draw(n.hull,te,de,n.scale*o,.238,n.friendly?0:1,(d>0?-2:-1)-n.tilt,n.wounds);let h=o*(1-a)*(.84+.14*ve(13*t+d*4));e.fx(te,null,n.scale*4.3,1,h*1.54,h*.44,h*.11),r<4.3&&(e.smoke(te,null,n.scale*(9+r*2.1),5,.26,.137,.085,r/4.5,n.tilt*47+d),e.fx(te,null,n.scale*3.7,2,1.3*h,.55*h,.16*h,(r*.73+n.tilt)%1,n.tilt*31))}r<2.1&&sf(e,n,r);let c=n.player?16:10;for(let d=0;d<c;d++){let u=Zi[(d+Math.floor(n.tilt*196))%Zi.length];oe.copy(n.p).addScaledVector(n.v,r*.82).addScaledVector(gt.set(u.x,u.dy,u.dx),n.scale*(4+r*(4+7*u.z))),de.setFromEuler(wi.set(r*u.x*3,u.dy*r*2,u.a+r*u.dx)),e.draw("shard",oe,de,o*n.scale*(.19+.71*u.z),.35),d%3===0&&e.fx(oe,null,n.scale*.99,1,1.6*o,.31*o,.047*o)}}for(let n of this.actors)if(!(!n.active||!n.wounds?.length))for(let r of n.wounds){let a=t-r.at;if(r.radius<0||a>4.35)continue;let o=r.radius*n.scale,l=(1-a/4.35)*(.8+.18*ve(18*t+o));if(te.copy(r.local).multiplyScalar(n.scale).applyQuaternion(n.rot).add(n.p),e.fx(te,null,o*3.3,1,1.74*l,.46*l,.08*l),a<1.9&&e.smoke(te,null,o*(2.5+a*2.14),5,.29,.17,.09,a/1.9,r.at*10),!(a>.98))for(let c=0;c<7;c++){let d=Zi[(c+Math.floor(r.at*76))%Zi.length];gt.copy(r.local).normalize().add(ye.set(d.x,d.y,d.dx).multiplyScalar(1.29)).applyQuaternion(n.rot),oe.copy(te).addScaledVector(gt,o*(.12+a*(1.9+5*d.z))),ye.copy(oe).addScaledVector(gt,-o*.39),e.fx(oe,ye,o*.086,0,4.28*(1-a),1.41*(1-a),.21*(1-a)),c%2===0&&(de.setFromEuler(wi.set(d.dx*a*8,d.a+d.y*a*5,d.z*a*7)),e.draw("shard",oe,de,o*(.11+.14*d.z)*(1-a),.36))}}for(let n of this.packets)if(n.life){let[r,a,o]=n.color;e.fx(n.pos,n.prev,2.16,0,r,a,o),e.fx(n.pos,null,8.5,1,r,a,o),e.fx(n.pos,null,15.3,3,r*.34,a*.34,o*.34,.49)}if(this.ultAt||this.dashAt){let n=this.ultAt>0,r=this.chargeFraction(n);for(let a=0;a<16;a++){let o=De*a/16+t*4.6,l=(n?5:8)*(1-r*.85);te.set(l*li(o),l*ve(o),n?-this.shipSpec.nose:6).applyQuaternion(this.hero).add(this.pos),oe.set(l*1.36*li(o-.14),l*1.36*ve(o-.14),n?-this.shipSpec.nose+1.3:4).applyQuaternion(this.hero).add(this.pos),e.fx(te,oe,.135,0,.29*r,1.64*r,3.94*r)}}if(this.shift>.02){let n=this.shift;for(let r=0;r<40;r++){let a=Zi[r],o=-114+(t*416+r*29)%128,l=r*2.3999;te.set((18+19*a.z)*li(l),(15+14*a.z)*ve(l),o).applyQuaternion(this.control).add(this.pos),oe.copy(te).addScaledVector(this.jumpDir,-24*n),e.fx(oe,te,.048+.091*a.z,0,.42*n,1.07*n,1.91*n)}}let i=this.incoming;if(i&&i.start>t){let n=1-(i.start-t)/(i.start-i.warn);e.fx(i.from.p,null,11+11*n,1,1.6*n,.28*n,.16*n),e.fx(i.from.p,null,35-26*n,3,1.2,.14,.08,.3)}}battle(t){let e=this.r,i=t-Zt;e.draw("station",Nn,Rr,2.97,.28),this.carrier(t),this.home.active&&this.ship(this.home.p,this.home.rot,this.home.scale,!1,"carrier",this.home.wounds);for(let r of this.fleet.ships){if(!r.active)continue;this.ship(r.p,r.rot,r.scale,r.alien,r.hull,r.wounds);let a=t-r.born;if(r.jumper&&a<1.25){let o=1-ne(.04,1.25,a);gt.copy(r.p).addScaledVector(r.v,-.051),ye.copy(gt).addScaledVector(r.v,-Math.min(a,.67)),e.fx(gt,null,18*r.scale,1,.66*o,.91*o,2.24*o),a>.035&&e.fx(gt,ye,3.4*o,0,.42*o,.47*o,1.9*o)}}this.wingRender(t,e),this.aftermath(t,e);let n=this.current;if(n?.active){let r=this.bossOpen?1.19:.82,a=n.hit;this.inRange(n)||e.fx(n.p,null,a*3.07,3,r*.69,r*.4,.124,.22)}if(this.ray.draw(this,e),this.solved){let r=t-this.solvedAt;for(let a=0;a<97;a++){let o=Zi[a];gt.set(o.x*231,o.y*173,o.dx*154).multiplyScalar(.84+r*.736).add(this.boss.p);let l=de.setFromEuler(wi.set(o.a+r*o.y*2.36,o.x*r,r*o.dx));e.draw("shard",gt,l,3+o.z*23,.35)}e.fx(this.boss.p,null,900+1960*r,3,1.5,.88,.47,r*.27)}if(i<6.04){te.set(-70+8.38*i,31.4+7.51*i,-89+22*i);let r=we(-.192-i*.053,-1.22+i*.071,-.241+i*.27);e.draw("wreck",te,r,4.86,.224,0,0),te.add(gt.set(0,0,-13.122).applyQuaternion(r));for(let a=0;a<24;a++){let o=Zi[79+a],l=(i*(.47+o.z*.587)+.29+o.a)%1;oe.set(9*o.x+1,16*o.y+(a%3-1)*l*4,4+12*o.dx).add(te);let c=(1.26+3.92*o.z*o.z)*(1+l);if(a%3===1)e.smoke(oe,null,c*4.8,5,.074,.036,.031,l,o.a*41);else{e.volume(oe,c*1.31,l,o.a,1.43)||e.fx(oe,null,c*1.96,2,1.52,1.01,.77,l,o.a*18);let d=.24*(1-l)**2;e.fx(oe,null,c*4.9,1,d*2,d*.54,d*.06),(a===8||a===11)&&this.illuminate(oe,.69+d)}}for(let a=0;a<242;a++){let o=Zi[a],l=i+.48+.49*o.dx,c=ie((2.88-l)*.85);if(c&&(Pe.set(16*o.x+3,22*o.y-6,3+o.z*11).multiplyScalar(.36+1.04*o.z),gt.set(11*o.dy,-2+10*o.dx,4).add(te).addScaledVector(Pe,l),a%3===0&&(de.setFromEuler(wi.set(o.a+l*2.6,o.dx*3+l*4.77,l*1.22+o.dy)),e.draw("shard",gt,de,(.16+1.52*kf(Fn(o.dy)*2,3))*c,.47)),a%3||o.dx>.2)){ye.copy(gt).addScaledVector(Pe,-.003-.025*o.dy*o.dy*4);let d=c*(.67+o.dx)*(1.16-.63*o.z);e.fx(gt,ye,.099+.232*o.z,0,9.3*d,2.46*d,.41*d),a%5===0&&e.fx(gt,null,1.12+2.72*o.z,1,1.93*d,.43*d,.029*d)}}}for(let r=0;r<3;r++)oe.set(6*r,13-2*r,6).add(Nn),this.fireball(oe,3.3+r*1.06,(i*.49+r*.241)%1,r*.323,.81,r===1);!this.failed&&!this.solved&&this.exchange.render(t,e);for(let r of this.ex){let a=(t-r.born)/r.life;a>=0&&a<1&&(oe.copy(r.p).addScaledVector(r.v,a*.61),this.fireball(oe,r.r,a,r.seed,r.power,r.power>1.06))}for(let r of this.beams)nf(this,e,r,t)}render(){let t=this.t;this.start(),t<12.42?this.intro(t):(t>=Zt?this.battle(t):this.trails(t,this.fold*1.61),this.alive&&!this.inSeat&&this.dragon(t)),this.r.render(this)}};var an=s=>document.getElementById(s),Sa=(s,t,e)=>Math.max(t,Math.min(s,e)),yv=[["\u79FB\u52A8\u4E0E\u5012\u9000","\u5DE6\u4E0B\u62D6\u52A8"],["\u9AD8\u901F\u63A8\u8FDB","\u5DE6\u6746\u63A8\u5230\u5E95"],["\u8C03\u6574\u65B9\u5411","\u53F3\u4FA7\u6ED1\u52A8"],["\u624B\u52A8\u8FDE\u5C04","\u6309\u4F4F\u5F00\u706B"],["\u81EA\u52A8\u822A\u884C","\u70B9\u63A5\u8FD1"],["\u8131\u79BB\u81EA\u52A8\u822A\u884C","\u63A8\u52A8\u5DE6\u6746"],["\u7A7A\u95F4\u95EA\u8DC3","\u70B9\u95EA\u8DC3"],["\u5DE6\u53F3\u7FFB\u6EDA","\u4ECE\u95EA\u8DC3\u6A2A\u6ED1"],["\u5929\u7A79\u65AD\u88C2","\u70B9\u5929\u7A79"],["\u6218\u672F\u5730\u56FE","\u70B9\u96F7\u8FBE"],["\u5207\u6362\u89C6\u89D2","\u70B9\u53D6\u666F\u6846"],["\u6682\u505C\u8BBE\u7F6E","\u70B9\u53F3\u4E0A\u89D2 \u2161"]];function Gf({io:s,ship:t,playing:e,onPause:i,skip:n}){let r=an("touchDeck"),a=an("pilotDeck"),o=an("tSkip"),l=an("stick"),c=l.querySelector("i"),d=an("tFire"),u=an("tDash"),h=an("tUlt"),f=an("tNav"),m=an("tMap"),x=new Map,g=new Map,p=40,E=390,T="",M=-1;an("keys").innerHTML=yv.map(([k,tt])=>"<span>"+k+"<kbd>"+tt+"</kbd></span>").join(""),document.querySelector(".tip").textContent="\u5148\u4FDD\u62A4\u4E09\u8258\u53CB\u8230\u3002\u70B9\u300C\u63A5\u8FD1\u300D\u8FFD\u8E2A\u4EFB\u52A1\u76EE\u6807\uFF0C\u6309\u4F4F\u300C\u5F00\u706B\u300D\u6E05\u9664\u91D1\u8272\u6807\u8BB0\u7684\u50DA\u8230\uFF0C\u518D\u51FB\u7834\u951A\u70B9\u4E0E\u6838\u5FC3\u3002\u8109\u51B2\u6765\u88AD\u65F6\u70B9\u300C\u95EA\u8DC3\u300D\u3002";function R(k,tt){k.getAttribute("aria-pressed")!==String(tt)&&k.setAttribute("aria-pressed",String(tt))}function C(){s.axisX=s.axisY=0,s.boost=!1,l.classList.remove("active","boost"),l.style.transform=c.style.transform=""}function I(k){let tt=x.get(k);tt&&(x.delete(k),g.delete(tt.key),tt.button?.classList.remove("pressed"),tt.key==="stick"&&C(),tt.key==="tFire"&&(s.left=!1))}function F(){for(let k of x.keys())I(k);s.keys.Tab=!1,s.mx=s.my=0,s.tapped=!1,s.left=!1,C(),R(m,!1),M=-1}function A(){F(),E=Math.min(innerWidth,innerHeight),p=parseFloat(getComputedStyle(l).width)*.36||36}function w(k,tt,H){let pt=tt-k.x,ft=k.y-H,Pt=Math.hypot(pt,ft),Ht=Sa((Pt/p-.105)/.895,0,1);s.axisX=Ht*pt/(Pt||1),s.axisY=Ht*ft/(Pt||1),s.boost=ft>1.06*p&&s.axisY>.77,l.classList.toggle("boost",s.boost);let ee=Math.min(1,p/(Pt||1));c.style.transform="translate("+pt*ee+"px,"+-ft*ee+"px)"}function U(k){if(!e()||k.button!==0)return;let tt=k.clientX,H=k.clientY,pt=k.target.closest("button"),ft=l.contains(k.target);if(!pt&&!ft&&k.target!==an("view"))return;if(k.preventDefault(),!pt&&!ft&&s.keys.Tab){s.keys.Tab=!1,R(m,!1);return}let Pt=pt?pt.id:ft||tt<innerWidth*.45&&H>innerHeight*.4?"stick":"look";if(g.has(Pt)||!pt&&a.hidden)return;let Ht={key:Pt,x:tt,y:H,button:pt};x.set(k.pointerId,Ht),g.set(Pt,k.pointerId);try{k.target.setPointerCapture(k.pointerId)}catch{}if(pt?.classList.add("pressed"),Pt==="stick"){let ee=l.getBoundingClientRect(),pe=ee.width/2,se=ee.left+pe,nt=ee.top+pe;Math.hypot(tt-se,H-nt)<pe?(Ht.x=se,Ht.y=nt):l.style.transform="translate("+(tt-se)+"px,"+(H-nt)+"px)",p=pe*.72,l.classList.add("active"),w(Ht,tt,H)}else Pt==="tFire"?s.left=s.tapped=!0:Pt==="tUlt"&&t().fireUltimate()}function W(k){let tt=x.get(k.pointerId);if(!tt)return;k.preventDefault();let H=k.clientX,pt=k.clientY;if(tt.key==="stick"&&w(tt,H,pt),tt.key==="look"){let ft=Sa(865/E,1.25,3);s.mx+=Sa(H-tt.x,-92,92)*ft,s.my+=Sa(pt-tt.y,-92,92)*ft*.84,tt.x=H,tt.y=pt}}function J(k){let tt=x.get(k.pointerId);if(!tt||(I(k.pointerId),!e()))return;let H=k.clientX-tt.x,pt=k.clientY-tt.y,ft=t();if(tt.key==="tDash"){Math.abs(H)>34&&Math.abs(H)>Math.abs(pt)?ft.wantRoll-=Math.sign(H)*Math.PI*2:ft.jump();return}if(!(!tt.button||Math.hypot(H,pt)>36))switch(tt.key){case"tPause":i();break;case"tSkip":n();break;case"tCam":ft.changeView();break;case"tMap":s.keys.Tab=!s.keys.Tab,R(m,s.keys.Tab);break;case"tNav":ft.travel();break}}function K(k,tt,H,pt){let ft=Math.round(100*Sa(tt,0,1));k.dataset.p!==String(ft)&&(k.dataset.p=ft,k.style.setProperty("--charge",ft+"%"),k.classList.toggle("cool",ft<100));let Pt=ft>=100&&tt>=.999?H:pt;k.lastElementChild.textContent!==Pt&&(k.lastElementChild.textContent=Pt)}function rt(){let k=t(),tt=k.t,H=k.failed||k.solved?"end":tt<14.04?"movie":tt<ns?"gate":"play";if(T!==H&&(T=H,a.hidden=H!=="play",o.hidden=H!=="movie",H==="end"&&F()),!a.hidden&&(M<0||tt-M>=.085||tt<M)){let pt=Math.max(0,k.lastDash+3.2-tt);K(u,1-pt/3.2,"\u95EA\u8DC3",pt.toFixed(1)+"s"),K(h,k.energy,"\u5929\u7A79",Math.floor(k.energy*100)+"%"),R(f,k.pilot);let ft=k.pilot?"\u63A5\u7BA1":"\u63A5\u8FD1";f.lastElementChild.textContent!==ft&&(f.lastElementChild.textContent=ft),M=tt}}for(let[k,tt]of Object.entries({pointerdown:U,pointermove:W,pointerup:J,pointercancel:H=>I(H.pointerId),lostpointercapture:H=>I(H.pointerId)}))window.addEventListener(k,tt,{passive:!1});return r.addEventListener("contextmenu",k=>k.preventDefault()),A(),{clear:F,update:rt,resize:A}}var _v=[[38,57,62,65,76],[38,57,60,65,69],[34,53,57,62,72],[34,53,60,62,69],[41,53,57,60,67],[36,55,60,64,74],[31,53,58,62,69],[33,52,57,62,64],[38,53,57,62,69],[36,55,58,64,72],[34,53,57,62,65],[34,53,60,62,72],[31,55,58,62,65],[36,55,60,64,67],[33,52,57,62,69],[33,52,57,61,67]],Wf=60/100/2,wa=s=>440*2**((s-69)/12),Dl=class{constructor(t,e){this.c=t,this.out=e,this.index=0;let i=n=>t.createPeriodicWave(new Float32Array(n.length),Float32Array.from(n));this.strings=i([0,1,.39,.205,.13,.07,.082,.047,.031,.024,.021,.01]),this.pluck=i([0,1,.58,.23,.065,.014])}start(){let t=this.c,e=this.channel=t.createGain();e.gain.value=0,e.connect(this.out);let i=n=>{let r=t.createStereoPanner();return r.pan.value=n,r.connect(e),r};this.voices=[i(-.64),i(.64),e],this.next=t.currentTime+.055,this.gain=-1}end(t=!1){if(t&&(this.index=0),!this.channel)return;let e=this.channel;e.gain.setTargetAtTime(0,this.c.currentTime,t?.38:.04),this.channel=null,this.index-=this.index%8,setTimeout(()=>e.disconnect(),t?2350:340)}voice(t,e,i,n,r,a=2,o=this.strings,l=t){let c=this.c,d=c.createOscillator(),u=c.createGain();o&&d.setPeriodicWave(o),d.frequency.value=t,l!==t&&d.frequency.exponentialRampToValueAtTime(l,e+n*.61),u.gain.setValueAtTime(0,e),u.gain.linearRampToValueAtTime(r,e+i),i>.32&&u.gain.setValueAtTime(r*.91,e+n*.58),u.gain.exponentialRampToValueAtTime(25e-6,e+n),d.connect(u),u.connect(this.voices[a]),d.start(e),d.stop(e+n+.03)}play(t,e,i){let n=t%8,r=(t>>3)%16,a=_v[r],o=wa(a[0]);if(!n){for(let l=1;l<=3;l++){let c=wa(a[l]);this.voice(c*.998,e,.68,3.72,.029-l*.003,0),this.voice(c*1.0025,e+.022*l,.81,3.62,.028-l*.003,1)}this.voice(o,e,.081,2.93,.064,2,this.pluck),(r%4===0||i>=2&&!(r%2))&&this.voice(wa(a[4]),e+.15,.8,3.8,.018,1,null)}if(!n||n===3||n===6||i>1&&n===4){let l=n?n===3?.039:.031:.079;this.voice(o*(n===3?1.5:1),e,.024,.54,l,2,this.pluck),(!n||i>0&&n===6)&&this.voice(112,e,.013,.48,.074,2,null,44)}if(r%4===1&&(n===0||n===5)||r%4===2&&n===3||r%4===3&&!n){let l=wa(a[n===5?2:r%4===3?1:3]+12);this.voice(l,e,.048,1.76,.03,0,this.pluck),this.voice(l,e+Wf*1.5,.065,1.42,.012,1,null)}i>0&&(n===2||n===7||i>1&&n===5||i>2&&n===1)&&this.voice(wa(a[1+(r+n)%3]),e,.043,.39,.031,n%2,this.pluck)}update(t,e){this.channel||this.start();let i=this.c.currentTime,n=(.39+t*.038)*1.2*(e?.54:1);for(this.gain!==n&&(this.channel.gain.setTargetAtTime(n,i,this.gain<0?1.16:e?.08:.52),this.gain=n),this.next<i-.07&&(this.next=i+.02);this.next<i+.19;)this.play(this.index++,Math.max(i,this.next),t),this.next+=Wf}};var Ll=class{constructor(){this.on=!0,this.music=!0,this.ctx=null,this.lastHit=0}unlock(){if(window.AudioContext){if(!this.ctx){let t=this.ctx=new AudioContext,e=this.mix=t.createGain(),i=t.createDynamicsCompressor();e.gain.value=this.on?.66:0,i.threshold.value=-13,i.ratio.value=5,e.connect(i),i.connect(t.destination),this.score=new Dl(t,e),this.buf=t.createBuffer(1,2*t.sampleRate,t.sampleRate);let n=this.buf.getChannelData(0);for(let l=0;l<n.length;l++)n[l]=Math.random()*2-1;this.engine=t.createGain(),this.engine.gain.value=1e-4,this.engine.connect(e),this.low=t.createOscillator(),this.low.type="sine",this.low.frequency.value=49,this.low.connect(this.engine),this.low.start();let r=t.createBufferSource(),a=this.wind=t.createBiquadFilter();r.buffer=this.buf,r.loop=!0,a.type="lowpass",a.frequency.value=165,a.Q.value=1.1;let o=t.createGain();o.gain.value=1.9,r.connect(a),a.connect(o),o.connect(this.engine),r.start()}this.ctx.resume(),this.updateGain()}}updateGain(){(!this.on||this.quiet||!this.music)&&this.score?.end(),this.ctx&&this.mix.gain.setTargetAtTime(this.on&&!this.quiet?.67:0,this.ctx.currentTime,.04)}mute(t){this.quiet=t,this.updateGain()}soundtrack(t,e){if(this.score){if(!e||t.failed||t.solved){this.score.end(!0);return}this.music&&this.on&&!this.quiet&&this.score.update(t.phase,t.barrier<=t.shipSpec.shield*.4||!!t.incoming||t.ray.until>0||t.ray.power>0||t.ray.arc.warn)}}hum(t,e,i=1){let n=this.ctx;if(!n||!this.on)return;let r=n.currentTime;this.engine.gain.setTargetAtTime(.024+t*.071+e*.033,r,.15),this.low.frequency.setTargetAtTime((38+t*28+e*31)*i,r,.16),this.wind.frequency.setTargetAtTime((180+t*320+e*1680)*i,r,.13)}wave(t,e,i,n,r=0,a="sine",o=0,l=.007){let c=this.ctx;if(!c||!this.on||this.quiet)return;let d=c.currentTime+r,u=c.createGain(),h,f,m;if(a==="air"?(h=c.createBufferSource(),h.buffer=this.buf,h.loop=!0,f=c.createBiquadFilter(),f.type="lowpass",f.Q.value=1.65,h.connect(f),m=f.frequency):(h=f=c.createOscillator(),h.type=a,m=h.frequency),m.setValueAtTime(t,d),m.exponentialRampToValueAtTime(e,d+n),u.gain.setValueAtTime(1e-5,d),u.gain.linearRampToValueAtTime(i,d+l),u.gain.exponentialRampToValueAtTime(1e-4,d+n),f.connect(u),o){let x=c.createStereoPanner();x.pan.value=o,u.connect(x),x.connect(this.mix)}else u.connect(this.mix);h.start(d),h.stop(d+n+.02)}sound(t,e=1,i=0){if(!this.ctx||!this.on)return;let n=(r,a,o,l,c=0,d="sine",u=.007)=>this.wave(r,a,o*e,l,c,d,i,u);if(t==="rift")n(1580,104,.42,1.16,0,"air",.72),n(253,47,.154,1.57,.08,"triangle",.76),n(76,32,.46,1.47,.91),n(265,2920,.35,1.32,.98,"air",.17),n(402,764,.062,1.44,.84,"sine",.32);else if(t==="arcWarn")n(243,1470,.14,1.56,0,"triangle",1.32),n(480,3300,.24,1.52,0,"air",1.29),n(935,691,.1,.18),n(935,691,.1,.18,.19);else if(t==="arcSnap")n(4720,165,.53,.39,0,"air"),n(276,38,.32,.59,.013),n(1870,163,.19,.19,.106,"air");else if(t==="auxWarn")n(398,581,.087,.29),n(574,774,.062,.19,.21);else if(t==="auxBeam")n(1480,323,.093,.156,0,"triangle"),n(3700,590,.083,.206,0,"air");else if(t==="track"){n(56,189,.145,1.71,0,"triangle",1.32),n(310,1510,.41,1.71,.03,"air",1.25);for(let r of[0,.51,1.02])n(616,479,.123,.225,r,"sine")}else if(t==="fixed")n(764,1040,.15,.216),n(764,1040,.129,.216,.24),n(135,947,.17,1.08,.02,"triangle",.97);else if(t==="sweep")n(174,31,.48,1.94),n(6120,151,.49,1.87,0,"air",.041),n(238,49,.28,1.57,.076,"triangle"),n(570,85,.65,2.61,.086,"air",.64),n(1621,427,.098,1.74,.018);else if(t==="shield"){let r=950+Math.random()*250;n(r,r*.42,.13,.16),n(r*.61,r*1.31,.096,.35,.032),n(2950,619,.21,.19,.004,"air")}else if(t==="static")for(let r of[0,.054,.19,.256,.43])n(6700,630,.21,.119,r,"air");else if(t==="vector")n(410,1790,.29,.28,0,"air",.043),n(1330,132,.31,.64,.046,"air",.07),n(149,61,.16,.37);else if(t==="wind")n(85,674,.17,.52,0,"sine",.37),n(188,3900,.44,.57,.03,"air",.41);else if(t==="charged")n(195,779,.13,.71,0,"triangle",.53),n(116,2360,.28,.65,.035,"air",.39);else if(t==="ready"||t==="armed"){let r=t==="ready"?738:1046;n(r,r,.067,.2),n(r*1.5,r*1.5,.053,.26,.069)}else if(t==="impact"){let r=.84+Math.random()*.31;n(1490*r,113,.24,.24,.006,"air"),n(376*r,83,.097,.16,.019,"triangle"),n(94,43,.15,.34)}else if(t==="alarm")n(390,308,.16,.26),n(390,308,.13,.33,.31);else if(t==="wake")n(144,48,.96,3.2,0,"air",.34),n(49,33,.216,3.05,.018,"sine",.42),n(274,69,.68,2.87,.23,"air",.41);else if(t==="fly")for(let r of[1,-1]){let a=r>0?0:.168;this.wave(r>0?178:116,r>0?77:34,.157*e,1.2,a,"sine",r*i,.21),this.wave(r>0?2700:1360,94,.69*e,1.48,a,"air",r*i,.19)}else if(t==="strain"){n(87,45,.18,2.01,0,"triangle",.12),n(480,76,.74,1.98,0,"air",.28);for(let r=0;r<4;r++)n(225+r*116,84+r*52,.036/(1+r),1.31,.033*r,"sine",.21)}else if(t==="charge")n(78,241,.185,1.13,0,"sine",.97),n(126,2480,.65,1.09,.03,"air",.97);else if(t==="rend")n(1860,118,.09,.42),n(121,32,.46,1.7),n(6100,222,.83,.83,.014,"air");else if(t==="boom"||t==="hit"){if(this.ctx.currentTime-this.lastHit<.055&&e<1)return;this.lastHit=this.ctx.currentTime,n(105,25,.43,1.56),n(4700,100,.57,1.34,.012,"air"),n(410,79,1.12,1.8,.066,"air",.06)}else if(t==="heavy")n(83,36,.21,.91,.061),n(540,86,.114,.22,.027,"triangle"),n(166,27,.54,.93),n(1280,64,.51,.65,.023,"air"),n(214,38,.36,.55,.052,"triangle");else if(t==="swift")n(2510,837,.069,.112,.035,"triangle"),n(1820,271,.124,.153,0,"triangle"),n(351,76,.24,.176,.012),n(6230,882,.16,.19,0,"air");else if(t==="arc"){for(let r of[0,.041,.107])n(440+3300*r,2212,.068,.089,r,"triangle");n(682,112,.24,.31),n(1370,390,.104,.42,.042),n(3120,285,.33,.46,0,"air")}else if(t==="stage"||t==="relay"){let r=t==="stage";(r?[220,330,440,659.25]:[784,523.25,1046.5]).forEach((a,o)=>n(a,a*1.002,r?.118:.079,r?.77:.31,o*(r?.095:.074),"sine",.019)),n(r?147:366,48,.21,.83,0,"air",.06)}else if(t==="break")n(2220,227,.19,.59,0,"triangle"),n(4740,124,.38,.71,.02,"air"),n(440,65,.21,.48,.082);else if(t==="foe"||t==="slash"||t==="pierce"||t==="drain"){let r={foe:550,slash:1680,pierce:195,drain:906}[t];n(r,t==="drain"?1730:73,.14,t==="pierce"?.78:.32,0,"triangle"),n(r*3,182,.29,.53,.019,"air"),t==="slash"&&n(1620,134,.1,.23,.108,"triangle"),t==="pierce"&&n(87,44,.34,.71,.09)}else t==="overdrive"?(n(110,812,.17,.53,0,"triangle",.23),n(270,5630,.42,.72,.057,"air",.23)):t==="wall"?(n(265,45,.32,1.06),n(66,88,.22,1.32,0,"triangle",.12),n(830,61,.82,.89,0,"air")):t==="mend"?[349.2,523.25,659.25,1046.5,1318.5].forEach((r,a)=>n(r*.92,r,.1,.76,.091*a,"sine",.06)):t==="shot"?(n(457,426,.054,.38,.039),n(1498,1091,.045,.26,.008),n(1420,62,.154,.34,0,"triangle"),n(255,39,.38,.63),n(8500,320,.34,.52,.01,"air"),n(690,47,.051,.52,.05)):t==="fold"?(n(42,317,.295,1.46,0,"sine",.75),n(155,9200,.78,1.42,0,"air",.78)):t==="pass"?(n(1400,67,.81,1.44,0,"air",.17),n(112,32,.23,1.13,.035,"sine",.17)):t==="jump"?(n(70,590,.24,.25),n(3300,99,.77,.54,0,"air"),n(143,36,.36,.42,.12)):t==="lock"?(n(1160,1370,.056,.135),n(1520,1520,.039,.154,.08)):t==="rescue"?[493.88,740,987.77].forEach((r,a)=>n(r,r,.081,.65,.109*a)):t==="ultimate"&&(n(464,42,.44,1.33),n(82,27,.66,1.91),n(4900,77,1.04,2.12,.065,"air"))}};function bv(s){let t=s.getContext("webgl2",{alpha:!1,depth:!1,antialias:!1});if(!t)throw Error("WebGL2 unavailable");let e=t.createProgram();function i(n,r){let a=t.createShader(n);t.shaderSource(a,r),t.compileShader(a),t.attachShader(e,a),t.deleteShader(a)}if(i(t.VERTEX_SHADER,`#version 300 es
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
 ${Ar}
 void main(){pixel=vec4(darkGold(texture(picture,uv).rgb),1.);}`),t.linkProgram(e),!t.getProgramParameter(e,t.LINK_STATUS))throw Error(t.getProgramInfoLog(e));return t.useProgram(e),t.uniform1f(t.getUniformLocation(e,"goldAmount"),Tr.value),t.bindTexture(t.TEXTURE_2D,t.createTexture()),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),n=>{if(!n){s.width=s.height=1,t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,null);return}let r=n.videoWidth||n.naturalWidth,a=n.videoHeight||n.naturalHeight;(s.width!==r||s.height!==a)&&(s.width=r,s.height=a,t.viewport(0,0,r,a)),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,n),t.drawArrays(t.TRIANGLES,0,3)}}function Xf(s,t){let e=document.createElement("canvas"),i=new Image;e.id="gradePlate",e.hidden=!0,e.setAttribute("aria-hidden","true"),t.after(e);let n,r=null,a=null,o=!!t.requestVideoFrameCallback;function l(){a!==null&&(o?t.cancelVideoFrameCallback(a):cancelAnimationFrame(a),a=null),e.hidden=!0,s.style.removeProperty("--cover")}function c(x){l(),n=null,console.warn("Media grade unavailable",x)}function d(){if(!(!n||!r)&&!(r===i?!i.naturalWidth:t.readyState<2)){try{n(r)}catch(x){c(x);return}e.hidden=!1,r===i?s.style.setProperty("--cover","none"):!t.paused&&!t.ended&&a===null&&(a=o?t.requestVideoFrameCallback(u):requestAnimationFrame(u))}}function u(){a=null,d()}function h(){let x=s.hidden?t.hidden?null:t:i;x!==r&&(l(),r=x,e.className=x===i?"cover":"film",x?d():n?.(null))}function f(){try{n=bv(e),d()}catch(x){c(x)}}e.addEventListener("webglcontextlost",x=>{x.preventDefault(),l(),n=null}),e.addEventListener("webglcontextrestored",f);let m=new MutationObserver(h);for(let x of[s,t])m.observe(x,{attributeFilter:["hidden"]});for(let x of["loadeddata","playing","seeked","pause"])t.addEventListener(x,()=>{r===t&&d()});i.onload=()=>{r===i&&d()},i.src="cover.webp",h(),f()}function qf(s){Xf(document.getElementById("menu"),s);let t=!1,e=!1,i=0,n=0,r=0,a=0,o=0,l="";function c(p){let E=s.getVideoPlaybackQuality?.(),T=E?E.totalVideoFrames-E.droppedVideoFrames:0;return!a||p-a>1.4?(a=p,o=T):p-a>=.92&&T>o&&(l=Math.round((T-o)/(p-a))+" FPS    /    ",a=p,o=T),l+s.videoWidth+" \xD7 "+s.videoHeight+"    \u5E8F\u7AE0"}let d=12.42;async function u(){let p=s.dataset.src;if(s.removeAttribute("data-src"),!s.canPlayType('video/mp4; codecs="avc1.640028"')){tc(!1);return}try{let E=await lu(p);if(!E)return;s.muted=!0,e=await new Promise(T=>{let M=C=>{clearTimeout(R),s.onloadeddata=s.onerror=null,T(C)},R=setTimeout(()=>M(!1),7e3);s.onloadeddata=()=>M(s.videoWidth>0),s.onerror=()=>M(!1),s.src=E,s.load()})}catch{e=!1}finally{tc(e)}}function h(){i++,t=!1,s.hidden=!0,s.paused||s.pause()}function f(){t&&(i++,s.pause())}function m(){if(!t)return;let p=++i;n=0,s.play().catch(()=>{p===i&&h()})}function x(){h(),!(!e||s.error)&&(r=0,a=0,l="",s.currentTime=0,t=!0,s.hidden=!1,m())}function g(p,E){if(!t)return;if(s.error){h();return}let T=s.currentTime;if(s.ended||T>=d-.006)return h(),d;if(n=T>r?0:n+p,r=T,n>1500){h();return}return s.seeking?E:Math.max(E,T)}return{prepare:u,start:x,stop:h,pause:f,resume:m,tick:g,stats:c,get active(){return t}}}var gi=new Xe,Ul=new Xe,Oh=new Xe,Fl=Math.floor,Ye=Math.PI,le="#eef7ff",xi="#8fe6ff",Nl="#e1baff",ke="#ffd696";var $t=(s,t=0,e=1)=>Math.min(e,Math.max(t,s)),Ol=s=>String(s).padStart(2,"0");function Yf(s,t=!1){let e=s.getContext("2d"),i,n,r,a,o=!0,l='"Bahnschrift","Noto Sans SC","Microsoft YaHei UI","PingFang SC",sans-serif';function c(y,et){s.width=y,s.height=et;let X=$t(y,1650,1920);r=Math.min(y/X,et/(X*.5625)),i=y/r,n=et/r,a=i/2,e.setTransform(r,0,0,r,0,0),e.lineCap="square",o=!0}function d(y,et,X,at=15,ct=le,_="left",mt=500,At=0){e.font=mt+" "+at+"px "+l,e.textAlign=_,e.textBaseline="middle",e.letterSpacing=At+"px",e.fillStyle="rgba(0,5,14,.84)",e.fillText(y,et+.65,X+1.26),e.fillStyle=ct,e.fillText(y,et,X)}function u(y,et,X=1.26,at=!1){e.beginPath(),e.moveTo(y[0],y[1]);for(let ct=2;ct<y.length;ct+=2)e.lineTo(y[ct],y[ct+1]);at?(e.fillStyle=et,e.fill()):(e.strokeStyle=et,e.lineWidth=X,e.stroke())}function h(y,et,X,at,ct,_){u([y,et,X,at],ct,_)}function f(y,et,X,at,ct=1.35,_=0,mt=2*Ye){e.strokeStyle=at,e.lineWidth=ct,e.beginPath(),e.arc(y,et,X,_,mt),e.stroke()}function m(y,et){gi.copy(y).project(et);let X=Ul.copy(y).applyMatrix4(et.matrixWorldInverse).z>=0,at=gi.x,ct=-gi.y;X&&(at=-at,ct=-ct,Math.abs(at)+Math.abs(ct)<1e-4&&(ct=1));let _=!X&&Math.abs(at)<.91&&Math.abs(ct)<.84,mt=Math.max(.001,Math.abs(at)/.91,Math.abs(ct)/.81);return _||(at/=mt,ct/=mt),[i*(.5+at*.5),n*(.5+ct*.5),_]}function x(y,et,X){e.save(),e.translate(y,et),e.rotate(Math.atan2(et-n*.5,y-a)),u([-4,-6,4,0,-4,6],X,1.7),e.restore()}let g=[[.48,4.52,"2187 \u5E74\uFF0C\u5730\u7403\u4E0E\u5F25\u7F57\u661F\u7684\u8DC3\u8FC1\u822A\u9053\u8C08\u5224\u7834\u88C2\u3002"],[4.75,8.47,"\u5F25\u7F57\u8230\u961F\u7A7F\u8FC7\u661F\u95E8\uFF0C\u56F4\u653B\u8FD1\u5730\u8F68\u9053\u4E0A\u7684\u6606\u4ED1\u53F7\u3002"],[8.67,12.3,"\u6DF1\u7A7A\u5F85\u547D\u7684\u5E94\u9F99\u53F7\u6536\u5230\u547D\u4EE4\uFF0C\u7ACB\u5373\u9A70\u63F4\u5730\u7403\u3002"]],p=new Path2D("M0 12 22 19 30 3 38 19 60 12 40 26 30 22 20 26Z M6 22 20 29 30 25 44 30 54 22 42 35 33 31 30 49 27 31 18 35Z"),E=new Path2D("M21 1C-2 11 2 34 21 42 12 32 10 15 21 1ZM27 1C50 11 46 34 27 42 36 32 38 15 27 1ZM0 23 20 19 24 10 28 19 48 23 28 25 24 36 20 25Z"),T=["M34 2 42 28 48 39 62 50 67 65 48 59 48 68 39 64 34 74 29 64 20 68 20 59 1 65 6 50 20 39 26 28Z M34 10V57M21 42 7 59 23 54 30 35M47 42 61 59 45 54 38 35M27 61 34 51 41 61M21 72H26M42 72H47","M34 1 44 35 62 29 54 53 45 62 39 57 34 71 29 57 23 62 14 53 6 29 24 35Z M34 14V55M11 35 25 45 30 34M57 35 43 45 38 34M19 61 23 68M49 61 45 68","M26 6H42L46 27 51 16H58L66 55 59 68 48 65 41 60 35 70 27 60 20 65 9 68 2 55 10 16H17L22 27Z M24 21 19 52 33 59 48 52 44 21M14 23 9 54 16 51M54 23 59 54 52 51M34 13V45M24 70H30M38 70H44","M34 4 47 30 56 15 64 23 61 59 46 48 40 65 34 70 28 65 22 48 7 59 4 23 12 15 21 30Z M23 31 34 20 45 31 34 48Z M12 26 14 44 21 38 M56 26 54 44 47 38 M33 56V64"].map(y=>new Path2D(y)),M=new Path2D("M-7 -6 0 -9 7 -6 V0 Q7 5 0 9 Q-7 5 -7 0Z"),R=["M5 -20 -15 3H-2L-6 20 15 -4H2Z","M-18 -13 0 -4 18 -13 12 0 5 4 0 18 -5 4 -12 0Z","M-14 -11 0 -17 14 -11V0Q14 9 0 18Q-14 9 -14 0Z M-8 -7V0Q-8 5 0 11Q8 5 8 0V-7L0 -11Z","M-5 -16H5V-5H16V5H5V16H-5V5H-16V-5H-5Z"].map(y=>new Path2D(y));function C(y,et,X,at,ct=1,_=0){e.save(),e.translate(et,X),e.scale(ct,ct),_?(e.strokeStyle=at,e.lineWidth=_,e.stroke(y)):(e.fillStyle=at,e.fill(y,"evenodd")),e.restore()}function I(y,et,X,at,ct="#020d1ec9"){let _=e.createLinearGradient(y-X,0,y+X,0);_.addColorStop(0,"transparent"),_.addColorStop(.24,ct),_.addColorStop(.76,ct),_.addColorStop(1,"transparent"),e.fillStyle=_,e.fillRect(y-X,et-at,2*X,2*at)}function F(y,et,X,at){e.save(),e.translate(y,et),e.scale(X,at);let ct=e.createRadialGradient(0,0,.22,0,0,1);ct.addColorStop(0,"#020d1ed2"),ct.addColorStop(.55,"#020d1e80"),ct.addColorStop(1,"transparent"),e.fillStyle=ct,e.fillRect(-1,-1,2,2),e.restore()}function A(y,et,X,at=!1){let ct=X==="\u7A7A\u683C"?25:X==="Shift"?31:14;return e.beginPath(),e.roundRect(y,et-14,ct*2,28,4),e.fillStyle=at?"#ffebb9":"#08172ca4",e.fill(),e.strokeStyle="#cbe4f2bd",e.lineWidth=1.45,e.stroke(),d(X,y+ct,et+1,X==="\u7A7A\u683C"?15:18,at?"#2e200f":le,"center",550,.5),ct*2+11}function w(y,et,X,at,ct,_,mt=!1){e.save(),e.translate(y,et),e.transform(mt?-1:1,0,mt?.4:-.4,1,0,0),e.fillStyle="#c0d3ea44",e.fillRect(0,0,X,at),e.fillStyle=_,e.fillRect(0,0,X*$t(ct),at),e.restore()}function U(y){let et=y.t;for(let[X,at,ct]of g)if(et>=X&&et<at){let _=n*.919,mt=$t((et-X)/.36)*$t((at-et)/.33);e.save(),e.globalAlpha=mt,I(a,_,485,38,"#01071389"),d(ct,a,_,28,le,"center",500,1.85),e.restore()}if(et>12.63&&et<14.19){e.save(),e.globalAlpha=$t((et-12.63)*4)*$t((14.19-et)*4);let X=n*.875;h(71,X-47,71,X+6,xi,2),d("\u5E94\u9F99\u53F7  /  \u8DC3\u8FC1\u51C6\u5907",90,X-34,21,le,"left",540,3.6),d("YINGLONG     /     01",90,X,14,xi,"left",470,2.8),e.restore()}if(et>14.23&&et<15.97){e.save(),e.globalAlpha=$t((et-14.23)*4.51)*$t((15.96-et)*3.23);let X=n*.276;d("\u524D\u5F80\u4E3B\u6218\u573A\u6551\u63F4\uFF01",a+7,X,34,le,"center",600,5),d("ORBITAL  RELIEF",a,X+41,14,xi,"center",440,5);for(let at of[-1,1])h(a+at*185,X,a+at*(185+$t((et-14.29)*2.5)*80),X,"#caf1ffaf",1.45);e.restore()}}function W(y,et){let at=a,ct=y.t,_=["\u62E6\u622A\u654C\u65B9\u5148\u9063\u961F","\u5411\u65AD\u73AF\u53F7\u63A8\u8FDB","\u51FB\u7834\u8282\u70B9  "+y.brokenNodes+"/3",y.reactor.active?"\u53CD\u5E94\u5806\u5F31\u70B9  \xD75":"\u653B\u51FB\u4EFB\u610F\u8230\u4F53"][y.phase];d("0"+(1+y.phase),62,64,32,xi,"left",550,1.1),h(111,47,104,76,"#ccdee694",1.22),d(y.returning?"\u8FD4\u56DE\u8865\u7ED9\u533A":_,129,63,23.5,le,"left",630,1.7);let mt=$t(y.progress),At=$t(1-(ct-y.progressAt)/.59);for(let xt=0;xt<4;xt++){let ht=62+xt*60,D=y.phase>xt?1:xt===y.phase?mt:0;if(w(ht,97,54,4,D,xi),xt!==y.phase||!D)continue;let B=ht+D*54;h(B-2,98.5,B,98.5,le,4);let q=$t((ct-y.phaseAt)%2.2/1.62);if(q<1&&D>.06){e.save(),e.globalAlpha*=Math.sin(q*Ye)*(.62+.38*At);let z=ht+(B-ht-3)*q;h(z,99,z+3,99,le,4),e.restore()}}for(let xt of[!0,!1]){let ht=xt?y.home:y.bossOpen?y.body:y.boss,D=xt?xi:y.bossOpen?ke:"#ff897d",B=xt?-1:1,q=at+B*277,z=xt?"left":"right",ut=xt?ct-y.homeHit:y.hitCapital?ct-y.hitTime:2,b=$t(ht.hp/ht.max);d(xt?"\u6606\u4ED1\u53F7":y.bossOpen?"\u65AD\u73AF\u8230\u4F53":"\u65AD\u73AF\u53F7",q,56,20,le,z,600,2.4);let v=Math.ceil(b*100);if(!xt&&y.bossOpen?d(v+"%   "+Math.ceil(ht.hp)+"/"+ht.max,at+31,56,19,ut<.11?le:D,"left",580,.3):(d(v+"%",at+B*31,56,24,ut<.11?le:D,xt?"right":"left",560,.9),C(M,at+B*(v===100?106:v>9?92:78),54,D,.95,1.65)),!xt&&y.phase===2)for(let L of y.nodes)w(at+31+L.id*84,80,78,5,L.hp/L.max,L===y.current?ke:D);else w(q,80,247,5,b,ut<.097?le:D,!xt);xt?(C(p,q-62,42,D,.8),f(q-38,60.4,15.2,D,1.33)):C(E,q+15,41,D,.94)}h(at-5,75,at+5,49,"#d0e5f299",1.4),d(Ol(Fl(et/60))+":"+Ol(Fl(et)%60),i-62-141,63,22,le,"right",530,1.05),h(i-62-119,54,i-62-119,72,"#ccdbe276",1.35),d("\u51FB\u6BC1",i-62-97,62,18,"#cadaea","left",500,1.4),d(Ol(y.score),i-62,63,23,le,"right",550,.72),y.chain>1&&ct-y.lastKill<3.8&&d("\u8FDE\u51FB  \xD7 "+Ol(y.chain),i-62,99,20,ke,"right",560,1.2)}function J(y,et,X){let at=y.inSeat,ct=at?Math.min(i*.12,a-620):64,_=at?n*.85:n-60,mt=X?"#ff9473":xi;at&&F(ct+177,_-49,280,94),C(T[y.slot],ct,_-78,mt+"24"),C(T[y.slot],ct,_-78,mt,1,1.84),d(y.shipSpec.name+"\u53F7",ct+89,_-80,23.5,le,"left",630,2),d((y.velocity.length()*17.3).toFixed(0),ct+315,_-79,21,le,"right",530,1),d("m/s",ct+364,_-79,17,"#d8e7f0","right"),d("\u62A4\u76FE",ct+89,_-39,18.6,mt,"left",540,1.1),d(Math.ceil(y.barrier/y.shipSpec.shield*100)+"%",ct+364,_-38,27,mt,"right",620,.33);for(let At=0;At<5;At++)w(ct+89+At*55,_-6,52,7,et*5-At,mt)}function K(y,et){let X=y.t,at=y.shipSpec,ct=Math.max(0,at.dash+y.lastDash-X),_=et?y.energy:1-ct/at.dash,mt=et?y.ultAt:y.dashAt,At=et&&y.skillEnd>X,xt=mt?y.chargeFraction(et):_,ht=!mt&&(et?y.energy>=.999:ct===0),D=et?(1-_)*at.cool:ct,B=ht?$t(1-(X-(et?y.ultGlow:y.dashGlow))/1.38):0,q=a+(et?52:-187),z=y.inSeat?n*.816:n-72,ut=mt&&xt>=1,b=ut||ht,v=b?"#ffe49b":mt?xi:At?ke:"#b9c8d7";if(b||mt){if(e.save(),b){let Y=.5+.5*Math.sin(X*(ut?7.4:2.9)+(et?1.6:0)),it=e.createRadialGradient(q,z,0,q,z,60);it.addColorStop(0,"#271604de"),it.addColorStop(.38,"#603304ce"),it.addColorStop(.5,"#ffb82e82"),it.addColorStop(1,"#ff9a3300"),e.globalAlpha*=Math.min(1,.7+.28*Y+B*.36),e.fillStyle=it,e.fillRect(q-60,z-60,120,120);let Z=X*(ut?4.2:1.76)*(et?-1:1);for(let lt=0;lt<2;lt++){let N=Z+lt*Ye;f(q,z,34,"#ffb642",2.2,N-.85,N),f(q,z,34,"#fff4cd",3.1,N-.16,N)}}(B>0||mt)&&(e.globalAlpha*=mt?.74:.88*B,f(q,z,33+(mt?3:24*(1-B)),v,1.8),mt||f(q,z,28+12*(1-B),v,1.35)),e.restore()}if(f(q,z,28,"#c7ddf343",2.4),xt>.002&&f(q,z,28,v,2.7,-Ye/2,2*Ye*$t(xt)-Ye/2),et)C(R[y.slot],q,z,v);else for(let Y of[0,9])u([q-14,z+5+Y,q,z-9+Y,q+14,z+5+Y],v,2.8);let L=A(q+46,z-16,et?"R":"\u7A7A\u683C",b);d(et?at.skill:"\u95EA\u8DC3",q+46+L,z-16,20,le,"left",550,1.15),ht&&f(q+50,z+19,1.45,v,3.3),d(mt?ut?et?"\u677E\u5F00\u91CA\u653E":"\u677E\u5F00\u95EA\u8DC3":"\u84C4\u529B "+Math.floor(xt*100)+"%":At?"\u751F\u6548 "+(y.skillEnd-X).toFixed(1)+" s":ht?"\u5C31\u7EEA":D.toFixed(1)+" s",q+(ht?63:46),z+19,18,v,"left",540,1.14)}function rt(y,et,X,at){let[ct,_,mt]=m(X.p,et);if(at&&!mt&&!y.returning&&y.barrier>y.shipSpec.shield*.4){let L=ct>a+19?i-155:155,Y=$t(_,181,n-(y.inSeat?375:336));I(L,Y+8,136,34,"#02102287"),e.save(),e.translate(L,Y-3),e.rotate(Math.atan2(_-n*.5,ct-a)-Ye/2);for(let it of[-4,4])u([-10,it,0,6+it,10,it],xi,2);e.restore(),d("\u6606\u4ED1\u53F7  "+(y.pos.distanceTo(X.p)*.0173).toFixed(1)+" km",L,Y+24,16,xi,"center",550,.68);return}let At=$t(ct,58,i-58),xt=$t(_,145,n-(y.inSeat?310:201)),ht=at?xi:ke,D=Math.hypot(At-a,xt-n*.47),B=At>i-301?-1:At<302?1:At<a?-1:1,q=xt<181?1:-1,z=D<160?185:141,ut=At+B*z,b=xt+q*56,v=B<0?"right":"left";mt?D>32&&u([At-10,xt,At,xt-10,At+10,xt,At,xt+10,At-10,xt],ht,1.7):x(At,xt,ht),u([At+B*(D<45?40:10),xt,At+B*(z-74),xt,ut-18*B,b,ut,b],ht+"cf",1.57),d(at?y.docked?"\u8865\u7ED9\u533A":"\u6606\u4ED1\u53F7":"\u65AD\u73AF\u53F7",ut+B*14,b-12,19,ht,v,600,1.5),d((y.pos.distanceTo(X.p)*.0173).toFixed(1)+" km",ut+B*14,b+14,17,le,v,500,.8)}function k(y,et,X,at){let ct=[];for(let _ of y.nodes){if(!_.active||_===X)continue;let[mt,At,xt]=m(_.p,et),ht=_===y.current,D=$t(mt,79,i-79),B=$t(At,145,n-205),q=ht?"#ffe8a7":ke;if(e.save(),e.globalAlpha*=ht?1:.84,!xt)x(D,B,q);else{let ut=ht?16:11;u([D-ut,B,D,B-ut,D+ut,B,D,B+ut,D-ut,B],q,2),ht&&f(D,B,22+2*Math.sin(y.t*3.6),q+"81",1.4)}let z=B+(B>n*.68?-39:39);for(let[ut,b]of ct)Math.abs(ut-D)<122&&Math.abs(b-z)<40&&(z+=B>n*.5?-43:43);ct.push([D,z]),F(D,z,91,38),d("0"+(1+_.id)+"   "+Math.ceil(_.hp/_.max*100)+"%",D,z-3,17,q,"center",630,.86),at(D-37,z+12,74,3.6,_.hp/_.max,q),ht&&d((_.p.distanceTo(y.pos)*.0173).toFixed(1)+" km",D,z+31,15,le,"center",550,.6),e.restore()}}function tt(y,et,X){let at=y.t,ct=y.r.cam,_=a,mt=n*(.5-y.bore*.5/y.r.u.tanFov.value),At=y.shipSpec,xt=y.target,ht=xt,D=y.route;if(y.home.active&&rt(y,ct,y.home,!0),y.phase<2&&y.boss.active&&rt(y,ct,y.boss,!1),ee(y,ct,ht),y.phase===2&&k(y,ct,ht,X),et&&!y.docked&&y.alive)for(let z=0;z<Ne.length;z++){let ut=y.roster[z];if(z===y.slot||!ut.alive||ut.repair)continue;let[b,v,L]=m(ut.p,ct);if(!L||v<193||v>n*.73||Math.hypot(b-_,v-mt)<158)continue;let Y="#95eaff",it=v-41;u([b-5,it,b,it-5,b+5,it,b,it+5,b-5,it],Y,1.5),d(Ne[z].name+"  "+(y.pos.distanceTo(ut.p)*.0173).toFixed(1)+" km",b+12,it,16,Y)}if(y.inSeat){let z=_+$t(y.strafe,-1,1)*3;for(let ut=-3;ut<=3;ut++)for(let b of[-1,1]){let v=mt+29*ut,L=b*235;h(z+L,v,z+L-b*(ut?ut%2?11:17:34),v,ut?"#c5f5ff60":"#c5f5ffa9",ut?1.3:1.97)}e.save(),e.setLineDash([2,6]),f(_,mt,37,"#bcf5ff94",1.2),e.restore()}let B=xt?"#fff4d3":le;for(let z=0;z<4;z++){let ut=z*Ye*.5;f(_,mt,21+y.recoil*6,B,1.85,ut+.39,ut+1.18),y.hitmark>0&&h(_+Math.cos(ut+.78)*28,mt+Math.sin(ut+.78)*28,_+Math.cos(ut+.78)*40,mt+Math.sin(ut+.78)*40,ke,2.6)}for(let z of[-1,1])h(_+29*z,mt,_+41*z,mt,"#e3fcff",1.7);if(h(_,mt+28,_,mt+35,"#e3fcff",1.6),f(_,mt,1.3,le,2.3),ht?.active){let[z,ut,b]=m(ht.p,ct),v=y.pos.distanceTo(ht.p);if(b&&ut>112&&ut<n*.87){let L=ht.kind==="alien",Y=$t(ht.hit*n*.67/(y.r.u.tanFov.value*(v+12)),L?35:58,107),it=L?"#ff827a":ke,Z=L?Y*.8:Y;for(let N of[-1,1])for(let st of[-1,1])u([z+N*(Y-14),ut+st*Z,z+N*Y,ut+st*Z,z+N*Y,ut+st*(Z-14)],it,2.55);X(z-39,ut-Z-15,78,4,ht.hp/ht.max,it),ht.hp||d("\u5DF2\u7834\u76FE",z,ut-Z-33,15,"#ff9a83","center",600);let lt=(L?"":ht.name+(ht===y.reactor?" \xD75":"")+"   ")+(v*.0173).toFixed(1)+" km";d(lt,$t(z,105,i-105),ut+Z+26,18,le,"center",550,.8)}}if((y.phase>=2||!xt&&D?.kind==="alien"&&!y.inRange(D))&&D?.active&&D.kind!=="node"&&D!==ht&&D!==y.home&&!y.returning){let[z,ut,b]=m(D.p,ct),v=D.p.distanceTo(y.pos),L=$t(ut,141,n-(y.inSeat?325:191));b?u([z-12,L,z,L-12,z+12,L,z,L+12,z-12,L],ke,1.9):x(z,L,ke);let Y=D.kind==="alien"?"\u62E6\u622A":D===y.reactor?"\u53CD\u5E94\u5806\u5F31\u70B9 \xD75":D.name;D===y.reactor&&b&&f(z,L,24+Math.sin(at*5)*4,ke,2),d(Y+"  "+(v*.0173).toFixed(1)+" km",$t(z,140,i-140),L+30,17,ke,"center")}if(y.hitValue>0&&at-y.hitTime<.36){let z=(at-y.hitTime)/.36;e.save(),e.globalAlpha*=1-z*z,d((y.hitWeak?"\u5F31\u70B9  ":"")+"\u2212"+y.hitValue.toFixed(1),_+52,mt-26-z*26,y.hitWeak?25:20,ke,"left",600,.73),e.restore()}if(y.dashAt||y.ultAt){for(let z of[!1,!0])if(z?y.ultAt:y.dashAt){let ut=y.chargeFraction(z);f(_,mt,z?49:43,z||ut===1?ke:xi,2.7,-Ye/2,Ye*2*ut-Ye/2)}}}let H=[],pt=[],ft=[],Pt=[],Ht=new Xe;function ee(y,et,X){let at=e.globalAlpha,ct=n/(2*y.r.u.tanFov.value),_=n*.5,mt=et.matrixWorldInverse.elements,At=0;pt.length=ft.length=Pt.length=0;for(let D of y.interceptors){if(!D.active||y.t<D.depart)continue;Ht.subVectors(D.p,y.pos);let B=Ht.length(),q=y.t-D.attackedAt<1.25,z=q||D===X||D===y.route;if(!z&&B>2900)continue;let ut=-(mt[2]*Ht.x+mt[6]*Ht.y+mt[10]*Ht.z),b=ut<0;gi.copy(D.p).applyMatrix4(et.matrixWorldInverse);let v=Math.max(.001,-gi.z),L=a+gi.x*ct/v,Y=_-gi.y*ct/v,it=!b&&L>39&&L<i-39&&Y>64&&Y<n-50,Z=1/(1+(B/535)**1.65),lt=H[At]||(H[At]={});if(At++,lt.d=B,lt.back=b,lt.n=1,lt.priority=z,lt.attack=q,lt.prox=Z,lt.alpha=$t(Math.max(z?.9:.2,.14+Z*.98)),lt.rank=b?B:B-(q?2700:z?1800:D.escort||D.defend?320:0),it){if(D===X&&Y>112&&Y<n*.87||(lt.x=L,lt.y=$t(Y-$t(D.hit*ct*.8/v+17,20,82),120,n-68),lt.y>(y.inSeat?n*.69:n-195)&&(Math.abs(lt.x-a)<244||lt.x<(y.inSeat?i*.12:60)+390||lt.x>(y.inSeat?i*.82:i-155)-108))||!z&&y.t-y.phaseAt<3.25&&Math.abs(L-a)<253&&Math.abs(lt.y-n*.217)<48)continue;pt.push(lt);continue}let N=b?mt[0]*Ht.x+mt[4]*Ht.y+mt[8]*Ht.z:gi.x,st=b?Math.max(14,-ut*.79):-gi.y;if(Math.abs(N)+Math.abs(st)<.001&&(st=1),b){let j=Math.atan2(N,st);lt.x=a+(a-383)*j/(Ye*.5),lt.y=(y.inSeat?n*.696:n-153)-13*Math.abs(j),y.barrier<=y.shipSpec.shield*.4&&Math.abs(lt.x-a)<293&&(lt.x=a+Math.sign(j||1)*293),lt.angle=Math.atan2(st,N)}else{let j=Math.max(1e-5,Math.abs(N)/(a-36),Math.abs(st)/(st>0?_-142:_-127));lt.x=a+N/j,lt.y=_+st/j,lt.angle=Math.atan2(st,N),lt.y>n-246&&(lt.y=y.inSeat?n*.66:n-251),lt.x<325&&lt.y<128&&(lt.y=128)}let bt=ft.findIndex(j=>j.back===b&&Math.abs(lt.x-j.x)<81&&Math.abs(lt.y-j.y)<58);bt<0?ft.push(lt):lt.rank<ft[bt].rank?(lt.n+=ft[bt].n,ft[bt]=lt):ft[bt].n++}let xt=(D,B)=>D.rank-B.rank;pt.sort(xt),ft.sort(xt),e.save(),e.lineJoin="round",e.lineCap="round";for(let D of pt){if(Pt.length>=18)break;let{x:B,y:q}=D;if(!D.priority&&Pt.some(b=>Math.abs(B-b.x)<49&&Math.abs(q-b.y)<35))continue;Pt.push(D),e.globalAlpha=at*D.alpha;let z=6+5.6*D.prox+(D.attack?1.9*Math.sin(y.t*10):0),ut=[B-z,q-z*.59,B,q,B+z,q-z*.59];u(ut,"#120511df",3.3+1.59*D.prox),u(ut,D.attack?"#ffdb99":"#ff6558",1.92+1.15*D.prox),(D.prox>.5||D.priority)&&h(B-1,q-5,B+1,q-5,D.attack?"#fff5cb":"#ff9a77",1.9)}let ht=!1;for(let D of ft){let{x:B,y:q,back:z}=D,ut=z&&!ht;e.globalAlpha=at*Math.max(ut?.94:z?.66:.36,D.alpha),e.save(),e.translate(B,q),e.rotate(D.angle);let b=7+4*D.prox;for(let v=0;v<(z?2:1);v++){let L=5-v*7,Y=[L-b*.77,-b*.7,L,0,L-b*.77,b*.7];u(Y,"#100915dc",5),u(Y,D.attack?"#ffdf8b":"#ff695d",2.5)}e.restore(),ut?(u([B-62,q-39,B+62,q-39,B+54,q-14,B-54,q-14],"#130c13de",1,!0),h(B-61,q-39,B+61,q-39,"#ff695e",1.42),d("\u540E\u65B9  "+(D.d*.0173).toFixed(1)+" km",B,q-26,14,"#ffc0af","center",600,.62),ht=!0):!z&&D.n>1&&D.d<920&&d("\xD7"+D.n,B-21*Math.cos(D.angle),q-22*Math.sin(D.angle),12,"#ffb5a7","center",550)}e.restore()}function pe(y){let et=y.t-y.phaseAt-(y.phase===0?.48:0);if(et<0||et>2.86||y.solved||y.failed||y.transferAt)return;let X=1-(1-$t(et/.45))**3,at=$t((2.86-et)/.48),ct=n*.217-14*(1-X)-8*(1-at),_=y.phase===3?ke:xi;e.save(),e.globalAlpha*=X*at;let mt=e.createLinearGradient(a-300,0,a+300,0);mt.addColorStop(0,"#06132400"),mt.addColorStop(.5,"#03101edc"),mt.addColorStop(1,"#06132400"),e.fillStyle=mt,e.fillRect(a-300,ct-40,600,85);for(let At of[-1,1])h(a+At*137,ct-9,a+At*(137+90*X),ct-9,_,1.36),h(a+At*126,ct-6,a+At*130,ct-12,_,2.08);d("0"+(y.phase+1)+"   /   "+fh[y.phase][0],a,ct-9,25,le,"center",600,4.8),d(fh[y.phase][1],a,ct+23,15,_,"center",500,2.1),e.restore()}function se(y){let et=e.createLinearGradient(0,0,0,y);et.addColorStop(0,"#020910bf"),et.addColorStop(1,"#070e1500"),e.fillStyle=et,e.fillRect(0,0,i,y);let X=e.createLinearGradient(0,n,0,n-y);X.addColorStop(0,"#000814cc"),X.addColorStop(1,"#040b1200"),e.fillStyle=X,e.fillRect(0,n-y,i,y)}function nt(y){let et=y.t,X=Math.sqrt(y.interference),at=et<y.coverUntil||y.slot===2&&y.skillEnd>et;e.save(),e.lineCap="round",e.lineJoin="round";let ct=e.globalAlpha*(at?.48:1)*(.3+.7*X);for(let _=0;_<6;_++){let mt=et*(2.8+.14*_)+_*.55,At=mt-Fl(mt),xt=(.27+.73*Math.sin(At*Ye))*(_<2?1:_<4?.8:.62),ht=Fl(mt)*1664525+_*1013904223>>>0,D=()=>(ht=Math.imul(ht,1664525)+1013904223>>>0)/4294967296;e.save(),e.globalAlpha=ct*xt;let B=_%2?1:-1,q=_>=4;q?(e.translate(i*(.12+D()*.76),B===1?0:n),e.rotate(B*Ye*.5)):(e.translate(B===1?0:i,n*((_<2?.15:.55)+D()*.31)),e.scale(B,1));let z=(q?103:176)*(.46+.8*X)*(.79+.26*D()),ut=(D()-.5)*z*1.8,b=e.createRadialGradient(0,0,0,0,0,z*1.34);b.addColorStop(0,"#ddfaffb0"),b.addColorStop(.18,"#56c8ff62"),b.addColorStop(.49,"#3564ff29"),b.addColorStop(1,"#2633ff00"),e.fillStyle=b,e.fillRect(0,-z*1.35,z*1.35,z*2.7);let v=new Path2D,L=new Path2D;v.moveTo(-5,0);let Y=0;for(let it=1;it<=22;it++){let Z=it/22;Y=Y*.83+(D()-.5)*z*.12;let lt=z*Z+(D()-.5)*14,N=ut*Z+Y+Math.sin(17*Z+At)*7;if(v.lineTo(lt,N),it%5===1&&it<19){L.moveTo(lt,N);let st=(D()-.5)*24;for(let bt=1;bt<8;bt++)L.lineTo(lt+z*bt*.036+D()*11,N+st*bt+(D()-.5)*22)}}e.strokeStyle="#428dff3b",e.lineWidth=12,e.stroke(v),e.strokeStyle="#66c9ff9c",e.lineWidth=4.8,e.stroke(v),e.strokeStyle="#adf4ffd4",e.lineWidth=1.3,e.stroke(L),e.strokeStyle="#eeffff",e.lineWidth=2,e.stroke(v),e.restore()}e.restore()}function vt(y,et){if(o&&e.clearRect(0,0,i,n),o=!1,y.interference>.005&&y.alive&&!y.solved&&!y.failed&&(nt(y),o=!0),et)return;let X=y.t;if(X<Zt){o=!0,U(y);return}let at=X-Zt;if(at<.31)return;o=!0;let ct=$t((at-.31)*2.21)*(y.solved?$t(1-(X-y.solvedAt)*.42):1);e.globalAlpha=ct,se(n*.209);let _=a,mt=n*(.5-y.bore*.5/y.r.u.tanFov.value),At="#ff886f",xt="#8ef7d6",ht=(N,st,bt,j,Rt,Bt,Dt=1)=>{let Mt=bt/Dt,St=Dt>1?2:0;e.fillStyle="#071221c2",e.fillRect(N-1,st-1,bt+2,j+2);for(let P=0;P<Dt;P++)e.fillStyle="#566b805e",e.fillRect(N+P*Mt,st,Mt-St,j),e.fillStyle=Bt,e.fillRect(N+P*Mt,st,(Mt-St)*$t(Rt*Dt-P),j)},D=y.current,B=y.shipSpec,q=$t(y.barrier/B.shield),z=q<=.4&&y.alive&&!y.solved&&!y.failed,ut=y.roster.some((N,st)=>N.alive&&st!==y.slot),b=!!y.io.keys.Tab;if(z||y.hurt>.04){let N=e.createRadialGradient(_,n*.48,n*.22,_,n*.48,Math.hypot(_,n*.55)),st=z?.43+.28*(1-q/.4)+.1*Math.sin(X*5.1):y.hurt*.54;N.addColorStop(0,"transparent"),N.addColorStop(.66,z?"#ac141e38":"#3970cc12"),N.addColorStop(1,z?"#e40920ed":"#58a8f38f"),e.globalAlpha=ct*st,e.fillStyle=N,e.fillRect(0,0,i,n),e.globalAlpha=ct}if(W(y,at),!b&&!y.failed&&!y.solved&&!y.transferAt&&tt(y,z,ht),!b&&!y.failed&&!y.solved&&!y.transferAt){J(y,q,z),y.inSeat&&F(_,n*.816,323,74),K(y,!1),K(y,!0);let N=y.inSeat?n*.816:n-72;h(_-7,N-19,_-7,N+19,"#d3e8f951",1.2)}let v=b?Math.min(n*.316,314):y.inSeat?78:84,L=b?_:y.inSeat?i*.824:i-152,Y=b?n*.49:y.inSeat?n*.789:n-132,it=b?Math.max(1160,y.pos.distanceTo(y.boss.p)*1.13,y.pos.distanceTo(y.home.p)*1.13):1160,Z=[];e.save(),e.translate(L,Y),e.beginPath(),e.arc(0,0,v,0,2*Ye),e.fillStyle=b?"#04101bec":"#03101ca6",e.fill(),f(0,0,v,"#a6d6e18a",1.22),f(0,0,v*.53,"#7898ad73",1);for(let N=0;N<36;N++){let st=Math.sin(N*Ye/18),bt=Math.cos(N*Ye/18),j=v-(N%9?3:8);h(bt*j,st*j,bt*v,st*v,"#9cc6d78c",1.13)}u([-v*.55,-v*.82,0,0,v*.55,-v*.82],"#c0daed72",1.1);function lt(N,st,bt=2.75,j=0){let Rt=N.p.x-y.pos.x,Bt=N.p.z-y.pos.z,Dt=Math.cos(y.yaw),Mt=Math.sin(y.yaw),St=Rt*Dt-Bt*Mt,P=Rt*Mt+Bt*Dt,dt=Math.max(it,Math.hypot(St,P));St*=v*.91/dt,P*=v*.91/dt,j?u([St-bt,P,St,P-bt,St+bt,P,St,P+bt],st,1.38,!0):(e.beginPath(),e.arc(St,P,bt,0,Ye*2),e.fillStyle=st,e.fill()),b&&N.kind!=="node"&&N.name&&!N.formation&&N.kind!=="alien"&&!Z.some(wt=>wt.o===N)&&Z.push({o:N,x:St,y:P,col:N===D?ke:st})}for(let N of y.fleet.ships)N.active&&(b||N.p.distanceToSquared(y.pos)<it*it)&&lt(N,N.alien?"#ff8576":"#94dcff",N.alien?3.85:2.95,N.alien?1:0);for(let N=0;N<Ne.length;N++)N!==y.slot&&y.roster[N].alive&&lt(y.roster[N],xt,3.84,1);if(y.home.active&&lt(y.home,xi,5.7,1),y.boss.active&&lt(y.boss,ke,b?7:5.5,1),y.phase===2)for(let N of y.nodes)N.active&&lt(N,Nl,3.1,1);if(D&&D.active&&y.phase>=2&&lt(D,ke,5,1),u([-7,8,0,-10,7,8,0,5],le,1,!0),b){for(let N of[-1,1]){let st=Z.filter(j=>N<0?j.x<0:j.x>=0).sort((j,Rt)=>j.y-Rt.y),bt=-v*.78;st.forEach((j,Rt)=>{let Bt=Math.max(bt,Math.min(j.y,v*.78-30*(st.length-Rt-1)));bt=Bt+30;let Dt=N*(v+(t?6:17));u([j.x,j.y,Dt-N*26,Bt,Dt,Bt],j.col+"98",1.14),d(t?j.o.name.replace(/ +/g,"").replace("\u65AD\u73AF",""):j.o.name,Dt+N*(t?3:8),Bt,t?10.5:15,j.col,N===1?"left":"right",500,t?0:.8)})}d("\u6218\u672F\u5730\u56FE    /    \u8230\u9996\u671D\u4E0A",0,-v-20,16,le,"center",500,1.74),d("\u53CB\u8230",-103,v+40,14,xi,"center"),d("\u654C\u8230",-2,v+40,14,At,"center"),d("\u9996\u8981\u76EE\u6807",99,v+40,14,ke,"center")}if(b&&d("\u611F\u77E5\u534A\u5F84   /   "+(it*.0173).toFixed(1)+" km",0,v+14,12,xi,"center",550,1.25),e.restore(),z&&!b&&!y.docked){let N=ut?"G":"B",st=.5+.5*Math.sin(X*6.1),bt=n*.646,j=ut?Math.max(0,y.nextSwitch-X):0,Rt=ut?j?"\u6362\u8230\u51C6\u5907\u4E2D":"\u7ACB\u5373\u6362\u8230":"\u7ACB\u5373\u8FD4\u822A",Bt=y.barrier?"\u62A4\u76FE\u4EC5\u5269 "+Math.ceil(q*100)+"%":"\u62A4\u76FE\u5DF2\u7834  \xB7  \u518D\u4E2D\u4E00\u51FB\u5373\u6BC1";e.save(),e.translate(_,bt),I(0,0,224,46,"#250b08ea");let Dt=y.barrier?"#ff9666":"#ff5948";e.shadowColor=Dt,e.shadowBlur=8+8*st;let Mt=e.createLinearGradient(-202,0,202,0);Mt.addColorStop(0,"transparent"),Mt.addColorStop(.3,Dt),Mt.addColorStop(.5,"#ffe3c6"),Mt.addColorStop(.7,Dt),Mt.addColorStop(1,"transparent");for(let P of[-1,1])h(-202,P*46,202,P*46,Mt,1.8);let St=28+2.05*st;e.fillStyle=j?"#b79793":"#fff3d8",e.beginPath(),e.roundRect(-97-St,-St,St*2,St*2,5),e.fill(),e.shadowBlur=0,e.fillStyle="#440913",e.textAlign="center",e.textBaseline="middle",e.font="bold 39px "+l,e.fillText(N,-97,2),d(Rt+(j?"  "+j.toFixed(1)+" s":""),-48,-11,j?22:28,"#fff4e6","left",650,2.8),d(Bt,-48,19,16.6,"#ffc6ae","left",550,1.1),e.restore()}else if(!b&&!y.failed&&!y.solved&&X-y.switchedAt<1.83){let N=X-y.switchedAt,st=Ne[y.originSlot];if(st){e.save(),e.globalAlpha*=$t(N*6)*$t((1.83-N)*3);let bt=n*.222;d(st.name+"\u53F7   \u203A   "+B.name+"\u53F7",_,bt,23,le,"center",600,2),d("\u63A5\u7BA1\u8DDD\u79BB    "+(y.swapRange*.0173).toFixed(1)+" km",_,bt+29,14,xt,"center",550,1.4);let j=$t(N/y.swapDuration);h(_-92,bt-23,_+92,bt-23,"#6892a663",1.65),h(_-92,bt-23,_-92+j*184,bt-23,xt,2.1),e.restore()}}if(!b&&!y.failed&&!y.solved){let N=y.ray,st=N.arc,bt=N.until,j=y.incoming,Rt=bt>0&&y.alive,Bt=j&&j.end>X;if(Rt){let St=N.locked&&N.safe,P=N.locked&&!St,dt=St?xt:P?"#ffbd77":"#ff866c",wt=n*(y.inSeat&&!z?.625:.315),Ut=.55+.27*Math.sin(X*(P?14:7));e.save(),e.translate(_,wt),I(0,0,365,49,St?"#05211ee3":P?"#360f09df":"#240910d9"),e.shadowColor=dt,e.shadowBlur=7+Ut*5;for(let fe of[-1,1]){let ce=e.createLinearGradient(-285,0,285,0);ce.addColorStop(0,"transparent"),ce.addColorStop(.5,dt),ce.addColorStop(1,"transparent"),h(-285,fe*50,285,fe*50,ce,1.37)}e.shadowBlur=0,gi.set(1,0,0).applyQuaternion(y.control),Ul.set(0,1,0).applyQuaternion(y.control),Math.abs(gi.dot(N.direction))>.999&&gi.crossVectors(Ul,N.direction),gi.addScaledVector(N.direction,-gi.dot(N.direction)).normalize(),Oh.crossVectors(N.direction,gi);let yt=Ul.dot(Oh)<0?-1:1,ot=27/Math.max(N.dangerRadius,N.range*.72),Vt=N.offset.dot(gi)*ot,jt=-N.offset.dot(Oh)*ot*yt;if(f(-223,0,27,"#ff866c",1.9),e.fillStyle="#ff482e3c",e.fill(),f(-223,0,27*bt/N.duration,"#ffb49c85",1.5),h(-255,0,-191,0,"#ffd1bd70",1.1),P)for(let fe of[-1,1])u([-223+fe*35,-5,-223+fe*41,0,-223+fe*35,5],dt,2);if(f(-223+Vt,jt,4.8,"#06101b",2),e.fillStyle=St?xt:le,e.fill(),d(St?"\u5DF2\u8131\u79BB":P?"\u5C04\u7EBF\u5B9A\u5411":"\u4E3B\u8230\u9501\u5B9A",-157,-17,25,dt,"left",650,2.3),d(Math.max(.1,bt).toFixed(1)+" s",-18,-17,26,le,"left",600,1),d("\u534A\u5F84 "+Math.round(N.dangerRadius*17.3)+" m",89,-16,17,dt,"left",540,.45),A(-157,19,"Shift",P),d("+",-81,19,20,le,"center"),A(-57,19,"A",P),d("/",-17,19,18,le,"center"),A(-2,19,"D",P),d(St?"\u4FDD\u6301\u8DDD\u79BB":P?"\u7ACB\u5373\u4FA7\u63A8":"\u51C6\u5907\u89C4\u907F",48,19,19,le,"left",570,1.6),N.pair&&d(N.second?"\u8FDE\u53D1 2/2":"\u8FDE\u53D1 1/2",158,19,17,ke,"left",650,.55),ht(-155,46,310,3,bt/N.duration,dt),e.restore(),y.inSeat){let[fe,ce,Ji]=m(N.source,y.r.cam);if(Ji)for(let yi=0;yi<4;yi++)f(fe,ce,53+bt*14,dt,2,yi*Ye/2+.18,(yi+1)*Ye/2-.18)}}else if(N.followup&&y.alive){let St=n*.315;I(_,St,224,24,"#340e0ae3"),d("\u7B2C\u4E8C\u53D1\u5373\u5C06\u9501\u5B9A    "+Math.max(.1,y.nextPulse-X).toFixed(1)+" s",_,St,20,ke,"center",620,1.15)}else if(st.active&&y.alive){let St=st.fire-X,P=n*.316,dt=st.warn?st.safe:!st.hit,wt=dt?xt:"#9edaff";if(I(_,P,286,st.warn?44:26,"#04132de8"),st.warn){let Ut=$t(St/(st.fire-st.at));if(d(dt?"\u5DF2\u79BB\u5F00\u653E\u7535\u533A":"\u8FDC\u7A0B\u7535\u5F27\u9501\u5B9A",_-40,P-14,23,wt,"center",630,1.65),d(Math.max(.1,St).toFixed(1)+" s",_+89,P-14,23,le,"center",600),d(dt?"\u4FDD\u6301\u8DDD\u79BB":"Shift  +  A / D    \u4FA7\u63A8\u8EB2\u907F",_,P+16,17,le,"center",550,1),ht(_-134,P+40,268,3,Ut,wt),!dt)for(let yt of[-1,1]){let ot=63+Ut*21;u([_+yt*ot,mt-10,_+yt*(ot+12),mt,_+yt*ot,mt+10],wt,2.4)}}else d(dt?"\u5DF2\u907F\u5F00\u7535\u5F27":st.loss?"\u7535\u5F27\u547D\u4E2D    \u62A4\u76FE \u2212"+Math.round(st.loss):"\u7535\u5F27\u547D\u4E2D    \u62A4\u76FE\u5DF2\u7834",_,P,21,wt,"center",600,1.15)}else if(Bt){let St=j.end-X;d("A / D   \u6A2A\u79FB\u89C4\u907F    "+St.toFixed(1)+" s",_,mt-94,17,At,"center",600,1.5),ht(_-90,mt-76,180,3,St/(j.end-j.warn),At);for(let P of[-1,1])u([_+76*P,mt-13,_+87*P,mt,_+76*P,mt+13],At,1.95)}else if(N.light.warn&&y.alive){let St=$t((N.light.fire-X)/(N.light.fire-N.light.at)),P="#ffa5bc";for(let dt of[0,Ye])f(_,mt,42+24*St,P,2.1,dt-.33,dt+.33);d("\u526F\u70AE\u9F50\u5C04   \xB7   \u6A2A\u79FB",_,mt-86,16,P,"center",600,1.35),ht(_-60,mt-69,120,2.7,St,P)}else X-y.evadedAt<1.12&&d("\u89C4\u907F\u6210\u529F",_,mt-83,18,xt,"center",550,2);let Dt=y.fleet.rift;if(Dt.open&&!Rt&&y.alive){let St=X-Dt.born,[P,dt,wt]=m(Dt.p,y.r.cam),Ut=$t(P,175,i-175),yt=$t(dt-(wt?n*.158:0),155,n-207);e.save(),e.globalAlpha=$t(St*4)*$t((3.05-St)*2),F(Ut,yt,135,31),wt||x(P,dt,Nl),d(St<1.23?"\u866B\u6D1E\u5F00\u542F":"\u654C\u8230\u7A81\u5165",Ut,yt,18,Nl,"center",600,2);for(let ot of[-1,1])u([Ut+63*ot,yt-5,Ut+56*ot,yt,Ut+63*ot,yt+5],Nl,1.7);e.restore()}if(y.ion>.008&&y.alive){let St=y.inSeat?194:98,P=n*.56;F(St+117,P,250,81),h(St-16,P-45,St-16,P+47,ke,3.25);let dt=X<y.coverUntil||y.slot===2&&y.skillEnd>X;d("\u7535\u78C1\u5E72\u6270   "+(dt?"\u6682\u65F6\u514D\u75AB":y.barrier>0?"\u62A4\u76FE \u2212"+Math.round(9+55*y.ion)+"/\u79D2":"\u62A4\u76FE\u5DF2\u7834"),St,P-17,21,ke,"left",620,1.07),A(St,P+21,"Shift"),d("\u8FDC\u79BB\u8230\u4F53",St+80,P+21,18,le,"left",550,1.16)}if(Math.abs(y.jet)>.34&&!y.inSeat){let St=n-187;A(71,St,"Shift"),d("+",146,St,18,le,"center"),A(164,St,y.jet<0?"A":"D"),d(y.jet<0?"\u5411\u5DE6\u52A0\u901F":"\u5411\u53F3\u52A0\u901F",205,St,17,le,"left",550,1)}X-y.switchedAt>1.83&&X-y.phaseAt<3.45&&!z&&!Rt&&!Bt&&!st.active&&pe(y);let Mt="";if(y.transferAt?Mt=B.name+"\u53F7\u635F\u6BC1    /    \u6B63\u5728\u63A5\u7BA1"+Ne[y.relay].name+"\u53F7":X-y.switchedAt>1.83&&y.msgUntil>X?Mt=y.msg:y.docked&&q<1?Mt="\u6606\u4ED1\u53F7\u8865\u7ED9\u4E2D    "+Math.ceil(q*100)+"%":y.returning&&!y.docked?Mt="\u6B63\u5728\u8FD4\u822A    "+(y.pos.distanceTo(y.home.p)*.0173).toFixed(1)+" km":at>3.3&&at<8.2&&!Bt&&!Rt&&!z?(e.save(),e.globalAlpha*=$t((at-3.3)*3)*$t((8.2-at)*1.8),F(215,137,218,36),d("\u79FB\u52A8\u9F20\u6807\u8F6C\u5411   \xB7   A / D \u6A2A\u79FB",65,138,17,le,"left",540,1.12),e.restore()):!y.pilot&&y.phase>=2&&!y.returning&&!y.inRange(D)&&!N.power&&Math.abs(y.jet)<.16&&(Mt="T  \u81EA\u52A8\u63A5\u8FD1\u81F3\u5C04\u7A0B\u5185"),Mt&&(!z||y.docked)&&!Rt&&!Bt&&!N.light.warn&&!N.followup&&!st.active){let St=n*.285;F(_,St,281,45),d(Mt,_,St,18,y.transferAt?ke:le,"center",550,1.26)}}y.solved&&X-y.solvedAt>3.4&&(e.globalAlpha=$t(X-y.solvedAt-3.4),d("\u5730 \u7403 \u8F68 \u9053 \u5B89 \u5168",_,n*.32,30,le,"center",500,6)),e.globalAlpha=1}return{resize:c,draw:vt}}function kh(s){let t=Object.create(s),e=s.pos.clone(),i=s.camQ.clone();t.t=s.solvedAt+4.63,t.pos=s.boss.p.clone().add(e.set(2840,-1200,2790)),t.camQ=s.camQ.clone().setFromAxisAngle(e.set(0,1,0),.217).multiply(i.setFromAxisAngle(e.set(1,0,0),.12)),t.camP=t.pos.clone().add(e.set(19.95,8.6,37.5).applyQuaternion(t.camQ)),t.hero=s.hero.clone().setFromAxisAngle(e.set(0,1,0),-.078).multiply(i.setFromAxisAngle(e.set(1,0,0),.15)).multiply(i.setFromAxisAngle(e.set(0,0,1),-.12)),t.drive=.42,t.fov=54,t.inSeat=!1,t.alive=!0,t.render()}var kt=s=>document.getElementById(s),ci=kt("view"),Mv=kt("hud"),Wh=kt("menu"),os=kt("pause"),Xh=kt("fps"),Sv=Se?["\u6D41\u7545","\u5747\u8861","\u7CBE\u7EC6","\u81EA\u9002\u5E94"]:["\u6D41\u7545 \xB7 720p","\u5747\u8861 \xB7 1080p","\u7CBE\u7EC6 \xB7 1440p","\u81EA\u9002\u5E94"],wv=[["\u81EA\u52A8\u7A81\u8FDB / \u624B\u52A8","T"],["\u8FD4\u56DE\u6606\u4ED1\u53F7\u8865\u76FE","B"],["\u52A0\u901F / \u5236\u52A8\u5012\u9000","W   S"],["\u5DE6\u53F3\u5E73\u79FB","A   D"],["\u8C03\u6574\u822A\u5411","\u9F20\u6807\u79FB\u52A8"],["\u5FEB\u901F\u6389\u5934","V"],["\u4E3B\u70AE \xB7 \u624B\u52A8\u7784\u51C6","\u6309\u4F4F\u5DE6\u952E"],["\u63A8\u8FDB / A \u6216 D \u4FA7\u63A8","Shift"],["\u4E0A\u5347 / \u4E0B\u964D","X   C"],["\u5411\u5DE6 / \u5411\u53F3\u7FFB\u6EDA","Q   E"],["\u95EA\u8DC3 \xB7 \u6309\u4F4F\u84C4\u529B\uFF0C\u677E\u5F00\u91CA\u653E","\u7A7A\u683C"],["\u8230\u578B\u6280\u80FD \xB7 \u6309\u4F4F\u84C4\u529B\uFF0C\u677E\u5F00\u91CA\u653E","R"],["\u968F\u673A\u63A5\u7BA1\u53CB\u8230","G"],["\u6218\u672F\u5730\u56FE","\u6309\u4F4F Tab"],["\u8FDB\u51FA\u9A7E\u9A76\u8231 / \u5916\u90E8\u673A\u4F4D","F   Z"],["\u5168\u90E8\u58F0\u97F3 / \u6218\u6597\u97F3\u4E50","M   N"],["\u753B\u9762\u51C0\u5C4F / \u5E27\u7387","H   F2"],["\u6682\u505C / \u7EE7\u7EED","P   Esc"],["\u8DF3\u8FC7\u5E8F\u7AE0","K"],["\u91CD\u65B0\u5F00\u573A","F4"],["\u5207\u6362\u5168\u5C4F","F11"]];kt("keys").innerHTML=wv.map(([s,t])=>"<span>"+s+"<kbd>"+t+"</kbd></span>").join("");document.querySelector(".tip").textContent="\u79FB\u52A8\u9F20\u6807\u8C03\u6574\u822A\u5411\uFF0C\u6EDA\u8F6E\u8C03\u8DDD\u3002A / D \u6A2A\u79FB\uFF0CV \u5FEB\u901F\u6389\u5934\u3002\u4E3B\u70AE\u5B9A\u5411\u540E\u7528 Shift + A / D \u4FA7\u63A8\u3002\u51FB\u7834\u4E09\u5904\u91D1\u8272\u8282\u70B9\u540E\uFF0C\u653B\u51FB\u4EFB\u610F\u8230\u4F53\u3002\u654C\u8230\u5269\u4F59 10% \u8010\u4E45\u65F6\u96C6\u4E2D\u653B\u51FB\u66B4\u9732\u7684\u5F31\u70B9\u3002";document.querySelector(".dialog .mini").textContent="EARTH GUARD    /    FLIGHT CONTROL";kt("safe").parentElement.firstChild.textContent="\u6606\u4ED1\u53F7\u4F59\u76FE";var vn=s=>{try{return s()}catch{}},Ri=0;function Us(s){if(kn)return;let t=e=>Math.ceil(100*e.hp/e.max);document.dispatchEvent(new CustomEvent("earth:run",{detail:{kind:s,ms:Math.max(0,Math.floor(((_t.solved?_t.solvedAt:_t.failed?_t.failedAt:_t.t)-Zt)*1e3)),won:_t.solved,phase:_t.phase,nodes:_t.brokenNodes,shield:_t.boss.hp,hull:t(_t.body),home:t(_t.home),shots:_t.shots,hits:_t.hits,kills:_t.score}}))}function zl(){(Ri===1||Ri===2)&&Us("leave"),Ri=0}window.addEventListener("pagehide",s=>{s.persisted||zl()});var Zf=Se?"s17-mobile-quality":"s17-quality",Jf=Se?576:1080,Oi=Number(vn(()=>localStorage.getItem(Zf)??"3")??3);(!Number.isInteger(Oi)||Oi<0||Oi>3)&&(Oi=3);var ae="loading",Fs=!1,on=!1,ss,_t,vi=Jf,kn=location.hash==="#review",qh=!1,Tv=0,On=0,Ea=0,Ir=0,Ta=0,Aa=0,Kf=0,as=!1,$f=0,Me=new Ll,Ls=Yf(Mv,Se),ki=qf(kt("prologue"));Me.on=vn(()=>localStorage.getItem("s17-audio"))!=="0";Me.music=!0;var Vl=vn(()=>localStorage.getItem("eg-cockpit"))==="1",Ns=kt("settingsBox"),Ca=kt("settings");function Dr(s){Ns.hidden=!s,Ca.setAttribute("aria-expanded",String(s))}Ca.onclick=()=>Dr(Ns.hidden);document.addEventListener("pointerdown",s=>{!Ns.hidden&&!Ns.contains(s.target)&&!Ca.contains(s.target)&&Dr(!1)});document.addEventListener("focusin",s=>{!Ns.hidden&&!Ns.contains(s.target)&&!Ca.contains(s.target)&&Dr(!1)});function zh(s){Vl=s,vn(()=>localStorage.setItem("eg-cockpit",s?"1":"0")),kt("startCamera").value=s?"1":"0",_t&&(_t.cockpit=s)}kt("startCamera").onchange=s=>zh(s.target.value==="1");var si={mobile:Se,keys:{},mx:0,my:0,left:!1,clear(){_t?.cancelCharge(),this.keys={},this.mx=this.my=0,this.tapped=this.left=!1,Hl?.clear()}};function jf(){ae==="play"&&_t.t<ns&&(ki.stop(),_t.step(Math.max(14.04,_t.t),0),On=0)}var Hl=Se?Gf({io:si,ship:()=>_t,playing:()=>ae==="play",onPause:()=>ls(),skip:jf}):null;(!document.fullscreenEnabled||!document.documentElement.requestFullscreen)&&(kt("pfull").hidden=kt("fullscreen").hidden=!0);function rs(){if(!ss)return;let s=innerWidth/Math.max(innerHeight,1),t=Se?[432,576,768,vi][Oi]:0,e=Se?Math.min(innerHeight*devicePixelRatio,t/Math.min(1,s),Math.sqrt(138e4/s)):Math.min(innerHeight*devicePixelRatio,[720,1080,1440,vi][Oi],Math.sqrt(428e4/s));e=Math.max(2,Math.floor(e/2)*2);let i=Math.max(2,Math.floor(e*s/2)*2);ss.resize(i,e,Oi===3?Se?vi>=648?1:0:vi<860?0:1:Oi);let n=Se?Math.round(Math.min(innerHeight*Math.min(devicePixelRatio,2.2),Math.sqrt(17e5/s))):Math.min(1280,Math.round(innerHeight*devicePixelRatio));Ls.resize(Math.round(n*s),n),ae==="results"&&_t&&vn(()=>_t.solved?kh(_t):_t.render()),Kf=performance.now(),Aa=Ta=0}function Bi(){let s=t=>t?"\u5F00":"\u5173";kt("mute").classList.toggle("silent",!Me.on),kt("mute").title="\u5168\u90E8\u58F0\u97F3 "+s(Me.on),kt("mute").setAttribute("aria-pressed",String(Me.on)),kt("pmute").textContent="\u58F0\u97F3 "+s(Me.on),kt("pmusic").textContent="\u6218\u6597\u97F3\u4E50 "+s(Me.music),kt("bgm").innerHTML="\u6218\u6597\u97F3\u4E50<b>"+s(Me.music)+"</b>",kt("bgm").setAttribute("aria-pressed",String(Me.music)),kt("pmusic").setAttribute("aria-pressed",String(Me.music)),kt("showFps").innerHTML="\u5E27\u7387\u663E\u793A<b>"+s(on)+"</b>",kt("showFps").setAttribute("aria-pressed",String(on)),kt("startCamera").value=Vl?"1":"0",Me.updateGain(),kt("pfps").textContent="\u5E27\u7387 "+(on?"\u5F00":"\u5173"),Xh.hidden=!on||Fs||ae!=="play";for(let t of["pq","quality"])kt(t).value=Oi}function Av(){document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):document.documentElement.requestFullscreen?.().catch(()=>{})}var Vh=0,kl=!1,Qf=0;function Hh(){Se||kn||ae!=="play"||document.pointerLockElement===ci||(as=!1,document.body.classList.add("unlocked"),kt("grab").hidden=!1,kt("grabText").textContent=ci.requestPointerLock?"\u8BF7\u5141\u8BB8\u6D4F\u89C8\u5668\u9501\u5B9A\u9F20\u6807":"\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u9501\u5B9A\uFF0C\u8BF7\u7528 Chrome \u6216 Edge",kt("grabButton").hidden=!ci.requestPointerLock)}function Gl(){++Vh,kl=as=!1,kt("grab").hidden=!0,document.body.classList.remove("unlocked"),document.pointerLockElement===ci&&document.exitPointerLock()}function Wl(){if(Se||ae!=="play"||document.pointerLockElement===ci||as||kn)return;if(!ci.requestPointerLock){Hh();return}let s=++Vh;as=!0,$f=performance.now(),ci.focus({preventScroll:!0});let t=()=>{s===Vh&&as&&Hh()};try{ci.requestPointerLock()?.catch(t)}catch{t()}setTimeout(t,1800)}kt("grabButton").onclick=Wl;document.addEventListener("pointerlockerror",()=>{as&&Hh()});document.addEventListener("pointerlockchange",()=>{let s=kl;if(kl=document.pointerLockElement===ci,kl){if(as=!1,ae!=="play"){Gl();return}kt("grab").hidden=!0,document.body.classList.remove("unlocked"),si.mx=si.my=0}else s&&ae==="play"&&(Qf=performance.now()+500,ls(!0))});ci.addEventListener("pointerdown",s=>{!Se&&ae==="play"&&!kn&&!document.pointerLockElement&&vn(()=>ci.setPointerCapture(s.pointerId))});document.addEventListener("mouseleave",()=>{!Se&&!kn&&ae==="play"&&!document.pointerLockElement&&!as&&ls(!0)});function Lr(s=!1){qh&&(zl(),kt("results").hidden=!0,Dr(!1),Me.score?.end(!0),Me.mute(!1),Me.unlock(),_t.reset(),_t.cockpit=Vl,Fs=!1,s?(ki.stop(),_t.step(14.04,0)):ki.start(),Tv=_t.t,ae="play",On=Ea=Ir=0,Wh.hidden=os.hidden=!0,document.body.className="ingame",Hl?.update(),Bi(),Wl(),Bl())}function ls(s=!1){ae==="play"&&((Ri===1||Ri===2)&&Us("pause"),ki.pause(),si.clear(),Me.mute(!0),ae="pause",os.hidden=!1,document.body.className="",kt("heading").textContent=s&&!Se?"\u9F20\u6807\u5DF2\u91CA\u653E":"\u822A\u884C\u6682\u505C",kt("resume").textContent=s&&!Se?"\u7EE7\u7EED\u5E76\u9501\u5B9A\u9F20\u6807":"\u7EE7\u7EED\u822A\u884C",kt("home").hidden=kt("replay").hidden=!1,os.querySelector(".dialog").scrollTop=0,Bi(),Gl())}function Yh(){if(ae==="guide"){ae=qh?"home":"loading",os.hidden=!0;return}ae==="pause"&&((Ri===1||Ri===2)&&Us("resume"),si.clear(),Me.mute(!1),Me.unlock(),ki.resume(),ae="play",On=Ea=Ir=0,os.hidden=!0,document.body.className="ingame",Bi(),Wl(),Bl())}function Zh(){zl(),ki.stop(),kt("results").hidden=!0,ae="home",si.clear(),Me.mute(!0),Fs=!1,Wh.hidden=!1,os.hidden=!0,document.body.className="",Bi(),Gl()}function Ev(){ae="results",Me.mute(!0),si.clear(),document.body.className="",Gl();let s=Math.floor((_t.solved?_t.solvedAt:_t.failedAt)-Zt);kt("duration").textContent=String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0"),kt("safe").textContent=Math.ceil(_t.home.hp/_t.home.max*100)+"%",kt("kills").textContent=_t.score,kt("best").textContent=_t.best,kt("report").textContent=_t.solved?"\u5730\u7403\u62A4\u536B\u961F    /    \u4EFB\u52A1\u5B8C\u6210":"\u5730\u7403\u62A4\u536B\u961F    /    \u4EFB\u52A1\u4E2D\u6B62",kt("outcome").textContent=_t.solved?"\u5730\u7403\u5B88\u4F4F\u4E86":_t.failed,_t.solved?vn(()=>kh(_t)):Us("lost"),Ri=0,Ls.draw(_t,!0),kt("results").hidden=!1,Bi()}kt("again").onclick=()=>Lr(!0);kt("leave").onclick=Zh;function tp(){Me.on=!Me.on,vn(()=>localStorage.setItem("s17-audio",Me.on?"1":"0")),Bi()}for(let s of["quality","pq"]){let t=kt(s);Sv.forEach((e,i)=>t.add(new Option(e,i))),t.onchange=()=>{Oi=Number(t.value),vi=Jf,vn(()=>localStorage.setItem(Zf,String(Oi))),rs(),Bi()}}kt("guide").onclick=()=>{Dr(!1),ae="guide",os.hidden=!1,kt("heading").textContent="\u98DE\u884C\u63A7\u5236",kt("resume").textContent="\u8FD4\u56DE",kt("replay").hidden=kt("home").hidden=!0,Bi()};kt("resume").onclick=Yh;kt("home").onclick=Zh;kt("replay").onclick=()=>Lr(!1);kt("jump").onclick=()=>Lr(!0);kt("launch").onclick=()=>Lr(!1);kt("mute").onclick=kt("pmute").onclick=tp;function ep(){Me.music=!Me.music,Bi()}kt("pmusic").onclick=kt("bgm").onclick=ep;kt("showFps").onclick=kt("pfps").onclick=()=>{on=!on,Bi()};kt("pfull").onclick=kt("fullscreen").onclick=Av;var Bh=0;window.addEventListener("resize",()=>{if(!Se){rs();return}Bh||(Bh=requestAnimationFrame(()=>{Bh=0,Hl.resize(),rs()}))});window.addEventListener("blur",()=>{si.clear(),kn||ls(!0)});document.addEventListener("visibilitychange",()=>{document.hidden&&ls()});window.addEventListener("contextmenu",s=>{ae==="play"&&s.preventDefault()});window.addEventListener("mousedown",s=>{if(!(Se||ae!=="play")&&!s.target.closest?.("#grab")){if(!document.pointerLockElement&&performance.now()-$f>180&&Wl(),s.button===1){s.preventDefault();return}s.button===0&&(si.tapped=si.left=!0)}});window.addEventListener("mouseup",s=>{Se||s.button===0&&(si.left=!1)});window.addEventListener("wheel",s=>{Se||ae!=="play"||_t.inSeat||!s.deltaY||s.ctrlKey||s.metaKey||(s.preventDefault(),_t.zoomView(s.deltaMode?Math.sign(s.deltaY)*100:s.deltaY))},{passive:!1});window.addEventListener("mousemove",s=>{Se||ae!=="play"||_t.t<ns||s.target.closest?.("#grab")||(si.mx+=Math.max(-180,Math.min(180,s.movementX)),si.my+=Math.max(-180,Math.min(180,s.movementY)))});window.addEventListener("keyup",s=>{let t=si.keys[s.code];si.keys[s.code]=!1,t&&ae==="play"&&(s.code==="Space"||s.code==="KeyR")&&_t.releaseCharge(s.code==="KeyR")});window.addEventListener("keydown",s=>{let t=s.code;if(!(s.altKey||s.ctrlKey||s.metaKey)){if(t==="Escape"&&!Ns.hidden){Dr(!1),Ca.focus();return}if(ae==="home"&&!kt("launch").disabled&&t==="Enter"&&s.target===document.body){Lr();return}if(ae==="play"&&(si.keys[t]=!0),!s.repeat){if(t==="KeyP"||t==="Escape"){if(t==="Escape"&&performance.now()<Qf)return;if(ae==="play"){if(t==="Escape"&&document.pointerLockElement)return;ls()}else(ae==="pause"||ae==="guide")&&Yh();return}ae==="play"&&(t!=="F11"&&s.preventDefault(),t==="KeyM"&&(tp(),_t.note(Me.on?"\u58F0\u97F3\u5DF2\u5F00\u542F":"\u58F0\u97F3\u5DF2\u5173\u95ED",1.16)),t==="KeyN"&&(ep(),_t.note(Me.music?Me.on?"\u6218\u6597\u97F3\u4E50\u5DF2\u5F00\u542F":"\u6218\u6597\u97F3\u4E50\u5DF2\u5F00\u542F    /    M \u89E3\u9664\u9759\u97F3":"\u6218\u6597\u97F3\u4E50\u5DF2\u5173\u95ED",1.3)),t==="F2"&&(on=!on,Bi()),t==="KeyH"&&(Fs=!Fs,Bi()),t==="F4"&&(zl(),Me.score?.end(!0),_t.reset(),_t.cockpit=Vl,ki.start(),On=0),t==="KeyK"&&jf(),_t.t>=ns&&(t==="KeyG"&&_t.swap(),t==="KeyT"&&_t.travel(),t==="KeyB"&&_t.travel(!0),t==="KeyV"&&_t.turnAround(),t==="KeyF"&&(zh(!_t.cockpit),_t.note(_t.cockpit?"\u7B2C\u4E00\u4EBA\u79F0":"\u7B2C\u4E09\u4EBA\u79F0",1)),t==="KeyZ"&&(zh(!1),_t.changeView()),(t==="KeyQ"||t==="KeyE")&&(_t.wantRoll+=(t==="KeyQ"?1:-1)*Math.PI*2),t==="Space"&&_t.jump(),t==="KeyR"&&_t.fireUltimate()))}}});function Cv(s,t){if(s<=0||s>320||(Ea++,Ir+=s,Ir<880))return;let e=Ea*1e3/Ir;on&&(Xh.textContent=e.toFixed(0)+" FPS    /    "+ci.width+" \xD7 "+ci.height),Oi===3&&t-Kf>3e3&&(Ta=e<53?Ta+1:0,Aa=e>=59.1?Aa+1:0,Se?Ta>=2&&vi>360?(vi=Math.max(360,vi-72),rs()):Aa>=12&&vi<648&&(vi+=72,rs()):Ta>=2&&vi>720?(vi=vi>900?900:720,rs()):Aa>=14&&vi<1080&&(vi=vi<900?900:1080,rs())),Ea=0,Ir=0}var Gh=0;function Bl(){Gh||(Gh=requestAnimationFrame(Rv))}function Rv(s){if(Gh=0,ae!=="play")return;if(Se&&On&&s-On<12){Bl();return}let t=On?Math.max(0,s-On):0;On=s;let e=ki.tick(t,_t.t)??_t.t+(_t.t<Zt?t:Math.min(t,80))*.001;_t.step(e,Math.min(.057,t*.001)),!kn&&Ri<3&&e>=Zt&&(Ri||(Ri=1,Us("start")),Ri===1&&_t.bossOpen&&(Ri=2,Us("split")),_t.solved&&(Ri=3,Us("finish"))),ki.active?on&&(Xh.textContent=ki.stats(_t.t)):(_t.render(),Cv(t,s)),Me.soundtrack(_t,_t.t>=Zt),Hl?.update(),Ls.draw(_t,Fs),_t.ended?Ev():Bl()}Bi();async function Pv(){if(!ci.getContext("webgl2",{antialias:!1,powerPreference:"high-performance",alpha:!1}))throw new Error(Se?"\u9700\u8981\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\uFF0C\u8BF7\u7528\u7CFB\u7EDF Safari \u6216 Chrome \u6253\u5F00\u3002":"\u9700\u8981\u542F\u7528\u786C\u4EF6\u52A0\u901F\u7684 WebGL 2 \u6D4F\u89C8\u5668\uFF0C\u8BF7\u7528 Chrome \u6216 Edge \u6253\u5F00\u3002");let s=ki.prepare();ss=await Of(ci,ou,Se),window.maps=null,rs(),Na(0),_t=new Il(ss,Me,si);let t=Se?[.78,13.35,15.82,17.34,31]:[.78,3.5,11.22,13.35,15.01,15.82,16.48,16.69,17.34,31];for(let[i,n]of t.entries())_t.cockpit=n===16.69,_t.step(n,0),n===31&&(_t.changePhase(2),_t.ray.charge=.6,_t.ray.power=.35,_t.ray.until=1.5,_t.ray.source.copy(_t.boss.p),_t.jet=.57),n===17.34&&(_t.fire(),_t.step(n+.035,0)),_t.render(),Ls.draw(_t,!1),Na((i+1)/(t.length+1)),await new Promise(r=>requestAnimationFrame(r));ss.renderer.getContext().finish(),_t.reset(),Ls.draw(_t,!1),qh=!0,ae==="loading"&&(ae="home"),kt("jump").hidden=!1,Na(1),await s,cu(),hu(ss,()=>Oi!==0&&(ae==="home"||ae==="guide"||ae==="pause"||ki.active&&_t.t<11.3)).catch(()=>{}),kn&&(window.r=ss,window.sim=_t,window.seek=(i,n=!1)=>{ki.stop(),ae="review",Wh.hidden=os.hidden=!0,_t.reset(),_t.step(i,0),_t.render(),Ls.draw(_t,n)},window.debug={hud:Ls,s:Me,run:Lr,hold:ls,resume:Yh,goHome:Zh,io:si,get app(){return ae},snapshot(){return{t:_t.t,score:_t.score,mode:_t.mode,shield:_t.shield,hidden:Fs,meters:on,pos:_t.pos.toArray(),lock:!1,app:ae,contact:_t.contacted,...ss.stats()}}})}ci.addEventListener("webglcontextlost",s=>{s.preventDefault(),ls()});ci.addEventListener("webglcontextrestored",()=>location.reload());Pv().catch(reportProblem);kn||vn(()=>{let s=document.createElement("script");s.async=!0,s.fetchPriority="low",s.src="ranks.js",document.body.append(s)});})();
