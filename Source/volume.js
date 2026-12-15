import * as T from 'three';
import {random} from './ships.js';
// Three interleaved, periodic value-noise bands. The volume is generated
// once per load, not once per effect or once per frame.
export function gasMap(){
 const n=64, arr=new Uint8Array(n**3*4),rng=random(338143);
 for(let band=0;band<3;band++){
  let w=[6,14,31][band],p=Float32Array.from({length:w**3},rng);
  let start=0;
  for(let z=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   let fx=x*w/n,fy=y*w/n,fz=z*w/n,i=fx|0,j=fy|0,k=fz|0;
   fx-=i;fy-=j;fz-=k;
   fx*=fx*(3-2*fx);fy*=fy*(3-2*fy);fz*=fz*(3-2*fz);
   let mix=0;
   for(let s=0;s<8;s++){
    let a=s&1,b=(s>>1)&1,c=s>>2;
    mix+=p[(i+a)%w+w*((j+b)%w+w*((k+c)%w))]*(a?fx:1-fx)*(b?fy:1-fy)*(c?fz:1-fz)
   }
   arr[start+band]=Math.round(mix*255);arr[start+3]=255;start+=4;
  }
 }
 let tex=new T.Data3DTexture(arr,n,n,n);
 tex.format=T.RGBAFormat;tex.minFilter=tex.magFilter=T.LinearFilter;
 tex.wrapS=tex.wrapT=tex.wrapR=T.RepeatWrapping;tex.needsUpdate=true;
 return tex
}
export const volumeVS=`
attribute vec3 startP,energy;
attribute vec4 param;
varying vec3 ray,center;
varying vec4 k;
varying float amp;
void main(){
 k=param; center=startP-cameraPosition; amp=energy.x;
 vec3 eye=(viewMatrix*vec4(startP,1.)).xyz;
 vec3 plane=eye+vec3(position.xy*k.x*2.38,0.);
 ray=transpose(mat3(viewMatrix))*plane;
 gl_Position=projectionMatrix*vec4(plane,1.);
}`;
export const volumeFS=`
precision highp sampler3D;
uniform sampler3D vapor;
uniform vec3 sun;
uniform mat4 projectionMatrix;
uniform float quality;
varying vec3 ray,center;
varying vec4 k;
varying float amp;
float density(vec3 p){
 vec3 x=texture(vapor,p).rgb;
 vec3 y=texture(vapor,p.zxy*2.34+.14*x).rgb;
 return dot(x,vec3(.412,.178,.12))+dot(y,vec3(.158,.083,.049));
}
void main(){
 vec3 dir=normalize(ray);
 float along=dot(dir,center);
 vec3 side=(along*dir-center)/k.x;
 float h=1.-dot(side,side);
 if(h<=0.||along<0.)discard;
 float alpha=0.,start=-sqrt(h),age=k.z;
 float count=quality>1.5?19.:12.;
 float stepLen=-2.*start/count;
 float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 float depth=along;
 vec3 light=vec3(0.);
 float shift=k.w*17.;
 vec3 shift3=vec3(shift,shift*.573,shift*2.73);
 for(int i=0;i<19;i++){
   if(float(i)>=count||alpha>.989)break;
   float s=start+(float(i)+noise)*stepLen;
   vec3 p=side+dir*s;
   vec3 q=p*(.76-.14*age)+shift3+vec3(.16,-.24,.07)*age;
   float dist=length(p);
   float d=density(q);
   float f=(.664-dist)+(d-.51)*1.63;
   float mass=smoothstep(-.069,.172,f)*(1.-smoothstep(.71,1.,age));
   if(mass<.004)continue;
   float temp=clamp(.806-.914*age-.649*dist+1.93*(d-.512)+.316*f,0.,1.);
   float front=max(.0,d-density(q+sun*.048));
   vec3 coal=vec3(.004,.006,.011)+vec3(.112,.124,.158)*(.09+front*4.)*(.34+d);
   vec3 flame=mix(vec3(.69,.045,.003),vec3(4.6,.762,.047),smoothstep(.28,.784,temp));
   flame=mix(flame,vec3(7.7,4.24,1.63),smoothstep(.785,1.,temp));
   vec3 lit=coal+flame*temp*temp*amp;
   float amount=(1.-exp(-mass*stepLen*10.6))*(1.-alpha);
   if(alpha<.12)depth=along+s*k.x;
   light+=amount*lit;
   alpha+=amount;
 }
 if(alpha<.006)discard;
 vec4 pos=projectionMatrix*vec4(mat3(viewMatrix)*(dir*depth),1.);
 gl_FragDepth=.5+.5*pos.z/pos.w;
 gl_FragColor=vec4(light/max(alpha,.001),alpha);
}`;
