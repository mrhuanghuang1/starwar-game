import {Vector3, Quaternion, Euler} from 'three';
import {random} from './ships.js';

const attitude=new Euler(),{sin,cos}=Math;
export const hullNames={sickle:'月镰突袭舰',halo:'棱环护卫舰',spire:'长棘巡洋舰',alien:'断环截击舰',human:'巡洋舰',carrier:'双体航母',kestrel:'游隼护航机'};
const enemies=['alien','sickle','spire','halo'],allies=['human','kestrel','carrier'];
// Longitudinal extents in Yard coordinates, including the nozzle rims.
export const BOSS_RANGE=11.55, HULL_SCALE=200*22.08/19.23, BOSS_SCALE=HULL_SCALE/(16.1*6.24);
const goal=new Vector3(),target=new Quaternion(),ahead=new Vector3(0,0,-1);
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
// Most reinforcements deploy from the rear. A limited reserve enters
// through the same spatial rift, in sequence, ahead of the flight path.
export class Fleet {
 constructor(){
  this.rnd=random(571);this.ships=[];this.hostiles=[];this.allies=[];
  this.rift={p:new Vector3(),rot:new Quaternion(),born:-100,flash:-100,open:false,next:8.6,side:1,queue:[]};
  for(let i=0;i<28;i++)for(const alien of [false,true]){
   if(i>=22&&!alien)continue;
   const o={id:i,screen:i>=10&&i<22,jumper:i>=22,alien,kind:alien?'alien':'support',formation:true,active:false,wing:i%3,
    p:new Vector3(),v:new Vector3(),rot:new Quaternion(),aim:new Vector3(),phase:this.rnd()*6.28,
    ready:0,until:-100,depart:-100,born:-100,attackedAt:-100,serial:0};
   this.ships.push(o);(alien?this.hostiles:this.allies).push(o)
  }
 }
 spawn(o,g,first){
  const i=o.id,k=o.alien?1:-1,side=i%2?-1:1,port=o.alien?g.boss:g.home;
  o.serial++;o.active=true;o.born=g.t;o.depart=g.t;o.attackedAt=-100;o.enemy=null;o.wounds=[];o.fxAt=-10;
  o.hull=o.alien?enemies[(i+o.serial-1)%4]:allies[(i+o.serial-1)%3];
  if(o.screen){
   o.wing=(i-10)%4;o.group=Math.floor((i-10)/4);
   o.hull=o.wing===0?(o.alien?['spire','halo','spire'][o.group]:['human','carrier','human'][o.group]):
    o.alien?['alien','sickle','halo','alien'][(i+o.serial)%4]:i%2?'human':'kestrel'
  }
  o.name=hullNames[o.hull];o.scale=({human:1.56,kestrel:1.04,carrier:2.46,sickle:1.04,halo:1.45,alien:1.17,spire:1.89})[o.hull]*(1+this.rnd()*.19);
  if(o.screen)o.scale=o.wing===0?[3.84,5.59,6.95][o.group]:1.37+this.rnd()*.94;
  o.hit=o.scale*(o.hull==='sickle'?6:5.3);o.hp=o.max=o.scale>2?4:o.hull==='halo'?3:o.hull==='sickle'?1:2;
  o.lane=o.alien?(o.jumper||i<2?'hunter':i===9?'guard':i===2||i===5?'attack':'sweep'):(i%3===1?'guard':'attack');
  if(o.screen)o.lane='screen';
  o.next=g.t+(o.screen?.05+this.rnd()*1.82:(first?1.3:.7)+this.rnd()*1.64+i*.12);o.until=-100;
  o.p.copy(port.p).add(goal.set(k*(74+23*i),side*(53+i*9),o.alien?-865:115));
  if(first&&o.screen){
   this.position(o,g,g.t-g.startAt);o.p.copy(goal)
  }else if(first){
   if(o.alien){
    const depth=[382,640,956,1320,1810,2450,3010][i];
    o.p.set(.32*depth+side*(72+i*31),.1*depth+side*(48+i*19),-depth)
   }else o.p.set(-64-i*45,17+side*25*(i+1),-126-i*105)
  }
  o.v.set(-k*14,side*3,k*28);o.rot.setFromUnitVectors(ahead,goal.copy(o.v).normalize())
 }
 incursions(g,u){
  const gate=this.rift,t=g.t;
  if(!gate.open&&u>=gate.next&&g.alive&&!g.returning&&!g.docked&&!g.ray.arc.active&&g.ray.until<=-1.26&&g.nextPulse-t>4.3){
   const free=this.hostiles.filter(o=>o.jumper&&!o.active&&u>=o.ready);
   gate.next=u+4;
   if(!free.length)return;
   const d=Math.min(538+this.rnd()*173,Math.max(368,g.pos.distanceTo(g.boss.p)-1300));
   gate.side*=-1;
   gate.rot.copy(g.control);
   gate.p.set(gate.side*d*(.24+.19*this.rnd()),d*(this.rnd()*.18-.123),-d).applyQuaternion(gate.rot).add(g.pos);
   if(g.field.distance(gate.p,146)<146)return;
   gate.born=t;gate.open=true;gate.size=d*.117;
   gate.queue=free.slice(0,g.phase===0?2:3);
   gate.next=u+17+this.rnd()*10;
   g.s.sound('rift',.68,gate.side*.59)
  }
  if(!gate.open)return;
  const age=t-gate.born;
  for(let j=0;j<gate.queue.length;j++){
   const o=gate.queue[j];
   if(!o||age<1.23+j*.41)continue;
   this.spawn(o,g,false);
   const side=[0,-1,1][j];
   o.p.copy(gate.p).add(goal.set(side*gate.size*.26,(j-1)*gate.size*.14,6).applyQuaternion(gate.rot));
   o.v.set(side*29,(j-1)*11,113).applyQuaternion(gate.rot);
   o.aim.copy(o.p).add(goal.set(side*161,(j-1)*67,305).applyQuaternion(gate.rot));
   o.rot.setFromUnitVectors(ahead,goal.copy(o.v).normalize());
   o.next=t+2.15+.23*j;gate.queue[j]=null;gate.flash=t;
   g.s.sound('pass',.21,gate.side*.52)
  }
  if(age>3.31){gate.open=false;gate.queue.length=0}
 }
 // Three staggered formations per side cross the corridor at different
 // altitudes. Initial forces are already in combat. Replacements fly from port.
 position(o,g,u){
  const group=o.group,j=o.wing,k=o.alien?1:-1,leader=j===0;
  const a=u*(.072+group*.011)+group*1.7+(o.alien?.41:0)+j*.09;
  const depth=[434,1030,1750][group],speed=[46,44,40][group];
  const travel=26*Math.min(24,u)+Math.max(0,u-24)*speed;
  const approach=travel<2460?travel:2460+860*(1-Math.exp(-(travel-2460)/860));
  const z=depth+approach+sin(a*.94)*91*k+(leader?0:[0,-69,94,41][j])+k*[136,228,311][group];
  const x=[164,293,512][group]+[0,74,42,-58][j]+65*sin(a)+k*19*cos(a*1.73);
  const y=[-25,-104,151][group]+[0,29,-49,51][j]+43*cos(a)+39*k;
  goal.set(approach*.46+depth*.13+k*x,y+approach*.155,-z)
 }
 step(g,dt,u){
  this.incursions(g,u);
  const red=u<18?7:g.phase<2?9:10;
  for(const o of this.ships){
   const i=o.id,k=o.alien?1:-1,side=i%2?-1:1;
   if(!o.active){
    if(o.jumper||(!o.screen&&i>=(o.alien?red:8))||u<o.ready)continue;
    this.spawn(o,g,!o.serial&&(o.screen||i<7)&&u<6)
   }
   const a=o.phase+u*(o.hull==='sickle'?.57:.24+i*.013),base=o.alien?g.home:g.boss,launch=o.alien?g.boss:g.home;
   const hunt=o.lane==='hunter',guard=o.lane==='guard';
   const speed=({human:65,kestrel:97,carrier:51,alien:75,sickle:110,spire:60,halo:73})[o.hull];
   const dist=o.p.distanceTo(launch.p);
   if(o.jumper&&g.t-o.born<2.82){
     goal.copy(o.aim)
   }else if(!o.jumper&&o.born>g.startAt+5&&g.t-o.born<3.6){
     goal.copy(launch.p).add(targetVec(250*k+14*i,side*(o.alien?605:163),525*k));
   }else if(o.screen){
    this.position(o,g,u)
   }else if(o.lane==='sweep'){
     // An intercept line between the launch bays and the advancing formation.
     const z=clamp(-g.pos.z+630+135*(i%3)+187*sin(a*.66),670,4100);
     goal.set(z*.46+side*(192+121*cos(a)),z*.15+side*(90+85*sin(a*.83)),-z)
   }else if(hunt&&!g.docked&&(!o.jumper||g.t-o.born<18)){
     const radius=o.hull==='sickle'?111:o.hull==='spire'?391:189;
     goal.copy(g.pos).add(targetVec(radius*cos(a),side*55+57*sin(a*1.43),radius*sin(a)))
   }else if(guard){
     goal.copy(launch.p).add(targetVec(-k*(178+126*cos(a)),side*123+93*sin(a*1.2),k*(o.alien?1070:350)+128*sin(a)))
   }else{
     const lane=175+37*i+104*sin(a*.61);
     goal.copy(base.p).add(targetVec(k*lane+107*cos(a),side*(68+i*13)+84*sin(a),-k*((o.alien?209:994)+83*cos(a))));
     // Attack wings cross on opposite sides of the axis.
     if(!o.alien&&o.p.distanceToSquared(base.p)>1500**2)goal.x-=340
   }
   if(dist<315&&o.hp<o.max&&g.t-o.fxAt>2.2)o.hp=Math.min(o.max,o.hp+dt*.61);
   goal.sub(o.p).multiplyScalar(.79);
   const joining=goal.lengthSq()>1650**2&&o.serial>0&&o.born>g.startAt+5&&!o.jumper;
   goal.clampLength(0,joining?speed*2.08:o.screen?Math.max(72,speed):speed);
   o.v.lerp(goal,1-Math.exp(-dt*(o.hull==='sickle'?2.08:1.19)));o.p.addScaledVector(o.v,dt);
   if(o.v.lengthSq()>.04){
    const d=goal.copy(o.v).normalize();
    target.setFromEuler(attitude.set(Math.asin(clamp(d.y,-.96,.96)),Math.atan2(-d.x,-d.z),.23*sin(a),'YXZ'));
    o.rot.slerp(target,1-Math.exp(-dt*2.25))
   }
  }
 }
}
const offset=new Vector3();
function targetVec(x,y,z){return offset.set(x,y,z)}
