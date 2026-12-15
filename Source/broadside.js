import {Vector3} from 'three';
import {IonArc} from './ion.js';
const clamp=x=>Math.min(1,Math.max(0,x));
const p=new Vector3(),q=new Vector3();
// One ray shared by the projected light, the countdown and damage checks.
// The emitter tracks only during acquisition. The last segment is a real dodge window.
export class Broadside{
 constructor(random=Math.random){
  this.random=random;this.light=new EscortLasers();this.arc=new IonArc();
  this.source=new Vector3();this.direction=new Vector3(0,0,1);this.target=new Vector3();this.offset=new Vector3();this.reset()
 }
 reset(){
  this.power=this.charge=0;this.radius=44;this.locked=this.hit=this.passed=false;
  this.until=-10;this.range=0;this.duration=2.82;this.freeze=1.21;
  this.offset.setScalar(0);this.safe=true;this.reach=8200;
  this.pair=this.second=this.followup=false;
  this.light.reset();this.arc.reset()
 }
 firstWarning(start){this.light.next=start+4.2;return start+13.3+this.random()*3.6}
 begin(g,t){
  // Roll once per salvo. A follow-up acquires a fresh target and cannot chain again.
  this.second=this.followup;
  this.pair=this.second||this.random()<.5;
  this.followup=this.pair&&!this.second;
  this.hit=this.locked=this.passed=false;
  this.freeze=[1.26,1.14,1.51,1.3][g.slot];
  this.radius=[43,50,35,46][g.slot];
  this.duration=this.second?this.freeze+.61:2.82;
  this.charge=this.power=0;
  g.lastPulse=t;
  // The beam dissipates over 1.55 s. Only the end of a salvo rolls a cooldown.
  const cooldown=this.followup?.26:(10+this.random()*10)*(g.bossOpen?.5:1);
  g.nextPulse=t+this.duration+1.55+cooldown;
  g.s.sound('track',this.second?.82:.73)
 }
 // Peak extent, including the player's collision radius. The pulse ramps up inside this boundary.
 get dangerRadius(){return this.radius+3}
 measure(pos){
  this.offset.subVectors(pos,this.source);
  const along=this.offset.dot(this.direction);
  this.range=this.offset.addScaledVector(this.direction,-along).length();
  this.safe=along<=0||along>=this.reach||this.range>=this.dangerRadius
 }
 step(g,t,axis){
  if(t>=g.nextPulse&&g.alive&&!g.transferAt&&g.boss.active)this.begin(g,t);
  this.until=this.duration-(t-g.lastPulse);
  this.arc.step(g,t);
  if(!this.arc.active)this.light.step(g,t,axis);
  const time=-this.until;
  if(time>1.55||time< -this.duration-.001){this.power=this.charge=0;return}
  if(!this.locked){
   this.source.set(0,0,g.bossOpen?684:568).applyQuaternion(axis).add(g.boss.p);
   this.target.copy(g.pos);
   this.direction.subVectors(this.target,this.source);
   this.reach=Math.max(8200,this.direction.length()+2200);
   this.direction.normalize();
   if(this.until<=this.freeze){this.locked=true;g.s.sound('fixed',.81)}
  }
  this.charge=clamp((this.duration-this.until)/this.duration)*(1-clamp((time-.83)/.69));
  this.measure(g.pos);
  if(time<0){this.power=0;return}
  if(!this.power&&time<.25){
   g.s.sound('sweep',.95);g.kick=Math.max(g.kick,.27);g.ripple=.39
  }
  this.power=(.17+.83*clamp(time/.08))*(1-clamp((time-1.06)/.49))**2;
  if(!this.hit&&!this.safe&&time<1.26&&g.alive&&this.range<this.dangerRadius-this.radius*.48*(1-this.power)){
   this.hit=true;
   if(t>=g.coverUntil&&!(g.slot===2&&g.skillEnd>t)){
    g.damage(g.bossOpen?74:119,false,this.source,true);g.kick=.65;g.ripple=.94;
    g.s.sound('rend',.42)
   }
  }
  if(!this.hit&&!this.passed&&time>=1.26&&g.alive){
   this.passed=true;g.evadedAt=t;g.s.sound('pass',.37)
  }
 }
 draw(g,r){
  this.arc.draw(g,r);this.light.draw(g,r);
  const t=g.t,e=this.charge;if(e<=0)return;
  r.fx(this.source,null,114+215*e,1,1.2*e,.29*e,2.65*e);
  r.fx(this.source,null,260+394*e,4,.91*e,.39*e,1.61*e);
  const a=this.until>0?this.until/this.duration:0;
  for(let j=0;j<3;j++)r.fx(this.source,null,71+(a+j*.052)*386,3,.64*e,.22*e,1.5*e,(t*.38+j/3)%1);
  if(this.until>0){
   // The emitter contracts while the world-space volume shows the entire danger zone.
   for(let i=0;i<32;i++){
    const h=(i*.618+t*.89)%1,ang=i*2.4+t*.57;
    p.set(Math.cos(ang),Math.sin(ang),.46*Math.sin(i*8)).applyQuaternion(g.field.crown.rot);
    q.copy(this.source).addScaledVector(p,231*h*h+9);
    p.multiplyScalar(231*h*h+29).add(this.source);
    r.fx(p,q,3.8,0,.68*e,.28*e,1.59*e)
   }
  }
 }
}

