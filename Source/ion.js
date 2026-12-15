import {Vector3,Quaternion} from 'three';

// All distances are measured from the closest visible facet, not the ship centre.
export const FIELD_RADIUS=220;
const REACH=2400,WARNING=1.6,CORRIDOR=23;
const inv=new Quaternion(),a=new Vector3(),b=new Vector3(),tip=new Vector3();

export class IonArc{
 constructor(){
  this.origin=new Vector3();this.local=new Vector3();this.target=new Vector3();
  this.axis=new Vector3();this.right=new Vector3();this.up=new Vector3();this.offset=new Vector3();
  this.reset()
 }
 reset(){this.next=0;this.cancel()}
 cancel(){this.active=this.warn=this.hit=false;this.shock=this.loss=0;this.part=null}
 arm(g,t){
  if(t<this.next||g.phase<1||!g.alive||g.returning||g.docked||g.transferAt||
    g.ray.until> -1.4||g.nextPulse-t<WARNING+1||g.ray.light.live||
    g.fleet.rift.open||g.incoming?.end>t||t<g.jamUntil||t<g.coverUntil)return;
  // Reserve the longer surface query for occasional discharge attempts.
  this.next=t+2.5+Math.random()*2;
  const dist=g.field.distance(g.pos,REACH);
  if(dist>=REACH||dist<=FIELD_RADIUS||!g.field.nearPart)return;
  this.part=g.field.nearPart;
  this.local.subVectors(g.field.nearest,this.part.p).applyQuaternion(inv.copy(this.part.rot).invert()).multiplyScalar(1/this.part.scale);
  this.target.copy(g.pos).addScaledVector(g.velocity,WARNING);
  this.active=this.warn=true;this.slot=g.slot;this.at=t;this.fire=t+WARNING;
  this.next=this.fire+20+Math.random()*12;
  g.s.sound('arcWarn',.67)
 }
 step(g,t){
  if(!this.active)this.arm(g,t);
  if(!this.active)return;
  const age=t-this.fire;
  if(age>.86||!g.alive||g.slot!==this.slot||!g.boss.active||this.part.active===false||
    g.ray.until>0||t<g.jamUntil||g.transferAt){this.cancel();return}
  // The emitter moves with its hull. The announced destination never tracks a dodge.
  this.origin.copy(this.local).multiplyScalar(this.part.scale).applyQuaternion(this.part.rot).add(this.part.p);
  this.axis.subVectors(this.target,this.origin);
  this.length=this.axis.length();this.axis.normalize();
  const along=this.offset.subVectors(g.pos,this.origin).dot(this.axis);
  const gap=this.offset.addScaledVector(this.axis,-along).length();
  this.safe=gap>=CORRIDOR||along<=0||along>REACH||along>this.length+115;
  if(this.warn&&age>=0){
   this.warn=false;
   if(age>.2){this.cancel();return}
   this.hit=!this.safe&&t-g.lastDash>=.57&&t>=g.coverUntil&&!(g.slot===2&&g.skillEnd>t);
   if(this.hit){
    const before=g.barrier;
    if(before>0)g.damage(32,false,this.origin,true);
    this.loss=before-g.barrier;
    g.s.sound('static',.79)
   }else g.evadedAt=t;
   g.s.sound('arcSnap',this.hit?.88:.46)
  }
  this.shock=this.hit?Math.max(0,1-age/.86)**2:0
 }
 draw(g,r){
  if(!this.active)return;
  const age=g.t-this.fire;
  if(age>.52)return;
  const charge=Math.min(1,1+age/WARNING),power=age<0?.25+.75*charge:Math.max(0,1-age/.52);
  const size=Math.min(245,63+this.length*.095);
  r.fx(this.origin,null,size,1,.5*power,1.55*power,2.5*power);
  r.fx(this.origin,null,size*1.82,4,.23*power,.83*power,1.51*power);
  if(this.warn)r.fx(this.origin,null,size*(1.4-charge),3,.43,1.35,1.84,charge);
  this.right.set(0,1,0);
  if(Math.abs(this.axis.y)>.95)this.right.set(1,0,0);
  this.right.cross(this.axis).normalize();this.up.crossVectors(this.axis,this.right);
  const phase=Math.floor(g.t*19),steps=this.warn?12:32;
  const extent=this.warn?.06+.22*charge:1;
  const spread=Math.min(134,this.length*.13)*(this.warn?.43:1);
  a.copy(this.origin);
  for(let i=1;i<=steps;i++){
   const f=i/steps,u=f*extent,w=spread*Math.sin(f*Math.PI);
   const x=.50*Math.sin(f*11+phase*.6)+.17*Math.sin(i*4.71+phase);
   const y=.36*Math.cos(f*16-phase*.36)+.21*Math.cos(i*8.19+phase*.82);
   b.lerpVectors(this.origin,this.target,u).addScaledVector(this.right,w*x).addScaledVector(this.up,w*y);
   const width=(1-u)*Math.min(11,2+this.length*.004)+.95;
   r.fx(a,b,width,0,2.4*power,4.3*power,5.4*power);
   r.fx(a,b,width*4.2,0,.09*power,.43*power,1.4*power);
   if(i%5===2){
    tip.copy(b).addScaledVector(this.right,w*Math.sin(i)*.52).addScaledVector(this.axis,w*.55);
    r.fx(b,tip,width*.73,0,.51*power,1.43*power,2.25*power)
   }
   a.copy(b)
  }
 }
}
