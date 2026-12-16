import {indexHulls} from './shield.js';
import {makeSignals} from './signals.js';
import {cockpitMesh} from './canopy.js';
import {goldAmount} from './grade.js';
import * as T from 'three';
import {gasMap,volumeVS,volumeFS} from './volume.js';
import {makeDrive} from './drive.js'
import {construct,random,TAU,extraHulls} from './ships.js';
import {quad,skyFrag,shipVert,shipFrag,pre,post,fxVert,fxFrag} from './shaders.js';
import {wing} from './hangar.js';
export const V=T.Vector3,Q=T.Quaternion,E=T.Euler;
export const unit=new V(1,1,1);
const matrix=new T.Matrix4(),size=new V(),center=new V(),clip=new T.Frustum(),sv=new V();
const clamp=T.MathUtils.clamp;
function noiseTex(){
 const s=256,pix=new Uint8Array(s*s*4),r=random(53),table=Float32Array.from({length:s*s},r);
 for(let y=0;y<s;y++)for(let x=0;x<s;x++){
  let sum=0,n=x+y*s;
  for(let i=1;i<=64;i*=2){
   let u=x/i,v=y/i,l=s/i;
   let a=Math.floor(u),b=Math.floor(v);
   u-=a;v-=b;u=u*u*(3-2*u);v=v*v*(3-2*v);
   let p=b*s,q=(b+1)%l*s,c=(a+1)%l;
   sum+=((table[p+a]*(1-u)+table[p+c]*u)*(1-v)+(table[q+a]*(1-u)+table[q+c]*u)*v-.5)*Math.pow(i/64,.59)
  }
  pix[n*4]=table[n]*255;pix[n*4+1]=clamp(128+sum*123,0,255);
  pix[n*4+2]=r()*255;pix[n*4+3]=255;
 }
 let t=new T.DataTexture(pix,s,s);t.wrapS=t.wrapT=T.RepeatWrapping;t.generateMipmaps=true;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.needsUpdate=true;return t
}
function panelTex(){
 const b=document.createElement('canvas');b.width=b.height=2048;
 let c=b.getContext('2d',{alpha:false}),r=random(51),roll=n=>Math.floor(r()*n);
 c.scale(2,2);
 function rect(x,y,w,h,k,l=0,wear=112+roll(81)){c.fillStyle=`rgb(${k},${l},${wear})`;c.fillRect(x,y,w,h)}
 rect(0,0,1024,1024,47);
 for(let j=0;j<16;j++){
  let x=0,y=j*64;
  while(x<1024){
   let w=Math.min(1024-x,(2+roll(6))*24),k=122+roll(53),wear=81+roll(114);
   if(w<7){rect(x,y,w,64,79);x+=w;continue}
   rect(x+.5,y+.5,w-1,63,k,0,wear);
   rect(x+.5,y+.5,w-.6,.55,k+55);
   rect(x+.5,y+1,.5,62,k+33);
   rect(x+w-1.5,y+1,.75,62,k-42);
   rect(x+1,y+62.5,w-2,.5,k-42);
   if(r()<.51){
     let h=roll(29)+4;
     rect(x+.5,y+h,w-1,.5,61);
     rect(x+.5,y+1,w-1,h-1,k+roll(53)-28,0,wear-21);
     if(r()<.28)rect(x+.5,y+h-2,w-1,.5,92)
   }
   if(r()<.41){
     let a=x+3+roll(Math.max(w-26,1)),u=y+7+roll(34);
     rect(a,u,18,12,53);
     if(r()>.54){
      rect(a+.5,u+.5,17,11,k+11);
      rect(a+1,u+1,16,.5,k+44);
      rect(a+5,u+10,7,.5,52)
     }else for(let j=0;j<6;j++)rect(a+.5,u+j*2,17,1,86+roll(63))
   }
   for(let i=0;i<w/26;i++){
    let a=x+Math.floor(r()*(w-12))+2,u=y+roll(48)+3;
    rect(a,u,roll(7)+1,roll(5)+1,roll(101)+76);
    rect(a+.5,u+.5,2,.5,59);
   }
   if(r()<.32)for(let i=0;i<w/7-1;i++)if(r()<.73)rect(x+5+i*7,y+53,roll(2)+2,1.5,206,roll(113)+142);
   for(let u of [y+2.5,y+60])for(let a=x+3;a<x+w-1;a+=9.5){rect(a,u,1,1,54);rect(a,u+1,1,.5,k+48)}
   x+=w;
  }
 }
 let t=new T.CanvasTexture(b);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t
}
function fxPool(max,opacity){
 const g=new T.InstancedBufferGeometry(),p=new T.PlaneGeometry(1,1);
 g.index=p.index;g.setAttribute('position',p.attributes.position);g.setAttribute('uv',p.attributes.uv);
 const make=(name,n=3)=>{let a=new T.InstancedBufferAttribute(new Float32Array(max*n),n).setUsage(T.DynamicDrawUsage);g.setAttribute(name,a);return a};
 const start=make('startP'),end=make('endP'),tint=make('energy'),params=make('param',4);
 g.instanceCount=0;
 function add(a,b,w,kind,r,gc,bc,z=0,seed=0){
   let i=g.instanceCount;if(i>=max)return;
   start.setXYZ(i,a.x,a.y,a.z);if(b)end.setXYZ(i,b.x,b.y,b.z);
   tint.setXYZ(i,r,gc,bc);params.setXYZW(i,w,kind,z,seed);
   g.instanceCount++;
 }
 return {g,add,opacity,reset(){g.instanceCount=0},commit(){for(let a of [start,end,tint,params])if(g.instanceCount){a.clearUpdateRanges();a.addUpdateRange(0,g.instanceCount*a.itemSize);a.needsUpdate=true}}}
}
export async function makeRenderer(view,loadMap,mobile=false){
 const renderer=new T.WebGLRenderer({canvas:view,antialias:false,alpha:false,stencil:false,powerPreference:'high-performance',preserveDrawingBuffer:false});
 renderer.debug.onShaderError=(gl,program,vs,fs)=>{throw new Error([gl.getProgramInfoLog(program),gl.getShaderInfoLog(vs),gl.getShaderInfoLog(fs)].join('\n'))};
 renderer.info.autoReset=false;renderer.autoClear=false;
 const gl=renderer.getContext(),hdr=gl.getExtension("EXT_color_buffer_float")&&gl.getExtension('EXT_float_blend')||gl.getExtension("EXT_color_buffer_half_float")||gl.getExtension("EXT_color_buffer_float");
 let u={goldAmount};for(let key of 't timeFlight ratio tanFov drive gate fold back opening heat kick pulse fade bars quality flashPower shine shadow blast shift first'.split(' '))u[key]={value:0};
 const val=o=>{for(let k in o){if(u[k])u[k].value=o[k];else u[k]={value:o[k]}}};
 val({vapor:gasMap(),panels:panelTex(),noiseMap:noiseTex(),sun:new V(-.69,.234,-.73).normalize(),planet:new V(-.13,-.935,-.302),flashAt:new V(),cam:new T.Matrix3(),flare:new V(),lightVP:new T.Matrix4(),px:new T.Vector2()});
 await Promise.all(Object.entries(window.maps).map(async([name,spec])=>{
   const i=await loadMap(name,spec,renderer.capabilities.maxTextureSize);
   let tex=new T.Texture(i);tex.wrapS=T.RepeatWrapping;tex.minFilter=T.LinearMipmapLinearFilter;tex.anisotropy=2;tex.needsUpdate=true;u[name]={value:tex};
 }));
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(56,16/9,.12,12100);
 const ortho=new T.OrthographicCamera(-1,1,1,-1,0,2),rect=new T.PlaneGeometry(2,2);
 const fs=(frag,uni=u)=>{let m=new T.Mesh(rect,new T.ShaderMaterial({vertexShader:quad,fragmentShader:frag,uniforms:uni,depthTest:false,depthWrite:false}));m.frustumCulled=false;return m};
 const sky=fs(skyFrag),finish=fs(post);
 const glass=u.canopy?cockpitMesh(u.canopy.value):null;
 let material=new T.ShaderMaterial({uniforms:u,vertexShader:shipVert,fragmentShader:shipFrag,side:T.DoubleSide});
 const banks={},geo=construct(),caps={wreck:1,station:6,dragon:2,eva:5,deck:2,arch:7,crown:1,reactor:3,sovereign:4,anchor:8,shard:440,human2:14,alien2:22,human1:128,alien1:128,human0:450,alien0:450};
 const fleetModels=new Set(extraHulls);
 for(const ship of wing)caps[ship.model]=2;
 const skipShadow=['shard','human0','alien0','human1','alien1'];
 for(const id of extraHulls){caps[id+0]=205;caps[id+1]=30;skipShadow.push(id+0)}
 for(let [name,g] of Object.entries(geo)){
  let m=new T.InstancedMesh(g,material,caps[name]);m.frustumCulled=false;
  m.instanceColor=new T.InstancedBufferAttribute(new Float32Array(caps[name]*3),3).setUsage(T.DynamicDrawUsage);
  m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.count=0;
  m.scars=Array.from({length:5},(_,j)=>{
   const a=new T.InstancedBufferAttribute(new Float32Array(caps[name]*4),4).setUsage(T.DynamicDrawUsage);
   g.setAttribute('scar'+j,a);return a
  });
  m.hasScars=false;banks[name]=m;scene.add(m)
 }
 const closest=indexHulls(geo);
 const signals=makeSignals(u);scene.add(signals);
 val({ripples:Array.from({length:5},()=>new T.Vector4()),shieldLoss:0,collapse:-1,
    ion:0,beam:0,beamPower:0,beamStart:new V(),beamHead:new V(),beamAxis:new V(0,0,1),beamRadius:35,beamLength:8200,
    jetSide:0,airBrake:0,sight:new V()});
 const drives=new Map();
 for(const ship of wing){
   const drive=makeDrive(u,ship.jets,ship.vents);drive.visible=false;drives.set(ship.model,drive);scene.add(drive)
 }
 let flame=null;
 const effects=fxPool(3400),smoke=fxPool(210,true),fire=fxPool(32,true),pool=[smoke,fire,effects];
 for(let p of pool){
  let m=new T.Mesh(p.g,new T.ShaderMaterial({uniforms:u,vertexShader:p===fire?volumeVS:fxVert,fragmentShader:p===fire?volumeFS:fxFrag,depthWrite:false,transparent:true,blending:p.opacity?T.NormalBlending:T.AdditiveBlending}));
  m.frustumCulled=false;m.renderOrder=p===fire?2.5:p.opacity?2:3;scene.add(m);p.mesh=m
 }
 const caster=new T.OrthographicCamera(-22,22,22,-22,1,380);
 const depth=new T.MeshDepthMaterial({side:T.DoubleSide});
 const shadowSize=mobile?768:1536;
 const shadowMap=new T.WebGLRenderTarget(shadowSize,shadowSize,{minFilter:T.NearestFilter,magFilter:T.NearestFilter});
 shadowMap.depthTexture=new T.DepthTexture(shadowSize,shadowSize,T.UnsignedIntType);u.shadowTex={value:shadowMap.depthTexture};
 const targets=[1,3,8,22].map((f,i)=>new T.WebGLRenderTarget(8,8,{depthBuffer:i===0,type:hdr?T.HalfFloatType:T.UnsignedByteType,minFilter:T.LinearFilter,magFilter:T.LinearFilter}));
 targets[0].depthTexture=new T.DepthTexture(8,8,T.UnsignedIntType);
 u.surfaceZ={value:targets[0].depthTexture};
 const down=targets.slice(0,3).map((tar,i)=>fs(pre,{tex:{value:tar.texture},first:{value:i?0:1},px:{value:new T.Vector2()}}));
 val({frame:targets[0].texture,b1:targets[1].texture,b2:targets[2].texture,b3:targets[3].texture});
 let aspect,quality=1,w,h;
 function resize(width,height,q){
  w=width;h=height;aspect=w/h;quality=q;renderer.setSize(w,h,false);
  for(let i=0;i<4;i++){
   let scale=[1,3,8,22][i],x=Math.ceil(w/scale),y=Math.ceil(h/scale);
   targets[i].setSize(x,y);if(i<3)down[i].material.uniforms.px.value.set(1.32/x,1.32/y)
  }
  u.px.value.set(1/w,1/h);val({ratio:aspect,quality:q});
  cam.aspect=aspect;cam.updateProjectionMatrix();
 }
 let focus=new V(),span=22,gasCost=0;
 function volume(p,r,age,seed,amp){
   if(!quality||age>=.97||fire.g.instanceCount>=32)return false;
   let d=cam.position.distanceTo(p),f=r/d;
   if(f<.013||f>.43||gasCost+f*f>(mobile?.047:quality===2?.124:.087))return false;
   bs.center.copy(p);bs.radius=r;if(!clip.intersectsSphere(bs))return false;
   gasCost+=f*f;
   fire.add(p,null,r,7,amp,0,0,age,seed);
   return true
 }
 function begin(position,quat,fov,settings){
  renderer.info.reset();cam.position.copy(position);cam.quaternion.copy(quat);cam.fov=fov;cam.updateProjectionMatrix();cam.updateMatrixWorld();
  clip.setFromProjectionMatrix(matrix.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
  u.cam.value.setFromMatrix4(cam.matrixWorld);val(settings);
  u.tanFov.value=Math.tan(fov*.00872664626);
  sv.copy(u.sun.value).applyMatrix3(new T.Matrix3().copy(u.cam.value).transpose());
  u.flare.value.set(-sv.x/(sv.z*2*u.tanFov.value*aspect),-sv.y/(sv.z*2*u.tanFov.value),clamp(-sv.z*6-3.3,0,1));
  if(flame)flame.visible=false;
  flame=null;
  for(let k in banks)banks[k].count=0;
  for(let p of pool)p.reset();
  span=0;gasCost=0;
 }
 function target(pos,r=22){focus.copy(pos);span=r}
 const bs=new T.Sphere();
 const testMesh=new T.Mesh(geo.anchor,material),ray=new T.Raycaster(),rayDir=new V();
 // Only fired player rounds intersect model facets. Ordinary AI and aiming stay analytic.
 function trace(model,pos,q,scale,origin,aim,strict=false){
  const name=fleetModels.has(model)?model+'1':model==='alien'?'alien1':model;
  if(!geo[name])return;
  testMesh.geometry=geo[name];testMesh.position.copy(pos);testMesh.quaternion.copy(q);
  testMesh.scale.setScalar(scale);testMesh.updateMatrixWorld(true);
  for(const target of strict?[aim]:[aim,pos]){
   ray.set(origin,rayDir.subVectors(target,origin).normalize());
   const hit=ray.intersectObject(testMesh,false)[0];
   if(hit)return testMesh.worldToLocal(hit.point)
  }
 }
 function draw(model,pos,q,scale=1,uv=0,side=0,hero=0,wounds=null){
  const special=fleetModels.has(model);
  let radius=special?14:(model=='human'||model=='alien')?11:geo[model].boundingSphere.radius;
  if(model!=='deck'&&model!=='eva'){
   bs.center.copy(pos);bs.radius=radius*scale*1.15;if(!clip.intersectsSphere(bs))return -1
  }
  let detail=2;
  if(special){
   const z=cam.position.distanceToSquared(pos)/(scale*scale);
   if(z>16000000)return -1;
   detail=+(z<(quality===2?325:quality?246:174)**2&&banks[model+'1'].count<caps[model+'1']);
   model+=detail
  }else if(model==='alien'||model==='human'){
   let z=cam.position.distanceToSquared(pos)/(scale*scale);
   detail=z<((quality===2?142:94)**2)?2:z<(quality?380:245)**2?1:0;
   if(!detail&&z>11000000)return -1;
   if(detail===2&&banks[model+'2'].count>=caps[model+'2'])detail=1;
   side=model==='alien'?1:0;model+=detail;
  }
  let b=banks[model],i=b.count;if(i>=caps[model])return -1;
  if(hero===1&&drives.has(model)){flame=drives.get(model);flame.position.copy(pos);flame.quaternion.copy(q)}
  matrix.compose(pos,q,size.setScalar(scale));
  if(wounds?.length||b.hasScars){
   b.hasScars=true;
   for(let j=0;j<5;j++){
    const scar=wounds?.[j],p=scar?.local;
    b.scars[j].setXYZW(i,p?.x||0,p?.y||0,p?.z||0,scar?.radius||0)
   }
  }
  b.setMatrixAt(i,matrix);b.instanceColor.setXYZ(i,uv||.29,side,hero);b.count++;
  return detail
 }
 function render(ship){
  for(let k in banks){
   let b=banks[k];b.visible=!!b.count;
   if(b.count)for(let a of (b.hasScars?[b.instanceMatrix,b.instanceColor,...b.scars]:[b.instanceMatrix,b.instanceColor])){a.clearUpdateRanges();a.addUpdateRange(0,a.itemSize*b.count);a.needsUpdate=true}
  }
  if(flame)flame.visible=false;

  signals.visible=false;
  let shadows=span>0&&quality>0;
  u.shadow.value=shadows?1:0;
  if(shadows){
   caster.left=caster.bottom=-span;caster.right=caster.top=span;
   caster.position.copy(focus).addScaledVector(u.sun.value,155);caster.lookAt(focus);caster.updateProjectionMatrix();caster.updateMatrixWorld();
   u.lightVP.value.multiplyMatrices(caster.projectionMatrix,caster.matrixWorldInverse);
   scene.overrideMaterial=depth;
   for(let k of skipShadow)banks[k].visible=false;
   for(let p of pool)p.mesh.visible=false;
   renderer.setRenderTarget(shadowMap);renderer.clear();renderer.render(scene,caster);
   scene.overrideMaterial=null;
   for(let k of skipShadow)banks[k].visible=!!banks[k].count;
  }
  if(ship?.field){
   signals.sync(ship);
   const f=ship.field,ray=ship.ray;
   u.ripples.value=f.waves;u.shieldLoss.value=1-ship.boss.hp/ship.boss.max;
   u.collapse.value=ship.bossOpen?ship.t-f.broken:-1;
   u.beam.value=ray.power;u.beamPower.value=ray.charge;
   u.beamStart.value.copy(ray.source);u.beamHead.value.subVectors(ray.source,cam.position);
   u.beamAxis.value.copy(ray.direction);u.beamRadius.value=ray.radius;u.beamLength.value=ray.reach;
   u.ion.value=Math.sqrt(ship.interference);u.jetSide.value=ship.jet;u.airBrake.value=ship.lateralFX||0
  }
  if(flame)flame.visible=true;
  for(let p of pool){p.commit();p.mesh.visible=!!p.g.instanceCount}
  renderer.setRenderTarget(targets[0]);renderer.clear();renderer.render(sky,ortho);renderer.render(scene,cam);
  for(let i=0;i<3;i++){renderer.setRenderTarget(targets[i+1]);renderer.render(down[i],ortho)}
  renderer.setRenderTarget(null);renderer.render(finish,ortho);
  if(ship?.inSeat&&glass){glass.sync(ship,cam);renderer.render(glass,ortho)}
 }
 return {renderer,cam,trace,closest,draw,begin,render,volume,fx:effects.add,smoke:smoke.add,target,u,val,resize,stats:()=>({w,h,gpu:gl.getExtension('WEBGL_debug_renderer_info')?gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL):'WebGL 2',calls:renderer.info.render.calls,tris:renderer.info.render.triangles})}
}