// The three small emitters commit to a narrow fan before firing. Leaving it
// dodges all three beams. A burst can only damage one ship once.
class EscortLasers{
 constructor(){
  this.shots=Array.from({length:3},()=>({src:new Vector3(),end:new Vector3(),dir:new Vector3()}));
  this.lead=new Vector3();this.across=new Vector3();this.delta=new Vector3()
 }
 reset(){this.next=Infinity;this.live=this.warn=false;this.side=-1}
 step(g,t,axis){
  if(this.live&&(!g.alive||g.slot!==this.slot||g.ray.until>0||t<g.jamUntil))this.live=this.warn=false;
  if(!this.live){
   if(t<this.next||!g.alive||g.transferAt||t<g.jamUntil||g.incoming?.end>t||g.ray.until> -1.38||g.nextPulse-t<1.9)return;
   this.next=t+(g.bossOpen?2.4:3.25)+Math.random()*1.24;
   this.live=true;this.hit=false;this.slot=g.slot;this.side*=-1;
   this.at=t;this.fire=t+(g.phase<2?1.04:.87);
   this.lead.copy(g.pos).addScaledVector(g.velocity,(this.fire-t)*.67);
   this.across.set(1,0,0).applyQuaternion(g.control);
   for(let i=0;i<3;i++){
    const b=this.shots[i],k=i-1;
    b.src.set(this.side*(670+93*k),-68+67*k,588).applyQuaternion(axis).add(g.boss.p);
    b.end.copy(this.lead).addScaledVector(this.across,k*22);
    b.dir.subVectors(b.end,b.src);b.length=b.dir.length();b.dir.normalize();
    b.end.addScaledVector(b.dir,115);b.fired=false
   }
   g.s.sound('auxWarn',.39,this.side*.32)
  }
  this.warn=t<this.fire;
  for(let i=0;i<3;i++){
   const b=this.shots[i],age=t-this.fire-i*.155;
   if(age<0||b.fired)continue;
   b.fired=true;
   if(age>.18)continue;
   g.s.sound('auxBeam',.47,this.side*.37);
   this.delta.subVectors(g.pos,b.src);
   const along=this.delta.dot(b.dir);
   if(!this.hit&&along>0&&along<b.length+115&&this.delta.addScaledVector(b.dir,-along).lengthSq()<9**2){
    this.hit=true;g.damage(g.phase<2?6:10,false,b.src)
   }
  }
  if(t>this.fire+.56)this.live=this.warn=false
 }
 draw(g,r){
  if(!this.live||!g.alive)return;
  for(let i=0;i<3;i++){
   const b=this.shots[i],age=g.t-this.fire-i*.155;
   if(age>.24)continue;
   const glow=age<0?clamp(1+age)*.72:1-age/.24;
   const size=Math.min(91,22+b.length*.013);
   r.fx(b.src,null,size,1,2.3*glow,.46*glow,1.18*glow);
   if(age<0)continue;
   const v=glow*glow;
   r.fx(b.src,b.end,1.48,0,4.9*v,.62*v,1.82*v);
   r.fx(b.src,b.end,4.8,0,.66*v,.054*v,.33*v)
  }
 }
}
