import {BufferGeometry,Float32BufferAttribute,Vector3} from 'three';
export const TAU=Math.PI*2;
export function random(seed=1761){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
const cos=Math.cos,sin=Math.sin,pi=Math.PI,vec=(a)=>new Vector3(...a);
const steel=0, ivory=1,coal=2,brass=3,red=4,ink=5,slate=6,cyan=7,uv=8,warm=9,rust=10,ice=11,glass=12;
const paint=[
 [0.27,.314,.36,0],[.73,.758,.781,0],[.072,.088,.107,0],[.70,.415,.146,0],
 [.45,.066,.035,1],[.052,.048,.088,0],[.173,.168,.244,0],[.20,1.95,6.7,2],
 [1.95,.37,5.8,2],[3.1,1.13,.32,2],[.48,.079,.041,0],[2.4,5.8,9,2],[.048,.124,.154,3]
];
class Yard {
 constructor(seed=999){this.p=[];this.n=[];this.m=[];this.rand=random(seed);this.origin=[0,0,0];this.angle=0}
 orient(x=0,y=0,z=0,a=0){this.origin=[x,y,z];this.angle=a}
 point([x,y,z]){let c=cos(this.angle),s=sin(this.angle),[u,v,w]=this.origin;return [u+x*c-y*s,v+x*s+y*c,w+z]}
 face(pts,mat,k=1){
  let a=vec(pts[0]),b=vec(pts[1]).sub(a),c=vec(pts[2]).sub(a);let n=b.cross(c).normalize();
  let [r,g,l,w]=paint[mat];if(w==2)k=1;
  for(let i=2;i<pts.length;i++)for(let v of [pts[0],pts[i-1],pts[i]]){this.p.push(...v);this.n.push(n.x,n.y,n.z);this.m.push(r*k,g*k,l*k,w)}
 }
 skin(rows,mat,cap=true){
  const pts=rows.map(row=>row.map(pt=>this.point(pt)));
  let n=pts[0].length;
  for(let j=1;j<pts.length;j++)for(let i=0;i<n;i++){let a=(i+1)%n;
   this.face([pts[j-1][i],pts[j-1][a],pts[j][a],pts[j][i]],Array.isArray(mat)?mat[i%mat.length]:mat,.85+this.rand()*.25)}
  if(cap)for(let row of [pts[0],pts[pts.length-1]])this.face(row,Array.isArray(mat)?mat[0]:mat);
 }
 box(x,y,z,w,h,d,mat=steel){
   let a=w/2,b=h/2;this.skin([z-d/2,z+d/2].map(t=>[[x-a,y-b,t],[x+a,y-b,t],[x+a,y+b,t],[x-a,y+b,t]]),mat);
 }
 body(rows,mat){this.skin(rows.map(([z,x,y,r,h])=>[[-.65,1],[.65,1],[1,.32],[1,-.4],[.62,-1],[-.62,-1],[-1,-.4],[-1,.32]].map(([a,b])=>[x+a*r,y+b*h,z])),mat)}
 plate(points,y,h,m,tilt=0){this.skin([-.5,.5].map(u=>points.map(([x,z])=>[x,y+u*h+Math.abs(x)*tilt,z])),m)}
 tube(a,b,r,t,m,n=12,cap=true){
   let d=vec(b).sub(vec(a)).normalize(),u=new Vector3(Math.abs(d.y)>.85?1:0,Math.abs(d.y)>.85?0:1,0).cross(d).normalize(),v=d.clone().cross(u);
   this.skin([a,b].map((p,j)=>Array.from({length:n},(_,i)=>{let q=i/n*TAU,R=j?t:r;return vec(p).addScaledVector(u,R*cos(q)).addScaledVector(v,R*sin(q)).toArray()})),m,cap)
 }
 ring(x,y,z,outer,inner,h,m,n=40,start=0,end=TAU){
   let arr=[];for(let i=0;i<=n;i++){let a=start+(end-start)*i/n;arr.push([[outer,z-h/2],[outer,z+h/2],[inner,z+h/2],[inner,z-h/2]].map(([r,w])=>[x+r*cos(a),y+r*sin(a),w]))}
   this.skin(arr,m,end-start<TAU-.001)
 }
 orb(x,y,z,a,b,c,m,N=12){
   let rows=[];for(let i=0;i<=N/2;i++){let l=Math.max(.01,Math.min(pi-.01,TAU*i/N));rows.push(Array.from({length:N},(_,j)=>[x+a*sin(l)*cos(j*TAU/N),y+b*cos(l),z+c*sin(l)*sin(j*TAU/N)]))}
   this.skin(rows,m)
 }
 details(x,y,z,w,h,d,count,colors=[steel,coal,steel,coal,ivory]){
  let r=this.rand;for(let i=0;i<count;i++)this.box(x+(r()-.5)*w,y+(r()-.5)*h,z+(r()-.5)*d,w*(.025+r()*.15),.03+h*r()*.36,d*(.008+r()*.11),colors[(r()*colors.length)|0])
 }
 end(){
  let g=new BufferGeometry();for(let [k,a,n] of [['position',this.p,3],['normal',this.n,3],['paint',this.m,4]])g.setAttribute(k,new Float32BufferAttribute(a,n));g.computeBoundingSphere();return g
 }
}
import {drives,flagship} from './yinglong.js';
import {wing} from './hangar.js';
export const engines=drives;
function nozzle(g,x,y,z,r,n=20){
 const seg=(t,u,a,b,m,cap=true)=>g.tube([x,y,z+t*r],[x,y,z+u*r],a*r,b*r,m,n,cap);
 seg(-4,-1,1.12,1.14,coal);seg(-1,-.66,1.14,1,steel);seg(-.66,-.15,1,1.02,coal);
 seg(-.14,-.03,1.02,.94,steel,false);seg(-.035,-.24,.94,.73,coal,false);
 seg(-.245,-.235,.76,.76,cyan);seg(-.235,-.219,.54,.54,ice);
 g.ring(x,y,z-r*.16,.815*r,.775*r,.036*r,cyan,n);
 if(n>11)for(let i=0;i<n;i++){
  let a=TAU*i/n;g.orient(x,y,z,a);g.box(r*1.022,0,-.58*r,r*.105,r*.22,r*.79,i%3?steel:coal);
 }g.orient();
}
function dragon(){return flagship(Yard)}
// The three relief hulls share a pressure cabin and service fittings. Their
// wing planforms, frames and propulsion layouts are built independently.
function relief(spec){
 const g=new Yard(308+spec.shield),heavy=spec.model==='bastion',swift=spec.model==='swift';
 const trim=swift?red:heavy?brass:glass,armor=swift?steel:heavy?coal:ivory;
 const skin=[armor,steel,coal,steel,coal,coal,steel,armor],span=heavy?2.57:swift?1.54:1.39;
 g.body([[-spec.nose,0,0,.1,.08],[-7,0,0,span*.68,.66],[-2,0,0,span,1.12],[3,0,0,span,1.06],[5,0,0,span*.66,.74]],skin);
 g.body([[-8,0,.48,.22,.1],[-5,0,.81,.77,.59],[-3.3,0,.91,.83,.67],[-1,0,1.03,.43,.23]],[glass,glass,steel,coal]);
 g.body([[-3.7,0,1.4,.82,.04],[-2.9,0,1.25,.96,.35],[-.23,0,1.03,.76,.42],[3.91,0,1,.44,.16]],[armor,trim,coal]);
 g.details(0,1.06,2.31,.93,.34,4,104);
 for(const k of [-1,1]){
   const foil=(pts,y,d,m,tilt=0)=>g.plate(pts.map(([x,z])=>[x*k,z]),y,d,m,tilt);
   const rail=(x,y,z,w,h,d,m)=>g.box(k*x,y,z,w,h,d,m);
   if(swift){
    foil([[.8,-7.2],[2.4,-4.3],[10,6.6],[5.4,5.24],[1,2]],.01,.43,coal,.055);
    foil([[1.3,-6.1],[2.23,-4.2],[9.8,6.23],[5,3.47],[2,-.04]],.28,.24,ivory,.055);
    foil([[2,-4.21],[3.5,-1.62],[9.77,6.27],[8.64,5.63]],.416,.066,red,.056);
    foil([[1.4,-2.1],[4.9,2.53],[7.36,7.95],[2.2,4.12]],-.59,.24,red,-.045);
    foil([[1,-9.24],[4,-4.8],[1,-5.9]],.18,.21,red);
    g.body([[-5.61,1.25*k,.13,.3,.25],[-.35,1.46*k,.1,.98,.94],[4.96,1.43*k,0,1,1]],skin);
    g.body([[.13,1.85*k,.68,.16,.1],[3.98,2.88*k,1.73,.17,1.65],[6.32,3.58*k,3.1,.053,.4]],[ivory,red,coal]);
    for(let j=0;j<9;j++)rail(1.46,.98,.29+j*.39,.87,.082,.219,j===7?warm:coal);
   }else if(heavy){
    foil([[0,-5.9],[4,-8],[8.35,-1.57],[8.55,3.8],[5.16,5.29],[0,4]],-.18,1.42,coal);
    for(let i=0;i<2;i++){
     let x=i?6.07:3.68,z=i?4.57:5.25,r=i?1:1.6;
     g.body([[-10.6+3.8*i,x*k,0,r*.58,.51],[-4,x*k,0,r,1.19],[1.55,x*k,0,r,1.54],[z,x*k,0,r*.89,1.04]],skin);
     for(let j=0;j<6;j++){
      const a=-5+i*1.1+j*1.54;
      g.body([[a,x*k,1.19,r*.7,.15],[a+.34,x*k,1.42,r*.85,.22],[a+1.43,x*k,1.36,r*.84,.23]],[j===1?trim:j%2?steel:coal,steel,coal]);
      rail(x,1.657,a+.54,1.24*r,.057,.084,j===4?warm:coal)
     }
     g.details(x*k,1.09,z-.27,1.45*r,.55,1.55,87);
     for(let j of [-.32,.32])g.tube([(x+j)*k,.27,-11.7+i*3],[(x+j)*k,.27,-6],.22,.3,steel,10)
    }
    g.body([[-3,7.27*k,.32,.6,.41],[1.48,7.82*k,.32,.78,1.03],[4,7.85*k,.75,.41,1.39]],[brass,coal,steel]);
    rail(1.46,1.3,.25,.57,.52,7.7,steel);
    g.details(1.46*k,1.65,.24,.64,.34,6.64,122);
   }else{
    foil([[1,-4.7],[5.35,-.4],[8.86,-5.83],[7.87,2.68],[1,3.67]],.13,.53,steel);
    foil([[1,-3.16],[4.8,-.11],[7.86,2.38],[1.1,2.8]],.44,.22,ivory);
    g.body([[-10.67,k*3.41,0,.051,.12],[-4,k*4.59,.24,.83,.65],[.4,k*5.05,.32,1.17,1.14],[3.61,k*5.05,.32,.81,.77]],[ivory,glass,steel,coal]);
    g.body([[-6.25,k*9.31,.05,.058,.06],[-1.14,k*8.22,.34,.55,.58],[2.79,k*7.84,.67,.59,.72],[5.75,k*6.45,1.36,.18,.16]],[ivory,brass,coal]);
    for(let j=0;j<7;j++)rail(5.03,1.42-j*.045,.32+j*.39,1.18,.073,.13,j===3?cyan:glass);
    // Twin curved radiator vanes frame a luminous spinal core.
    for(let j=0;j<13;j++){
     const a=j*.191-.98,b=a+.177;
     const pt=u=>[k*(2.46+1.26*cos(u)),1.07+.75*cos(u),2.37+3.03*sin(u)];
     g.tube(pt(a),pt(b),.235,.229,j%4?steel:brass,8);
     g.tube([k*1.28,1,2.4],pt(a),.047,.022,j%3?glass:cyan,6)
    }
   }
   for(let i=0;i<16;i++)rail(.68,.99,-3.19+i*.43,.088,.089,.27,i%4===0?ice:steel);
   for(let i=0;i<5;i++)rail(.23,.55,-10+i*.36,.09,.09,.28,i%2?trim:ivory)
 }
 for(const [x,y,z,r] of spec.jets){
   nozzle(g,x,y,z,r,28);
   for(let i=0;i<22;i++){
    g.orient(x,y,z,TAU*i/22);
    g.box(1.135*r,0,-1.94*r,.107*r,.246*r,1.82*r,i%5===0?trim:steel);
    g.box(1.174*r,0,-1.52*r,.066*r,.195*r,.31*r,i%3?coal:brass)
   }
   g.orient()
 }
 return g.end()
}
function earthship(level){
 let g=new Yard(871),high=level===2;
 g.body([[-11,0,.1,.28,.18],[-7,0,.06,1.15,.6],[-2,0,0,1.82,.92],[4,0,.06,1.92,1.07],[8,0,0,1.43,.77]],[steel,ivory,coal,steel,coal]);
 for(let s of [-1,1]){
  g.body([[-8,s*.53,.18,.11,.17],[-2,s*1.7,.13,.47,.41],[4,s*1.96,.12,.57,.65],[6,s*2.1,.14,.45,.55]],[ivory,steel,steel,coal,coal]);
  g.box(s*1.38,.11,-1.5,.24,.09,9.9,warm);
  if(level>0){
   for(let i=0;i<10;i++){let x=(1.25+Math.min(1,i/5)*1.09)*s;
    g.box(x,.32,-6.7+1.27*i,.25,.28,1.1,i===6?rust:steel);
    g.box(x*1.06,.078,-6.6+1.27*i,.041,.067,.41,warm)}
   for(let i of [-1,1]){
    if(high)nozzle(g,s*.83,i*.56,8.7,.572,12);
    else g.tube([s*.81,i*.51,7.3],[s*.81,i*.51,8.32],.64,.52,cyan,7)
   }
   g.box(s*1.21,1.3,1.9,.22,.26,2.4,coal);
   if(high){
    g.details(s*1.48,.98,1.3,.74,.4,9.4,96);
    for(let i=0;i<14;i++){
      const z=-5.96+i*.804, x=(z<-2?1.38+(z+6)*.2:2.2+.046*(z+2)),h=(.78+g.rand()*.31)*Math.min(1,(z+9)/6);
      g.box(s*x,-.125,z,.42,h,.765,coal);
      g.box(s*(x+.216),-.33,z,.092,h*.62,.72,i===10||i===11?rust:steel);
      for(let j=0;j<5;j++){
       let a=z-.302+j*.15;
       g.box(s*(x+.28),-.32,a,.06,.31+.196*g.rand(),.071,coal);
       if(g.rand()>.33)g.box(s*(x+.278),-.11,a,.094,.014,.057,warm)
      }
      g.box(s*(x+.23),.06,z,.15,.04,.812,steel);
      g.box(s*(x+.11),.29,z,.29,.29,.066,ivory);
      if(i%3===0)g.box(s*x,-.55,z,.25,.43,.432,steel);
      g.details(s*(x-.13),-.53,z,.35,.41,.64,8)
    }
    for(let i=0;i<4;i++){
     let z=1.33*i-1.05;
     g.body([[z-1,1.15*s,-.51,.24,.01],[z,1.2*s,-.91,.3,.31],[z+.57,1.2*s,-.94,.28,.26]],[steel,ivory,coal,steel]);
     g.tube([s*1.3,-.89,z+.4],[s*1.3,-1.53-g.rand()*.65,z+.66],.036,.013,steel,5);
    }
   }
  }else g.box(s*.77,.02,8.01,.93,.83,.015,cyan)
 }
 g.body([[-6,0,.74,.42,.12],[-.4,0,.98,.79,.53],[5.5,0,1.14,.93,.51],[7,0,1,.75,.12]],[steel,steel,coal]);
 g.box(0,1.79,2.62,1.15,.95,1.84,steel);
 g.box(0,2.22,2.44,1.59,.2,1.57,coal);
 g.box(0,2.245,2.4,1.64,.055,1.58,warm);
 g.box(0,2.4,2.46,1.55,.16,1.41,ivory);
 if(level>0){
 for(let i=0;i<5;i++){let x=g.rand()-.5;g.box(x,2.81,2.3+g.rand(),.053,.75+g.rand()*1.57,.055,steel)}
 if(high){g.details(0,1.57,2.5,1.87,.3,5.9,124);g.details(0,-.82,.8,2.44,.31,9.8,88)}
 }return g.end()
}
// Broken escort. Two exposed cross-sections with a void through the hull.
// Internal longitudinal members survive where the outer pressure skin is gone.
function damagedCarrier(){
 const g=new Yard(8271),r=g.rand;
 const lit=(p)=>r()<p?warm:coal;
 for(let side of [-1,1]){
  for(let j=0;j<9;j++){
   const d=1+j, z=-2.7+side*d,scale=side<0?1-.047*d:1+.014*d;
   const x=scale*1.375,y=scale*.977;
   if(j===0)continue;
   g.body([[z-.55,0,0,x,y],[z+.56,0,0,x,y]],[coal,steel,coal,coal,steel]);
   for(let face of [-1,1]){
    for(let row=0;row<3;row++){
     let x0=face*x*(row===1?1.14:1.022),y0=(row-1)*y*.646;
     let c=r()<.24?coal:r()<.24?ivory:steel;
     g.box(x0*.97,y0,z,.311,.493*scale,.989,coal);
     if(j!==1||r()>.45){
      g.box(x0,y0+.027,z+.028,.32,.381*scale,.947,c);
      g.box(x0*1.13,y0+.039,z+.029,.031,.336*scale,.843,c);
      g.box(x0*1.148,y0+.118,z-.032,.024,.014,.547,coal);
     }
     if(row!==2)for(let k=0;k<13;k++){
       let a=z-.48+k*.078;
       g.box(x0*1.097,y0+.295*scale,a,.08,.069,.066,coal);
       if(r()<.66)g.box(x0*1.13,y0+.293*scale,a,.031,.027,.052,lit(.81))
     }
     for(let k=0;k<7;k++){
       g.box(x0*1.16,y0+(r()-.52)*.346,z+(r()-.5)*.92,.017,.017+.031*r(),r()*.173+.046,r()<.67?coal:steel)
     }
    }
    for(let k=0;k<5;k++){
     let z0=z+(r()-.5)*.91,y0=face*(y+.054);
     g.box((r()-.5)*x,y0,z0,r()*.83+.08,.13+.24*r(),.07+.26*r(),r()>.49?steel:coal)
    }
    // Staggered thermal shields over a darker sub-frame, with open gaps.
    if(j===3||j===5||j===7||j===9){
      const a=1.37*x*face,dir=side>0?1:-1;
      g.body([[z-.87*dir,a*.87,.006,.126,.51*scale],[z-.54*dir,a,.103,.181,.764*scale],[z+.89*dir,a,.087,.206,.71*scale],[z+.98*dir,a,.166,.167,.61*scale]],[steel,ivory,steel,steel,coal]);
      for(let k=0;k<4;k++){
       let q=z-.52+k*.385;
       g.box(a+face*.207,.14,q,.052,.49*scale,.361,(j===7&&k===1)?rust:steel);
       if(k===2)g.box(a+face*.247,.13,q,.047,.216*scale,.102,coal)
      }
      g.box(a+face*.184,-.362*scale,z,.029,.094,.764,coal);
      for(let k=0;k<11;k++)if(r()<.77)g.box(a+face*.208,-.356*scale,z+.06*k-.31,.024,.053,.041,warm)
    }
    if(j===5||j===8){
     const y0=face*y;
     g.box(0,y0*1.32,z,x*1.9,y*.91,1.85,steel);
     g.box(0,y0*1.74,z,x*1.48,.27,1.41,coal);
     g.details(0,y0*1.89,z,x*1.3,.45,1.33,20)
    }
    let col=j%4===3?rust:steel;
    g.box(face*x*1.037,-.013,z-.471,.56,1.43*scale,.092,col);
    if(j%4===1){
     g.box(0,1.4*y,z,1.074,y*.716,.84,coal);
     g.box(0,1.805*y,z,1.242,.054,.91,steel);
     for(let k=0;k<15;k++)g.box(.603*face,1.75*y,z-.39+k*.055,.04,.026,.03,lit(.66));
     for(let k=0;k<3;k++)g.tube([.25*face,1.68*y,z+.23*k],[.26*face,1.98*y+.75*r(),z+.23*k],.025,.008,steel,5)
    }
   }
  }
  if(side<0)for(let j=0;j<14;j++){
   let y=r()-.5,x=(r()-.5)*1.34,z=-11.98-r()*1.54;
   g.box(x,y,z,.045+r()*.17,.13+r()*.21,1.5+r()*2.89,j%3?steel:coal)
  }
  for(let i=0;i<202;i++){
   let x=(r()-.5)*2.77,y=(r()-.5)*1.94,z=-2.7+side*(.89+r()*1.33);
   let extent=.125+r()**2*1.2;
   g.box(x,y,z,.09+r()*.213,.067+r()*.226,extent,r()<.5?steel:coal);
   if(r()<.14)g.box(x,y,z-side*extent*.5,.106,.054,.067,warm);
   if(i%3===0)g.tube([x,y,z],[x*1.3,y*1.23,z-side*(.33+r()*.81)],.033,.017,coal,5)
  }
 }
 for(let i=0;i<12;i++){
   let x=(r()-.5)*1.46,y=(r()-.5)*1.45;
   g.tube([x,y,-4.81],[x-.16,y+.19,-.38],.064,.09,coal,6)
 }
 return g.end()
}
function invader(level){
 let g=new Yard(556),hi=level==2;
 g.body([[-11.4,0,.11,.027,.028],[-3,0,.18,1.44,.57],[1,0,.08,2.31,.93],[4.3,0,.04,1.47,.77],[6,0,0,.24,.15]],[slate,ink,ink,slate,ink]);
 for(let s of [-1,1]){
  let p=(v,y,h,m,q)=>g.plate(v.map(([x,z])=>[x*s,z]),y,h,m,q);
  p([[.22,-8],[3.8,-.88],[6.2,6.17],[1.14,2.1]],.035,.34,ink,.016);
  p([[.48,-7.36],[2.43,-2.52],[5.91,5.65],[1.88,2.3]],.48,.24,slate,-.034);
  p([[.66,-4.5],[2.69,-1.02],[3.34,3.2],[1.13,2.32]],.75,.15,ink,-.018);
  g.tube([s*.47,.56,-6],[s*4.8,.48,3.35],.019,.062,uv,4);
  g.tube([s*.59,-.32,-6],[s*4.2,-.15,2.74],.014,.048,uv,4);
  if(level){
   for(let i=0;i<5;i++){
    let x=.6+.34*i;
    p([[x,-3.6+i*.79],[x+.49,-1.8+i*.6],[x+.93,4+i*.57],[x-.08,2.4+i*.4]],.97-i*.066,.118,i%2?slate:ink,-.045)
   }
   g.tube([s*.6,.3,2.4],[s*1.97,2.55,5.83],.39,.009,ink,5);
   if(hi)g.details(s*1.7,.77,1.04,1.14,.28,4.8,88,[ink,ink,slate,ink,slate,coal]);
  }
 }
 g.orb(0,1,1,.46,.19,.61,uv,level?12:6);g.orb(0,-.63,1,.72,.43,1.16,uv,level?10:6);
 return g.end()
}

function station(){
 let g=new Yard(805);
 for(let i=0;i<8;i++){
   let a=TAU*i/8;
   g.orient(0,0,0,a);
   g.box(7.2,0,-.28,10.8,.5,.55,coal);
   g.box(6.45,0,.16,8.35,.178,.205,ivory);
   for(let side of [-1,1]){
    const pane=[[3.92,.33],[5.3,1.82],[11.41,3.52],[12.9,2.18],[12.9,.33]].map(([x,y])=>[x,y*side]);
    g.skin([-.22,-.11].map(z=>pane.map(([x,y])=>[x,y,z])),red);
    for(let i=0;i<pane.length;i++)g.tube([...pane[i],-.09],[...pane[(i+1)%5],-.09],.102,.098,steel,6);
    for(let j=0;j<6;j++){
     let x=5.3+j*1.205,y=1.82+j*.34;
     g.tube([x,.19*side,-.085],[x,y*side,-.085],.041,.041,coal,4);
     g.tube([x,.19*side,-.069],[x+.96,(y+.19)*side,-.069],.024,.024,steel,4)
    }
    g.tube([2.08,side*.81,5],[12,side*.19,.1],.016,.016,steel,4);
    for(let j=0;j<8;j++){
      g.tube([3.11+j*1.09,side*.35,-.35],[3.61+j*1.09,side*.35,.31],.054,.054,ivory,6)
    }
   }
   g.details(2.91,0,.36,1.95,2.26,.62,36);
   g.box(3.21,0,.44,1.28,.43,.59,steel);
 }
 g.orient();
 g.tube([0,0,-5.4],[0,0,6.56],1.85,1.04,coal,26);
 for(let [z,r,h] of [[.22,3.56,1.13],[2,2.91,.94],[-2,3.17,1.06],[4.46,2.1,.59],[-4.1,2.28,.57],[6.3,1.3,.51]]){
   g.ring(0,0,z,r,r*.48,h,steel,48);
   for(let s of [-1,1])g.ring(0,0,z+h*.56*s,r*1.012,r*.78,.106,ivory,48);
   for(let j=0;j<32;j++){
    g.orient(0,0,z,TAU*j/32);g.box(r,0,0,.14,.079*r,h*.68,coal);if(j%3)g.box(r+.072,0,0,.02,.072*r,.034,j%5?warm:ice)
   }g.orient()
 }
 for(let i=0;i<10;i++){g.orient(0,0,0,TAU*i/10);g.box(.84,0,7.15,.32,.46,1+g.rand()*3.9,steel);g.box(.84,0,9.14,.06,.06,3.35,coal)}
 return g.end()
}
// Laminated crescent ribs swept along the carrier's axis.
function arch(){
 const g=new Yard(47);
 for(let i=0;i<2;i++){
  for(let j=0;j<3;j++){
   const z=j*1.65-1.2,R=11.24-j*.58,arc=pi-.39-j*.245;
   const section=(a,k=1)=>{
    const w=.018+(.68-j*.135)*Math.pow(sin(pi*a),.72)*k;
    const theta=pi*i+.16+arc*a;
    const r=R+.62*sin(a*pi*2.1),p=z+1.65*cos(a*pi)-.93*sin(a*pi);
    return [[1,.12],[.27,1.18],[-.48,.83],[-1,-.2],[-.43,-1.07],[.55,-.9]].map(([x,y])=>[(r+x*w)*cos(theta),(r+x*w)*sin(theta),p+y*w])
   };
   g.skin(Array.from({length:65},(_,n)=>section(n/64)),[slate,ink,ink,slate,ink,ink]);
   for(let h=1;h<36;h++){
    const f=h/38;
    let shape=[section(f,1.05),section(f+.009,1.151),section(f+.024,1.04)];
    g.skin(shape,[ink,slate,ink,ink,slate,ink]);
    if(h%4)g.tube(shape[0][2],shape[2][2],.034,.009,uv,4);
   }
  }
 }return g.end()
}
function sovereign(){
 const g=new Yard(1135);
 g.body([[-11.6,0,.12,.025,.012],[-5,0,.15,1.31,.37],[-1,0,.2,2.63,.82],[2.8,0,.23,2.55,.91],[5.6,0,.43,1,.51],[7,0,.51,.28,.07]],[slate,ink,ink,slate,ink]);
 for(let side of [-1,1]){
  let p=(arr,y,h,m,l=0)=>g.plate(arr.map(([x,z])=>[x*side,z]),y,h,m,l);
  for(let j=0;j<4;j++){
   let x=1.72+j*.87;
   g.body([[-9.5+j*2.45,.16*side,.13,.012,.02],[-1.3+j*1.38,side*x,.1,.85,.43],[3+j*.43,(x+.16)*side,.25,.64,.31],[6.7+j*.31,side*(x+.95),.88,.011,.016]],[slate,ink,slate,ink,ink]);
   g.tube([side*.14,.19,-9+j*2.45],[side*x,.26,-1+j*1.38],.014,.026,uv,5);
   p([[.3,-8+j*1.93],[x+.08,-.74+j*1.16],[x+.78,6+j*.22],[x-.27,3.44]],.69-.067*j,.11,j%2?ink:slate,-.017);
   g.details(side*x,.51,j*1.4,.76,.28,3.41,35,[slate,ink,ink])
  }
  for(let d of [-1,1])for(let i=0;i<3;i++){
    let z=1.76+i*1.02,y=4.22-.87*i;
    g.body([[z-1.78,side*1.14,0,.18,.12],[z-.2,side*1.51,d*.68,.52,.91],[z+.82,side*1.56,d*y*.62,.28,.73],[z+2,side*1.33,d*y*.92,.079,.27],[z+2.79,side*1.24,d*y,.006,.035]],[slate,ink,ink,slate,ink]);
    g.tube([side*2,d*.53,z-.17],[side*1.805,d*y*.66,z+.93],.043,.013,uv,4)
  }
  g.body([[-10.7,.04*side,.125,.036,.029],[-3,.59*side,.7,.34,.17],[.2,.74*side,1.08,.52,.38],[4,.49*side,1.27,.23,.26],[6,.25*side,1.47,.02,.01]],[ink,slate,ink,ink]);
 }
 for(let d of [-1,1]){
   for(let i=0;i<27;i++){
    let z=i*.292-4.47, x=(.95+.185*(z+4.47))*d;
    g.body([[z-.32,x,.49,.08,.042],[z,x,.57,.42,.21],[z+.38,x,.63,.26,.16],[z+.8,x,.59,.036,.022]],[ink,slate,ink,ink]);
    if(i%4===0)g.tube([x,.61,z],[x+.46*d,.72,z+1.6],.034,.004,uv,4)
   }
   g.body([[-7,.22*d,.11,.013,.04],[-1,1.78*d,-.33,.28,.34],[2,2*d,-.84,.41,.47],[4.81,1.69*d,-1.42,.018,.022]],[ink,slate,ink,ink]);
   for(let i=0;i<6;i++)g.tube([d*(.25+i*.21),-.85,.1+i*.26],[d*(.21+i*.16),-2.7+i*.23,1.3+i*.51],.13,.009,ink,6);
  }
  // Ventral keel, sensor recesses and split hull plates.
   for(let side of [-1,1])for(let j=0;j<30;j++){
    let z=j*.32-6.6,x=Math.min(2.43,1.61+.231*z+.47),y=-Math.min(.58,.43+.061*z);
    g.body([[z-.219,x*side,y,.05,.027],[z,x*side,y,.23,.139],[z+.42,(x+.086)*side,y+.032,.128,.092]],[ink,slate,ink,ink]);
    if(j%3!==1)g.tube([(x+.192)*side,y-.048,z-.032],[(x+.182)*side,y-.059,z+.133],.011,.006,uv,4);
    for(let k=0;k<5;k++){
     const span=g.rand()*.237,xx=(x-.513+g.rand()*.35)*side;
     g.box(xx,y-.047,z-.132+k*.054,.116,.066+span,.039,ink)
    }
   }
   g.orb(0,-.46,.52,.81,.65,.86,uv,22);
 g.orb(0,.9,.79,.41,.53,1.17,uv,18);
 return g.end()
}
// Exposed after the orbital field fails. Segmented rims and radial conduits
// belong to the same local space as impact craters, so they rotate together.
// A hub and six swept spars fasten the generators directly to the inner ring.
// Local Z points toward the approaching fleet. One rigid transform moves all six.
function crown(){
 const g=new Yard(62);
 for(let i=0;i<6;i++){
  g.orient(0,0,0,TAU*i/6);
  const x=7.48;
  g.body([[.27,8.97,1.33,.41,.36],[1.87,8.07,.58,.73,.32],[5.08,x,0,.52,.49],[5.45,x,0,.37,.32]],[ink,slate,ink,slate]);
  for(const side of [-1,1]){
   g.tube([8.95,1.29+side*.28,.31],[x+.26,side*.31,5.27],.08,.031,slate,7);
   g.tube([8.95,1.28+side*.31,.39],[x+.26,side*.33,5.27],.024,.02,uv,5);
   for(let j=0;j<10;j++){
    const a=j/11;
    g.box(8.7-1.17*a,1.2-a*1.24+side*.42,.83+4.31*a,.34,.11,.15,slate)
   }
  }
  g.ring(x,0,5.27,.78,.48,.22,ink,24);
  g.ring(x,0,5.39,.65,.6,.031,uv,24);
  g.ring(0,0,5.13,1.84,1.16,.41,ink,17,.018,.991);
  g.ring(0,0,5.35,1.73,1.69,.09,uv,18,.12,.93);
  for(let j=0;j<7;j++)g.box(1.58-j*.119,.19+.153*j,5.37,.31,.145,.31-j*.014,slate)
 }
 g.orient();g.tube([0,0,.4],[0,0,5.2],2.32,1.44,ink,24);
 // Recessed shutters, emitter vanes, heat sinks and a small exposed focus.
 g.orb(0,0,5.19,.31,.31,.53,uv,28);
 for(let i=0;i<6;i++){
  let outer=1.38-i*.189,z=5.27+.062*i;
  g.ring(0,0,z,outer,outer-.171,.134,slate,60);
  g.ring(0,0,z+.073,outer-.028,outer-.051,.018,i%2?ink:uv,60);
 }
 for(let i=0;i<36;i++){
  g.orient(0,0,0,TAU*i/36);
  const broad=i%3===0;
  g.body([[5.18,1.39,0,.28,.068],[5.42,1.26,.15,.27,.096],[5.65,.71,.27,.083,.045],[5.72,.34,.14,.022,.014]],[ink,slate,ink,steel]);
  g.box(1.36,.09,5.48,.32,.092,.152,slate);
  if(broad){
   g.tube([1.49,.07,5.61],[.72,.24,5.73],.038,.013,uv,5);
   g.body([[5.13,1.52,0,.26,.21],[5.57,1.48,0,.219,.152],[5.92,1.23,.14,.02,.021]],[ink,slate,ink]);
  }
 }
 g.orient();
 g.ring(0,0,.49,9.38,8.92,.42,ink,96);
 g.ring(0,0,.72,9.16,9.12,.12,uv,96);
 return g.end()
}
function reactor(){
 const g=new Yard(397);
 g.tube([0,0,-3.9],[0,0,-.14],.48,1.05,ink,40);
 for(let i=0;i<9;i++)g.ring(0,0,-.16-i*.29,1.13-i*.063,.69-i*.031,.19,i%3?slate:uv,40);
 g.tube([0,0,-.23],[0,0,.09],1.34,1.26,coal,52);
 g.ring(0,0,.115,1.33,1.26,.115,brass,72);
 g.ring(0,0,.18,1.152,1.13,.078,warm,72);
 g.ring(0,0,.246,.76,.55,.32,ink,60);
 g.ring(0,0,.424,.69,.626,.039,warm,60);
 g.orb(0,0,.204,.54,.54,.52,uv,36);
 for(let j=0;j<24;j++){
  const a=j*TAU/24;
  g.orient(0,0,0,a);
  g.box(.978,0,.212,.38,.165,.198,j%3?steel:slate);
  for(let i=0;i<4;i++)g.box(.861+i*.077,0,.328,.045,.13,.052,i===0&&! (j%2)?warm:coal);
  g.box(.72,0,.425,.126,.079,.132,j%3?steel:brass);
  g.tube([.58,.013,.445],[.241,.017,.665],.033,.018,slate,6);
  if(j%3===0){
   g.body([[-1.24,1.37,0,.08,.06],[-.12,1.4,0,.288,.22],[.53,1.31,0,.156,.147],[.94,1.13,0,.025,.023]],[ink,slate,steel,coal]);
   g.box(1.59,0,.035,.078,.12,.56,uv);
   g.details(1.37,0,.27,.37,.39,.27,25,[coal,steel,brass,ink])
  }
 }
 return g.end()
}
function anchor(){let g=new Yard();
 g.orb(0,0,0,.56,.56,.56,uv);
 for(let i=0;i<4;i++){g.orient(0,0,0,pi*.5*i);g.body([[-1.25,.23,0,.02,.01],[0,.76,0,.28,.33],[1.24,.48,0,.17,.21],[1.85,.31,0,.035,.041]],[slate,ink,slate]);}
 g.orient();
 g.ring(0,0,0,1.52,1.37,.19,slate,36);
 g.ring(0,0,.21,.89,.62,.16,slate,36);
 for(let i=0;i<24;i++){
   g.orient(0,0,0,TAU*i/24);
   g.box(1.39,0,.08,.21,.25,.16,ink);g.box(1.37,0,.16,.104,.24,.025,i%4?steel:uv);
   g.tube([1.32,0,.04],[.72,.13,.37],.083,.037,slate,5)
 }
 return g.end()
}
function eva(){
 let g=new Yard(67);
 g.orb(0,1.63,0,.226,.244,.235,ivory,20);g.orb(0,1.651,-.11,.214,.187,.184,glass,18);
 g.tube([0,1.32,0],[0,1.47,0],.205,.197,coal);
 g.orb(0,1.112,0,.254,.34,.211,steel);g.box(0,1.125,.19,.412,.578,.207,coal);
 g.box(0,1.17,.291,.385,.43,.091,ivory);g.box(0,1.223,.344,.24,.09,.008,coal);g.box(0,1.241,.352,.125,.012,.008,cyan);
 g.orb(0,.795,0,.241,.205,.18,coal);
 for(let s of [-1,1]){
   g.orb(s*.237,1.279,0,.092,.139,.142,ivory);
   g.tube([s*.239,1.253,0],[s*.332,.98,.033],.099,.085,steel);
   g.tube([s*.332,.992,.033],[s*.32,.756,-.017],.074,.091,ivory);
   g.orb(s*.323,.695,-.054,.069,.128,.087,coal);
   g.tube([s*.115,.777,0],[s*.15,.416,s*.064],.118,.095,steel);
   g.orb(s*.15,.436,s*.064,.101,.099,.112,coal);
   g.tube([s*.155,.394,s*.064],[s*.204,.105,s*.131],.107,.096,ivory);
   g.box(s*.204,.084,s*.132-.042,.19,.156,.279,coal);
   g.box(s*.116,.644,s*.077+.066,.151,.146,.128,coal)
 }
 return g.end()
}
function deck(){
 let g=new Yard(113);g.box(0,-.13,1.8,16,.24,5.8,coal);
 for(let i=-10;i<11;i++){g.box(i*.775,-.027,1.8,.75,.048,5.75,i%3?steel:coal);
 g.tube([i*.8,0,-.84],[i*.8,.73,-.84],.029,.029,steel,6);if(i%4===0)g.box(i*.8,.045,-.73,.25,.08,.12,warm)}
 for(let y of [.73,.273])g.box(0,y,-.84,16,.051,.054,steel);
 g.box(-3,1.9,.6,1.35,9.65,2.4,steel);g.details(-2.31,1.83,0,.66,5.5,2.56,92);return g.end()
}
function shard(){let g=new Yard();g.body([[-.9,0,0,.12,.03],[0,.21,0,.66,.29],[1,.09,.13,.23,.06]], [steel,coal,steel,ivory]);return g.end()}
// Each silhouette retains its major negative spaces at the distant LOD.
// Local forward is -Z for every hull, including the moving escorts.
function carrier(detail){
 const g=new Yard(139);
 g.body([[-7,0,-.15,.42,.38],[-3,0,0,1.3,.82],[5,0,0,1.54,1.14],[9,0,-.2,1.12,.66]],[steel,coal,ivory,coal,steel]);
 for(const k of [-1,1]){
  const x=k*3.16;
  g.body([[-12.7,x*.9,.04,.32,.27],[-10.3,x,.1,1.04,.75],[-4.5,x,.15,1.31,1.19],[5,x,.2,1.45,1.33],[8.5,x*.94,.22,1.15,.98]],[steel,ivory,steel,coal,coal,steel]);
  g.box(x,.46,-3.2,2.58,1.72,1.28,rust);
  g.box(1.66*k,-.2,3.6,3.4,.98,6.72,coal);
  g.box(1.72*k,.14,-2.14,2.67,.69,1.6,steel);
  g.box(x*1.44,.2,.82,.12,.31,8.3,coal);
  g.box(x*1.47,.24,.78,.04,.068,6.8,warm);
  if(detail){
   for(const y of [-.42,.63])nozzle(g,x*.957,y,9.27,.486,10);
   for(let i=0;i<13;i++){
    const z=-7.1+i*1.12;
    g.box(x,1.31-Math.max(0,-z-4)*.08,z,1.84,.23,1.01,i===3?rust:i%4===0?coal:steel);
    g.box(x-.62*k,1.45,z,.051,.018,.55,i%4?ivory:warm);
    g.box(x+k*1.18,-.32,z,.31,.63,.84,i%3?steel:coal);
    g.box(x+k*1.355,-.25,z,.04,.053,.37,i%3?warm:ivory)
   }
   g.details(x,1.48,3,1.65,.54,6,55);g.details(x*.61,.18,2.27,1.4,1.16,7.9,46);
   g.box(x,.55,-10.44,1.56,.14,.14,glass);
   g.box(x,.58,-10.54,1.07,.035,.04,warm);
   g.tube([x,1.26,5.1],[x,3,5.38],.13,.024,coal,6)
  }else g.box(x,.14,8.58,1.42,.58,.1,cyan);
 }
 g.body([[-.45,0,.94,.6,.45],[1.7,0,1.67,1,1.13],[4.2,0,1.72,.87,1.09],[6,0,1.07,.4,.36]],[steel,ivory,coal]);
 g.box(0,2.82,2.72,2.73,.49,1.55,steel);
 g.box(0,2.8,1.93,2.21,.109,.12,warm);
 g.box(0,3.51,3.15,.46,1.39,.8,coal);
 if(detail){
  g.details(0,1.34,-1.13,2.21,.45,5.24,54);
  for(let j=-2;j<=2;j++)g.tube([j*.28,2.87,3.22],[j*.31,4.98-Math.abs(j)*.59,3.45],.053,.016,steel,5);
  for(const k of [-1,1])nozzle(g,.58*k,-.17,9.52,.45,10)
 }
 return g.end()
}
function kestrel(detail){
 const g=new Yard(429);
 g.body([[-9,0,0,.13,.1],[-3,0,0,.88,.53],[2,0,.18,1.4,.93],[7,0,.17,.62,.45]],[ivory,coal,steel,coal]);
 for(const k of [-1,1]){
  const panel=(pts,y,d,m,a)=>g.plate(pts.map(([x,z])=>[x*k,z]),y,d,m,a);
  panel([[.58,-3.99],[6.91,4.48],[6.39,5.41],[1.14,3.63]],.21,.31,steel,-.08);
  panel([[1,-2.5],[5.88,4.12],[3.91,3.6],[1,1.5]],.43,.13,ivory,-.08);
  panel([[3.89,1.1],[4.41,1.8],[4.41,4.18],[3.89,4.04]],.5,.12,rust,-.08);
  g.body([[-3.9,1.54*k,0,.14,.15],[1,2.12*k,.02,.58,.71],[6.4,2.26*k,.13,.58,.51]],[coal,steel,ivory]);
  if(detail){
   nozzle(g,k*2.26,.08,7,.5,10);
   g.body([[1.1,2.22*k,.16,.14,.18],[4.2,2.42*k,1,.12,1.11],[5.7,2.82*k,2.07,.05,.25]],[steel,ivory,coal]);
   g.details(1.89*k,.62,2.9,.97,.36,5.63,25);
   g.box(6.51*k,-.25,4.42,.17,.1,.61,cyan)
  }else g.box(2.26*k,.04,6.4,.72,.57,.17,cyan)
 }
 g.body([[-4.17,0,.37,.21,.21],[-1.21,0,.72,.61,.63],[1.27,0,.67,.59,.36]],[glass,coal,glass]);
 return g.end()
}
function otherworld(model,detail){
 const g=new Yard(981);
 g.body([[-7,0,0,.018,.05],[-2,0,.03,1.11,.71],[1,0,0,1.62,1.39],[5,0,.04,.52,.74],[6.52,0,0,.02,.13]],[slate,ink,ink,slate,ink]);
 if(model==='sickle'){
  // Long curved, forward-swept paired vanes.
  for(let side of [-1,1])for(let j=0;j<2;j++){
   const n=detail?13:5,section=(u,r)=>[(1.9-1.1*u*u-7.95*u**3)+j*(1.6+3*u),side*(.48+(8.35-2.1*j)*Math.sin(1.39*u)),j*.86+.81*u*u-.45*Math.sin(3.6*u),r*(1-u**3+.012),r*(.47-.458*u)];
   g.body(Array.from({length:n+1},(_,i)=>section(i/n,1.48-j*.41)),[ink,slate,ink,ink,slate]);
   for(let i=0;i<n;i++){
    const seam=a=>{const [z,x,y,r,h]=section(a,1.48-j*.41);return [x+side*r*.62,y+h,z]};
    if(detail||!j)g.tube(seam(i/n),seam((i+1)/n),.043,.024,uv,4)
   }
  }
 }else if(model==='halo'){
  for(let i=0;i<3;i++){
   const a=i*TAU/3;
   g.ring(0,0,1.77,5.65,4.36,1.28,[slate,ink,slate,ink],detail?19:7,a+.063,a+TAU/3-.14);
   g.ring(0,0,1.11,4.68,4.55,.05,uv,detail?19:7,a+.23,a+TAU/3-.33);
   g.orient(0,0,0,a);
   g.body([[-8.48,4.96,0,.034,.016],[-1,4.5,0,.69,.43],[2,4.22,0,.83,.89],[5.46,2,0,.43,.29],[6.18,.17,0,.16,.15]],[slate,ink,ink]);
   g.orient()
  }
 }else{
  for(const k of [-1,1]){
   g.body([[-12,k*1.61,0,.021,.014],[-2,k*1.94,0,.6,.7],[3,k*2.82,0,.56,1.13],[8,k*3.41,.14,.02,.05]],[ink,slate,ink]);
   g.tube([k*1.61,.036,-11],[k*2,.68,-2],.016,.052,uv,4);
   for(const h of [-1,1])g.body([[-3,k*.96,0,.062,.11],[1,k*1.4,h*.66,1,.63],[4,k*1.65,h*2,.58,.72],[6.21,k*1.32,h*4.31,.02,.06]],[slate,ink,ink])
  }
 }
 if(detail){
   for(let i=0;i<4;i++)g.ring(0,0,2.98+i*.46,1.63-i*.16,1.47-i*.17,.19,ink,14);
   g.details(0,1.17,.35,1.6,.31,3.1,36,[ink,slate,ink])
 }
 g.orb(0,.05,1.01,.56,1.49,.89,uv,detail?12:6);
 return g.end()
}
export const extraHulls=['carrier','kestrel','sickle','halo','spire'];
export function construct(){
 const models={dragon:dragon(),station:station(),wreck:damagedCarrier(),arch:arch(),crown:crown(),reactor:reactor(),sovereign:sovereign(),anchor:anchor(),deck:deck(),eva:eva(),shard:shard(),human2:earthship(2),human1:earthship(1),human0:earthship(0),alien2:invader(2),alien1:invader(1),alien0:invader(0)};
 models.sovereign.scale(.49,.69,1);
 for(const spec of wing){
  const ship=models[spec.model]||relief(spec);
  // Integrate recessed manoeuvring jets and emitter collars in the same draw.
  const g=new Yard(581);
  for(const sign of [-1,1])for(const [x,y,z] of spec.vents){
   const a=[x*sign,y+.31,z-.36],b=[(x+.27)*sign,y-.06,z+.12];
   g.tube(a,b,.43,.31,coal,12);g.tube(b,[(x+.31)*sign,y-.11,z+.2],.32,.29,steel,12);
   g.tube([(x+.31)*sign,y-.11,z+.2],[(x+.32)*sign,y-.12,z+.21],.185,.18,cyan,12)
  }
  for(const [x,y,z] of spec.ports){
   g.tube([x,y,z+1.32],[x,y,z+.13],.24,.18,coal,10);
   g.tube([x,y,z+.14],[x,y,z+.02],.2,.2,steel,10);
   g.tube([x,y,z+.02],[x,y,z],.13,.15,spec.model==='swift'?warm:cyan,10)
  }
  const add=g.end();
  for(const attr of ['position','paint','normal']){
   const a=ship.attributes[attr],b=add.attributes[attr],data=new Float32Array(a.array.length+b.array.length);
   data.set(a.array);data.set(b.array,a.array.length);ship.setAttribute(attr,new Float32BufferAttribute(data,a.itemSize))
  }
  ship.computeBoundingSphere();models[spec.model]=ship
 }
 for(const name of extraHulls)for(let level=0;level<2;level++){
  models[name+level]=name==='carrier'?carrier(level):name==='kestrel'?kestrel(level):otherworld(name,level)
 }
 return models
}

