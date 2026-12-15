import {drawVolley,burstWake} from './volley.js';
import {Broadside} from './broadside.js';
import {FIELD_RADIUS} from './ion.js';
import {ShieldField} from './shield.js';
import {V,Q,E} from './render.js';
import {TAU,random,engines} from './ships.js';
import {Fleet,BOSS_RANGE,BOSS_SCALE,hullNames} from './fleet.js';
import {wing,hostile} from './hangar.js';
const s=Math.sin,c=Math.cos,pi=Math.PI,abs=Math.abs,pow=Math.pow;
const mix=(x,y,a)=>x+(y-x)*a,clamp=(x,a=0,b=1)=>Math.min(b,Math.max(x,a));
const NODE_COUNT=3,NODE_HP=430,NODE_Z=670;
const BOSS_SHIELD=NODE_COUNT*NODE_HP,WEAK_MULTIPLIER=5;
// Follow distances fit the four silhouettes without changing simulation scale.
const chaseDistance=[28.65,27.9,26.7,25.1];
const ease=(a,b,t)=>{let x=clamp((t-a)/(b-a));return x*x*(3-2*x)};
const v=(...p)=>new V(...p),q=(x=0,y=0,z=0)=>new Q().setFromEuler(new E(x,y,z,'YXZ'));
const zero=v(),Y=v(0,1,0),X=v(1,0,0),Z=v(0,0,1),forward=v(0,0,-1),identity=q();
const A=v(),B=v(),C=v(),D=v(),G=v(),H=v(),tempQ=q(),tmpE=new E();
export const IN=919/60,ENTER=934/60,OUT=977/60;
const CUES=[[.14,'wake',.44,-.55],[1.89,'fly',.66,.87],[2.74,'wake',.87,-.6],[4.55,'fly',.93,-.85],[4.87,'fly',.53,-.73],[5.65,'strain',.58,.47],[6.24,'fly',.33,.57],[7.58,'wake',.44,-.56],[9.47,'charge',.67,.41],[10.48,'rend',.86,.4],[10.58,'boom',1.06,-.2],[10.87,'strain',.73,-.06],[11.21,'boom',.65,.15],[11.71,'boom',.38,-.32],[12.42,'pass',.36],[14.68,'fold',1],[15.56,'jump',.84],[OUT,'boom',1],[16.54,'pass',.75],[18.22,'pass',.63],[22.1,'pass',.74],[27.9,'fold',.74]];
const stationQ=q(-.51,1.659,-.371),stationP=v(-188,5,-237),baseP=v(223,78,-475);
const capitolP=v(-105,3,-170),flagQ=q(.045,-1.29,-.065);
const bossQ=q(.107,1.085,.384),axis=q(.06,.49,.075);
const swarm=[],dust=[],rings=[];
let rng=random(917);
// Mirrored squadrons occupy the two sides of the limb. Flight leaders
// have a common heading, wingmen follow in loose echelon at varying depth.
for(let group=0;group<29;group++){
 let depth=392+rng()**.89*1500,side=.164+rng()*.82,alt=(rng()-.41)*.42,dy=rng()*.19-.095;
 let drift=rng()+.28,phase=rng()*TAU,turn=rng()-.5,bank=rng()-.5;
 for(let wing=0;wing<5;wing++)for(let enemy=0;enemy<=1;enemy++){
  let dir=enemy?1:-1,layer=(wing+1)>>1;
  let z=depth*(1+layer*.092+enemy*.048+(rng()-.5)*.049);
  let m=side+(wing%2?1:-1)*layer*.068;
  let p=v(dir*z*(m+enemy*.036),z*(alt+enemy*dy+.013*wing+(rng()-.5)*.011),-z);
  let rot=q(turn*.119+.024*rng(),dir*(1.31+turn*.56+rng()*.11),bank*.37+rng()*.13);
  swarm.push({p,rot,scale:(wing===0?1.64+rng()*1.43:.43+rng()*.81)*Math.min(1.29,z/786),alien:!!enemy,phase:phase+enemy*2.27+wing*.047,pace:drift})
 }
}
// Independent pairs trade short volleys. Positions are fixed at launch,
// so a turn, loss of a ship, or recycle never drags a bolt across the sky.
function formUp(ship,t,out){
  const {p,alien,phase,pace}=ship,dir=alien?-1:1;
  out.copy(p);
  out.x+=dir*(Math.min(t,10.5)*1.13+pace*34*(Math.sin(phase+.037*t)-Math.sin(phase)));
  out.z+=Math.sin(t*.028+phase)*34;
  out.y+=2.2*Math.cos(phase+t*.103);
  return out
}
const support={p:stationP,rot:stationQ,scale:2.5,active:true,kind:'port'};
class Exchange{
 constructor(){
  this.slots=Array.from({length:96},()=>({origin:v(),dest:v(),vel:v(),spread:v(),lead:v()}));
  this.reset()
 }
 reset(){
  this.random=random(31824);this.nextThreat=OUT+6;
  for(const b of this.slots){b.pending=false;b.start=-80;b.time=0;b.salvo=0}
 }
 update(t,sim){
  sim.incoming=null;
  for(const b of this.slots){
   if(!b.pending)continue;
   if(b.aimed&&b.pilot!==sim.slot){b.aimed=false;b.pending=false;b.salvo=0;continue}
   if(b.aimed&&t<b.start&&(!b.from.active||b.from.serial!==b.fromLife||sim.jamUntil>t)){
    b.pending=false;b.salvo=0;continue
   }
   if(b.aimed&&(!sim.incoming||b.end<sim.incoming.end))sim.incoming=b;
   if(t<b.end)continue;
   b.pending=false;
   if(b.aimed){
    sim.incoming=null;
    const delta=A.subVectors(sim.pos,b.dest);
    // Leaving the predicted radius avoids the entire shot. No tracking after the cue.
    const safe=delta.length()>b.radius||t-sim.lastDash<.57||t<sim.jamUntil;
    if(!safe)sim.damage(b.harm,b.model==='halo',b.origin);
    else if(!sim.transferAt){sim.evadedAt=t;sim.s.sound('pass',.32)}
   }else if(b.to.active&&b.to.serial===b.life){
     if(b.to===sim.home||b.to===sim.boss)sim.capitalHit(b.to,b.harm,b.dest);
     else sim.strike(b.to,b.harm,false)
   }
   if(sim.solved||sim.failed)return
  }
  const rnd=this.random,phase=sim.phase;
  for(const o of sim.fleet.ships){
   if(!o.active||t<o.next)continue;
   o.next=t+.25;
   const red=o.alien,port=red?sim.home:sim.boss;
   const dist=o.p.distanceTo(sim.pos),toBase=o.p.distanceTo(port.p);
   const clearCue=!sim.ray.arc.active&&!sim.ray.light.live&&sim.ray.until<=-1.26&&sim.nextPulse-t>2.4;
   const aimed=red&&!o.screen&&dist<780&&clearCue&&t>=this.nextThreat&&!sim.transferAt&&t>=sim.jamUntil&&(o.lane==='hunter'||phase>=2||dist<364);
   let to=aimed?sim.me:null;
   if(o.screen){
    const other=red?sim.fleet.allies:sim.foes;
    let best=2650**2;
    for(const candidate of other){
     if(!candidate.active)continue;
     const range=candidate.p.distanceToSquared(o.p);
     if(range>2650**2)continue;
     const d=range*(candidate.screen?(candidate.group===o.group?.58:.71):1.66)*(.89+.31*rnd());
     if(d<best){to=candidate;best=d}
    }
    if(!to)continue
   }
   if(!to&&o.lane==='attack'&&toBase<(red?615:1230))to=port;
   if(!to){
    let best=(o.lane==='guard'?1450:1720)**2;
    for(const target of red?sim.fleet.allies:sim.foes){
      if(!target.active)continue;
      const r=target.p.distanceToSquared(o.p)*(target.screen?1.3:1);
      if(r<best){best=r;to=target}
    }
   }
   if(!to&&toBase<(red?513:1090))to=port;
   if(!to||o.p.distanceToSquared(to.p)<24**2)continue;
   const b=this.slots.find(q=>!q.pending&&t>q.start+q.time+(q.salvo-1)*(q.interval||0)+.16);if(!b)break;
   b.pending=true;b.pilot=sim.slot;b.aimed=aimed;b.enemy=red;b.from=o;b.fromLife=o.serial;b.to=to;b.life=to.serial;
   b.model=o.hull;b.type=hostile[b.model]||hostile.alien;
   const wind=aimed?[1.08,.96,.88,.78][phase]+(sim.slot===2?.48:sim.slot===1?-.08:.12):0;
   b.origin.copy(o.p);b.dest.copy(to.p);b.start=t+wind;b.warn=t;
   b.spread.set(0,0,0);b.lead.set(0,0,0);
   const speed=aimed?b.type.speed*1.38:787+150*rnd();
   const travel=b.origin.distanceTo(b.dest)/speed;
   if(to.v)b.dest.addScaledVector(to.v,travel+wind);
   if(to===port){
    if(red){
     b.dest.add(A.set((rnd()-.5)*59,(rnd()-.5)*24,(rnd()-.5)*74));
     const pt=sim.r.trace?.('carrier1',port.p,port.rot,port.scale,b.origin,b.dest);
     if(pt)b.dest.copy(pt).multiplyScalar(port.scale).applyQuaternion(port.rot).add(port.p)
    }
    else{
      const node=sim.nodes[o.id%NODE_COUNT],mark=node.active?node:sim.current;
      b.dest.copy(mark.p);
      if(!sim.bossOpen){const pt=sim.field.intersect(b.origin,b.dest,mark);if(pt)b.dest.copy(pt)}
    }
   }
   b.vel.subVectors(b.dest,b.origin);b.len=Math.max(1,b.vel.length());b.vel.normalize();
   b.time=aimed?clamp(b.len/speed,.25,.76):b.len/speed;b.end=b.start+b.time;
   // A volley resolves as one hit. Only background ships fire in bursts,
   // so more visible tracers never multiply player damage or shorten warnings.
   b.salvo=aimed?1:o.screen?(rnd()<.46?3:2):rnd()<.68?2:1;
   b.interval=.117+rnd()*.085;b.nearMiss=aimed;
   if(b.salvo>1){
    b.spread.copy(o.v).multiplyScalar(b.interval);
    b.spread.add(A.set((rnd()-.5)*o.scale*2.4,(rnd()-.5)*o.scale*.69,0).applyQuaternion(o.rot));
    if(to.v)b.lead.copy(to.v).multiplyScalar(b.interval);
    b.lead.add(A.set(rnd()-.5,rnd()-.5,rnd()-.5).multiplyScalar(Math.min(13,to.hit*.48)))
   }
   b.strength=o.screen?(red?.97:.85):aimed?1.41:red?1.08:.94;
   b.width=aimed?1.46:clamp(dist*.0023,1.03,4.7);
   b.trail=Math.min(b.len*.28,speed*(aimed?.047:.088+rnd()*.079));
   b.harm=to===port?(red?[1.1,2.4,3.6,4.8][phase]:1.35):(o.screen||to.screen) ? .135 : b.len>850 ? .28 : .64;
   if(aimed){
    o.attackedAt=t;b.radius=[7,9,11,12][phase];
    b.harm=Math.round(b.type.hit*[.46,.64,.83,.99][phase]);
    this.nextThreat=t+[6.3,4.85,3.9,3.18][phase]+rnd()*.84;
    const pan=A.subVectors(o.p,sim.pos).applyQuaternion(tempQ.copy(sim.camQ).invert()).normalize().x;
    sim.s.sound(b.type.voice,.67,clamp(pan,-.89,.89));
   }
   o.next=t+(aimed||to===port?3.25+rnd()*1.51:o.screen?1.57+rnd()*1.21:1.81+rnd()*1.49)
  }
 }
 render(t,r){
  this.visible=0;this.hostileVisible=0;
  for(let b of this.slots)for(let shot=0;shot<b.salvo;shot++){
   let age=t-b.start-shot*b.interval;if(age<0||age>b.time+.135||b.time<=0)continue;
   const src=C.copy(b.origin).addScaledVector(b.spread,shot);
   const dest=D.copy(b.dest).addScaledVector(b.lead,shot);
   const color=b.type.color,m=b.enemy?color[0]:2.55,n=b.enemy?color[1]:1.39,l=b.enemy?color[2]:.55;
   if(age<.076){
    let k=(1-age/.076)**2*b.strength;
    r.fx(src,null,8.6*b.width,1,m*k,n*k,l*k);
   }
   if(age<b.time){
    const d=age/b.time*b.len;
    A.copy(src).lerp(dest,Math.max(0,d-b.trail)/b.len);
    B.copy(src).lerp(dest,d/b.len);
    if(B.distanceToSquared(r.cam.position)<21*21)continue;
    if(!b.aimed&&B.distanceToSquared(r.cam.position)<73*73)continue;
    const k=b.strength*2.1;
    r.fx(A,B,b.width,0,m*k,n*k,l*k,0,1);
    if(b.enemy)r.fx(A,B,b.width*2.68,0,.175*k,.052*k,.558*k,0,1);
    r.fx(B,null,3.18*b.width,1,.86*k,.716*k,(b.enemy?1.61:.56)*k);
    if(b.enemy)this.hostileVisible++;this.visible++
   }else if(!b.nearMiss&&b.to.active!==false&&b.life===b.to.serial){
    const k=b.strength*(1-(age-b.time)/.135)**2;
    r.fx(dest,null,b.width*10,1,3.24*k,1.72*k,.75*k);
    r.fx(dest,null,b.width*17,4,1.51*k,.96*k,.41*k);
   }
  }
 }
}
for(let i=0;i<255;i++)dust.push({x:rng()*2-1,y:rng()*1.4-.7,z:rng(),dx:rng()-.5,dy:rng()-.5,a:rng()*TAU});
for(let i=0;i<3;i++)rings.push(q(.1,.68,i*TAU/3));
export class Orbit{
 constructor(r,audio,input){
  this.r=r;this.s=audio;this.io=input;this.exchange=new Exchange();
  this.control=q();this.camQ=q();this.camP=v();this.sun=v();this.earth=v();this.hero=q();this.muzzle=v();this.rear=v();this.field=new ShieldField(r);this.hullTilt=q(.015,Math.PI*.5,.032);this.ray=new Broadside();this.impactAxis=v();this.deflection=v();
  this.ex=Array.from({length:40},()=>({p:v(),v:v(),born:-30,life:0,r:1,seed:0,power:0}));
  this.wrecks=Array.from({length:24},()=>({p:v(),v:v(),rot:q(),scale:1,born:-50}));
  this.beams=Array.from({length:36},()=>({start:v(),end:v(),born:-30,age:0,intensity:1}));
  this.reset()
 }
 reset(){
  axis.copy(q(.06,.49,.075));this.exchange.reset();this.engineLoad=0;this.t=0;this.wid=0;this.xp=0;this.bp=0;this.cd=0;this.lastDash=-10;this.lastUlt=-20;
  this.energy=1;this.recoil=0;this.heat=0;this.shift=0;this.ripple=0;this.kick=0;this.hitmark=0;
  this.pos=v();this.velocity=v();this.hitsOnHull=[];this.speed=0;this.yaw=this.pitch=this.bank=this.roll=this.wantRoll=this.strafe=0;
  this.impactAxis.set(0,0,0);this.deflection.set(0,0,0);this.slip=0;
  this.field.reset();this.ray.reset();this.ion=this.jet=this.lateralFX=0;this.hullHint=-10;this.nearHull=FIELD_RADIUS;this.jetSound=-10;
  this.cockpit=false;this.inSeat=false;this.bore=.052;this.mode=0;this.lift=.435;this.dist=1;this.solved=false;this.solvedAt=0;this.score=0;this.rescued=0;this.lost=0;this.chain=0;this.best=0;this.lastKill=-9;
  this.zoom=this.zoomTarget=1;
  this.target=null;this.lock=null;this.lastCollide=-1;this.contacted=0;
  this.msg='';this.msgUntil=0;this.rnd=random(715);
  this.freeUntil=0;this.waitRelease=this.dashCooling=this.ultCooling=false;this.homeHit=-10;this.phase=0;this.phaseAt=OUT;this.startAt=OUT;this.current=this.route=null;
  this.pilot=true;this.returning=this.docked=false;this.hurt=0;this.lastDamage=-10;
  const posts=[[0,0,0],[-85,-21,-155],[97,6,-218],[-117,28,-269]];
  this.roster=wing.map((spec,i)=>({alive:true,barrier:spec.shield,ready:0,dashAt:-10,shotAt:0,
    p:v(...posts[i]),v:v(7,0,-18),rot:q(.08,-.4,.11*i),yaw:-.4,pitch:.08,repair:false,nextFire:OUT+3+i*.81}));
  this.slot=0;this.shipSpec=wing[0];this.alive=true;this.barrier=wing[0].shield;
  this.turnX=this.turnY=this.pivotEnd=0;this.skillEnd=this.coverUntil=this.jamUntil=0;
  this.destroyedAt=-10;this.transferAt=0;this.relay=-1;this.switchedAt=-10;this.nextSwitch=0;
  this.dashAt=this.ultAt=0;this.jumpPower=this.skillPower=1;this.dashGlow=this.ultGlow=-10;this.jumpDir=v();this.incoming=null;
  this.packets=[];this.progress=this.progressTo=0;this.progressAt=0;
  this.oldCam=v();this.oldRot=q();this.swapRange=0;this.swapDuration=.64;this.originSlot=-1;
  this.lastPulse=this.evadedAt=-100;this.nextPulse=this.ray.firstWarning(OUT);this.ended=false;this.failed=false;
  this.failedAt=0;this.shots=0;this.hits=0;this.bossOpen=false;this.shield=1;
  this.boss={p:baseP.clone(),v:v(),active:true,hull:'sovereign',kind:'core',hit:63,scale:6*BOSS_SCALE,rot:q(),hp:BOSS_SHIELD,max:BOSS_SHIELD,name:'断环母舰'};
  this.home={p:v(-236,68,432),v:v(),active:true,kind:'port',hit:66,scale:15.4,rot:q(.085,-.41,.13),hp:1560,max:1560,name:'昆仑号',hull:'carrier1',wounds:[]};
  const body=this.body={p:v(),active:false,kind:'body',hit:90,hp:336,max:336,name:'断环舰体'};
  this.reactor={p:v(),active:false,kind:'reactor',hit:88,scale:72,rot:q(),get hp(){return body.hp},max:body.max*.1,name:'反应堆弱点',hull:'reactor',alien:true,wounds:[]};
  this.nodes=Array.from({length:NODE_COUNT},(_,id)=>({p:v(),active:true,kind:'node',hit:66,scale:44,id,rot:q(),hp:NODE_HP,max:NODE_HP,name:'护盾节点 0'+(id+1),hull:'anchor',wounds:[]}));
  this.field.bind(this);this.fleet=new Fleet();this.foes=this.fleet.hostiles;this.interceptors=this.foes;
  this.actors=[...this.foes,...this.nodes,body,this.reactor];
  this.me={p:this.pos,rot:this.hero,v:this.velocity,scale:1,active:true};
  this.hitValue=0;this.hitTime=-10;this.tookHit=-10;this.focusId=0;this.hitWeak=false;
  this.lowWarn=this.staticAt=this.exposedAt=-10;this.brokenNodes=0;
  for(let b of this.wrecks)b.born=-100;for(let b of this.ex)b.born=-100;for(let b of this.beams)b.born=-100;
  this.control.identity();this.io.clear();this.step(0,0)
 }

