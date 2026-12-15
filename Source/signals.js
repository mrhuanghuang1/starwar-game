import {AdditiveBlending,CylinderGeometry,DoubleSide,Group,Mesh,PlaneGeometry,ShaderMaterial,Vector3} from 'three';

// Both effects live in world space. A ship can cross the boundary and obscure the light.
const up=new Vector3(0,1,0);
const vertexShader=`
varying vec2 st;
varying vec3 viewDir,wall;
void main(){
 st=uv;
 vec4 p=modelMatrix*vec4(position,1.);
 viewDir=cameraPosition-p.xyz;
 wall=mat3(modelMatrix)*normal;
 gl_Position=projectionMatrix*viewMatrix*p;
}`;

const warning=`
varying vec2 st;
varying vec3 viewDir,wall;
uniform float t,fixedAxis,beamLength;
void main(){
 float z=st.y*beamLength;
 float edge=1.-abs(dot(normalize(viewDir),normalize(wall)));
 float phase=z/173.-t*(1.1+fixedAxis*.82);
 float d=abs(fract(phase)-.5);
 float aa=max(.0025,fwidth(phase));
 float band=(1.-smoothstep(.003,.008+aa,d))*min(1.,.021/aa);
 float seam=abs(fract(st.x*12.+.5)-.5);
 float thin=1.-smoothstep(.005,.012+fwidth(st.x)*12.,seam);
 float fade=1.-smoothstep(2100.,5300.,length(viewDir));
 float l=.025+.19*pow(edge,7.)+.49*band+.11*thin;
 vec3 colour=mix(vec3(1.,.18,.032),vec3(1.,.048,.021),fixedAxis);
 gl_FragColor=vec4(colour*l*fade*(.67+.44*fixedAxis),1.);
}`;

// Turbulent, sheared layers around a dark aperture. Reuse the existing noise texture.
const rift=`
varying vec2 st;
uniform float t,age,burst;
uniform sampler2D noiseMap;
float clouds(vec2 p){return texture2D(noiseMap,p).g;}
void main(){
 vec2 p=(st*2.-1.)*1.72;
 p=mat2(.988,.154,-.154,.988)*p;
 float r=length(p);
 if(r>1.7)discard;
 vec2 n=p/max(.001,r);
 float a=atan(p.y,p.x);
 float spin=t*1.28+r*5.3;
 vec2 s=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*n;
 float f=clouds(s*.39+r*.34+t*.041);
 float v=clouds(s*.85+f*.31+t*.09);
 float curl=.6*f+.4*v;
 float lens=abs(r-.69-.046*(curl-.5));
 float ring=exp(-lens*25.)+.84*exp(-lens*65.);
 float glow=exp(-lens*5.9);
 float wisp=pow(.5+.5*cos(r*89.+11.*curl+5.*a+4.*t),4.);
 float dust=pow(max(0.,curl),2.8)*(.67+wisp)*smoothstep(.57,.84,r)*(1.-smoothstep(.8,1.53,r));
 float horizon=1.-smoothstep(.636,.707,r);
 float chord=abs(p.y-.107*sin(p.x*2.)-.08*curl+.046);
 float disk=exp(-chord*(32.-18.*curl))*(1.-smoothstep(.75,1.63,r))*(1.-horizon);
 float lensed=abs(p.y+.16*sqrt(max(0.,1.-p.x*p.x*1.6))-.125*p.x);
 float arc=exp(-lensed*57.)*smoothstep(.15,.75,abs(p.x))*(1.-smoothstep(.74,1.37,r));
 float side=clamp(.68-.49*n.x+.3*n.y,.15,1.2);
 float ray=exp(-abs(p.y+.036)*103.)*(1.-smoothstep(.68,1.68,r))*(1.-horizon);
 float wave=exp(-38.*abs(r-.69-.71*fract(age*.83)))*.2;
 float fade=1.-smoothstep(1.32,1.68,r);
 vec3 light=vec3(.35,.095,.97)*(glow*.77+dust*2.27+disk+wave)
           +vec3(.58,.58,1.3)*(ring*(.29+curl)+ray*.74+disk*.67)
           +vec3(1.5,1.21,2.)*(exp(-lens*117.)+dust*disk)*.94;
 light*=side*(.75+burst*.88)*smoothstep(.38,.724,r);
 light+=vec3(.57,.41,.99)*arc*(.48+curl);
 light+=vec3(.38,.62,1.1)*burst*burst*exp(-r*r*14.)*.26;
 float alpha=max(horizon,clamp((glow+disk+ray+dust*3.+wave)*2.2,0.,1.))*fade;
 gl_FragColor=vec4(vec3(.0009,.0007,.003)+light*fade,alpha);
}`;

const smooth=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
export function makeSignals(u){
 const group=new Group();
 const uniforms={t:u.t,noiseMap:u.noiseMap,age:{value:0},burst:{value:0},fixedAxis:{value:0},beamLength:{value:8200}};
 function build(geometry,fragmentShader,additive){
  const mat=new ShaderMaterial({uniforms,vertexShader,fragmentShader,transparent:true,depthWrite:false,side:DoubleSide});
  mat.forceSinglePass=true;
  if(additive)mat.blending=AdditiveBlending;
  const mesh=new Mesh(geometry,mat);mesh.renderOrder=1.35;
  group.add(mesh);return mesh
 }
 const zone=build(new CylinderGeometry(1,1,1,64,1,true),warning,true);
 const portal=build(new PlaneGeometry(2,2),rift,false);
 group.sync=g=>{
  const b=g.ray,gate=g.fleet.rift;
  zone.visible=b.until>0&&g.alive;
  portal.visible=gate.open;
  group.visible=(zone.visible||portal.visible)&&!g.solved&&!g.failed;
  if(zone.visible){
   zone.position.copy(b.source).addScaledVector(b.direction,b.reach*.5);
   zone.quaternion.setFromUnitVectors(up,b.direction);
   zone.scale.set(b.dangerRadius,b.reach,b.dangerRadius);
   uniforms.beamLength.value=b.reach;
   uniforms.fixedAxis.value=b.locked?1:0
  }
  if(portal.visible){
   const age=g.t-gate.born;
   portal.position.copy(gate.p);portal.quaternion.copy(gate.rot);
   portal.scale.setScalar(gate.size*1.72*smooth(age/.88)*smooth((3.31-age)/.92));
   uniforms.age.value=age;
   uniforms.burst.value=Math.exp(-Math.max(0,g.t-gate.flash)*5.8)+.65*Math.exp(-Math.abs(age-.81)*7.)
  }
 };
 return group
}
