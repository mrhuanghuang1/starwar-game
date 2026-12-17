// Single end-card shot. Use the finishing ship and the battle's debris, with
// separate camera vectors, once flight and the destruction sequence have ended.
export function drawVictory(g){
 const shot=Object.create(g),vec=g.pos.clone(),rotation=g.camQ.clone();
 shot.t=g.solvedAt+4.63;
 shot.pos=g.boss.p.clone().add(vec.set(2840,-1200,2790));
 shot.camQ=g.camQ.clone().setFromAxisAngle(vec.set(0,1,0),.217)
  .multiply(rotation.setFromAxisAngle(vec.set(1,0,0),.12));
 shot.camP=shot.pos.clone().add(vec.set(19.95,8.6,37.5).applyQuaternion(shot.camQ));
 shot.hero=g.hero.clone().setFromAxisAngle(vec.set(0,1,0),-.078)
  .multiply(rotation.setFromAxisAngle(vec.set(1,0,0),.15))
  .multiply(rotation.setFromAxisAngle(vec.set(0,0,1),-.12));
 shot.drive=.42;shot.fov=54;shot.inSeat=false;shot.alive=true;
 shot.render()
}