 changePhase(n){
  if(n<=this.phase||this.failed||this.solved)return;
  this.phase=n;this.phaseAt=this.t;this.progress=this.progressTo=0;this.progressAt=this.t;
  this.s.sound('stage',.67);
  if(n===3){
   this.bossOpen=true;this.shield=this.boss.hp=0;this.field.broken=this.t;
   this.body.active=true;this.current=this.route=this.body;this.brokenNodes=NODE_COUNT;
   for(const o of this.nodes){o.active=false;o.hp=0}
   // Halve only the remaining rest. Preserve an active shot and any queued follow-up.
   const rest=Math.max(this.t,this.lastPulse+this.ray.duration+1.55);
   if(!this.ray.followup&&Number.isFinite(this.nextPulse))this.nextPulse-=.5*Math.max(0,this.nextPulse-rest);
   this.lock=this.target=null;this.ripple=.92;this.s.sound('break');
  }
 }
 travel(home=false){
  if(this.t<OUT||this.solved||this.failed)return;
  this.pilot=home?true:!!this.returning||!this.pilot;this.returning=home;
  this.lock=null;this.waitRelease=this.io.right;
  this.note(home?'返航补盾   /   昆仑号':this.pilot?'自动突进    /    WASD 接管':'手动航行',1.4)
 }
 turnAround(){
  if(this.t<OUT||this.solved||this.failed||!this.alive)return;
  this.pilot=this.returning=false;this.lock=null;this.waitRelease=true;
  this.turnX=this.turnY=0;this.pivotFor=.32+3.1/this.shipSpec.turn;
  this.pivotEnd=this.t+this.pivotFor;this.pivotYaw=this.yaw;this.pivotPitch=this.pitch;
  this.pivotSide=this.io.keys.KeyD?-1:1;this.s.sound('pass',.48)
 }
 // Four persistent flight states. Only the selected one uses player steering.
 updateWing(t,dt){
  for(let i=0;i<wing.length;i++){
   const h=this.roster[i],spec=wing[i];
   if(i===this.slot||!h.alive)continue;
   if(h.barrier<=spec.shield*.40)h.repair=true;
   const nearby=h.p.distanceToSquared(this.home.p)<349**2;
   if(nearby||(this.slot===3&&this.skillEnd>t&&h.p.distanceToSquared(this.pos)<480**2)){
    h.barrier=Math.min(spec.shield,h.barrier+dt*(nearby?90:23));
    if(h.barrier>=spec.shield)h.repair=false
   }
   const side=i%2===1?-1:1,a=t*(.17+i*.02)+1.7*i;
   if(h.repair){
    D.copy(this.home.p).add(A.set(side*(122+i*20),68+25*s(a),71*c(a)));
   }else{
    // Keep a real, moving formation rather than pinning models to the camera.
    D.copy(this.pos).add(A.set(side*(98+29*i+36*s(a)),(i%3-1)*43+21*c(a*1.3),-92-32*i+42*c(a)));
    if(this.phase>=2&&this.current){
     B.subVectors(this.current.p,this.pos).normalize();
     D.lerp(A.copy(this.pos).addScaledVector(B,119+i*26).add(C.set(side*(141+54*s(a)),63*c(a+i),36*s(a))),.75)
    }
   }
   const d=D.sub(h.p).length(),cap=h.repair?151:d>455?172:Math.max(87,spec.boost);
   D.multiplyScalar(.98).clampLength(0,cap);
   if(!h.repair)D.addScaledVector(this.velocity,clamp((440-d)/350)*.57);
   h.v.lerp(D,1-Math.exp(-dt*spec.accel*.69));h.p.addScaledVector(h.v,dt);
   const forwardAim=h.repair?this.home:this.boss;
   A.subVectors(forwardAim.p,h.p).normalize().lerp(B.copy(h.v).normalize(),.41).normalize();
   h.yaw=Math.atan2(-A.x,-A.z);h.pitch=Math.asin(clamp(A.y,-.88,.88));
   h.rot.slerp(tempQ.setFromEuler(tmpE.set(h.pitch,h.yaw,.21*s(a),'YXZ')),1-Math.exp(-dt*1.97));
   if(!h.repair&&t>=h.nextFire){
    h.nextFire=t+3.8+this.rnd()*2.9;
    let target=null,range=630**2;
    for(const o of this.foes)if(o.active){
     const dist=o.p.distanceToSquared(h.p);
     if(dist<range){target=o;range=dist}
    }
    if(target){
     this.lance(h.p,target.p,.47,0,false,i);this.strike(target,1)
    }
   }
  }
 }
 wingRender(t,r){
  for(let i=0;i<wing.length;i++){
   const h=this.roster[i],spec=wing[i];if(i===this.slot||!h.alive)continue;
   if(r.draw(spec.model,h.p,h.rot,1,.146,0,0)<0)continue;
   const push=clamp(h.v.length()/102);
   for(const [x,y,z,radius] of spec.jets||engines){
     A.set(x,y,z).applyQuaternion(h.rot).add(h.p);
     B.set(0,0,radius*(.4+2.2*push)).applyQuaternion(h.rot).add(A);
     r.fx(A,B,radius*.86,0,.31,.78,1.41);r.fx(A,null,radius*(2.11+push),1,.59,.93,1.32)
   }
  }
 }
 spare(){
  const all=[];
  for(let i=0;i<wing.length;i++)if(i!==this.slot&&this.roster[i].alive)all.push(i);
  if(!all.length)return -1;
  const safe=all.filter(i=>this.roster[i].barrier>wing[i].shield*.4);
  const shielded=all.filter(i=>this.roster[i].barrier>0);
  const list=safe.length?safe:shielded.length?shielded:all;
  const far=list.filter(i=>this.roster[i].p.distanceToSquared(this.pos)>60**2);
  const candidates=far.length?far:list;
  return candidates[Math.floor(Math.random()*candidates.length)]
 }
 swap(){
  if(this.transferAt||this.solved||this.failed||this.t<OUT)return;
  if(this.t<this.nextSwitch){this.note('接管准备中',.8);return}
  const n=this.spare();if(n<0){this.note('无可用友舰    /    B 返航补盾');return}
  this.switchShip(n)
 }
 switchShip(slot,automatic=false){
  if(this.t<OUT||this.failed||this.solved||slot===this.slot||!this.roster[slot]?.alive)return;
  const prev=this.roster[this.slot],state=this.roster[slot],spec=wing[slot];
  prev.alive=this.alive;prev.barrier=this.barrier;prev.dashAt=this.lastDash;prev.shotAt=this.t+this.cd;
  prev.p.copy(this.pos);prev.v.copy(this.velocity);prev.rot.copy(this.hero);
  prev.yaw=this.yaw;prev.pitch=this.pitch;prev.repair=prev.barrier<=this.shipSpec.shield*.4;
  prev.nextFire=this.t+1.8;
  this.originSlot=this.slot;this.swapRange=prev.p.distanceTo(state.p);
  this.oldCam.copy(this.camP);this.oldRot.copy(this.camQ);
  this.swapDuration=this.swapRange>700?.35:.64;
  // Preserve the vectors referenced by the camera, salvos and collision code.
  this.pos.copy(state.p);this.velocity.copy(state.v);this.hero.copy(state.rot);
  this.yaw=state.yaw;this.pitch=state.pitch;this.control.setFromEuler(tmpE.set(this.pitch,this.yaw,0,'YXZ'));
  this.speed=this.velocity.dot(A.copy(forward).applyQuaternion(this.control));
  this.strafe=this.bank=this.roll=this.wantRoll=this.turnX=this.turnY=this.engineLoad=this.slip=0;
  this.hitsOnHull=[];this.impactAxis.set(0,0,0);this.deflection.set(0,0,0);this.dashGlow=this.ultGlow=-10;this.tookHit=-10;this.hurt=0;
  this.io.mx=this.io.my=0;this.lock=this.target=null;this.returning=false;this.freeUntil=0;
  this.slot=slot;this.shipSpec=spec;this.alive=true;this.dashCooling=this.ultCooling=false;this.barrier=state.barrier;
  this.docked=this.pos.distanceToSquared(this.home.p)<349**2;
  this.skillEnd=this.dashAt=this.ultAt=this.pivotEnd=0;this.lastDash=state.dashAt;this.lastUlt=-15;this.nextSwitch=this.t+2.3;
  this.energy=clamp(1-(state.ready-this.t)/spec.cool);
  this.cd=Math.max(this.swapDuration,state.shotAt-this.t);
  this.transferAt=0;this.relay=-1;this.jet=this.lateralFX=this.ion=0;this.shift=0;this.kick=.21;this.ripple=.52;
  this.ray.arc.cancel();
  this.switchedAt=this.t;this.lastDamage=this.t;this.hurt=0;
  this.coverUntil=this.t+(automatic?2.6:this.swapDuration+.18);
  this.s.sound('relay',.85);this.note('已接管 '+spec.name+'号    /    跨越 '+(this.swapRange*.0173).toFixed(1)+' km',2.34)
 }
 damage(n,drain=false,source=null,heavy=false){
  if(this.solved||this.failed||!this.alive||this.t<this.coverUntil||this.slot===2&&this.skillEnd>this.t||!heavy&&this.t-this.tookHit<.42)return;
  this.tookHit=this.lastDamage=this.t;this.hurt=1;this.ripple=Math.max(this.ripple,.31);
  // Impulse acts in world space. Rotation is a short damped response in ship space.
  const push=this.impactAxis;
  if(source)push.subVectors(this.pos,source).normalize();
  else push.set(0,0,1).applyQuaternion(this.control);
  const force=clamp(.48+n/113,.56,1.27)/this.shipSpec.mass;
  this.velocity.addScaledVector(push,force*12.8);
  if(this.barrier>0){
   const local=push.clone().negate().applyQuaternion(tempQ.copy(this.hero).invert()).multiplyScalar(3.1);
   this.hitsOnHull=[{local,radius:-(this.t+1)}]
  }
  push.applyQuaternion(tempQ.copy(this.control).invert()).multiplyScalar(force);
  this.kick=Math.max(this.kick,.26*force);
  if(this.barrier>0){
   this.barrier=Math.max(0,this.barrier-n-(drain?28:0));
   this.s.sound(this.barrier?'hit':'break',this.barrier?.39:.81);
   if(this.barrier<=this.shipSpec.shield*.4&&(!this.barrier||this.t-this.lowWarn>4)){
    this.lowWarn=this.t;this.s.sound('alarm',this.barrier?.68:1)
   }
   return
  }
  this.alive=this.roster[this.slot].alive=false;this.lock=this.target=null;this.kick=1;this.chain=0;
  this.ultAt=this.dashAt=this.skillEnd=this.ion=this.jet=0;
  this.fracture(this.me,this.shipSpec.model,true);
  this.destroyedAt=this.t;this.relay=this.spare();
  if(this.relay>=0)this.transferAt=this.t+1.06;else this.fail('编队全损')
 }
 fail(reason){
  if(this.solved||this.failed)return;
  this.ray.reset();this.ion=0;this.cancelCharge();this.failed=reason;this.failedAt=this.t;this.pilot=false;this.lock=null;this.transferAt=0;
  this.note(reason,3);this.s.sound('hit')
 }
 note(text,hold=1.64){this.msg=text;this.msgUntil=this.t+hold}
 jump(){
  if(this.t<OUT||this.dashAt||this.t<this.lastDash+this.shipSpec.dash||this.solved||this.failed||!this.alive)return;
  this.dashGlow=-10;this.dashAt=this.t+this.shipSpec.delay;this.s.sound('wind',.73)
 }
 changeView(){this.mode=(this.mode+1)%3;this.note(['后上方俯视','高位俯视','舰尾追随'][this.mode],1.05)}
 zoomView(delta){
  if(this.t<OUT||this.inSeat||this.failed||this.solved||!this.alive)return;
  this.zoomTarget=clamp(this.zoomTarget+clamp(delta*.00048,-.05,.05),.86,1.32)
 }
 fireUltimate(){
  if(this.t<OUT||this.energy<.999||this.ultAt||this.failed||this.solved||!this.alive)return;
  this.ultGlow=-10;this.ultAt=this.t+this.shipSpec.wind;this.s.sound('charged',.81)
 }
 cancelCharge(){this.dashAt=this.ultAt=0}
 chargeFraction(ult){
  const end=ult?this.ultAt:this.dashAt;
  return end?clamp(1-(end-this.t)/(ult?this.shipSpec.wind:this.shipSpec.delay)):0
 }
 releaseCharge(ult){
  if(this.solved||this.failed||!this.alive||!(ult?this.ultAt:this.dashAt))return;
  const f=this.chargeFraction(ult);
  if(ult){
   this.ultAt=0;this.skillPower=.46+.54*f;this.unleash();return
  }
  this.jumpPower=.44+.56*f;this.dashAt=0;this.lastDash=this.t;
  this.dashCooling=true;this.shift=1;this.ripple=this.jumpPower;this.kick=.48*this.jumpPower;
  const side=Number(!!this.io.keys.KeyD)-Number(!!this.io.keys.KeyA);
  this.jumpDir.set(side*1.72,0,-1).normalize().applyQuaternion(this.control);
  this.s.sound('jump',.45+.55*this.jumpPower,side*.31)
 }
 unleash(){
  const spec=this.shipSpec;
  // Pulses travel independently. Damage is applied at impact, not at keydown.
  let prim=this.canHit(this.target)?this.target:null;
  if(this.slot===0&&!prim&&this.bossOpen){
   const hit=this.aimSurface();
   if(hit){
    const part=this.field.hitPart;
    const local=hit.clone().sub(part.p).applyQuaternion(tempQ.copy(part.rot).invert()).multiplyScalar(1/part.scale);
    prim={active:true,kind:'surface',part,local,p:hit.clone()}
   }
  }
  if(!prim&&this.canHit(this.current))prim=this.current;
  const nearby=this.foes.filter(o=>this.canHit(o)&&o!==prim).sort((a,b)=>a.p.distanceToSquared(this.pos)-b.p.distanceToSquared(this.pos));
  if(prim)nearby.unshift(prim);
  const targets=nearby.slice(0,this.slot===0?4:1);
  // A blind release still flies down the reticle. The five pulses share
  // one facet query so the salvo cannot charge five hull traces per frame.
  if(!targets.length&&this.slot===0){
   const end=v(0,this.bore,-1).normalize().applyQuaternion(this.camQ).multiplyScalar(1150).add(this.camP);
   const hit=this.phase===2&&this.field.intersect(this.muzzle,end);
   targets.push({active:true,kind:'free',p:hit?hit.clone():end,shielded:!!hit})
  }
  const power=this.skillPower;
  this.energy=0;this.ultCooling=true;this.lastUlt=this.t;this.kick=.62*power;this.ripple=.92*power;
  this.roster[this.slot].ready=this.t+spec.cool;this.skillEnd=this.t+spec.duration*power;
  this.s.sound(['ultimate','overdrive','wall','mend'][this.slot],.62+.25*power);
  if(this.slot===1)this.note('赤羽超频    /    射速加倍 · 推力提升');
  if(this.slot===2){
   this.barrier=Math.min(spec.shield,this.barrier+spec.shield*power);this.note('玄甲壁垒    /    修复护盾 · 免疫伤害')
  }
  if(this.slot===3){this.jamUntil=this.t+3*power;this.note('星霖修复    /    补充护盾 · 干扰敌机')}
  const salvo=[5,2,2,2][this.slot];
  for(let i=0;i<salvo;i++){
   const o=targets[i%targets.length];if(!o)break;
   this.packets.push({o,serial:o.serial,slot:this.slot,side:i%2?1:-1,start:this.t+i*.127,origin:v(),pos:v(),prev:v(),life:0,power:power*(this.slot===0?1.55:1),color:spec.light})
  }
 }
 abilities(t){
  const spec=this.shipSpec;
  if(this.dashCooling&&t>=this.lastDash+spec.dash){this.dashGlow=t;this.dashCooling=false;this.s.sound('ready',.74)}
  this.dashCooling=t<this.lastDash+spec.dash;
  if(this.ultCooling&&this.energy>=.999){this.ultGlow=t;this.s.sound('armed',.82)}
  this.ultCooling=this.energy<.999;
  for(let i=this.packets.length-1;i>=0;i--){
   const p=this.packets[i],o=p.o;
   if(!o.active||o.serial!==p.serial||this.solved||this.failed){this.packets.splice(i,1);continue}
   if(t<p.start)continue;
   if(o.kind==='surface')o.p.copy(o.local).multiplyScalar(o.part.scale).applyQuaternion(o.part.rot).add(o.part.p);
   const owner=p.slot===this.slot?this.me:this.roster[p.slot];
   if(!p.life){
    if(p.slot===this.slot?!this.alive:!owner.alive){this.packets.splice(i,1);continue}
    p.origin.fromArray(wing[p.slot].ports[p.side>0?1:0]).applyQuaternion(owner.rot).add(owner.p);
    p.life=clamp(o.p.distanceTo(p.origin)/2470,.16,.52);p.pos.copy(p.origin)
   }
   const a=clamp((t-p.start)/p.life);
   p.prev.copy(p.pos);p.pos.lerpVectors(p.origin,o.p,a);
   p.pos.add(A.set(p.side*21,13,0).multiplyScalar(s(pi*a)).applyQuaternion(owner.rot));
   if(a>=1){
    this.packets.splice(i,1);
    if(o.kind==='surface')this.hullHit(o.part,o.p,p.power,true);
    else if(o.kind!=='free')this.strike(o,p.power,true,true,p.origin);
    else if(o.shielded&&!this.bossOpen){this.capitalHit(this.boss,p.power*.24,o.p);this.s.sound('shield',.59)}
    else this.boom(o.p,6.9,.41,.53)
   }
  }
 }
 inCone(o,rad){let d=A.subVectors(o.p,this.pos).normalize().dot(B.copy(forward).applyQuaternion(this.control));return d>rad}
 boom(pos,r=7,life=1.36,boost=1,vel=null){
  let o=this.ex[this.xp++%this.ex.length];o.p.copy(pos);o.v.copy(vel||zero);o.r=r;o.life=life;o.born=this.t;o.seed=this.rnd();o.power=boost;
  return o
 }
 lance(origin,end,power=1,delay=0,miss=false,slot=this.slot,port=-1){let beam=this.beams[this.bp++%this.beams.length];beam.start.copy(origin);beam.end.copy(end);beam.born=this.t+delay;beam.intensity=power;beam.miss=miss;beam.slot=slot;beam.port=port;beam.seed=this.shots*.795+this.bp*.334}
 fracture(o,hull,player=false){
  const piece=this.wrecks[this.wid++%this.wrecks.length],r=this.rnd;
  piece.p.copy(o.p);piece.v.copy(o.v||zero).multiplyScalar(player?.28:.75);piece.rot.copy(o.rot);
  piece.hull=hull;piece.born=this.t;piece.scale=o.scale||1;piece.player=player;piece.friendly=player||!o.alien;
  piece.style=player?2:(this.wid+Math.floor(r()*3)+this.slot)%4;
  piece.life=player?3.15:7.7+r()*4.2;piece.tilt=r()*.44+.016;piece.spin=v(.43+r(),r()-.5,r()-.5);
  const last=o.wounds?.at(-1);
  piece.axis=last?last.local.clone().normalize():v(1,.41,.12);
  piece.axis.x+=piece.axis.x<0?-.86:.86;piece.axis.normalize();piece.wounds=o.wounds||[];
  const scale=piece.scale;
  this.boom(o.p,[6.14,5.42,8.16,4.86][piece.style]*scale,1.72+r()*.86,1.29,piece.v);
  for(let i=0;i<4;i++){
   const delay=i*([.24,.125,.068,.17][piece.style]+.091*r());
   A.set(piece.style===1?i*3-4.5:r()*7-3.5,r()*3-1.5,piece.style===0?i*4-6:(r()-.5)*13).multiplyScalar(scale).applyQuaternion(o.rot).add(o.p).addScaledVector(piece.v,delay*.65);
   this.boom(A,scale*(2.19+r()*4.3),1.45+r()*1.2,1.18,piece.v).born+=delay
  }
  if(player||o.p.distanceToSquared(this.pos)<1100**2)this.s.sound(player?'rend':'boom',player?.96:.7,clamp((o.p.x-this.pos.x)/560,-.8,.8))
 }
 finishBattle(){
  if(this.solved||this.failed)return;
  this.fracture(this.reactor,'reactor');
  this.endCam=this.camP.clone();this.endRot=this.camQ.clone();
  this.ray.reset();this.ion=0;this.cancelCharge();this.solved=true;this.solvedAt=this.t;this.kick=1;this.pilot=false;this.ripple=1;this.s.sound('ultimate');this.lock=null;
  this.current=this.route=this.target=null;this.boss.active=this.body.active=this.reactor.active=false;this.nextPulse=Infinity;this.lastPulse=-100;
  for(let j=0;j<24;j++){
   const a=j*2.4;
   A.set(c(a)*j*22,s(a)*j*22,this.rnd()*130).applyQuaternion(axis).add(this.boss.p);
   this.boom(A,105+this.rnd()*151,3.63,1.53).born+=j*.167
  }
 }
 closestNode(p){
  let chosen=null,best=Infinity;
  for(const node of this.nodes)if(node.active){
   const d=p.distanceToSquared(node.p);
   if(d<best){chosen=node;best=d}
  }
  return chosen
 }
 capitalHit(o,damage,point,direct=null){
  if(this.solved||this.failed)return;
  if(o===this.home){
   this.home.hp=Math.max(0,this.home.hp-damage);this.homeHit=this.t;
   if(point)this.home.wounds=[{local:point.clone().sub(o.p).applyQuaternion(tempQ.copy(o.rot).invert()).multiplyScalar(1/o.scale),radius:-(this.t+1)}];
   if(this.home.hp<=0){this.fracture(o,o.hull);o.active=false;this.fail('昆仑号失守')}
  }else if(this.bossOpen){
   // The player must finish the final hull, even if escorts reach it first.
   this.damageBody(damage*.71,false)
  }else{
   const n=direct||this.closestNode(point||this.pos);
   if(!n?.active)return;
   // Glancing hits and escorts help. Each relay requires a direct finishing hit.
   n.hp=Math.max(direct?0:Math.min(1,n.hp),n.hp-damage);
   this.boss.hp=this.nodes.reduce((sum,node)=>sum+node.hp,0);
   if(!n.hp){
    n.active=false;this.brokenNodes++;
    this.boom(n.p,68,2.18,1.19);this.s.sound('break',.7);
    if(this.lock===n)this.lock=null;
    if(this.target===n)this.target=null;
    const next=this.closestNode(this.pos);
    if(!next)this.changePhase(3);
    else{
     this.focusId=next.id;this.current=this.route=next;
     this.note('节点 0'+(n.id+1)+' 已击破    /    剩余 '+(NODE_COUNT-this.brokenNodes)+' 处',1.4)
    }
   }
  }
  if(point){if(o===this.boss&&!this.bossOpen)this.field.ripple(point,this.t);else this.boom(point,o===this.home?8:23,.61,.67)}
 }
 damageBody(damage,player){
  const hull=this.body;
  hull.hp=Math.max(player?0:1,hull.hp-damage);
  if(!hull.hp){this.finishBattle();return}
  if(!this.reactor.active&&hull.hp<=this.reactor.max+1e-7){
   this.exposedAt=this.t;this.reactor.active=true;
   this.current=this.route=this.reactor;
   if(this.lock===hull)this.lock=null;
   this.ripple=.66;this.s.sound('break',.84);this.boom(this.reactor.p,58,1.41,1.12);
   this.note('反应堆暴露    /    弱点伤害 ×'+WEAK_MULTIPLIER,2.8)
  }
 }
 hullHit(part,hit,power,charged=false){
  if(!this.bossOpen||!part||this.solved||this.failed)return;
  const weak=part===this.reactor&&part.active;
  const damage=power*mix(2.35,1.28,clamp((hit.distanceTo(this.pos)-485)/665))*(weak?WEAK_MULTIPLIER:1);
  const local=hit.clone().sub(part.p).applyQuaternion(tempQ.copy(part.rot).invert()).multiplyScalar(1/part.scale);
  const radius=(charged?32:19)*(.84+.32*this.rnd());
  part.wounds??=[];part.wounds.push({local,radius:radius/part.scale,at:this.t});
  if(part.wounds.length>5)part.wounds.shift();
  this.boom(hit,radius*1.62,.61,weak?1.48:1);
  this.s.sound('impact',weak?.99:charged?.87:.62);
  this.hitmark=.18;this.heat=.23;this.hits++;
  this.hitTime=this.t;this.hitValue=damage;this.hitCapital=true;this.hitWeak=weak;
  this.damageBody(damage,true);
  return hit
 }
 impact(o,charged=false,from=this.muzzle){
  const k=o.scale||1,r=this.rnd,core=o.kind==='reactor',capital=core||o.kind==='node';
  const center=o.p,ray=from.clone(),guess=center.clone();
  // Trace against the visible facets, then keep the gouge in hull space.
  guess.add(A.set(r()-.5,r()-.5,r()-.5).multiplyScalar(k*(capital?1.28:4)));
  let local=this.r.trace?.(o.hull,center,o.rot,k,ray,guess);
  if(!local)local=ray.sub(center).normalize().applyQuaternion(tempQ.copy(o.rot).invert()).multiplyScalar(capital?1.21:1.38);
  const radius=(capital?.23:.7)*(charged?1.55:1)*(.77+r()*.44);
  const hit=local.clone().multiplyScalar(k).applyQuaternion(o.rot).add(center);
  if(!capital&&o.hp>0){
   o.wounds=[{local,radius:-(this.t+1),at:this.t}];this.s.sound('shield',.39);return hit
  }
  if(o.wounds?.[0]?.radius<0)o.wounds=[];
  o.wounds??=[];o.wounds.push({local,radius,at:this.t});if(o.wounds.length>5)o.wounds.shift();
  const rad=k*radius;
  this.boom(hit,rad*1.7,.41+r()*.31,.97);
  this.s.sound('impact',charged?.92:.67,clamp((hit.x-this.pos.x)/760,-.55,.55));
  return hit
 }
 strike(o,power,player=false,charged=false,from=this.muzzle){
  if(!o?.active||this.solved||this.failed)return;
  const small=o.kind==='alien'||o.kind==='support';
  if(player)this.hitWeak=false;
  if(o===this.body||o===this.reactor){
   if(!player){this.damageBody(power,false);return o.p}
   const end=o===this.body?this.boss.p:o.p;
   const hit=this.field.intersect(from,end);
   if(hit)return this.hullHit(this.field.hitPart,hit,power,charged);
   return
  }
  if(!small&&o.kind!=='node')return;
  let spot=o.p;
  if(player){
   if(o.kind==='node'){
    spot=this.field.intersect(from,o.p,o)||o.p;
    this.field.ripple(spot,this.t);this.s.sound('shield',charged?.81:.56)
   }else spot=this.impact(o,charged,from);
   this.hitmark=.18;this.heat=.23;this.hits++;
   if(!small)power*=mix(2.35,1.28,clamp((o.p.distanceTo(this.pos)-485)/665));
   this.hitTime=this.t;this.hitValue=power;this.hitCapital=!small
  }else if(!small&&o.p.distanceToSquared(this.pos)<980**2)this.boom(o.p,o.scale*1.9,.64,.7,o.v);
  o.fxAt=this.t;
  if(!small){
   this.capitalHit(this.boss,power,null,o);
   return spot
  }
  if(o.hp>0){
   if(!player&&o.scale>1){
    const local=A.subVectors(o.alien?this.home.p:this.boss.p,o.p).normalize().applyQuaternion(tempQ.copy(o.rot).invert()).multiplyScalar(2);
    o.wounds=[{local:local.clone(),radius:-(this.t+1),at:this.t}]
   }
   o.hp=Math.max(0,o.hp-power);if(!o.hp&&player)this.s.sound('break',.48);return spot}
  o.active=false;o.ready=this.t-OUT+(o.alien?[17,14,11,9][this.phase]:13)+this.rnd()*3;
  if(player){
   this.score++;this.lastKill+3.8<this.t?this.chain=1:this.chain++;this.lastKill=this.t;this.best=Math.max(this.chain,this.best);
   this.hitmark=.24;this.kick=.38
  }
  this.fracture(o,o.hull);
  if(this.lock===o)this.lock=null;
  if(this.target===o)this.target=null;
  return spot
 }
 inRange(o){
  if(!o?.active)return false;
  return o.p.distanceToSquared(this.pos)<=(o.kind==='alien'?1510:1150)**2
 }
 canHit(o){return o?.active&&(o.kind==='alien'||o.kind==='node'&&!this.bossOpen||this.bossOpen&&(o===this.reactor||o===this.body))&&this.inRange(o)}
 priority(){
  if(this.returning)return this.home;
  if(this.bossOpen)return this.current;
  if(this.phase>=2)return this.current;
  let best=null,r=1220**2;
  for(const o of this.foes)if(o.active){
   const d=o.p.distanceToSquared(this.pos);if(d<r){r=d;best=o}
  }
  return best||this.current
 }
 selectTarget(wide){
  let pick=null,best=Infinity;
  const inverse=tempQ.copy(this.camQ).invert();
  for(const o of this.actors){
   if(o===this.body&&(!wide||this.reactor.active))continue;
   if(!this.canHit(o))continue;
   A.subVectors(o.p,this.camP).applyQuaternion(inverse);
   if(A.z>-2)continue;
   const angle=Math.hypot(A.x/-A.z,A.y/-A.z-this.bore),margin=Math.min(.23,o.hit/-A.z);
   if(angle>margin+(wide?.58:o.kind==='alien'?.082:.043))continue;
   const d=(angle+.044-.09*margin)*(o===this.current?.53:1)+.00002*-A.z;
   if(d<best){best=d;pick=o}
  }
  if(!wide||this.returning)return pick;
  if(this.canHit(this.current)&&(!pick||pick.kind!=='alien'||best>.135))return this.current;
  if(pick)return pick;
  return this.canHit(this.route)?this.route:null
 }
 aimSurface(){
  H.set(0,this.bore,-1).normalize().applyQuaternion(this.camQ).multiplyScalar(1150+this.camP.distanceTo(this.pos)).add(this.camP);
  if(this.phase<2||this.boss.p.distanceToSquared(this.pos)>3800**2)return null;
  const hit=this.field.intersect(this.camP,H);
  return hit&&hit.distanceToSquared(this.pos)<=1150**2?hit:null
 }
 fire(){
  const spec=this.shipSpec,high=this.slot===1&&this.skillEnd>this.t;
  this.shots++;this.cd=spec.cadence*(high?.55:1);this.recoil=this.slot===2?1.36:this.slot===1?.56:1;this.kick=.27*this.recoil;
  this.s.sound(spec.voice,high?.49:.78,this.shots%2?-.16:.16);
  const o=this.target;
  let hit=this.canHit(o)?this.strike(o,spec.power,true):null;
  if(!hit){
   const surface=this.aimSurface();
   if(surface){
    if(this.bossOpen)hit=this.hullHit(this.field.hitPart,surface,spec.power);
    else{
     hit=surface;this.s.sound('shield',.51);
     const direct=this.field.hitPart?.kind==='node'?this.field.hitPart:null,before=this.boss.hp;
     this.capitalHit(this.boss,spec.power*(direct?1:.24),surface,direct);
     this.hitValue=before-this.boss.hp;this.hitmark=.13;this.hitTime=this.t;this.hitCapital=true;
     if(!direct&&this.t-this.hullHint>5&&!this.bossOpen){this.note('瞄准金色节点    /    击穿护盾',1.47);this.hullHint=this.t}
    }
   }
  }
  const mount=this.slot===1?this.shots%2:-1;
  for(let i=0;i<2;i++){
   if(mount>=0&&mount!==i)continue;
   this.port(A,i);
   this.lance(A,hit||H,this.slot===2?1.52:high?.77:1,0,!hit,this.slot,i)
  }
 }
 port(out,i){
  const [x,y,z]=this.shipSpec.ports[i];
  if(this.inSeat)return out.set(x*.8,-.69,Math.min(-6,z)).applyQuaternion(this.control).add(this.pos);
  return out.set(x,y,z).applyQuaternion(this.hero).add(this.pos)
 }
 contact(p,radius,slow=1){
  let n=A.subVectors(this.pos,p),d=n.length(),r=radius+4.4;
  if(d<r){
   if(d<.001)n.set(0,1,0);else n.divideScalar(d);
   this.pos.addScaledVector(n,r-d+.001);
   let vn=n.dot(this.velocity);if(vn<0)this.velocity.addScaledVector(n,-vn*1.23);
   if(this.t-this.lastCollide>.68){
     this.lastCollide=this.t;this.damage(74,false,p);this.speed*=slow;this.shift=0;this.kick=.89;this.ripple=.67;this.contacted++;this.s.sound('hit',.78);
     this.boom(B.copy(n).multiplyScalar(radius).add(p),4.3,.62,.71);this.note('偏转护盾已接触',.72)
   }
  }
 }
 contacts(){
  for(let i=0;i<this.roster.length;i++)if(i!==this.slot&&this.roster[i].alive)this.contact(this.roster[i].p,8,.61);
  if(this.home.active&&this.pos.distanceToSquared(this.home.p)<260**2&&this.r.closest){
   const h=this.r.closest(this.home,this.pos,10,this.field.tmp);
   if(h<9)this.contact(this.field.tmp,4.6,.32)
  }
  for(let f of this.fleet.ships){
   if(!f.active||f.p.distanceToSquared(this.pos)>(f.scale*15+6)**2)continue;
   const local=A.subVectors(this.pos,f.p).applyQuaternion(tempQ.copy(f.rot).invert());
   const z=clamp(local.z,-7*f.scale,5*f.scale);
   this.contact(D.set(0,0,z).applyQuaternion(f.rot).add(f.p),f.scale*(f.hull==='carrier'?3.41:2.43),.51)
  }
  this.contact(stationP,15,.24);
  if(this.pos.distanceToSquared(stationP)<3900){
    const n=A.subVectors(this.pos,stationP).applyQuaternion(tempQ.copy(stationQ).invert());
    const a=Math.round(Math.atan2(n.y,n.x)*8/TAU)*TAU/8,h=clamp(Math.hypot(n.x,n.y),13,48);
    this.contact(D.set(c(a)*h,s(a)*h,0).applyQuaternion(stationQ).add(stationP),4,.3)
  }
  if(this.boss.active){
   const d=this.nearHull=this.field.distance(this.pos);
   if(d<10)this.contact(this.field.nearest,5.6,.29)
  }
  if(this.pos.length()>8190){
   this.pos.setLength(8188);let n=A.copy(this.pos).normalize();this.velocity.addScaledVector(n,-Math.max(0,n.dot(this.velocity)*1.6));this.speed=-9;this.shift=0;this.note('接近轨道边界  ·  请转向战场',1.23)
  }
 }
 updateActors(t,dt){
  const u=t-OUT;
  this.hurt*=Math.exp(-dt*3.6);
  if(this.failed||this.solved){this.ended=this.failed?t>this.failedAt+3:t>this.solvedAt+8.5;return}
  if(this.transferAt&&t>=this.transferAt)this.switchShip(this.relay,true);
  this.boss.p.copy(baseP).multiplyScalar(BOSS_RANGE);
  this.boss.p.x+=92*s(u*.024);this.boss.p.y+=56*s(u*.037);this.boss.p.z+=63*(1-c(u*.023));
  // The ring faces Earth. Its plated core and shield nodes share the same frame.
  axis.setFromEuler(tmpE.set(.141,-.439,.065,'YXZ'));
  this.field.center(this.boss.p,axis);
  for(const o of this.nodes){
   const a=o.id*TAU/NODE_COUNT;
   o.p.set(c(a)*748,s(a)*748,NODE_Z).applyQuaternion(this.field.crown.rot).add(this.boss.p);
   o.rot.setFromAxisAngle(Z,t*.114+a).premultiply(this.field.crown.rot)
  }
  this.body.p.set(0,0,559).applyQuaternion(axis).add(this.boss.p);
  this.reactor.p.set(0,0,569+(this.reactor.active?109*ease(0,.92,t-this.exposedAt):0)).applyQuaternion(axis).add(this.boss.p);
  this.reactor.rot.copy(axis).multiply(tempQ.setFromAxisAngle(Z,t*.07));
  // Kunlun anchors the rear resupply zone for the entire sortie.
  const home=this.home;
  this.docked=this.pos.distanceToSquared(home.p)<349**2;
  if(this.phase===0&&(u>=24||!this.returning&&this.pos.length()>1210))this.changePhase(1);
  if(this.phase<2&&(this.pos.distanceTo(this.boss.p)<1940||this.nodes.some(n=>this.inRange(n))))this.changePhase(2);
  if(this.bossOpen)this.current=this.reactor.active?this.reactor:this.body;
  else{
   if(this.lock?.kind==='node'&&this.lock.active)this.focusId=this.lock.id;
   this.current=this.nodes[this.focusId];
   if(!this.current.active||this.phase>=2&&!this.inRange(this.current)){
    this.current=this.closestNode(this.pos);this.focusId=this.current.id
   }
  }
  const spec=this.shipSpec,healing=this.slot===3&&this.skillEnd>t;
  if(this.alive){
   const regen=this.docked?109:healing?64:this.barrier>0&&this.ion<.025&&t-this.lastDamage>6?spec.regen:0;
   this.barrier=Math.min(spec.shield,this.barrier+dt*regen);
   if(this.docked&&this.returning&&this.barrier>=spec.shield){
    this.returning=false;this.pilot=true;this.note('补给完成    /    恢复突进',1.6)
   }
  }
  this.updateWing(t,dt);
  this.fleet.step(this,dt,u);
  this.route=this.priority();
  if(this.lock&&!this.canHit(this.lock))this.lock=null;
  this.ray.step(this,t,axis);
  this.exchange.update(t,this);
 }
 steer(dt,t){
  let io=this.io,key=io.keys,inputAxis=(a,b)=>Number(!!key[a])-Number(!!key[b]);
  const spec=this.shipSpec,hot=this.slot===1&&this.skillEnd>t,throttle=hot?1.32:1;
  const side=inputAxis('KeyD','KeyA'),turning=this.pivotEnd>t;
  if(!io.right){this.lock=null;this.waitRelease=false}
  if(side||key.KeyW||key.KeyS||key.KeyC||key.KeyX||key.ShiftLeft||key.ShiftRight){this.pilot=this.returning=false}
  if(turning){
    const f=ease(0,1,1-(this.pivotEnd-t)/this.pivotFor);
    this.yaw=this.pivotYaw+pi*this.pivotSide*f;this.pitch=this.pivotPitch*(1-2*f);
    this.velocity.multiplyScalar(Math.exp(-dt*1.85));
  }else{
    if(this.pivotEnd){this.yaw=this.pivotYaw+pi*this.pivotSide;this.pitch=-this.pivotPitch;this.pivotEnd=0}
    const rate=1-Math.exp(-dt*spec.turn*.91),drag=clamp(Math.abs(io.mx)/(Math.max(.004,dt)*3300));
    this.turnX+=io.mx*.00192*(1+.42*drag);this.turnY+=io.my*.00196;
    this.yaw-=this.turnX*rate;this.pitch=clamp(this.pitch-this.turnY*rate,-1.49,1.49);
    this.turnX*=1-rate;this.turnY*=1-rate;
    if(Math.abs(io.mx)+Math.abs(io.my)>1)this.freeUntil=t+1.17;
    const course=io.right&&!this.waitRelease&&this.lock?.active?this.lock:this.pilot&&t>=this.freeUntil?this.returning?this.home:this.phase===0?null:this.current:null;
    if(course){
     const rel=A.subVectors(course.p,this.pos),delta=Math.atan2(-rel.x,-rel.z)-this.yaw;
     const aimRate=1-Math.exp(-dt*(3.28+spec.turn*.31));
     this.yaw+=Math.atan2(s(delta),c(delta))*aimRate;
     this.pitch=mix(this.pitch,clamp(Math.atan2(rel.y-(this.cockpit?2.6:8),Math.hypot(rel.x,rel.z))+(this.cockpit?0:.08),-1.42,1.42),aimRate)
    }
  }
  io.mx=io.my=0;
  if(t<OUT){this.yaw=clamp(this.yaw,-.118,.118);this.pitch=clamp(this.pitch,-.08,.08)}
  this.control.setFromEuler(tmpE.set(this.pitch,this.yaw,0,'YXZ'));
  const prev=this.strafe;
  // Build lateral thrust, then let it bleed off before the dampers settle.
  const response=side?(side*prev<0?1.62:2.24)*spec.accel:1/spec.drift;
  this.strafe=mix(prev,side,1-Math.exp(-dt*response));
  if(!side&&abs(this.strafe)<.001)this.strafe=0;
  const lateral=clamp((c(this.yaw)*this.velocity.x-s(this.yaw)*this.velocity.z)/spec.side,-1.15,1.15);
  this.slip=mix(this.slip,lateral,1-Math.exp(-dt*7.3));
  let thrust=inputAxis('KeyW','KeyS'),boost=key.ShiftLeft||key.ShiftRight;
  let requested=(boost&&(!side||thrust>0)?spec.boost:thrust*spec.speed*(thrust>0?1:.48))*throttle;
  const auto=this.pilot&&t>=OUT;
  if(auto){
    if(this.returning){
      D.copy(this.home.p).add(A.set(119,76,88)).sub(this.pos).multiplyScalar(.89).clampLength(0,236)
    }else if(!this.phase){
      D.set(12,1,-26)
    }else{
      const node=this.current;
      D.set(0,0,this.phase===3?1264:NODE_Z+509).applyQuaternion(axis).add(this.boss.p);
      if(this.phase!==3)D.addScaledVector(B.subVectors(node.p,this.boss.p).addScaledVector(C.copy(Z).applyQuaternion(axis),-NODE_Z),.84);
      D.sub(this.pos).multiplyScalar(.87).clampLength(0,Math.min(this.phase===1?53:97,spec.boost*.76*throttle))
    }
    requested=D.length();if(requested>3)thrust=1
  }
  if(t<OUT+.08)this.speed=17;
  if(this.dashAt)requested*=.57;
  const accel=thrust<0?spec.accel*1.58:requested?spec.accel*.88:spec.coast*.79;
  this.speed=mix(this.speed,requested,1-Math.exp(-dt*accel));
  this.roll=mix(this.roll,this.wantRoll,1-Math.exp(-dt*spec.turn*.54));
  this.bank=mix(this.bank,turning?.46*this.pivotSide:-spec.bank*clamp(.48*side+.38*this.strafe+.14*this.slip+this.turnX*1.59,-1.1,1.1),1-Math.exp(-dt*spec.turn*.39));
  this.lift=mix(this.lift,[.435,.85,.055][this.mode],1-Math.exp(-dt*5));
  this.dist=mix(this.dist,[1,1.226,.947][this.mode],1-Math.exp(-dt*5));
  this.zoom=mix(this.zoom,this.zoomTarget,1-Math.exp(-dt*11));
  this.shift=Math.max(0,1-(t-this.lastDash)/.54);
  const dash=this.jumpPower*(276+spec.boost*1.89)*ease(0,.62,this.shift);
  const manoeuvre=boost&&side&&!turning;
  const fire=manoeuvre?side:0;
  if(fire&&t-this.jetSound>.53&&fire*this.jet<.15){this.s.sound('vector',.53,-side*.71);this.jetSound=t}
  this.jet=mix(this.jet,fire,1-Math.exp(-dt*(fire?17:9)));
  this.lateralFX=abs(this.jet)*clamp(abs(lateral)*.67);
  const load=this.dashAt?.23:boost?side&&!thrust?.68:1.63:thrust>0?.43+clamp(1-this.speed/54)*.36:0;
  this.engineLoad=mix(this.engineLoad,load,1-Math.exp(-dt*(load>this.engineLoad?11.1:6.2)));
  this.drive=this.engineLoad+this.shift*1.25+(t<OUT?.24:.27*(1-ease(OUT,OUT+1.26,t)));
  A.set((this.strafe+1.93*this.jet)*spec.side,inputAxis('KeyX','KeyC')*spec.side*.76,-this.speed).applyQuaternion(this.control);
  if(auto)A.copy(D).multiplyScalar(this.dashAt?.53:1);
  if(dash)A.addScaledVector(this.jumpDir,dash);
  this.velocity.lerp(A,1-Math.exp(-dt*(this.shift>0?21:t-this.lastDash<.89?8.5:manoeuvre?spec.accel*2.8:spec.accel*1.54)));
  if(t>=OUT){
   const n=Math.ceil(Math.max(.01,this.velocity.length()*dt)/3);
   for(let i=0;i<n&&this.alive;i++){this.pos.addScaledVector(this.velocity,dt/n);this.contacts()}
  }
 }
 // A distant hit shares the electrical effect, never the proximity drain.
 get interference(){return Math.max(this.ion,this.ray.arc.shock)}
 step(t,dt){
  let prev=this.t;this.t=t;let io=this.io;if(t<OUT)io.tapped=false;
  for(let cue of CUES)if(prev<cue[0]&&t>=cue[0]&&dt>0&&t-prev<.28)this.s.sound(cue[1],cue[2],cue[3]);
  this.recoil*=Math.exp(-dt*10.4);this.kick*=Math.exp(-dt*8.7);this.heat*=Math.exp(-dt*7.3);
  this.hitmark=Math.max(0,this.hitmark-dt);this.ripple=Math.max(0,this.ripple-dt*1.95);
  this.cd=Math.max(0,this.cd-dt);this.energy=clamp(1-(this.roster[this.slot].ready-t)/this.shipSpec.cool);
  if(t>=OUT){
   this.updateActors(t,dt);
   if(!this.failed&&!this.solved)this.abilities(t)
  }
  const live=!this.solved&&!this.failed&&!this.transferAt;
  if(t>=IN&&live){
   this.steer(dt,t);
   if(this.ray.locked&&this.ray.until>0)this.ray.measure(this.pos);
   if(t>=OUT&&this.alive){
    const drain=this.nearHull<FIELD_RADIUS?.028+.972*ease(0,1,(FIELD_RADIUS-this.nearHull)/(FIELD_RADIUS-16)):0;
    if(drain>.02&&t-this.staticAt>(this.ion<=.02?.55:2.25-drain*1.15)){
     this.staticAt=t;this.s.sound('static',.32+.4*drain)
    }
    this.ion=drain;
    if(drain>0&&t>=this.coverUntil&&!(this.slot===2&&this.skillEnd>t)){
     this.lastDamage=t;this.barrier=Math.max(0,this.barrier-(9+55*drain)*dt);
     if(!this.barrier&&t-this.lowWarn>3){this.lowWarn=t;this.s.sound('alarm',.68)}
    }
   }
  }else{io.tapped=false;io.mx=io.my=0;this.drive=.012+.135*ease(12.72,14.81,t)}
  this.camera(t);
  if(t>=OUT&&live&&!this.transferAt&&!this.failed){
   if(io.right&&!this.waitRelease&&this.pivotEnd<=t&&!this.lock){
    this.lock=this.selectTarget(true);
    if(this.lock)this.s.sound('lock')
   }
   this.target=this.lock&&this.canHit(this.lock)&&this.inCone(this.lock,.963)?this.lock:this.selectTarget(false);
   if((io.left||io.tapped)&&!this.cd&&!this.ultAt)this.fire();io.tapped=false;
  }
  if(t>=OUT){
   const remain=this.pos.distanceTo(this.boss.p);
   const pct=this.solved?1:this.phase===0?clamp((t-OUT)/24):this.phase===1?clamp((5600-remain)/3660):
     this.phase===2?1-this.boss.hp/this.boss.max:1-this.body.hp/this.body.max;
   if(pct>this.progressTo){this.progressAt=t;this.progressTo=pct}
   this.progress=mix(this.progress,this.progressTo,1-Math.exp(-dt*5.1))
  }
  if(dt>0)this.s.hum(t<12.42?.06+.04*s(t):t<IN?ease(12.42,15.32,t)*.72:this.drive,this.fold+this.shift,this.shipSpec.tone)
 }
 camera(t){
  let pos=this.camP,rot=this.camQ,u=t-OUT,k=0,ar=this.r.cam.aspect;
  let fov=53;
  this.inSeat=!!(this.cockpit&&u>=0&&this.alive&&!this.solved&&!this.failed);
  this.bore=this.inSeat?0:.052;
  const shot=(a,b,x1,y1,z1,x2,y2,z2,x,y,z,roll=0)=>{
   let f=clamp((t-a)/(b-a));pos.set(mix(x1,x2,f),mix(y1,y2,f),mix(z1,z2,f));
   A.set(x,y,z).sub(pos);rot.setFromUnitVectors(forward,A.normalize()).multiply(tempQ.setFromAxisAngle(Z,roll))
  };
  this.sun.set(-.8,.301,-.61).normalize();this.earth.set(-.192,-.95,-.376);
  let back=t>=12.42&&t<OUT;
  if(t<2.74){
   shot(0,2.74,-5.2,-.37,6.35,1.14,1.19,8.9,1.42,-1.53,-10,-.116+.019*t);
   this.sun.set(.64,.107,-1).normalize();this.earth.set(.13,-.969,-.346);fov=61
  }else if(t<4.68){
   let a=t-2.74;shot(2.74,4.68,.26,1.45,1.72,.06,1.7,3.1,.14,1.52,-11,.035);
   rot.multiply(tempQ.setFromAxisAngle(X,.122*ease(3.06,4.68,t)));
   this.sun.set(-.73+.02*a,.29,-1).normalize();this.earth.set(.02,-.92,-.39);fov=58
  }else if(t<6.61){
   shot(4.68,6.61,-3.3,2.3,5,-.6,2.1,12,6,3,-36,-.16);
   this.sun.set(-.63,.21,-1).normalize();this.earth.set(-.22,-.92,-.363);fov=63
  }else if(t<8.55){
   shot(6.61,8.55,153,3,-150,98,18,-94,187,49,-388,.099);
   this.sun.set(-.73,.12,-.6).normalize();this.earth.set(.23,-1,-.223);fov=43+ease(6.61,8.55,t)*11
  }else if(t<10.48){
   shot(8.55,10.48,-3.9,-.4,16,3.35,1.6,31,-1,3.52,-160,.01);
   this.earth.set(-.136,-.974,-.411);this.sun.set(-.87,.24,-1).normalize();fov=55
  }else if(t<12.42){
   let a=t-10.48;
   shot(10.48,12.42,-36,6,-45,-66,9,-75,-86,2,-165,-.036+a*.092);
   fov=57+5*a;k=2.1*ease(10.53,10.68,t)*(1-ease(10.8,11.77,t))+.38;
   this.earth.set(-.03,-.952,-.409)
  }else{
   let intro=ease(13.58,15.29,t),f=1-intro;
   const exit=ease(15.71,16.46,t),chase=ease(17.06,19.96,t);
   const reveal=exit*(1-chase),close=clamp((1-this.zoom)/.14);
   const age=t-this.tookHit,force=this.impactAxis,wobble=this.deflection;
   const echo=age<1.25?Math.exp(-age*4.65)*s(age*21):0;
   wobble.set((.052*force.z+.047*force.y)*echo,.026*force.x*echo,
     (-.116*force.x+.034*force.z)*echo);
   const shipPitch=mix(.317-.194*exit,.222-.038*close,chase)*intro+.006*s(t*1.52)+this.recoil*.022;
   const lean=-.044*this.strafe-.015*this.slip;
   this.hero.copy(this.control).multiply(tempQ.setFromEuler(tmpE.set(shipPitch+wobble.x,lean+wobble.y,this.bank+this.roll+wobble.z,'YXZ')));
   this.muzzle.set(this.slot===2?(this.shots%2?3.68:-3.68):0,.013,-this.shipSpec.nose).applyQuaternion(this.hero).add(this.pos);
   const high=clamp((this.lift-.435)/.415),low=clamp((.435-this.lift)/.38);
   const az=f*(1.076-.392*(t-12.42));
   const flightEl=.335+.303*high-.257*low-close*(.035+.013*high-.023*low);
   const el=mix(mix(.409+(this.lift-.435)*.772-.128*exit,.402-.044*(t-13.44),f),flightEl,chase);
   const framed=Math.max(1,1.46/ar);
   const distance=mix(37.98-14.76*exit,chaseDistance[this.slot]*this.zoom,chase);
   let range=mix(distance*framed*this.dist*(1.0+this.shift*.055),21.34+.81*(t-13.46),f);
   // Keep both wing tips on screen when the vertical FOV has reached its limit.
   if(this.io.mobile&&ar<.7)range*=1+clamp((.7-ar)/.25)*(.065+.21*reveal+.19*f);
   pos.set(s(az)*c(el)*range-this.slip*1.62-this.strafe*.94+wobble.y*7.4,s(el)*range+.102*s(t*.92)+wobble.x*3.3,c(az)*c(el)*range+this.recoil*.86+1.64*f);
   const flightDown=.151+.281*high-.278*low-close*(.018+.004*high-.015*low);
   const down=mix(mix(.175+(this.lift-.435)*.724-.059*exit,el+.058,f),flightDown,chase);
   rot.setFromEuler(tmpE.set(-down,az+.019*this.strafe,this.bank*.106+wobble.z*.145-.137*f+.005*ease(15.6,16.3,t)*(1-ease(17.3,19.02,t)),'YXZ')).premultiply(this.control);
   pos.applyQuaternion(this.control).add(this.pos);
   fov=mix(54.5,36.6,f)+abs(this.speed)*.067+this.shift*15-(this.dashAt?4.8*clamp(1-(this.dashAt-t)/this.shipSpec.delay):0)+ease(15.31,15.94,t)*9.7*(1-ease(16.24,16.99,t));
   if(this.inSeat){
     // Keep the pilot aligned to the flight axis. The chase model has an
     // extra presentation pitch that must not affect cockpit aim.
     pos.set(0,2.6+.03*s(t*1.8),-2.6+this.recoil*.18).applyQuaternion(this.control).add(this.pos);
     rot.copy(this.control).multiply(tempQ.setFromAxisAngle(Z,this.bank*.63+this.roll+wobble.z*.39));
     rot.multiply(tempQ.setFromEuler(tmpE.set(wobble.x*.182,wobble.y*.21,0)));
     fov=60+clamp(abs(this.speed)/100)*4.4+this.shift*13-(this.dashAt?3.2*clamp(1-(this.dashAt-t)/this.shipSpec.delay):0);
     this.muzzle.set(this.slot===2?(this.shots%2?3.68:-3.68):this.shots%2?1.9:-1.9,-1.2,-this.shipSpec.nose).applyQuaternion(this.control).add(this.pos);
   }
   if(back)this.sun.set(-.748,.419,-.677).normalize();
   else{this.sun.set(-.712,.349,-.89).normalize();this.earth.set(-.129,-.95,-.358)}
   if(u>=0&&u<.81)k=(1-u/.81)*1.15;
  }
  if(this.solved){
    let a=t-this.solvedAt,f=ease(0,2.38,a);
    A.subVectors(this.boss.p,this.pos).normalize();
    B.copy(A).cross(Y).normalize();
    pos.copy(this.endCam).addScaledVector(A,-f*(210+a*71)).addScaledVector(B,(51+a*21)*f);pos.y+=f*(46+a*10);
    D.subVectors(this.boss.p,pos).normalize();
    tempQ.setFromUnitVectors(forward,D);
    rot.copy(this.endRot).slerp(tempQ,f);
    fov=mix(fov,69+1.13*a,f)
  }
  if(!this.solved&&t>=this.switchedAt&&t<this.switchedAt+this.swapDuration){
   const f=ease(0,this.swapDuration,t-this.switchedAt),sweep=s(pi*f);
   if(this.swapRange<700){
    pos.lerp(this.oldCam,1-f);pos.y+=sweep*Math.min(91,14+this.swapRange*.25);
    rot.slerp(this.oldRot,1-f)
   }else if(f<.5){pos.copy(this.oldCam);rot.copy(this.oldRot)}
   fov+=sweep*19
  }
  if(ar<1.57)fov=Math.min(102,2*Math.atan(Math.tan(fov*pi/360)*1.57/ar)*180/pi);
  k+=this.kick;
  if(k){rot.multiply(tempQ.setFromEuler(tmpE.set(s(t*93.6)*k*.004,c(t*121.1)*k*.0044,s(t*112.4)*k*.0062)))}
  this.fov=fov;this.back=back;this.fold=back?ease(15.31,16.32,t):0;
  this.aperture=back?ease(13.89,15.29,t):0;
  this.bars=.128*(1-ease(12.23,13.33,t));
 }
 start(){
  let t=this.t,u=t-OUT;
  let blast=.36*Math.exp(-Math.abs(t-10.64)*16)+.19*Math.exp(-abs(t-11.71)*15);
  if(t>=15.95)blast+=u<0?pow(ease(-.31,.01,u),3.)*1.72:1.55*Math.exp(-u*11.52);
  if(this.swapRange>=700&&t>=this.switchedAt&&t<this.switchedAt+this.swapDuration)blast+=.92*s(pi*(t-this.switchedAt)/this.swapDuration)**4;
  if(this.solved)blast+=.39*Math.exp(-abs(t-this.solvedAt-2.38)*7);
  let opening=1-ease(11.96,12.42,t)+ease(12.42,12.87,t);
  this.r.begin(this.camP,this.camQ,this.fov,{t,sun:this.sun,planet:this.earth,fade:ease(0,.38,t)*opening,bars:this.bars,kick:this.kick,pulse:this.ripple,heat:this.heat,gate:this.aperture,back:this.back?1:0,fold:this.fold,blast,shift:this.shift,shine:ease(12.38,13.57,t),drive:this.drive+this.fold*2,flashPower:0});
  this.light=0
 }
 illuminate(p,power){
  let val=power/(this.camP.distanceToSquared(p)+369);
  if(val>this.light){this.light=val;this.r.u.flashAt.value.copy(p);this.r.u.flashPower.value=power}
 }


