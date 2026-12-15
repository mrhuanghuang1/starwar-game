import {Vector3,Vector4,Quaternion,Triangle,Box3} from 'three';
import {HULL_SCALE} from './fleet.js';
import {FIELD_RADIUS} from './ion.js';
const vec=()=>new Vector3(),zAxis=new Vector3(0,0,1);
const local=vec(),near=vec(),point=vec(),inv=new Quaternion(),tri=new Triangle();
// Yard emits adjacent triangles in strips. Cache their local AABBs once;
// only strips close to the pilot need a triangle walk. No bubble colliders.
export function indexHulls(models){
 const surfaces={};
 for(const id of ['sovereign','arch','crown','anchor','reactor','carrier1']){
  const geometry=models[id],vertices=geometry.attributes.position,boxes=[];
  geometry.computeBoundingBox();
  for(let i=0;i<vertices.count;i+=72){
   const bounds=new Box3(),end=Math.min(i+72,vertices.count);
   for(let j=i;j<end;j++)bounds.expandByPoint(local.fromBufferAttribute(vertices,j));
   boxes.push({bounds,i,end})
  }
  surfaces[id]={vertices,boxes,box:geometry.boundingBox}
 }
 return (o,p,limit,out)=>{
  const {vertices,boxes,box}=surfaces[o.hull];
  let best=limit/o.scale;
  local.subVectors(p,o.p).applyQuaternion(inv.copy(o.rot).invert()).multiplyScalar(1/o.scale);
  if(box.distanceToPoint(local)>best)return limit;
  for(const {bounds,i,end} of boxes){
   if(bounds.distanceToPoint(local)>best)continue;
   for(let j=i;j<end;j+=3){
    tri.setFromAttributeAndIndices(vertices,j,j+1,j+2);
    tri.closestPointToPoint(local,near);
    const dist=near.distanceTo(local);
    if(dist<best){best=dist;point.copy(near)}
   }
  }
  const distance=best*o.scale;
  if(distance<limit-1e-6){out.copy(point).multiplyScalar(o.scale).applyQuaternion(o.rot).add(o.p);return distance}
  return limit
 }
}
export class ShieldField{
 constructor(renderer){
  this.r=renderer;
  this.waves=Array.from({length:5},()=>new Vector4());
  this.contact=vec();this.nearest=vec();this.tmp=vec();
  this.rim={hull:'arch',rot:new Quaternion(),scale:101.6};
  this.crown={hull:'crown',rot:new Quaternion(),scale:100};
  this.reset()
 }
 reset(){
  this.broken=this.last=-10;this.next=0;
  this.crown.wounds=[];this.rim.wounds=[];this.hitPart=null;
  for(const wave of this.waves)wave.set(0,0,0,-10)
 }
 bind(g){
  this.g=g;
  this.rim.p=this.crown.p=g.boss.p;
  this.parts=[g.boss,this.crown,this.rim,...g.nodes,g.reactor]
 }
 center(p,q){
  const g=this.g;
  this.rim.rot.setFromAxisAngle(zAxis,.32+g.t*.013).premultiply(q);
  this.crown.rot.setFromAxisAngle(zAxis,.21+g.t*.008).premultiply(q);
  g.boss.rot.copy(q).multiply(g.hullTilt);g.boss.scale=HULL_SCALE
 }
 // Use the same triangles for optical impacts, collision and interference.
 distance(p,limit=FIELD_RADIUS){
  this.nearPart=null;
  if(!this.r.closest||this.g.boss.p.distanceToSquared(p)>(2400+limit)**2)return limit;
  for(const part of this.parts)if(part.active!==false){
   const distance=this.r.closest(part,p,limit,this.nearest);
   if(distance<limit){this.nearPart=part;limit=distance}
  }
  return limit
 }
 intersect(from,to,target){
  this.hitPart=null;
  if(!this.r.trace||!this.g.boss.active)return null;
  let best=from.distanceTo(to)+6,hit=null;
  for(const o of target?[target]:this.parts){
   if(o.active===false)continue;
   const p=this.r.trace(o.hull,o.p,o.rot,o.scale,from,to,true);
   if(!p)continue;
   p.multiplyScalar(o.scale).applyQuaternion(o.rot).add(o.p);
   const dist=from.distanceTo(p);
   if(dist<best){best=dist;hit=this.contact.copy(p);this.hitPart=o}
  }
  return hit
 }
 ripple(at,t){
  this.waves[this.next].set(at.x,at.y,at.z,t);
  this.next=(this.next+1)%this.waves.length;this.last=t
 }
}
