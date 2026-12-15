import {Vector3} from 'three';
import {wing} from './hangar.js';
const a=new Vector3(),b=a.clone(),p=a.clone(),q=a.clone(),axis=a.clone(),up=a.clone(),across=a.clone();
const {sin,cos}=Math;
function arc(r,source,dest,seed,time,k,n){
 const span=axis.subVectors(dest,source).length();
 axis.normalize();across.set(0,1,0).cross(axis).normalize();up.crossVectors(axis,across);
 const wobble=Math.min(span*.045,24);
 p.copy(source);
 for(let j=1;j<=n;j++){
  const f=j/n,amp=wobble*sin(f*Math.PI),w=j*7.13+seed;
  q.lerpVectors(source,dest,f).addScaledVector(across,amp*(.61*sin(w*.39+time*12)+.34*sin(w*2.74+time*41)))
   .addScaledVector(up,amp*(.63*cos(w*.61+seed)+.38*cos(w*3.8+time*27)));
  r.fx(p,q,1.19,0,.43*k,4.41*k,3.17*k);
  r.fx(p,q,.44,0,2.54*k,4.29*k,3.72*k);
  r.fx(q,null,1.09,1,.16*k,1.48*k,.98*k);
  p.copy(q)
 }
}
export function drawVolley(g,r,bm,t){
 const age=t-bm.born,id=bm.slot;
 if(age<0||age>.34)return;
 const live=bm.port>=0&&g.slot===id&&g.alive&&t>=g.switchedAt;
 const dur=bm.miss?.313:[.142,.139,.249,.213][id],u=age/dur;
 if(u>=1)return;
 const [x,y,z]=wing[id].light,k=bm.intensity*(1-u)**1.4;
 if(live&&(!bm.miss||age<.043))g.port(a,bm.port);else a.copy(bm.start);
 if(age<.133&&!g.inSeat){
  const glow=(1-age/.133)**2;
  r.fx(a,null,id===2?6.7:3.7,1,x*glow,y*glow,z*glow);
  r.fx(a,null,id===2?13:7,4,x*.43*glow,y*.43*glow,z*.43*glow)
 }
 if(id===1||bm.miss){
  for(let j=0;j<(id===1?3:1);j++){
   const f=u*1.29-j*.149;
   if(f<=0||f>1.09)continue;
   p.lerpVectors(a,bm.end,Math.max(0,f-(id===1?.081:.13)));
   q.lerpVectors(a,bm.end,Math.min(1,f));
   r.fx(p,q,id===2?3.4:1.48,0,x*k,y*k,z*k,0,1);
   r.fx(q,null,id===2?5:2.5,1,x*k,y*k,z*k)
  }
 }else if(id===3)arc(r,a,bm.end,bm.seed,t,k,bm.port<0?8:21);
 else{
  const heavy=id===2;
  r.fx(a,bm.end,heavy?4.12:1.37,0,x*k,y*k,z*k);
  r.fx(a,bm.end,heavy?1.28:.39,0,4.6*k,5.4*k,5.9*k);
  if(heavy){
   const front=Math.min(1,u*2.9);
   b.lerpVectors(a,bm.end,front);
   r.fx(b,null,9,1,3.14*k,1.63*k,.35*k);
   r.fx(b,null,11+u*26,3,1.2*k,.71*k,.18*k,u)
  }
 }
 if(!bm.miss)r.fx(bm.end,null,id===2?24:11,1,x*k*.68,y*k*.68,z*k*.68)
}
export function burstWake(r,w,age){
 const scale=w.scale,fall=(1-age/2.1)**2;
 b.copy(w.p).addScaledVector(w.v,age*.76);
 if(w.style===2){
  for(let i=0;i<2;i++)r.fx(b,null,scale*(9+age*(36+i*16)),3,1.7*fall,.72*fall,.21*fall,Math.min(.91,age*.44+i*.11))
 }else if(w.style===3){
  const phi=w.tilt*28+age;
  for(let i=0;i<4;i++){
   a.set(9*sin(i*2+phi),5*cos(phi*5+i),9*cos(i+phi)).multiplyScalar(scale).applyQuaternion(w.rot).add(b);
   arc(r,b,a,phi+i,age,fall,8)
  }
 }else if(w.style===1){
  for(let i=0;i<7;i++){
   a.set((i-3)*(2.93+age*4),sin(i*8+age)*3,cos(i*4)*2).multiplyScalar(scale).applyQuaternion(w.rot).add(b);
   r.fx(a,null,4.55*scale,1,3.5*fall,1.3*fall,.12*fall)
  }
 }
}
