import * as T from 'three';
import {grade,goldAmount} from './grade.js';

// UV islands of the two spars and the coaming. No texture spans the glass.
// The near sill and the side rails sit at different eye distances.
export function cockpitMesh(texture) {
 const points=[],uv=[],indices=[],zone=[];
 function ribbon(rows,id){
  let prev=-1;
  const point=(x,y,d)=>{
   points.push((x/836-1)*d,(1-y/470.5)*d,-d);
   uv.push(Math.max(.001,Math.min(.999,x/1672)),Math.max(.001,1-y/941));
   zone.push(id)
  };
  for(const [x,y,u,v,z,back=z] of rows){
   const i=zone.length;
   point(x,y,z);point(u,v,back);
   if(prev!==-1)indices.push(prev,prev+1,i,i,prev+1,i+1);
   prev=i
  }
 }
 // Pair each rib edge with its own bevel in the texture.
 const rib=[
  [-67,-25,354,1.54],[-34,6,410,1.47],[-7,29,460,1.44],
  [4,48,505,1.40],[31,74,560,1.36],[64,101,615,1.31],
  [95,126,675,1.24],[119,150,725,1.20],[130,163,755,1.17],
  [143,176,782,1.13],[150,182,800,1.11],[153,184,815,1.10],
  [153,185,830,1.08],[148,184,841,1.06],[129,181,865,1.04]
 ];
 ribbon(rib.map(([left,right,y,d])=>[right,y,left,y,d]),1);
 ribbon(rib.map(([left,right,y,d])=>[1672-right,y,1672-left,y,d]),1);
 const top=[[-42,920],[0,902],[68,880],[120,855],[156,846],[186,841],[287,847],
  [330,843],[400,833],[510,817],[605,846],[681,862],[721,859],[775,859],
  [782,846],[870,846],[882,858],[967,860],[1039,856],[1143,822],[1307,840],
  [1379,847],[1463,844],[1513,841],[1566,862],[1672,897],[1715,912]];
 ribbon(top.map(([x,y])=>[x,y,x,991,.96+.08*Math.abs(x-836)/836,.62]),2);
 const geo=new T.BufferGeometry();
 geo.setIndex(indices);
 geo.setAttribute('position',new T.Float32BufferAttribute(points,3));
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 geo.setAttribute('zone',new T.Float32BufferAttribute(zone,1));
 texture.wrapS=T.ClampToEdgeWrapping;
 const head=new T.Vector3(),lamp=new T.Vector4(),sun=new T.Vector3();
 const material=new T.ShaderMaterial({
   uniforms:{goldAmount,skin:{value:texture},head:{value:head},lamp:{value:lamp},lightDir:{value:sun}},
   depthTest:false,depthWrite:false,side:T.DoubleSide,
   vertexShader:`
    attribute float zone;
    varying vec2 tex;varying float rim;
    uniform vec3 head;
    void main(){
      tex=uv;rim=zone;
      vec3 a=position-head;
      gl_Position=vec4(a.xy,0.,-a.z);
    }`,
   fragmentShader:grade+`
    varying vec2 tex;varying float rim;
    uniform sampler2D skin;
    uniform vec3 lightDir;
    uniform vec4 lamp;
    void main(){
      vec3 base=texture2D(skin,tex).rgb;
      float x=tex.x,y=tex.y,lit=clamp(dot(base,vec3(.3,.5,.2))*2.7,.0,1.);
      float key=clamp(.68+(.5-x)*lightDir.x*-.8+lightDir.y*.27,.36,1.24);
      vec3 steel=base*(.69+.35*key);
      // Glancing light, throttle indicators and damage reflection in the frame.
      if(rim<1.5){
        // The brushed inside of the pillars reflects the sky only at grazing angles.
        float edge=min(x,1.-x);
        float rail=smoothstep(.012,.06,edge);
        steel=mix(steel*.82,vec3(.027,.045,.062)+steel*.43,rail*.76);
      }
      steel+=vec3(.15,.34,.54)*(lamp.y*.26+lamp.x*.44)*(.09+lit);
      steel+=vec3(.52,.12,.038)*lamp.z*(.09+lit);
      if(rim>1.5){
        float blue=smoothstep(.042,.19,base.b-base.r);
        steel+=vec3(.06,.4,.6)*blue*(.3+.24*sin(lamp.w*2.6)+lamp.y*.4);
        steel+=vec3(.09,.28,.5)*blue*(1.-smoothstep(.0,.093,abs(fract(x*2.-lamp.w*.38)-.5)));
      }
      gl_FragColor=vec4(darkGold(steel),1.);
    }`
 });
 const mesh=new T.Mesh(geo,material);mesh.frustumCulled=false;
 mesh.sync=(ship,cam)=>{
   const {t,strafe,recoil,bank,shift,barrier,shipSpec}=ship;
   head.set(strafe*.008+bank*.009,.002*Math.sin(t*1.8)+.005*recoil,.005*recoil-.021*shift);
   sun.copy(ship.sun).transformDirection(cam.matrixWorldInverse);
   const low=barrier<=.4*shipSpec.shield;
   lamp.set(recoil,ship.drive,Math.min(1,ship.hurt+(low?.36+.16*Math.sin(t*5.1):0)),t)
 };
 return mesh
}