 dragon(t){
  let r=this.r,p=this.pos,rot=this.hero,drive=this.drive+this.fold*1.85;
  const spec=this.shipSpec;
  r.target(p,14.83);r.draw(spec.model,p,rot,1,.146,0,1,this.hitsOnHull);
  for(let [x,y,z,radius] of spec.jets||engines){
    let e=((this.slot?.092:.035)+.2*drive)*ease(12.48,13.31,t);
    A.set(x,y,z-.074*radius).applyQuaternion(rot).add(p);
    r.fx(A,null,radius*(2.92+drive*.64),1,.135*e,.48*e,.94*e);
    r.fx(A,null,radius*1.48,1,.32*e,.907*e,1.36*e);
    if(drive>.47)r.fx(A,null,radius*7.1,4,.064*e,.146*e,.23*e)
  }
  const jet=abs(this.jet);
  if(jet>.055)for(const [x,y,z] of spec.vents){
   A.set(-Math.sign(this.jet)*(x+.31),y-.12,z+.21).applyQuaternion(rot).add(p);
   r.fx(A,null,2.08*jet,1,.42*jet,1.01*jet,1.82*jet);
   r.fx(A,null,4.41,4,.12*jet,.39*jet,.74*jet)
  }
  if(this.skillEnd>t||this.coverUntil>t||t-this.switchedAt<.74){
    const [red,green,blue]=spec.light;
    for(const [x,y,z] of spec.ports){
     A.set(x,y,z).applyQuaternion(rot).add(p);
     const f=.27+.09*s(t*12);
     r.fx(A,null,2.81,1,red*f,green*f,blue*f)
    }
  }
  if(t-this.lastUlt<1.18){
   for(let i of [-1,1]){
    A.set(i*5.8,1.1,3).applyQuaternion(rot).add(p);
    let h=1-ease(.08,1.12,t-this.lastUlt);
    r.fx(A,null,8,1,.53*h,1*h,2.63*h);r.fx(A,null,13,4,.3*h,1.1*h,1.66*h)
   }
  }
 }
 ship(p,rot,k,alien=false,hull=alien?'alien':'human',wounds=null){
  let r=this.r,l=r.draw(hull,p,rot,k,alien?.153:.188,alien?1:0,0,wounds);
  if(l<0)return;
  if(alien){
   A.set(0,-.54,.72).multiplyScalar(k).applyQuaternion(rot).add(p);
   r.fx(A,null,k*3.34,1,.223,.055,.46);
   if(l>0){r.fx(A,null,k*4.8,4,.15,.055,.28);A.set(0,1.21,1).multiplyScalar(k).applyQuaternion(rot).add(p);r.fx(A,null,k*3.3,1,.39,.079,.84)}
  }else{
   A.copy(Z).applyQuaternion(rot);B.subVectors(this.camP,p);
   if(B.dot(A)>5*k&&(hull==='carrier'||hull==='kestrel')){
     const heavy=hull==='carrier';
     for(const side of [-1,1]){
       A.set((heavy?3.04:2.26)*side,.11,heavy?9.23:7).multiplyScalar(k).applyQuaternion(rot).add(p);
       r.fx(A,null,k*(heavy?4.65:3.1),1,.38,.88,1.87);
       if(l>0){
        B.set(0,0,k*(heavy?1.06:1.66)).applyQuaternion(rot).add(A);
        r.fx(A,B,k*.73,0,.13,.48,.94);
        r.fx(A,null,k*6,4,.18,.45,.84)
       }
     }
   }else if(B.dot(A)>5*k){
     A.multiplyScalar(k*8.7).add(p);r.fx(A,null,k*5.76,1,.37,.89,2.12);
     B.set(0,0,9.71*k).applyQuaternion(rot).add(p);
     r.fx(A,B,k*.93,0,.098,.34,.51);
     if(l>0)r.fx(A,null,k*10,4,.36,.85,1.79)
   }
  }
 }
 carrier(t){
  let p=this.boss.p,r=this.r,active=this.boss.active;
  const melt=active?0:Math.min(.998,clamp((t-this.solvedAt)/8.1));
  const hullQ=t>=OUT?this.boss.rot:bossQ;
  let size=t>=OUT?6.24*BOSS_SCALE:1,scale=(1-ease(.45,1,melt))*size,open=this.phase>=2?ease(this.phaseAt,this.phaseAt+1.5,t):0;
  if(this.phase===3)open=1;
  tempQ.copy(axis).multiply(q(0,0,t*.023+melt)).normalize();
  G.set(0,melt*melt*-365,0).add(p);
  if(t>=OUT){
   const k=scale/size;
   r.draw('arch',G,this.field.rim.rot,this.field.rim.scale*k,.54,1,-.14,this.field.rim.wounds);
   r.draw('crown',G,this.field.crown.rot,this.field.crown.scale*k,.62,1,-.14,this.field.crown.wounds)
  }else{
   r.draw('arch',G,tempQ,scale*8.38,.284,1);
   tempQ.copy(axis).multiply(q(.04,open*.34,t*-.027-.36));r.draw('arch',G,tempQ,scale*(open*5.3+3.41),.65,1)
  }
  if(active||melt<.12)r.draw('sovereign',G,hullQ,16.1*scale,t>=OUT?.97:.298,1,t>=OUT?-.14:0,this.boss.wounds);
  else for(const sign of [-1,1]){
    const split=melt-.12;
    H.set(sign*split*537,sign*split*338,-232*split).applyQuaternion(hullQ).add(G);
    tempQ.setFromEuler(tmpE.set(.1*split,.51*sign*split,-sign*split*.88)).premultiply(hullQ);
    r.draw('sovereign',H,tempQ,16.1*size*(1-split*.15),.298,1,(sign>0?-2:-1)-.27)
  }
  for(let j of [-1,1]){
   H.set(-1.27,j*1.26,.59).multiplyScalar(16.1*scale).applyQuaternion(hullQ).add(G);
   r.fx(H,null,25*size,1,.16,.047,.33);r.fx(H,null,38*size,4,.11,.047,.21)
  }
  if(!active)return;
  let e=.845+.18*s(t*3.06);
  A.set(0,3,21).multiplyScalar(size).applyQuaternion(axis).add(p);
  r.fx(A,null,114*size,1,.27*e,.114*e,.57*e);r.fx(A,null,122*size,4,.39*e,.22*e,.64*e);
   A.set(0,0,-41).multiplyScalar(size).applyQuaternion(axis).add(p);
   r.fx(A,null,158*scale,6,.22,.087,.39,t*.067,1.5);
   if(t>=OUT&&!this.reactor.active){
    H.set(0,0,575).applyQuaternion(axis).add(p);
    const f=.65+.12*s(t*4.6)+this.ray.charge*1.41;
    r.fx(H,null,167,1,.81*f,.38*f,1.7*f);
    r.fx(H,null,466,4,.61*f,.28*f,1.01*f)
   }
  if(t>=OUT){
   for(let o of this.nodes)if(o.active){
    const k=o===this.current?.86:.53;
    r.draw('anchor',o.p,o.rot,o.scale,.4,1,-.14,o.wounds);
    r.fx(o.p,null,107,1,k,.59*k,.17*k);
    r.fx(o.p,null,159,4,k,.4*k,.08*k)
   }
   if(this.reactor.active){
    r.draw('reactor',this.reactor.p,this.reactor.rot,this.reactor.scale,.19,1,0,this.reactor.wounds);
    H.set(0,0,52).applyQuaternion(axis).add(this.reactor.p);
    const pulse=1+.26*s(t*6.5);
    r.fx(H,null,196,1,1.24*pulse,.43*pulse,.08);r.fx(H,null,160,3,1.2,.65,.12,(t*.5)%1)
   }
  }
 }
 background(t,fight){
  const r=this.r;
  for(let ship of swarm){
   this.ship(formUp(ship,t,G),ship.rot,ship.scale,ship.alien);
   // Distant fire is visible only as small flashes against a ship's plating.
   if(fight){
     let phase=(t*(.33+.06*ship.pace)+ship.phase*6.4+ship.p.x*.117)%4;
     if(phase<0)phase+=4;
     if(phase<.341){
      let k=1-phase/.341,size=ship.scale*(ship.alien?5.1:6.7);
      H.set(ship.alien?-1.3:1.3,.83,2.2).multiplyScalar(ship.scale).applyQuaternion(ship.rot).add(G);
      r.fx(H,null,size*(1.2+phase),2,1.17,.83,.54,phase*2.91,ship.phase);
      r.fx(H,null,size*3.2,1,k*1.53,k*.49,k*.107);
      if(k>.66)r.fx(H,null,size*5,4,k*1.61,k*.72,k*.291)
     }
   }
  }
 }
 fireball(p,rad,age,seed,amp,shards=false){
   if(age>=1||age<0)return;
   let r=this.r,radius=rad*(.43+.94*ease(0,.61,age)),l=amp*(1-ease(.24,.93,age));
   const solid=r.volume(p,radius*1.17,age,seed,amp);
   if(!solid){
     r.smoke(p,null,radius*2.45,5,.42,.16,.079,age,seed*11.4);
     r.fx(p,null,radius*2.19,2,amp,amp,amp,age,seed*21);
   }
   r.fx(p,null,radius*3.8,1,(solid?.44:.77)*l,.128*l,.018*l);
   if(age<.38){let k=Math.max(0,1-age*2.64);r.fx(p,null,rad*6.5,4,1.27*k,.62*k,.21*k);if(shards)r.fx(p,null,rad*(1+age*11),3,.34*k,.118*k,.022*k,age)}
   this.illuminate(p,l*1.54);
   let count=shards?42:6;
   for(let j=0;j<count;j++){
     let d=dust[(j+((seed*67)|0))%dust.length];
     D.set(d.x,d.y,d.dx).multiplyScalar(rad*(1+1.95*d.z));
     A.copy(p).addScaledVector(D,age+.015);B.copy(A).addScaledVector(D,.002+.015*d.z);
     if(j%4===1)r.fx(A,B,rad*(.028+d.z*.021),0,3.9*l,(.66+d.z)*l,.14*l);
     else r.fx(A,null,rad*(.041+d.z*.094),1,1.61*l,(.39+.43*d.z)*l,.057*l);
     if(shards&&j%3===0){
      tempQ.setFromEuler(tmpE.set(d.a+age*4.7,d.dx*3+age*6.77,age*2.22+d.dy));
      r.draw('shard',A,tempQ,rad*(.039+d.z*.108)*(1-.77*age),.57)
     }
   }
 }
 trails(t,force){
  if(force<.07||t>=OUT)return;
  let r=this.r;for(let d of dust){
    if(d.dx<.18)continue;
    let k=(d.z+force*.56+t*.082)%1,z=7+(1-k)*121;
    A.set(d.x*72,d.y*68,-z).applyQuaternion(this.camQ).add(this.camP);
    B.set(0,0,3+force*(6+7*d.z)).applyQuaternion(this.camQ).add(A);
    let f=force*(.18+d.dy*.21)*ease(0,.33,k)*(1-ease(.8,.99,k));
    r.fx(A,B,.071+d.z*.13,0,.54*f,.79*f,1.12*f);
  }
 }
 intro(t){
  let r=this.r;
  if(t<2.74){
    G.set(-8.84,-1.64,-7.28);r.draw('station',G,q(.3,.58,.22+t*.025),1.26,.61);r.target(G,19);
    for(let i=0;i<8;i++)this.ship(G.set(18+i*8-2*t,-10+i*.7,-53-8*i),q(.02,1.51,.06),.19+.035*(i%3))
  }else if(t<4.68){
    r.draw('deck',zero,identity,1,.47);r.draw('eva',G.set(-.89,0,0),q(0,-.47,.012),1,.64);
    r.target(G,4.25);
    r.draw('station',stationP,stationQ,2.45,.62);
    this.ship(capitolP,flagQ,4.14);
    this.carrier(t);this.background(t,false);
    r.u.fade.value*=1-.29*ease(3.28,3.91,t)
  }else if(t<6.61){
    let u=t-4.68;
    this.ship(G.set(-1+14*u,9+5*u,-7-u*37),q(.115,-.43,.154),4.03);
    r.target(G,44);
    for(let j=0;j<8;j++){
      this.ship(G.set(-51+j*11+t,1+(j%3)*5,-21-j*10-u*15),q(.009,-.83,.02),.54+.21*(j%4))
    }
    r.draw('station',stationP,stationQ,3.66,.61);this.background(t,false)
  }else{
    this.carrier(t);this.background(t,t>10.51);
    r.draw('station',stationP,stationQ,3.63,.62);
    this.ship(capitolP,flagQ,4.6);
    this.ship(G.set(-52,-13,-85),q(.016,-1.25,-.031),2.31);
    if(t<8.55){r.u.fade.value*=.37+.63*ease(6.61,7.72,t);r.target(baseP,130)}
    else if(t<10.48){
      r.target(capitolP,55);
      this.ship(G.set(-41+t*1.33,-7,-38),q(.11,-1.24,.02),1.67)
    }else{
     r.target(capitolP,55);
     let a=t-10.48,p=v(-93,5,-164);
     if(a<1.26){
      let k=(1-ease(.26,1.26,a))*1.7;
      r.fx(baseP,p,5.3,0,3*k,1.35*k,6*k);r.fx(baseP,p,1.25,0,7*k,6*k,8*k);
      r.fx(p,null,111,1,1.4*k,.32*k,1.6*k)
     }
     this.fireball(p,27,(a-.07)/2.02,.7,1.51,true);
     this.fireball(G.set(-116,8,-170),21,(a-.29)/1.71,.2,1.25,true);
     this.fireball(G.set(-73,4,-167),14,(a-.81)/1.54,.52,1.27,true);
     this.fireball(G.set(-141,4,-183),26,(a-1.11)/1.76,.89,1.4,true)
    }
  }
 }
 aftermath(t,r){
   // Spent sections inherit velocity and split along a different local tear plane on each kill.
   for(const p of this.wrecks){
    let elapsed=t-p.born,age=elapsed/p.life;
    if(!p.life||age>1||age<0)continue;
    const fade=1-ease(.79,1,age),drift=p.scale*(1-Math.exp(-elapsed*.87));
    for(const sign of [-1,1]){
      const a=sign*elapsed*(.39+.54*p.tilt);
      tempQ.setFromEuler(tmpE.set(a*p.spin.x,a*p.spin.y,a*p.spin.z)).premultiply(p.rot);
      G.copy(p.p).addScaledVector(p.v,elapsed*.76).addScaledVector(A.copy(p.axis).applyQuaternion(p.rot),sign*drift*(6+elapsed*1.74));
      r.draw(p.hull,G,tempQ,p.scale*fade,.238,p.friendly?0:1,(sign>0?-2:-1)-p.tilt,p.wounds);
      const burn=fade*(1-age)*(.84+.14*s(13*t+sign*4));
      r.fx(G,null,p.scale*4.3,1,burn*1.54,burn*.44,burn*.11);
      if(elapsed<4.3){
       r.smoke(G,null,p.scale*(9+elapsed*2.1),5,.26,.137,.085,elapsed/4.5,p.tilt*47+sign);
       r.fx(G,null,p.scale*3.7,2,1.3*burn,.55*burn,.16*burn,(elapsed*.73+p.tilt)%1,p.tilt*31)
      }
    }
    if(elapsed<2.1)burstWake(r,p,elapsed);
    const count=p.player?16:10;
    for(let i=0;i<count;i++){
     const d=dust[(i+Math.floor(p.tilt*196))%dust.length];
     H.copy(p.p).addScaledVector(p.v,elapsed*.82).addScaledVector(A.set(d.x,d.dy,d.dx),p.scale*(4+elapsed*(4+7*d.z)));
     tempQ.setFromEuler(tmpE.set(elapsed*d.x*3,d.dy*elapsed*2,d.a+elapsed*d.dx));
     r.draw('shard',H,tempQ,fade*p.scale*(.19+.71*d.z),.35);
     if(i%3===0)r.fx(H,null,p.scale*.99,1,1.6*fade,.31*fade,.047*fade)
    }
   }
   for(const o of this.actors){
    if(!o.active||!o.wounds?.length)continue;
    for(const scar of o.wounds){
      const age=t-scar.at;if(scar.radius<0||age>4.35)continue;
      const scale=scar.radius*o.scale,k=(1-age/4.35)*(.8+.18*s(18*t+scale));
      G.copy(scar.local).multiplyScalar(o.scale).applyQuaternion(o.rot).add(o.p);
      r.fx(G,null,scale*3.3,1,1.74*k,.46*k,.08*k);
      if(age<1.9)r.smoke(G,null,scale*(2.5+age*2.14),5,.29,.17,.09,age/1.9,scar.at*10);
      if(age>.98)continue;
      for(let i=0;i<7;i++){
       const d=dust[(i+Math.floor(scar.at*76))%dust.length];
       A.copy(scar.local).normalize().add(B.set(d.x,d.y,d.dx).multiplyScalar(1.29)).applyQuaternion(o.rot);
       H.copy(G).addScaledVector(A,scale*(.12+age*(1.9+5*d.z)));
       B.copy(H).addScaledVector(A,-scale*.39);
       r.fx(H,B,scale*.086,0,4.28*(1-age),1.41*(1-age),.21*(1-age));
       if(i%2===0){
        tempQ.setFromEuler(tmpE.set(d.dx*age*8,d.a+d.y*age*5,d.z*age*7));
        r.draw('shard',H,tempQ,scale*(.11+.14*d.z)*(1-age),.36)
       }
      }
    }
   }
   for(const shot of this.packets)if(shot.life){
    const [a,b,c]=shot.color;
    r.fx(shot.pos,shot.prev,2.16,0,a,b,c);r.fx(shot.pos,null,8.5,1,a,b,c);
    r.fx(shot.pos,null,15.3,3,a*.34,b*.34,c*.34,.49)
   }
   if(this.ultAt||this.dashAt){
    const ult=this.ultAt>0,h=this.chargeFraction(ult);
    for(let i=0;i<16;i++){
      const a=TAU*i/16+t*4.6,rad=(ult?5:8)*(1-h*.85);
      G.set(rad*c(a),rad*s(a),ult?-this.shipSpec.nose:6).applyQuaternion(this.hero).add(this.pos);
      H.set(rad*1.36*c(a-.14),rad*1.36*s(a-.14),ult?-this.shipSpec.nose+1.3:4).applyQuaternion(this.hero).add(this.pos);
      r.fx(G,H,.135,0,.29*h,1.64*h,3.94*h)
    }
   }
   if(this.shift>.02){
    const k=this.shift;
    for(let j=0;j<40;j++){
     const d=dust[j],z=-114+((t*416+j*29)%128),a=j*2.3999;
     G.set((18+19*d.z)*c(a),(15+14*d.z)*s(a),z).applyQuaternion(this.control).add(this.pos);
     H.copy(G).addScaledVector(this.jumpDir,-24*k);
     r.fx(H,G,.048+.091*d.z,0,.42*k,1.07*k,1.91*k)
    }
   }
   const b=this.incoming;
   if(b&&b.start>t){
     const f=1-(b.start-t)/(b.start-b.warn);
     r.fx(b.from.p,null,11+11*f,1,1.6*f,.28*f,.16*f);
     r.fx(b.from.p,null,35-26*f,3,1.2,.14,.08,.3)
   }
 }
 battle(t){
   let r=this.r,u=t-OUT;
   r.draw('station',stationP,stationQ,2.97,.28);
   this.carrier(t);
   if(this.home.active)this.ship(this.home.p,this.home.rot,this.home.scale,false,'carrier',this.home.wounds);
   for(const vessel of this.fleet.ships){
    if(!vessel.active)continue;
    this.ship(vessel.p,vessel.rot,vessel.scale,vessel.alien,vessel.hull,vessel.wounds);
    const age=t-vessel.born;
    if(vessel.jumper&&age<1.25){
     const flash=1-ease(.04,1.25,age);
     A.copy(vessel.p).addScaledVector(vessel.v,-.051);
     B.copy(A).addScaledVector(vessel.v,-Math.min(age,.67));
     r.fx(A,null,18*vessel.scale,1,.66*flash,.91*flash,2.24*flash);
     if(age>.035)r.fx(A,B,3.4*flash,0,.42*flash,.47*flash,1.9*flash)
    }
   }
   this.wingRender(t,r);
   this.aftermath(t,r);
   let point=this.current;
   if(point?.active){
    const k=this.bossOpen?1.19:.82,sz=point.hit;
    if(!this.inRange(point))r.fx(point.p,null,sz*3.07,3,k*.69,k*.4,.124,.22)
   }
   this.ray.draw(this,r);
   if(this.solved){
     let a=t-this.solvedAt;
     for(let i=0;i<97;i++){
      let d=dust[i];A.set(d.x*231,d.y*173,d.dx*154).multiplyScalar(.84+a*.736).add(this.boss.p);
      let rot=tempQ.setFromEuler(tmpE.set(d.a+a*d.y*2.36,d.x*a,a*d.dx));
      r.draw('shard',A,rot,3+d.z*23,.35)
     }
     r.fx(this.boss.p,null,900+1960*a,3,1.5,.88,.47,a*.27)
   }
   if(u<6.04){
    G.set(-70+8.38*u,31.4+7.51*u,-89+22*u);
    let attitude=q(-.192-u*.053,-1.22+u*.071,-.241+u*.27);
    r.draw("wreck",G,attitude,4.86,.224,0,0);
    G.add(A.set(0,0,-13.122).applyQuaternion(attitude));
    for(let i=0;i<24;i++){
     let d=dust[79+i],h=(u*(.47+d.z*.587)+.29+d.a)%1;
     H.set(9*d.x+1,16*d.y+(i%3-1)*h*4,4+12*d.dx).add(G);
     let rad=(1.26+3.92*d.z*d.z)*(1+h);
     if(i%3===1)r.smoke(H,null,rad*4.8,5,.074,.036,.031,h,d.a*41.);
     else{
       if(!r.volume(H,rad*1.31,h,d.a,1.43))r.fx(H,null,rad*1.96,2,1.52,1.01,.77,h,d.a*18.);
       let b=.24*(1-h)**2;
       r.fx(H,null,rad*4.9,1,b*2,b*.54,b*.06);
       if(i===8||i===11)this.illuminate(H,.69+b)
     }
    }
    // Each piece keeps the parent's drift in addition to its ejection velocity.
    for(let j=0;j<242;j++){
     let d=dust[j],age=u+.48+.49*d.dx,k=clamp((2.88-age)*.85);
     if(!k)continue;
     D.set(16*d.x+3,22*d.y-6,3+d.z*11).multiplyScalar(.36+1.04*d.z);
     A.set(11*d.dy,-2+10*d.dx,4).add(G).addScaledVector(D,age);
     if(j%3===0){
      tempQ.setFromEuler(tmpE.set(d.a+age*2.6,d.dx*3+age*4.77,age*1.22+d.dy));
      r.draw('shard',A,tempQ,(.16+1.52*pow(abs(d.dy)*2,3))*k,.47)
     }
     if(j%3||d.dx>.2){
      B.copy(A).addScaledVector(D,-.003-.025*d.dy*d.dy*4);
      let f=k*(.67+d.dx)*(1.16-.63*d.z);
      r.fx(A,B,.099+.232*d.z,0,9.3*f,2.46*f,.41*f);
      if(j%5===0)r.fx(A,null,1.12+2.72*d.z,1,1.93*f,.43*f,.029*f)
     }
    }
   }
   for(let i=0;i<3;i++){
    H.set(6*i,13-2*i,6).add(stationP);
    this.fireball(H,3.3+i*1.06,(u*.49+i*.241)%1,i*.323,.81,i===1)
   }
   if(!this.failed&&!this.solved)this.exchange.render(t,r);
   for(let b of this.ex){
    let a=(t-b.born)/b.life;
    if(a>=0&&a<1){H.copy(b.p).addScaledVector(b.v,a*.61);this.fireball(H,b.r,a,b.seed,b.power,b.power>1.06)}
   }
   for(const b of this.beams)drawVolley(this,r,b,t);
   // Flight in normal space has no camera-following streaks.
 }
 render(){
  let t=this.t;this.start();
  if(t<12.42)this.intro(t);
  else{
    if(t>=OUT)this.battle(t);else this.trails(t,this.fold*1.61);
    if(this.alive&&!this.inSeat)this.dragon(t)
  }
  this.r.render(this)
 }
}

