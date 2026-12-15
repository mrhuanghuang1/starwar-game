
import {BufferGeometry, Float32BufferAttribute, Mesh, ShaderMaterial, AdditiveBlending,DoubleSide} from 'three'
import {drives} from './yinglong.js'
// Three hollow coaxial flows per chamber. Distant hull markings are independent of thrust.
export function makeDrive(u,ports=drives,vents=[]){
 const p=[],data=[],indices=[];
 function bell(x,y,z,r,idx,axis=0){
  for(let j=0;j<3;j++){
   let at=p.length/3;
   for(let i=0;i<=18;i++)for(let k=0;k<=32;k++){
    p.push(x,y,z);data.push(k/32,i/18,r,idx+j*.1);
    if(k<32&&i<18){
     let a=at+i*33+k;indices.push(a,a+1,a+33,a+33,a+1,a+34)
    }
   }
  }
 }
 ports.forEach((d,i)=>bell(...d,i));
 for(const side of [-1,1])vents.forEach(([x,y,z],i)=>bell(side*(x+.31),y-.12,z+.21,.56,(side>0?20:10)+i));
 const geo=new BufferGeometry();
 geo.setAttribute('position',new Float32BufferAttribute(p,3));geo.setAttribute('chamber',new Float32BufferAttribute(data,4));geo.setIndex(indices);
 const v=`
 attribute vec4 chamber;
 uniform float t,drive,jetSide;
 varying vec4 flow;
 varying vec2 spin;
 void main(){
   float a=chamber.x*6.2831853,q=chamber.y,id=floor(chamber.w+.01),shell=fract(chamber.w+.01)*10.-.1;
   float power=drive*(1.+.024*sin(t*17.1+id)+.033*cos(t*9.+id*2.));
   bool vent=id>=10.;
   float flank=id>=20.?1.:-1.;
   if(vent)power=max(0.,-flank*jetSide)*(.97+.06*cos(t*28.+id*4.));
   float len=vent?power*13.94:-.379+power*2.43;
   float f=1.-q;
   float rad=(.287+.143*shell)*(.89+.11*sin(q*13.-.72))*pow(max(f,.002),.63);
   float v=sin(9.*a+t*2.35+q*1.5)+sin(4.*a-t*1.87);
   rad*=1.+v*.037*q;
   vec3 loc=vec3(cos(a)*rad,sin(a)*rad,-.615+q*(len+.56));
   if(vent){
    vec3 axis=normalize(vec3(.59*flank,-.86,1.01)),side=normalize(cross(axis,vec3(0,1,0)));
    float edge=1.+.21*sin(24.*q+t*1.85)+.42*q;
    loc=(side*loc.x+cross(axis,side)*loc.y)*edge*(1.+shell*.31)+axis*(q*len);
    loc.z+=q*q*power*3.1;
    loc*=smoothstep(.0,.135,power);
   }
   flow=vec4(q,power,id,shell);spin=vec2(cos(a),sin(a));
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position+loc*chamber.z,1.);
 }`;
 const frag=`
 uniform sampler2D noiseMap;uniform float t,shine,back;
 varying vec4 flow;varying vec2 spin;
 void main(){
  float x=flow.x,p=flow.y,layer=flow.w,f=max(.0,1.-x);
  vec2 st=vec2(atan(spin.y,spin.x)/6.2831853,x*.31-t*.73+flow.z*.61);
  vec2 n=texture2D(noiseMap,st*vec2(1.,.89)).rg;
  float den=pow(f,1.92+layer*.25)*(.69+.48*n.y+.18*n.x);
  vec3 col=mix(vec3(2.78,3.57,4.21),vec3(.033,.22,.68),smoothstep(.0,.62,x+layer*.161));
  float power=.011+min(.46,p*p*.47);
  if(flow.z>=10.){
    float diamonds=.61+.39*cos(39.*x-1.3*sin(5.*x+t*2.8));
    den=pow(f,1.45)*(.48+.62*n.x+.17*n.y)*(.68+.55*diamonds);
    power=p*.525;
    col=mix(vec3(2.16,3.71,4.8),vec3(.074,.44,1.92),smoothstep(.0,.45,x+layer*.14));
  }
  gl_FragColor=vec4(col*den*power*(back>.5?shine:1.)*(1.-layer*.271),1.);
 }`;
 let m=new Mesh(geo,new ShaderMaterial({uniforms:u,vertexShader:v,fragmentShader:frag,transparent:true,blending:AdditiveBlending,side:DoubleSide,depthTest:true,depthWrite:false}));
 m.material.forceSinglePass=true;m.frustumCulled=false;m.renderOrder=3;return m
}

