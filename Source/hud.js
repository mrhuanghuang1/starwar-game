import {V} from './render.js';
import {IN,OUT} from './world.js';
import {wing,stages} from './hangar.js';
const point=new V(),eye=new V(),sectionUp=new V(),F=Math.floor,pi=Math.PI;
const white='#eef7ff',aqua='#8fe6ff',violet='#e1baff',gold='#ffd696',dim='#a4b8c6';
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),two=n=>String(n).padStart(2,'0');
export function display(el,mobile=false){
 let cx=el.getContext('2d'),w,h,sc,origin,dirty=true;
 const font='"Bahnschrift","Noto Sans SC","Microsoft YaHei UI","PingFang SC",sans-serif';
 function resize(W,H){
  el.width=W;el.height=H;
  const sw=clamp(W,1650,1920);sc=Math.min(W/sw,H/(sw*.5625));w=W/sc;h=H/sc;origin=w/2;
  cx.setTransform(sc,0,0,sc,0,0);cx.lineCap='square';dirty=true
 }
 function word(text,x,y,size=15,col=white,align='left',weight=500,spacing=0){
  cx.font=weight+' '+size+'px '+font;cx.textAlign=align;cx.textBaseline='middle';
  cx.letterSpacing=spacing+'px';cx.fillStyle='rgba(0,5,14,.84)';cx.fillText(text,x+.65,y+1.26);
  cx.fillStyle=col;cx.fillText(text,x,y);
 }
 function path(pts,color,l=1.26,fill=false){
  cx.beginPath();cx.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)cx.lineTo(pts[i],pts[i+1]);
  if(fill){cx.fillStyle=color;cx.fill()}else{cx.strokeStyle=color;cx.lineWidth=l;cx.stroke()}
 }
 function line(x,y,x2,y2,col,lw){path([x,y,x2,y2],col,lw)}
 function circle(x,y,r,col,wide=1.35,a=0,b=2*pi){
  cx.strokeStyle=col;cx.lineWidth=wide;cx.beginPath();cx.arc(x,y,r,a,b);cx.stroke()
 }
 function locate(p,cam){
  point.copy(p).project(cam);
  let back=eye.copy(p).applyMatrix4(cam.matrixWorldInverse).z>=0;
  let x=point.x,y=-point.y;
  if(back){x=-x;y=-y;if(Math.abs(x)+Math.abs(y)<.0001)y=1}
  let inside=!back&&Math.abs(x)<.91&&Math.abs(y)<.84;
  let m=Math.max(.001,Math.abs(x)/.91,Math.abs(y)/.81);
  if(!inside){x/=m;y/=m}
  return [w*(.5+x*.5),h*(.5+y*.5),inside]
 }
 function pointer(x,y,col){
   cx.save();cx.translate(x,y);cx.rotate(Math.atan2(y-h*.5,x-origin));
   path([-4,-6,4,0,-4,6],col,1.7);cx.restore()
 }
 const captions=[
  [.48,4.52,'2187 年，地球与弥罗星的跃迁航道谈判破裂。'],
  [4.75,8.47,'弥罗舰队穿过星门，围攻近地轨道上的昆仑号。'],
  [8.67,12.30,'深空待命的应龙号收到命令，立即驰援地球。']
 ];
 const insignia=new Path2D('M0 12 22 19 30 3 38 19 60 12 40 26 30 22 20 26Z M6 22 20 29 30 25 44 30 54 22 42 35 33 31 30 49 27 31 18 35Z');
 const brokenRing=new Path2D('M21 1C-2 11 2 34 21 42 12 32 10 15 21 1ZM27 1C50 11 46 34 27 42 36 32 38 15 27 1ZM0 23 20 19 24 10 28 19 48 23 28 25 24 36 20 25Z');
 const icons=[
   'M34 2 42 28 48 39 62 50 67 65 48 59 48 68 39 64 34 74 29 64 20 68 20 59 1 65 6 50 20 39 26 28Z M34 10V57M21 42 7 59 23 54 30 35M47 42 61 59 45 54 38 35M27 61 34 51 41 61M21 72H26M42 72H47',
   'M34 1 44 35 62 29 54 53 45 62 39 57 34 71 29 57 23 62 14 53 6 29 24 35Z M34 14V55M11 35 25 45 30 34M57 35 43 45 38 34M19 61 23 68M49 61 45 68',
   'M26 6H42L46 27 51 16H58L66 55 59 68 48 65 41 60 35 70 27 60 20 65 9 68 2 55 10 16H17L22 27Z M24 21 19 52 33 59 48 52 44 21M14 23 9 54 16 51M54 23 59 54 52 51M34 13V45M24 70H30M38 70H44',
   'M34 4 47 30 56 15 64 23 61 59 46 48 40 65 34 70 28 65 22 48 7 59 4 23 12 15 21 30Z M23 31 34 20 45 31 34 48Z M12 26 14 44 21 38 M56 26 54 44 47 38 M33 56V64'
 ].map(d=>new Path2D(d));
 const shieldIcon=new Path2D('M-7 -6 0 -9 7 -6 V0 Q7 5 0 9 Q-7 5 -7 0Z');
 const skillIcon=[
   'M5 -20 -15 3H-2L-6 20 15 -4H2Z',
   'M-18 -13 0 -4 18 -13 12 0 5 4 0 18 -5 4 -12 0Z',
   'M-14 -11 0 -17 14 -11V0Q14 9 0 18Q-14 9 -14 0Z M-8 -7V0Q-8 5 0 11Q8 5 8 0V-7L0 -11Z',
   'M-5 -16H5V-5H16V5H5V16H-5V5H-16V-5H-5Z'
 ].map(d=>new Path2D(d));
 function icon(shape,x,y,col,scale=1,width=0){
  cx.save();cx.translate(x,y);cx.scale(scale,scale);
  if(width){cx.strokeStyle=col;cx.lineWidth=width;cx.stroke(shape)}
  else{cx.fillStyle=col;cx.fill(shape,'evenodd')}
  cx.restore()
 }
 function banner(x,y,wide,half,col='#020d1ec9'){
  const grad=cx.createLinearGradient(x-wide,0,x+wide,0);
  grad.addColorStop(0,'transparent');grad.addColorStop(.24,col);grad.addColorStop(.76,col);grad.addColorStop(1,'transparent');
  cx.fillStyle=grad;cx.fillRect(x-wide,y-half,2*wide,2*half)
 }
 function halo(x,y,rx,ry){
  cx.save();cx.translate(x,y);cx.scale(rx,ry);
  const fill=cx.createRadialGradient(0,0,.22,0,0,1);
  fill.addColorStop(0,'#020d1ed2');fill.addColorStop(.55,'#020d1e80');fill.addColorStop(1,'transparent');
  cx.fillStyle=fill;cx.fillRect(-1,-1,2,2);cx.restore()
 }
 function chip(x,y,key,lit=false){
  const b=key==='空格'?25:key==='Shift'?31:14;
  cx.beginPath();cx.roundRect(x,y-14,b*2,28,4);cx.fillStyle=lit?'#ffebb9':'#08172ca4';cx.fill();
  cx.strokeStyle='#cbe4f2bd';cx.lineWidth=1.45;cx.stroke();
  word(key,x+b,y+1,key==='空格'?15:18,lit?'#2e200f':white,'center',550,.5);return b*2+11
 }
 function strip(x,y,len,height,pct,color,reverse=false){
  cx.save();cx.translate(x,y);cx.transform(reverse?-1:1,0,reverse?.4:-.4,1,0,0);
  cx.fillStyle='#c0d3ea44';cx.fillRect(0,0,len,height);cx.fillStyle=color;cx.fillRect(0,0,len*clamp(pct),height);cx.restore()
 }
 function intro(g){
  const t=g.t;
  for(const [start,end,line1] of captions)if(t>=start&&t<end){
    const y=h*.919,a=clamp((t-start)/.36)*clamp((end-t)/.33);
    cx.save();cx.globalAlpha=a;
    banner(origin,y,485,38,'#01071389');
    word(line1,origin,y,28,white,'center',500,1.85);cx.restore();
  }
  if(t>12.63&&t<14.19){
    cx.save();cx.globalAlpha=clamp((t-12.63)*4)*clamp((14.19-t)*4);
    const y=h*.875;
    line(71,y-47,71,y+6,aqua,2);
    word('应龙号  /  跃迁准备',90,y-34,21,white,'left',540,3.6);
    word('YINGLONG     /     01',90,y,14,aqua,'left',470,2.8);cx.restore()
  }
  if(t>14.23&&t<15.97){
    cx.save();cx.globalAlpha=clamp((t-14.23)*4.51)*clamp((15.96-t)*3.23);
    let y=h*.276;
    word('前往主战场救援！',origin+7,y,34,white,'center',600,5);
    word('ORBITAL  RELIEF',origin,y+41,14,aqua,'center',440,5);
    for(let s of [-1,1])line(origin+s*185,y,origin+s*(185+clamp((t-14.29)*2.5)*80),y,'#caf1ffaf',1.45);
    cx.restore()
  }
 }
 function top(g,d){
  const left=62,ix=origin,t=g.t;
  const task=['拦截敌方先遣队','向断环号推进','击破节点  '+g.brokenNodes+'/3',g.reactor.active?'反应堆弱点  ×5':'攻击任意舰体'][g.phase];
  word('0'+(1+g.phase),left,64,32,aqua,'left',550,1.1);
  line(left+49,47,left+42,76,'#ccdee694',1.22);
  word(g.returning?'返回补给区':task,left+67,63,23.5,white,'left',630,1.7);
  const pct=clamp(g.progress),flash=clamp(1-(t-g.progressAt)/.59);
  for(let i=0;i<4;i++){
    const x=left+i*60,k=g.phase>i?1:i===g.phase?pct:0;
    strip(x,97,54,4,k,aqua);
    if(i!==g.phase||!k)continue;
    const end=x+k*54;
    line(end-2,98.5,end,98.5,white,4);
    const sweep=clamp(((t-g.phaseAt)%2.2)/1.62);
    if(sweep<1&&k>.06){
     cx.save();cx.globalAlpha*=Math.sin(sweep*pi)*(.62+.38*flash);
     const x1=x+(end-x-3)*sweep;line(x1,99,x1+3,99,white,4);cx.restore()
    }
  }
  for(const own of [true,false]){
   const port=own?g.home:g.bossOpen?g.body:g.boss;
   const col=own?aqua:g.bossOpen?gold:'#ff897d',k=own?-1:1;
   const x=ix+k*277,align=own?'left':'right';
   const flash=own?t-g.homeHit:g.hitCapital?t-g.hitTime:2;
   const percent=clamp(port.hp/port.max);
   word(own?'昆仑号':g.bossOpen?'断环舰体':'断环号',x,56,20,white,align,600,2.4);
   const val=Math.ceil(percent*100);
   if(!own&&g.bossOpen)word(val+'%   '+Math.ceil(port.hp)+'/'+port.max,ix+31,56,19,flash<.11?white:col,'left',580,.3);
   else{
    word(val+'%',ix+k*31,56,24,flash<.11?white:col,own?'right':'left',560,.9);
    icon(shieldIcon,ix+k*(val===100?106:val>9?92:78),54,col,.95,1.65)
   }
   if(!own&&g.phase===2){
    for(const n of g.nodes)strip(ix+31+n.id*84,80,78,5,n.hp/n.max,n===g.current?gold:col);
   }else strip(x,80,247,5,percent,flash<.097?white:col,!own);
   if(own){
    icon(insignia,x-62,42,col,.8);
    circle(x-38,60.4,15.2,col,1.33)
   }else icon(brokenRing,x+15,41,col,.94)
  }
  line(ix-5,75,ix+5,49,'#d0e5f299',1.4);
  word(two(F(d/60))+':'+two(F(d)%60),w-left-141,63,22,white,'right',530,1.05);
  line(w-left-119,54,w-left-119,72,'#ccdbe276',1.35);
  word('击毁',w-left-97,62,18,'#cadaea','left',500,1.4);
  word(two(g.score),w-left,63,23,white,'right',550,.72);
  if(g.chain>1&&t-g.lastKill<3.8)word('连击  × '+two(g.chain),w-left,99,20,gold,'right',560,1.2)
 }
 function shipPanel(g,shield,low){
  const seat=g.inSeat,x=seat?Math.min(w*.12,origin-620):64,y=seat?h*.85:h-60;
  const col=low?'#ff9473':aqua;
  if(seat)halo(x+177,y-49,280,94);
  icon(icons[g.slot],x,y-78,col+'24');icon(icons[g.slot],x,y-78,col,1,1.84);
  word(g.shipSpec.name+'号',x+89,y-80,23.5,white,'left',630,2);
  word((g.velocity.length()*17.3).toFixed(0),x+315,y-79,21,white,'right',530,1);
  word('m/s',x+364,y-79,17,'#d8e7f0','right');
  word('护盾',x+89,y-39,18.6,col,'left',540,1.1);
  word(Math.ceil(g.barrier/g.shipSpec.shield*100)+'%',x+364,y-38,27,col,'right',620,.33);
  for(let j=0;j<5;j++)strip(x+89+j*55,y-6,52,7,shield*5-j,col)
 }
 function ability(g,ultimate){
  const t=g.t,spec=g.shipSpec;
  const cd=Math.max(0,spec.dash+g.lastDash-t);
  const fraction=ultimate?g.energy:1-cd/spec.dash;
  const charge=ultimate?g.ultAt:g.dashAt,live=ultimate&&g.skillEnd>t;
  const fill=charge?g.chargeFraction(ultimate):fraction;
  const ready=!charge&&(ultimate?g.energy>=.999:cd===0),wait=ultimate?(1-fraction)*spec.cool:cd;
  const pulse=ready?clamp(1-(t-(ultimate?g.ultGlow:g.dashGlow))/1.38):0;
  const x=origin+(ultimate?52:-187),y=g.inSeat?h*.816:h-72;
  const full=charge&&fill>=1,lit=full||ready;
  const col=lit?'#ffe49b':charge?aqua:live?gold:'#b9c8d7';
  if(lit||charge){
    cx.save();
    if(lit){
     const breath=.5+.5*Math.sin(t*(full?7.4:2.9)+(ultimate?1.6:0));
     const gradient=cx.createRadialGradient(x,y,0,x,y,60);
     gradient.addColorStop(0,'#271604de');gradient.addColorStop(.38,'#603304ce');
     gradient.addColorStop(.5,'#ffb82e82');gradient.addColorStop(1,'#ff9a3300');
     cx.globalAlpha*=Math.min(1,.7+.28*breath+pulse*.36);
     cx.fillStyle=gradient;cx.fillRect(x-60,y-60,120,120);
     // Slow orbit persists between activations. The expanding ring only plays on recovery.
     const angle=t*(full?4.2:1.76)*(ultimate?-1:1);
     for(let k=0;k<2;k++){
      const a=angle+k*pi;
      circle(x,y,34,'#ffb642',2.2,a-.85,a);
      circle(x,y,34,'#fff4cd',3.1,a-.16,a)
     }
    }
    if(pulse>0||charge){
     cx.globalAlpha*=charge?.74:.88*pulse;
     circle(x,y,33+(charge?3:24*(1-pulse)),col,1.8);
     if(!charge)circle(x,y,28+12*(1-pulse),col,1.35)
    }
    cx.restore()
  }
  circle(x,y,28,'#c7ddf343',2.4);
  if(fill>.002)circle(x,y,28,col,2.7,-pi/2,2*pi*clamp(fill)-pi/2);
  if(ultimate)icon(skillIcon[g.slot],x,y,col);
  else for(let d of [0,9])path([x-14,y+5+d,x,y-9+d,x+14,y+5+d],col,2.8);
  const offset=chip(x+46,y-16,ultimate?'R':'空格',lit);
  word(ultimate?spec.skill:'闪跃',x+46+offset,y-16,20,white,'left',550,1.15);
  if(ready)circle(x+50,y+19,1.45,col,3.3);
  word(charge?full?(ultimate?'松开释放':'松开闪跃'):'蓄力 '+Math.floor(fill*100)+'%':live?'生效 '+(g.skillEnd-t).toFixed(1)+' s':ready?'就绪':wait.toFixed(1)+' s',x+(ready?63:46),y+19,18,col,'left',540,1.14)
 }

 function beacon(g,cam,port,home){
  const [px,py,inside]=locate(port.p,cam);
  if(home&&!inside&&!g.returning&&g.barrier>g.shipSpec.shield*.4){
   const x=px>origin+19?w-155:155,y=clamp(py,181,h-(g.inSeat?375:336));
   banner(x,y+8,136,34,'#02102287');
   cx.save();cx.translate(x,y-3);cx.rotate(Math.atan2(py-h*.5,px-origin)-pi/2);
   for(const gap of [-4,4])path([-10,gap,0,6+gap,10,gap],aqua,2);
   cx.restore();
   word('昆仑号  '+(g.pos.distanceTo(port.p)*.0173).toFixed(1)+' km',x,y+24,16,aqua,'center',550,.68);return
  }
  let x=clamp(px,58,w-58),y=clamp(py,145,h-(g.inSeat?310:201)),col=home?aqua:gold;
  const gap=Math.hypot(x-origin,y-h*.47),sgn=x>w-301?-1:x<302?1:x<origin?-1:1;
  const dy=y<181?1:-1,space=gap<160?185:141;
  const tx=x+sgn*space,ty=y+dy*56,align=sgn<0?'right':'left';
  if(!inside)pointer(x,y,col);
  else if(gap>32)path([x-10,y,x,y-10,x+10,y,x,y+10,x-10,y],col,1.7);
  path([x+sgn*(gap<45?40:10),y,x+sgn*(space-74),y,tx-18*sgn,ty,tx,ty],col+'cf',1.57);
  word(home?g.docked?'补给区':'昆仑号':'断环号',tx+sgn*14,ty-12,19,col,align,600,1.5);
  word((g.pos.distanceTo(port.p)*.0173).toFixed(1)+' km',tx+sgn*14,ty+14,17,white,align,500,.8)
 }
 function nodeMarkers(g,cam,tracked,bar){
  const spots=[];
  for(const n of g.nodes){
   if(!n.active||n===tracked)continue;
   const [px,py,visible]=locate(n.p,cam),main=n===g.current;
   const x=clamp(px,79,w-79),y=clamp(py,145,h-205);
   const col=main?'#ffe8a7':gold;
   cx.save();cx.globalAlpha*=main?1:.84;
   if(!visible)pointer(x,y,col);
   else{
    const r=main?16:11;
    path([x-r,y,x,y-r,x+r,y,x,y+r,x-r,y],col,2);
    if(main)circle(x,y,22+2*Math.sin(g.t*3.6),col+'81',1.4)
   }
   let ty=y+(y>h*.68?-39:39);
   for(const [sx,sy] of spots)if(Math.abs(sx-x)<122&&Math.abs(sy-ty)<40)ty+=y>h*.5?-43:43;
   spots.push([x,ty]);halo(x,ty,91,38);
   word('0'+(1+n.id)+'   '+Math.ceil(n.hp/n.max*100)+'%',x,ty-3,17,col,'center',630,.86);
   bar(x-37,ty+12,74,3.6,n.hp/n.max,col);
   if(main)word((n.p.distanceTo(g.pos)*.0173).toFixed(1)+' km',x,ty+31,15,white,'center',550,.6);
   cx.restore()
  }
 }
 function centerHud(g,low,bar){
  const t=g.t,cam=g.r.cam,ix=origin,y=h*(.5-g.bore*.5/g.r.u.tanFov.value),spec=g.shipSpec;
  const aim=g.target,tracked=g.lock||aim,obj=g.route;
  if(g.home.active)beacon(g,cam,g.home,true);
  if(g.phase<2&&g.boss.active)beacon(g,cam,g.boss,false);
  threats(g,cam,tracked);
  if(g.phase===2)nodeMarkers(g,cam,tracked,bar);
  if(low&&!g.docked&&g.alive)for(let i=0;i<wing.length;i++){
    const mate=g.roster[i];if(i===g.slot||!mate.alive||mate.repair)continue;
    const [x1,y1,visible]=locate(mate.p,cam);
    if(!visible||y1<193||y1>h*.73||Math.hypot(x1-ix,y1-y)<158)continue;
    const col='#95eaff',yy=y1-41;
    path([x1-5,yy,x1,yy-5,x1+5,yy,x1,yy+5,x1-5,yy],col,1.5);
    word(wing[i].name+'  '+(g.pos.distanceTo(mate.p)*.0173).toFixed(1)+' km',x1+12,yy,16,col)
  }
  if(g.inSeat){
   const midX=ix+clamp(g.strafe,-1,1)*3;
   for(let j=-3;j<=3;j++)for(const k of [-1,1]){
    const dy=y+29*j,dx=k*235;
    line(midX+dx,dy,midX+dx-k*(j?j%2?11:17:34),dy,j?'#c5f5ff60':'#c5f5ffa9',j?1.3:1.97)
   }
   cx.save();cx.setLineDash([2,6]);circle(ix,y,37,'#bcf5ff94',1.2);cx.restore()
  }
  const col=aim?'#fff4d3':white;
  for(let j=0;j<4;j++){
   const m=j*pi*.5;
   circle(ix,y,21+g.recoil*6,col,1.85,m+.39,m+1.18);
   if(g.hitmark>0)line(ix+Math.cos(m+.78)*28,y+Math.sin(m+.78)*28,ix+Math.cos(m+.78)*40,y+Math.sin(m+.78)*40,gold,2.6)
  }
  for(const k of [-1,1])line(ix+29*k,y,ix+41*k,y,'#e3fcff',1.7);
  line(ix,y+28,ix,y+35,'#e3fcff',1.6);circle(ix,y,1.3,white,2.3);
  if(tracked?.active){
    let [xx,yy,ok]=locate(tracked.p,cam),distance=g.pos.distanceTo(tracked.p);
    if(ok&&yy>112&&yy<h*.87){
     const small=tracked.kind==='alien',size=clamp(tracked.hit*h*.67/(g.r.u.tanFov.value*(distance+12)),small?35:58,107);
     const c=small?'#ff827a':gold,half=small?size*.8:size;
     for(let i of [-1,1])for(let j of [-1,1])
      path([xx+i*(size-14),yy+j*half,xx+i*size,yy+j*half,xx+i*size,yy+j*(half-14)],c,2.55);
     bar(xx-39,yy-half-15,78,4,tracked.hp/tracked.max,c);
     if(!tracked.hp)word('已破盾',xx,yy-half-33,15,'#ff9a83','center',600);
     const label=(g.lock?'锁定   ':'')+(small?'':tracked.name+(tracked===g.reactor?' ×5':'')+'   ')+(distance*.0173).toFixed(1)+' km';
     word(label,clamp(xx,105,w-105),yy+half+26,18,white,'center',550,.8)
    }
  }
  const guide=g.phase>=2||!aim&&!g.lock&&obj?.kind==='alien'&&!g.inRange(obj);
  if(guide&&obj?.active&&obj.kind!=='node'&&obj!==tracked&&obj!==g.home&&!g.returning){
    let [x1,y1,ok]=locate(obj.p,cam),gap=obj.p.distanceTo(g.pos);
    const yy=clamp(y1,141,h-(g.inSeat?325:191));
    if(!ok)pointer(x1,yy,gold);
    else path([x1-12,yy,x1,yy-12,x1+12,yy,x1,yy+12,x1-12,yy],gold,1.9);
    const label=obj.kind==='alien'?'拦截':obj===g.reactor?'反应堆弱点 ×5':obj.name;
    if(obj===g.reactor&&ok)circle(x1,yy,24+Math.sin(t*5)*4,gold,2);
    word(label+'  '+(gap*.0173).toFixed(1)+' km',clamp(x1,140,w-140),yy+30,17,gold,'center')
  }
  if(g.hitValue>0&&t-g.hitTime<.36){
   const age=(t-g.hitTime)/.36;
   cx.save();cx.globalAlpha*=1-age*age;
   word((g.hitWeak?'弱点  ':'')+'−'+g.hitValue.toFixed(1),ix+52,y-26-age*26,g.hitWeak?25:20,gold,'left',600,.73);cx.restore()
  }
  if(g.dashAt||g.ultAt){
    for(const ult of [false,true])if(ult?g.ultAt:g.dashAt){
     const f=g.chargeFraction(ult);
     circle(ix,y,ult?49:43,ult||f===1?gold:aqua,2.7,-pi/2,pi*2*f-pi/2)
    }
  }
 }
 // Reuse contact records. Keep hostile marks legible even when entire
 // formations share the same bearing. Match the camera while looking around.
 const contacts=[],front=[],edges=[],drawn=[],relative=new V();
 function threats(g,cam,tracked){
   const a=cx.globalAlpha,fy=h/(2*g.r.u.tanFov.value),mid=h*.5;
   const view=cam.matrixWorldInverse.elements;
   let count=0;front.length=edges.length=drawn.length=0;
   for(const o of g.interceptors){
    if(!o.active||g.t<o.depart)continue;
    relative.subVectors(o.p,g.pos);
    const d=relative.length(),attack=g.t-o.attackedAt<1.25,priority=attack||o===tracked||o===g.route;
    if(!priority&&d>2900)continue;
    const depth=-(view[2]*relative.x+view[6]*relative.y+view[10]*relative.z),back=depth<0;
    point.copy(o.p).applyMatrix4(cam.matrixWorldInverse);
    const z=Math.max(.001,-point.z),x=origin+point.x*fy/z,y=mid-point.y*fy/z;
    const on=!back&&x>39&&x<w-39&&y>64&&y<h-50;
    const nearness=1/(1+(d/535)**1.65);
    const m=contacts[count]||(contacts[count]={});count++;
    m.d=d;m.back=back;m.n=1;m.priority=priority;m.attack=attack;m.prox=nearness;
    m.alpha=clamp(Math.max(priority?.9:.2,.14+nearness*.98));
    m.rank=back?d:d-(attack?2700:priority?1800:o.escort||o.defend?320:0);
    if(on){
      if(o===tracked&&y>112&&y<h*.87)continue;
      m.x=x;m.y=clamp(y-clamp(o.hit*fy*.8/z+17,20,82),120,h-68);
      if(m.y>(g.inSeat?h*.69:h-195)&&(Math.abs(m.x-origin)<244||m.x<(g.inSeat?w*.12:60)+390||m.x>(g.inSeat?w*.82:w-155)-108))continue;
      if(!priority&&g.t-g.phaseAt<3.25&&Math.abs(x-origin)<253&&Math.abs(m.y-h*.217)<48)continue;
      front.push(m);continue
    }
    let dx=back?view[0]*relative.x+view[4]*relative.y+view[8]*relative.z:point.x,dy=back?Math.max(14,-depth*.79):-point.y;
    if(Math.abs(dx)+Math.abs(dy)<.001)dy=1;
    if(back){
      const angle=Math.atan2(dx,dy);
      m.x=origin+(origin-383)*angle/(pi*.5);m.y=(g.inSeat?h*.696:h-153)-13*Math.abs(angle);
      if(g.barrier<=g.shipSpec.shield*.4&&Math.abs(m.x-origin)<293)m.x=origin+Math.sign(angle||1)*293;
      m.angle=Math.atan2(dy,dx);
    }else{
      const k=Math.max(.00001,Math.abs(dx)/(origin-36),Math.abs(dy)/(dy>0?mid-142:mid-127));
      m.x=origin+dx/k;m.y=mid+dy/k;m.angle=Math.atan2(dy,dx);
      if(m.y>h-246)m.y=g.inSeat?h*.66:h-251
      if(m.x<325&&m.y<128)m.y=128
    }
    let group=edges.findIndex(q=>q.back===back&&Math.abs(m.x-q.x)<81&&Math.abs(m.y-q.y)<58);
    if(group<0)edges.push(m);
    else if(m.rank<edges[group].rank){m.n+=edges[group].n;edges[group]=m}
    else edges[group].n++
   }
   const order=(a,b)=>a.rank-b.rank;
   front.sort(order);edges.sort(order);
   cx.save();cx.lineJoin='round';cx.lineCap='round';
   for(const m of front){
    if(drawn.length>=18)break;
    const {x,y}=m;
    if(!m.priority&&drawn.some(n=>Math.abs(x-n.x)<49&&Math.abs(y-n.y)<35))continue;
    drawn.push(m);
    cx.globalAlpha=a*m.alpha;
    const size=6+5.6*m.prox+(m.attack?1.9*Math.sin(g.t*10):0);
    const glyph=[x-size,y-size*.59,x,y,x+size,y-size*.59];
    path(glyph,'#120511df',3.3+1.59*m.prox);
    path(glyph,m.attack?'#ffdb99':'#ff6558',1.92+1.15*m.prox);
    if(m.prox>.5||m.priority)line(x-1,y-5,x+1,y-5,m.attack?'#fff5cb':'#ff9a77',1.9)
   }
   let rear=false;
   for(const m of edges){
     const {x,y,back}=m,bright=back&&!rear;
     cx.globalAlpha=a*Math.max(bright?.94:back?.66:.36,m.alpha);
     cx.save();cx.translate(x,y);cx.rotate(m.angle);
     const sz=7+4*m.prox;
     for(let n=0;n<(back?2:1);n++){
      const u=5-n*7,arr=[u-sz*.77,-sz*.7,u,0,u-sz*.77,sz*.7];
      path(arr,'#100915dc',5);path(arr,m.attack?'#ffdf8b':'#ff695d',2.5)
     }
     cx.restore();
     if(bright){
      path([x-62,y-39,x+62,y-39,x+54,y-14,x-54,y-14],'#130c13de',1,true);
      line(x-61,y-39,x+61,y-39,'#ff695e',1.42);
      word('后方  '+(m.d*.0173).toFixed(1)+' km',x,y-26,14,'#ffc0af','center',600,.62);rear=true
     }else if(!back&&m.n>1&&m.d<920){
      word('×'+m.n,x-21*Math.cos(m.angle),y-22*Math.sin(m.angle),12,'#ffb5a7','center',550)
     }
   }
   cx.restore()
 }
 function stageCue(g){
   const age=g.t-g.phaseAt-(g.phase===0?.48:0);
   if(age<0||age>2.86||g.solved||g.failed||g.transferAt)return;
   const enter=1-(1-clamp(age/.45))**3,out=clamp((2.86-age)/.48);
   const y=h*.217-14*(1-enter)-8*(1-out),accent=g.phase===3?gold:aqua;
   cx.save();cx.globalAlpha*=enter*out;
   const fade=cx.createLinearGradient(origin-300,0,origin+300,0);
   fade.addColorStop(0,'#06132400');fade.addColorStop(.5,'#03101edc');fade.addColorStop(1,'#06132400');
   cx.fillStyle=fade;cx.fillRect(origin-300,y-40,600,85);
   for(const k of [-1,1]){
    line(origin+k*137,y-9,origin+k*(137+90*enter),y-9,accent,1.36);
    line(origin+k*126,y-6,origin+k*130,y-12,accent,2.08)
   }
   word('0'+(g.phase+1)+'   /   '+stages[g.phase][0],origin,y-9,25,white,'center',600,4.8);
   word(stages[g.phase][1],origin,y+23,15,accent,'center',500,2.1);cx.restore()
 }
 function dimEdge(height){
   let g=cx.createLinearGradient(0,0,0,height);
   g.addColorStop(0,'#020910bf');g.addColorStop(1,'#070e1500');cx.fillStyle=g;cx.fillRect(0,0,w,height);
   let k=cx.createLinearGradient(0,h,0,h-height);k.addColorStop(0,'#000814cc');k.addColorStop(1,'#040b1200');cx.fillStyle=k;cx.fillRect(0,h-height,w,height)
 }
 // Discharge trails stay near the canopy edges. The same arc persists across
 // frames, with a changing envelope and secondary branches instead of a full-screen flash.
 function interference(g){
  const t=g.t,k=Math.sqrt(g.interference);
  const immune=t<g.coverUntil||g.slot===2&&g.skillEnd>t;
  cx.save();cx.lineCap='round';cx.lineJoin='round';
  const layer=cx.globalAlpha*(immune?.48:1)*(.3+.7*k);
  for(let i=0;i<6;i++){
   const time=t*(2.8+.14*i)+i*.55,age=time-F(time);
   const power=(.27+.73*Math.sin(age*pi))*(i<2?1:i<4?.8:.62);
   let seed=(F(time)*1664525+i*1013904223)>>>0;
   const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
   cx.save();cx.globalAlpha=layer*power;
   const side=i%2?1:-1,top=i>=4;
   if(top){cx.translate(w*(.12+rnd()*.76),side===1?0:h);cx.rotate(side*pi*.5)}
   else{cx.translate(side===1?0:w,h*((i<2?.15:.55)+rnd()*.31));cx.scale(side,1)}
   const reach=(top?103:176)*(.46+.8*k)*(.79+.26*rnd());
   const sweep=(rnd()-.5)*reach*1.8;
   const halo=cx.createRadialGradient(0,0,0,0,0,reach*1.34);
   halo.addColorStop(0,'#ddfaffb0');halo.addColorStop(.18,'#56c8ff62');
   halo.addColorStop(.49,'#3564ff29');halo.addColorStop(1,'#2633ff00');
   cx.fillStyle=halo;cx.fillRect(0,-reach*1.35,reach*1.35,reach*2.7);
   const bolt=new Path2D(),filaments=new Path2D();
   bolt.moveTo(-5,0);
   let bend=0;
   for(let j=1;j<=22;j++){
    const u=j/22; bend=bend*.83+(rnd()-.5)*reach*.12;
    const x=reach*u+(rnd()-.5)*14,y=sweep*u+bend+Math.sin(17*u+age)*7;
    bolt.lineTo(x,y);
    if(j%5===1&&j<19){
     filaments.moveTo(x,y);
     const rise=(rnd()-.5)*24;
     for(let m=1;m<8;m++)filaments.lineTo(x+reach*m*.036+rnd()*11,y+rise*m+(rnd()-.5)*22)
    }
   }
   cx.strokeStyle='#428dff3b';cx.lineWidth=12;cx.stroke(bolt);
   cx.strokeStyle='#66c9ff9c';cx.lineWidth=4.8;cx.stroke(bolt);
   cx.strokeStyle='#adf4ffd4';cx.lineWidth=1.3;cx.stroke(filaments);
   cx.strokeStyle='#eeffff';cx.lineWidth=2;cx.stroke(bolt);
   cx.restore()
  }
  cx.restore()
 }
 function draw(g,hidden){
  if(dirty)cx.clearRect(0,0,w,h);
  dirty=false;
  if(g.interference>.005&&g.alive&&!g.solved&&!g.failed){
   interference(g);dirty=true
  }
  if(hidden)return;
  let t=g.t;
  if(t<OUT){dirty=true;intro(g);return}
  let d=t-OUT;
  if(d<.31)return;
  dirty=true;
  const a=clamp((d-.31)*2.21)*(g.solved?clamp(1-(t-g.solvedAt)*.42):1);
  cx.globalAlpha=a;
  dimEdge(h*.209);
  const ix=origin,y=h*(.5-g.bore*.5/g.r.u.tanFov.value),red='#ff886f',mint='#8ef7d6';
  const bar=(x,y,width,height,part,col,count=1)=>{
    let step=width/count,gap=count>1?2:0;
    cx.fillStyle='#071221c2';cx.fillRect(x-1,y-1,width+2,height+2);
    for(let i=0;i<count;i++){
     cx.fillStyle='#566b805e';cx.fillRect(x+i*step,y,step-gap,height);
     cx.fillStyle=col;cx.fillRect(x+i*step,y,(step-gap)*clamp(part*count-i),height)
    }
  };
  const ship=g.current,spec=g.shipSpec,shield=clamp(g.barrier/spec.shield);
  const low=shield<=.40&&g.alive&&!g.solved&&!g.failed;
  const spare=g.roster.some((x,i)=>x.alive&&i!==g.slot),large=!!g.io.keys.Tab;
  if(low||g.hurt>.04){
   const flare=cx.createRadialGradient(ix,h*.48,h*.22,ix,h*.48,Math.hypot(ix,h*.55));
   const danger=low?(.43+.28*(1-shield/.40)+.1*Math.sin(t*5.1)):g.hurt*.54;
   flare.addColorStop(0,'transparent');flare.addColorStop(.66,low?'#ac141e38':'#3970cc12');flare.addColorStop(1,low?'#e40920ed':'#58a8f38f');
   cx.globalAlpha=a*danger;cx.fillStyle=flare;cx.fillRect(0,0,w,h);cx.globalAlpha=a
  }
  top(g,d);
  if(!large&&!g.failed&&!g.solved&&!g.transferAt)centerHud(g,low,bar);
  if(!large&&!g.failed&&!g.solved&&!g.transferAt){
    shipPanel(g,shield,low);
    if(g.inSeat)halo(ix,h*.816,323,74);
    ability(g,false);ability(g,true);
    const mid=g.inSeat?h*.816:h-72;
    line(ix-7,mid-19,ix-7,mid+19,'#d3e8f951',1.2)
  }
  const radius=large?Math.min(h*.316,314):g.inSeat?78:84;
  let rx=large?ix:g.inSeat?w*.824:w-152,ry=large?h*.49:g.inSeat?h*.789:h-132;
  const range=large?Math.max(1160,g.pos.distanceTo(g.boss.p)*1.13,g.pos.distanceTo(g.home.p)*1.13):1160;
  const labels=[];
  cx.save();cx.translate(rx,ry);
  cx.beginPath();cx.arc(0,0,radius,0,2*pi);cx.fillStyle=large?'#04101bec':'#03101ca6';cx.fill();
  circle(0,0,radius,'#a6d6e18a',1.22);
  circle(0,0,radius*.53,'#7898ad73',1);
  for(let i=0;i<36;i++){let s=Math.sin(i*pi/18),c=Math.cos(i*pi/18),r=radius-(i%9?3:8);line(c*r,s*r,c*radius,s*radius,'#9cc6d78c',1.13)}
  path([-radius*.55,-radius*.82,0,0,radius*.55,-radius*.82],'#c0daed72',1.1);
  function mark(o,color,sz=2.75,shape=0){
   
   let dx=o.p.x-g.pos.x,dz=o.p.z-g.pos.z,c=Math.cos(g.yaw),s=Math.sin(g.yaw);
   let x=dx*c-dz*s,y=dx*s+dz*c;
   let len=Math.max(range,Math.hypot(x,y));x*=radius*.91/len;y*=radius*.91/len;
   if(shape)path([x-sz,y,x,y-sz,x+sz,y,x,y+sz],color,1.38,true);
   else{cx.beginPath();cx.arc(x,y,sz,0,pi*2);cx.fillStyle=color;cx.fill()}
   if(large&&o.kind!=='node'&&o.name&&!o.formation&&o.kind!=='alien'&&!labels.some(l=>l.o===o)){
      labels.push({o,x,y,col:o===ship?gold:color})
   }
  }
  for(const o of g.fleet.ships)if(o.active&&(large||o.p.distanceToSquared(g.pos)<range*range))mark(o,o.alien?'#ff8576':'#94dcff',o.alien?3.85:2.95,o.alien?1:0);
  for(let i=0;i<wing.length;i++)if(i!==g.slot&&g.roster[i].alive)mark(g.roster[i],mint,3.84,1);
  if(g.home.active)mark(g.home,aqua,5.7,1);
  if(g.boss.active)mark(g.boss,gold,large?7:5.5,1);
  if(g.phase===2)for(const o of g.nodes)if(o.active)mark(o,violet,3.1,1);
  if(ship&&ship.active&&g.phase>=2)mark(ship,gold,5,1);
  path([-7,8,0,-10,7,8,0,5],white,1,true);
  if(large){
   for(let side of [-1,1]){
    let queue=labels.filter(m=>side<0?m.x<0:m.x>=0).sort((a,b)=>a.y-b.y),top=-radius*.78;
    queue.forEach((m,index)=>{
      let yy=Math.max(top,Math.min(m.y,radius*.78-30*(queue.length-index-1)));top=yy+30;
      let end=side*(radius+(mobile?6:17));
      path([m.x,m.y,end-side*26,yy,end,yy],m.col+'98',1.14);
      word(mobile?m.o.name.replace(/ +/g,'').replace('断环',''):m.o.name,end+side*(mobile?3:8),yy,mobile?10.5:15,m.col,side===1?'left':'right',500,mobile?0:.8)
    })
   }
   word('战术地图    /    舰首朝上',0,-radius-20,16,white,'center',500,1.74);
   word('友舰',-103,radius+40,14,aqua,'center');word('敌舰',-2,radius+40,14,red,'center');word('首要目标',99,radius+40,14,gold,'center')
  }
  if(large)word('感知半径'+'   /   '+(range*.0173).toFixed(1)+' km',0,radius+14,12,aqua,'center',550,1.25);
  cx.restore();
  if(low&&!large&&!g.docked){
    const key=spare?'G':'B',pulse=.5+.5*Math.sin(t*6.1),at=h*.646;
    const wait=spare?Math.max(0,g.nextSwitch-t):0;
    const title=spare?(wait?'换舰准备中':'立即换舰'):'立即返航';
    const danger=g.barrier?'护盾仅剩 '+Math.ceil(shield*100)+'%':'护盾已破  ·  再中一击即毁';
    cx.save();cx.translate(ix,at);
    banner(0,0,224,46,'#250b08ea');
    const rim=g.barrier?'#ff9666':'#ff5948';
    cx.shadowColor=rim;cx.shadowBlur=8+8*pulse;
    const edge=cx.createLinearGradient(-202,0,202,0);
    edge.addColorStop(0,'transparent');edge.addColorStop(.3,rim);edge.addColorStop(.5,'#ffe3c6');edge.addColorStop(.7,rim);edge.addColorStop(1,'transparent');
    for(const k of [-1,1])line(-202,k*46,202,k*46,edge,1.8);
    const size=28+2.05*pulse;
    cx.fillStyle=wait?'#b79793':'#fff3d8';cx.beginPath();cx.roundRect(-97-size,-size,size*2,size*2,5);cx.fill();
    cx.shadowBlur=0;
    cx.fillStyle='#440913';cx.textAlign='center';cx.textBaseline='middle';cx.font='bold 39px '+font;
    cx.fillText(key,-97,2);
    word(title+(wait?'  '+wait.toFixed(1)+' s':''),-48,-11,wait?22:28,'#fff4e6','left',650,2.8);
    word(danger,-48,19,16.6,'#ffc6ae','left',550,1.1);
    cx.restore()
  }else if(!large&&!g.failed&&!g.solved&&t-g.switchedAt<1.83){
    const dt=t-g.switchedAt,prev=wing[g.originSlot];
    if(prev){
      cx.save();cx.globalAlpha*=clamp(dt*6)*clamp((1.83-dt)*3);
      const y=h*.222;
      word(prev.name+'号   ›   '+spec.name+'号',ix,y,23,white,'center',600,2);
      word('接管距离    '+(g.swapRange*.0173).toFixed(1)+' km',ix,y+29,14,mint,'center',550,1.4);
      const k=clamp(dt/g.swapDuration);
      line(ix-92,y-23,ix+92,y-23,'#6892a663',1.65);line(ix-92,y-23,ix-92+k*184,y-23,mint,2.1);
      cx.restore()
    }
  }
  if(!large&&!g.failed&&!g.solved){
    const ray=g.ray,arc=ray.arc,until=ray.until,b=g.incoming;
    const pulse=until>0&&g.alive,threat=b&&b.end>t;
    if(pulse){
     const clear=ray.locked&&ray.safe,hot=ray.locked&&!clear,col=clear?mint:hot?'#ffbd77':'#ff866c',cy=h*(g.inSeat&&!low?.625:.315);
     const surge=.55+.27*Math.sin(t*(hot?14:7));
     cx.save();cx.translate(ix,cy);
     banner(0,0,365,49,clear?'#05211ee3':hot?'#360f09df':'#240910d9');
     cx.shadowColor=col;cx.shadowBlur=7+surge*5;
     for(const k of [-1,1]){
       const edge=cx.createLinearGradient(-285,0,285,0);
       edge.addColorStop(0,'transparent');edge.addColorStop(.5,col);edge.addColorStop(1,'transparent');
       line(-285,k*50,285,k*50,edge,1.37)
     }
     cx.shadowBlur=0;
     // Cross-section normal to the ray. Use the ship's axes, so A and D still
     // mean left and right when the player is looking over a shoulder.
     point.set(1,0,0).applyQuaternion(g.control);
     eye.set(0,1,0).applyQuaternion(g.control);
     if(Math.abs(point.dot(ray.direction))>.999)point.crossVectors(eye,ray.direction);
     point.addScaledVector(ray.direction,-point.dot(ray.direction)).normalize();
     sectionUp.crossVectors(ray.direction,point);
     const flip=eye.dot(sectionUp)<0?-1:1;
     const scale=27/Math.max(ray.dangerRadius,ray.range*.72);
     const dx=ray.offset.dot(point)*scale,dy=-ray.offset.dot(sectionUp)*scale*flip;
     circle(-223,0,27,'#ff866c',1.9);cx.fillStyle='#ff482e3c';cx.fill();
     circle(-223,0,27*until/ray.duration,'#ffb49c85',1.5);
     line(-255,0,-191,0,'#ffd1bd70',1.1);
     if(hot)for(const k of [-1,1])path([-223+k*35,-5,-223+k*41,0,-223+k*35,5],col,2);
     circle(-223+dx,dy,4.8,'#06101b',2);cx.fillStyle=clear?mint:white;cx.fill();
     word(clear?'已脱离':hot?'射线定向':'主舰锁定',-157,-17,25,col,'left',650,2.3);
     word(Math.max(.1,until).toFixed(1)+' s',-18,-17,26,white,'left',600,1);
     word('半径 '+Math.round(ray.dangerRadius*17.3)+' m',89,-16,17,col,'left',540,.45);
     chip(-157,19,'Shift',hot);word('+',-81,19,20,white,'center');
     chip(-57,19,'A',hot);word('/',-17,19,18,white,'center');chip(-2,19,'D',hot);
     word(clear?'保持距离':hot?'立即侧推':'准备规避',48,19,19,white,'left',570,1.6);
     if(ray.pair)word(ray.second?'连发 2/2':'连发 1/2',158,19,17,gold,'left',650,.55);
     bar(-155,46,310,3,until/ray.duration,col);cx.restore();
     if(g.inSeat){
       const [sx,sy,visible]=locate(ray.source,g.r.cam);
       if(visible){
        for(let j=0;j<4;j++)circle(sx,sy,53+until*14,col,2,j*pi/2+.18,(j+1)*pi/2-.18)
       }
     }
    }else if(ray.followup&&g.alive){
      const top=h*.315;
      banner(ix,top,224,24,'#340e0ae3');
      word('第二发即将锁定    '+Math.max(.1,g.nextPulse-t).toFixed(1)+' s',ix,top,20,gold,'center',620,1.15)
    }else if(arc.active&&g.alive){
      const left=arc.fire-t,cy=h*.316;
      const clear=arc.warn?arc.safe:!arc.hit,col=clear?mint:'#9edaff';
      banner(ix,cy,286,arc.warn?44:26,'#04132de8');
      if(arc.warn){
       const fraction=clamp(left/(arc.fire-arc.at));
       word(clear?'已离开放电区':'远程电弧锁定',ix-40,cy-14,23,col,'center',630,1.65);
       word(Math.max(.1,left).toFixed(1)+' s',ix+89,cy-14,23,white,'center',600);
       word(clear?'保持距离':'Shift  +  A / D    侧推躲避',ix,cy+16,17,white,'center',550,1);
       bar(ix-134,cy+40,268,3,fraction,col);
       if(!clear)for(const k of [-1,1]){
        const dx=63+fraction*21;
        path([ix+k*dx,y-10,ix+k*(dx+12),y,ix+k*dx,y+10],col,2.4)
       }
      }else word(clear?'已避开电弧':arc.loss?'电弧命中    护盾 −'+Math.round(arc.loss):'电弧命中    护盾已破',ix,cy,21,col,'center',600,1.15)
    }else if(threat){
      const left=b.end-t;
      word('A / D   横移规避    '+left.toFixed(1)+' s',ix,y-94,17,red,'center',600,1.5);
      bar(ix-90,y-76,180,3,left/(b.end-b.warn),red);
      for(const k of [-1,1])path([ix+76*k,y-13,ix+87*k,y,ix+76*k,y+13],red,1.95)
    }else if(ray.light.warn&&g.alive){
      const k=clamp((ray.light.fire-t)/(ray.light.fire-ray.light.at));
      const rose='#ffa5bc';
      for(const a of [0,pi])circle(ix,y,42+24*k,rose,2.1,a-.33,a+.33);
      word('副炮齐射   ·   横移',ix,y-86,16,rose,'center',600,1.35);
      bar(ix-60,y-69,120,2.7,k,rose)
    }else if(t-g.evadedAt<1.12)word('规避成功',ix,y-83,18,mint,'center',550,2);
    const gate=g.fleet.rift;
    if(gate.open&&!pulse&&g.alive){
      const age=t-gate.born,[px,py,on]=locate(gate.p,g.r.cam);
      const tx=clamp(px,175,w-175),ty=clamp(py-(on?h*.158:0),155,h-207);
      cx.save();cx.globalAlpha=clamp(age*4)*clamp((3.05-age)*2);
      halo(tx,ty,135,31);
      if(!on)pointer(px,py,violet);
      word(age<1.23?'虫洞开启':'敌舰突入',tx,ty,18,violet,'center',600,2);
      for(const k of [-1,1])path([tx+63*k,ty-5,tx+56*k,ty,tx+63*k,ty+5],violet,1.7);
      cx.restore()
    }
    if(g.ion>.008&&g.alive){
      const x=g.inSeat?194:98,at=h*.56;
      halo(x+117,at,250,81);line(x-16,at-45,x-16,at+47,gold,3.25);
      const resist=t<g.coverUntil||g.slot===2&&g.skillEnd>t;
      word('电磁干扰   '+(resist?'暂时免疫':g.barrier>0?'护盾 −'+Math.round(9+55*g.ion)+'/秒':'护盾已破'),x,at-17,21,gold,'left',620,1.07);
      chip(x,at+21,'Shift');word('远离舰体',x+80,at+21,18,white,'left',550,1.16)
    }
    if(Math.abs(g.jet)>.34&&!g.inSeat){
     const y1=h-187;
     chip(71,y1,'Shift');word('+',146,y1,18,white,'center');chip(164,y1,g.jet<0?'A':'D');
     word(g.jet<0?'向左加速':'向右加速',205,y1,17,white,'left',550,1)
    }
    if(t-g.switchedAt>1.83&&t-g.phaseAt<3.45&&!low&&!pulse&&!threat&&!arc.active)stageCue(g);
    let status='';
    if(g.transferAt)status=spec.name+'号损毁    /    正在接管'+wing[g.relay].name+'号';
    else if(t-g.switchedAt>1.83&&g.msgUntil>t)status=g.msg;
    else if(g.docked&&shield<1)status='昆仑号补给中    '+Math.ceil(shield*100)+'%';
    else if(g.returning&&!g.docked)status='正在返航    '+(g.pos.distanceTo(g.home.p)*.0173).toFixed(1)+' km';
    else if(d>3.3&&d<8.2&&!threat&&!pulse&&!low){
      cx.save();cx.globalAlpha*=clamp((d-3.3)*3)*clamp((8.2-d)*1.8);
      halo(215,137,218,36);
      word('移动鼠标转向   ·   A / D 横移',65,138,17,white,'left',540,1.12);cx.restore()
    }
    else if(!g.pilot&&g.phase>=2&&!g.returning&&!g.inRange(ship)&&!ray.power&&Math.abs(g.jet)<.16)status='T  自动接近至射程内';
    if(status&&(!low||g.docked)&&!pulse&&!threat&&!ray.light.warn&&!ray.followup&&!arc.active){
      const yy=h*.285;
      halo(ix,yy,281,45);
      word(status,ix,yy,18,g.transferAt?gold:white,'center',550,1.26)
    }
  }
  if(g.solved&&t-g.solvedAt>3.4){
    cx.globalAlpha=clamp(t-g.solvedAt-3.4);word('地 球 轨 道 安 全',ix,h*.32,30,white,'center',500,6)
  }
  cx.globalAlpha=1
 }
 return {resize,draw}
}
