import {grade} from './grade.js';
// Radiance in this pipeline is linear, up to the final film transform.
export const quad=`varying vec2 screen;void main(){screen=uv;gl_Position=vec4(position.xy,0.,1.);}`;
export const uniforms=`
varying vec2 screen;
uniform float t,timeFlight,ratio,tanFov,drive,gate,fold,back,opening,heat,kick,pulse,fade,bars,quality;
uniform vec3 sun,planet,flare;
uniform mat3 cam;
uniform sampler2D noiseMap;
const float PI=3.141592654;
float sat(float v){return clamp(v,0.,1.);}
float noise(vec2 v){return texture2D(noiseMap,v).r;}
float haze(vec2 v){return texture2D(noiseMap,v).g;}
float hsh(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
`;
export const skyFrag=uniforms+`
uniform sampler2D day,night,clouds,stars,moon;
vec2 sphere(vec3 n){
 return vec2(atan(n.x,n.z)*.159154943+.5,asin(clamp(n.y,-1.,1.))*.318309886+.5);
}
vec3 galaxy(vec3 rd){
 vec3 d=rd;d.xy=mat2(.877,-.481,.481,.877)*d.xy;
 vec2 uv=sphere(d.zxy);uv.x+=.16;
 vec3 field=texture2D(stars,uv).rgb;
 float lamp=pow(max(dot(rd,sun),0.),35.);
 float veil=pow(1.-abs(d.y)*.91,5.);
 vec2 n=rd.xy/(1.45+abs(rd.z))*.88+rd.z*.18;
 float dust=haze(n*1.31)*.72+haze(n*.6)*.47;
 float neb=pow(sat(dust-.185),3.)*veil;
 vec3 color=vec3(.00044,.00097,.0017)+field*field*.92+field*vec3(.017,.028,.062)+neb*mix(vec3(.038,.062,.137),vec3(.17,.06,.026),smoothstep(.35,.76,haze(n*2.1)));
 color+=vec3(.006,.009,.012)*pow(1.-abs(rd.y),6.)*dust;
 // Seed little subpixel stars on two angular lattices.
 vec2 f=rd.xy/(1.04+abs(rd.z)) - rd.zz*.22;
 for(int i=0;i<2;i++){
  vec2 g=f*(i==0?380.:183.);
  vec2 id=floor(g);float a=hsh(id);
  vec2 rel=fract(g)-.15-.7*vec2(hsh(id+7.),hsh(id-4.));
  float sz=i==0?.125:.063;
  color+=vec3(.79,.89,1.)*exp(-dot(rel,rel)/(sz*sz))*pow(a,142.)*(i==0?.097:.51);
 }
 vec3 md=normalize(vec3(.141,.333,-1.));vec3 diff=rd-md;
 float m=dot(diff,diff);
 if(m<.00137){
   vec3 v=normalize(diff-md*sqrt(.00137-m));
   color=vec3(.005,.008,.012)+vec3(.55,.6,.69)*texture2D(moon,sphere(v)).r*pow(max(dot(v,sun),0.),.9);
 }
 return color+lamp*vec3(.037,.021,.011);
}
// Low-orbit view. Separate sunward thickness samples for the cloud deck,
// displaced shadow on the surface and a broken reflection on open water.
float cover(vec2 uv){
 float coarse=texture2D(clouds,uv).r;
 float layer=texture2D(clouds,uv*vec2(3.11,4.71)+.19).r;
 float detail=texture2D(clouds,uv*vec2(10.1,13.1)+vec2(.54,.166)).r;
 float billow=haze(uv*47.3)*.68+haze(uv*126.76)*.38;
 float fine=texture2D(clouds,uv*vec2(14.8,21.3)+vec2(.081,.27)).r;
 float e=coarse*.71+layer*.51+detail*.43+fine*.46-.326;
 return sat(e+(.51-billow)*.76*smoothstep(-.095,.28,e));
}
// Ray–sphere intersection of the distant eclipsed world at the departure site.
vec3 nightSide(vec3 r,vec3 sky){
 vec3 cen=normalize(vec3(-1.,.089,-.364));
 float b=dot(cen,r),delta=b*b-.843;
 if(b<.69)return sky;
 vec3 L=normalize(vec3(.73,-.011,.24));
 vec3 limb=normalize(b*r-cen);
 float l=smoothstep(-.63,.56,dot(limb,L));
 vec3 light=mix(vec3(.026,.083,.248),vec3(.77,.571,.406),l);
 vec3 scatter=light*(2.11*exp(-abs(delta)*762.)+.174*exp(-abs(delta)*87.)+.033*exp(-abs(delta)*16.));
 if(delta<0.)return sky+scatter;
 vec3 n=normalize(r*(b-sqrt(delta))-cen);
 vec2 map=sphere(n);
 float flow=haze(map*11.);
 float bands=texture2D(moon,map+flow*.025).r;
 float gas=haze(map*vec2(3.11,26.7)+flow*.029);
 vec3 body=vec3(.0011,.0019,.0043)+vec3(.048,.075,.111)*(.22+gas)*bands*pow(max(.0,dot(n,L)),1.14);
 return body+scatter;
}
vec3 terra(vec3 rd,vec3 sky){
 vec3 ctr=normalize(planet)*1.095;
 float b=dot(rd,ctr),q=b*b-.199025;
 if(b<0.)return sky;
 vec3 key=normalize(vec3(-.931,.22,-.46));
 vec3 limbN=normalize(max(b,0.)*rd-ctr);
 float daylight=dot(limbN,key);
 float fres=exp(-abs(q)*77.);
 vec3 rim=mix(vec3(.018,.103,.34),vec3(.114,.447,1.04),smoothstep(-.19,.24,daylight));
 rim+=vec3(1.51,1.03,.69)*pow(max(0.,dot(rd,sun)),21.);
 vec3 atmo=rim*(.23*fres+.044*exp(-abs(q)*14.)+.84*exp(-abs(q)*492.));
 if(q<0.)return sky+atmo;
 vec3 n=normalize(rd*(b-sqrt(q))-ctr);
 vec3 p=n;p.yz=mat2(.324,.946,-.946,.324)*p.yz;
 vec2 geo=sphere(p);
 vec2 uv=(geo-vec2(.523,.54))*vec2(2.53,2.17)+vec2(.558+t*.000006,.726);
 uv.y=clamp(uv.y,.002,.998);
 vec2 cuv=(geo-vec2(.523,.54))*vec2(2.196,1.721)+vec2(.281+t*.000012,.675);
 float mu=dot(n,key),ndv=clamp(-dot(n,rd),.001,1.);
 float df=smoothstep(-.087,.149,mu);
 float elev=smoothstep(-.03,.49,mu);
 float rimlight=pow(sat(1.-ndv),3.16);
 float cl=cover(cuv),sunward=cover(cuv-vec2(.00064,-.000136));
 float shadow=cover(cuv-vec2(.00287,-.00079));
 float upper=texture2D(clouds,cuv*.64+vec2(.384,-.139)).r;
 vec3 base=texture2D(day,uv).rgb;
 float water=smoothstep(.006,.108,base.b-base.r);
 vec3 land=mix(base*base*vec3(.36,.48,.74),vec3(.003,.029,.094),water*.94);
 land*=vec3(.48,.74,1.)*(.48+1.05*elev);
 float waterRough=haze(geo*63.)*.71+haze(geo*217.)*.45;
 vec3 lobe=normalize(vec3(-.542,.542,-.674));
 float g=sat(dot(reflect(rd,n),lobe));
 float spec=pow(g,136.)*(.87+.43*waterRough)+pow(g,590.)*(1.8+waterRough*1.53);
 land+=vec3(1.23,1.07,.827)*spec*(.017+.983*water);
 land*=.99-.917*shadow;
 float facing=sat((cl-sunward)*1.27+.43);
 float outcrop=cl+1.3*(cl-sunward);
 vec3 direct=mix(vec3(.153,.16,.211),vec3(1.48,1.313,1.04),facing);
 vec3 lit=vec3(.045,.093,.177)+direct*(.24+elev*2.2+cl*.34)*sat(.65+outcrop);
 vec3 surf=mix(land,lit,smoothstep(.033,.817,cl));
 surf=mix(surf,vec3(.64,.72,.87),upper*upper*.39);
 vec3 lights=texture2D(night,uv).rgb;
 float lum=dot(lights,vec3(.68,.38,.16));
 float points=textureLod(noiseMap,geo*166.7,.12).r;
 lum*=.18+1.41*smoothstep(.54,.889,points);
 lum*=.69+1.17*haze(geo*196.);
 vec3 cityGlow=vec3(1.,.48,.165)*(lum*lum*3.61+lum*.157)*(1.-cl*.92);
 vec3 noct=vec3(.0024,.0043,.0086)+cityGlow+vec3(.116,.168,.252)*cl*cl*(.26+.99*facing);
 vec3 col=mix(noct,surf,df);
 col=mix(col,vec3(.123,.34,.67)*(.077+.52*df),sat(rimlight*.829+.019));
 col+=vec3(.001,.007,.014)*df*ndv;
 return mix(sky,col,smoothstep(.0,.001,q))+atmo;
}
void main(){
 vec2 xy=(screen-.5)*2.*vec2(ratio,1.);
 vec3 r=normalize(cam*vec3(xy*tanFov,-1.));
 vec3 c=galaxy(r);
 if(back<.5)c=terra(r,c);
 if(back>.5){
  c=nightSide(r,c);
  if(gate>.001){
   // Map the near sky and the destination onto opposite sides of a curved throat.
   vec2 v=xy-vec2(.018*(1.-gate),.058);
   float a=.147*(1.-fold),cs=cos(a),sn=sin(a);
   vec2 p=mat2(cs,-sn,sn,cs)*v;
   p.x*=1.+.069*(1.-fold);
   float rad=length(p),R=.002+gate*(.555+fold*(.93+2.54*fold));
   float l=rad/R;
   vec2 dir=p/max(.00001,rad);
   vec2 side=vec2(-dir.y,dir.x);
   float rot=(t-14.3)*.146+.073*log(.04+abs(l-1.));
   vec2 az=dir*cos(rot)+side*sin(rot);
   float eddy=haze(az*.61+side*.11*l+vec2(.022*t,.05*l))-.48;
   float strand=haze(.27*dir+vec2(.38*l,.017*t)+.012*eddy);
   float dist=l-1.+eddy*.027;
   float d=abs(dist);
   float foldspace=log(max(.013,d))*.184;
   float density=haze(.156*az+vec2(.61*foldspace-.14*t,.052*eddy));
   float filaments=haze(.47*az+vec2(.048*t,.74*l+.039*eddy));
   float crescent=sat(.45-.48*dir.x+.21*dir.y);
   if(l<1.){
    vec2 thru=v/R*(.56+.734*pow(l,4.)+.27*fold);
    vec3 look=normalize(vec3(thru.x,thru.y+.155*thru.x*(1.-fold)-.07,-1.+.76*pow(l,7.)));
    vec3 farSide=terra(look,galaxy(look));
    c=mix(c,farSide*(.79+.21*gate),smoothstep(.025,.37,gate));
   }else{
    float bend=.92/(.04+l*l);
    vec3 skyRay=normalize(cam*vec3((xy-v*bend)*tanFov,-1.));
    c=mix(c,galaxy(skyRay)*1.8,smoothstep(.0,.44,gate)*exp(-d*2.2));
   }
   // Uneven arcs of forward scattered light and a dim secondary caustic.
   float narrow=exp(-d*149.)+exp(-abs(dist-.037-.012*eddy)*228.)*.27;
   float corona=exp(-d*17.)*(.07+.82*pow(1.36*strand,3.));
   float gas=exp(-d*3.21)*pow(max(.0,density+.48*filaments-.417),3.)*3.1;
   float energy=.31+.55*crescent+1.78*pow(filaments,4.);
   vec3 light=mix(vec3(.17,.43,.86),vec3(.77,.71,.54),.89*pow(crescent,3.));
   c+=gate*energy*(light*(.75*corona+gas+1.47*narrow)+vec3(.98,1.19,1.39)*narrow*narrow);
   c+=vec3(.17,.36,.69)*exp(-4.7*d)*gate*(.034+.12*strand);
   float speed=pow(max(.0,haze(.42*dir+vec2(.013*rad-.085*t,0.))-.39),3.);
   c+=fold*vec3(.17,.37,.65)*smoothstep(.17,1.5,rad)*(.41+4.*speed+.64*filaments);
  }
 }
 float d=distance(r,sun);
 vec3 ray=transpose(cam)*sun;float a=atan(xy.y*tanFov+ray.y/ray.z,xy.x*tanFov+ray.x/ray.z);
 float beam=pow(abs(cos(a*5.)),24.)*.65+pow(abs(sin(a*9.2)),44.)*.23;
 float shine=.00086/(.00038+d*d)+.23*exp(-d*7.)+beam*exp(-d*24.)+.06*exp(-abs(r.y-sun.y)*404.-d*8.);
 c+=vec3(1.,.745,.541)*(shine+42.*(1.-smoothstep(.012,.017,d)))*(back>.5?.22:1.);
 gl_FragColor=vec4(c,1.);
}`;
export const shipVert=`
attribute vec4 paint,scar0,scar1,scar2,scar3,scar4;
varying vec4 pit0,pit1,pit2,pit3,pit4;
varying vec4 mat;
varying vec3 wp,nrm,loc,ln;
varying vec3 info;
uniform mat4 lightVP;
varying vec4 shadowP;
void main(){
 vec4 world=instanceMatrix*vec4(position,1.);
 wp=world.xyz;
 mat=paint;loc=position;ln=normal;
 nrm=normalize(mat3(instanceMatrix)*normal);
 info=instanceColor;
 pit0=scar0;pit1=scar1;pit2=scar2;pit3=scar3;pit4=scar4;
 shadowP=lightVP*world;
 gl_Position=projectionMatrix*viewMatrix*world;
}`;
export const shipFrag=`
varying vec4 mat,shadowP;
varying vec4 pit0,pit1,pit2,pit3,pit4;
float crater(vec4 p,vec3 locForPit){return p.w>0.?length(locForPit-p.xyz)/p.w:99.;}
varying vec3 wp,nrm,loc,ln,info;
uniform vec3 sun,flashAt,planet;
uniform vec4 ripples[5];
uniform vec3 beamStart,beamAxis;
uniform float shieldLoss,collapse,beam,beamPower,beamRadius,jetSide;
uniform float flashPower,t,shine,drive,shadow,back,gate,fold;
uniform sampler2D panels,shadowTex,noiseMap;
float sat(float v){return clamp(v,0.,1.);}
float getShadow(vec3 p,float angle){
 if(shadow<.5||max(max(abs(p.x),abs(p.y)),abs(p.z))>.993)return 1.;
 vec2 s=p.xy*.5+.5;
 float z=p.z*.5+.5-min(.00041,.000072/max(.153,angle));
 vec2 d=vec2(.00034,.00013);
 vec2 e=vec2(-d.y,d.x);
 return .091+.22725*(step(z,texture2D(shadowTex,s+d).r)+step(z,texture2D(shadowTex,s-d).r)+step(z,texture2D(shadowTex,s+e).r)+step(z,texture2D(shadowTex,s-e).r));
}
vec2 gridUV(vec3 P,vec3 N){
 vec3 a=abs(N);return a.y>a.z&&a.y>a.x?P.xz:a.z>a.x?P.xy:P.zy;
}
// Energy is shaded on the very same fragments as the plating. A hit
// never creates an enclosing sphere, even through the gaps of the ring.
float cells(vec2 p){
 const vec2 h=vec2(1.,1.7320508);
 vec2 a=mod(p,h)-h*.5,b=mod(p+h*.5,h)-h*.5;
 vec2 q=abs(dot(a,a)<dot(b,b)?a:b);
 float d=max(q.x,dot(q,vec2(.5,.8660254)));
 return smoothstep(.437-max(.006,fwidth(d))*.37,.493,d);
}
vec3 arcShield(vec3 pos,float wear,float age,float d,float cell,float surface){
 float gate=1.-smoothstep(.08,1.07,age);
 float band=.042+age*(1.49-.42*age);
 float front=abs(d-band);
 float crest=(1.-smoothstep(.008,.026+age*.022,front))*gate;
 float pressure=(1.-smoothstep(band,band+.28,d))*gate*exp(-1.38*d);
 float point=exp(-d*11.-age*7.6);
 vec3 tint=mix(vec3(.085,.58,1.54),vec3(1.37,.34,.11),smoothstep(.74,1.,wear));
 return (tint*(pressure*(.127+.66*cell+surface*.12)+crest*.49)+vec3(.53,.88,1.38)*(point*.84+crest*.29));
}
void main(){
 float tear=loc.x;
 if(info.z<-.5){
   float f=fract(abs(info.z))*2.19;
   tear=dot(loc,normalize(vec3(1.,.45-f,f*1.42-.72)))+.47*sin(loc.y*5.+loc.z*3.)+.15*sin(loc.z*14.);
   if(tear*(info.z< -1.5?1.:-1.)<0.)discard;
 }
 vec3 v=cameraPosition-wp;float dist=length(v);v/=dist;
 vec3 norm=normalize(nrm);if(dot(norm,v)<0.)norm=-norm;
 vec2 uv=gridUV(loc,ln)*info.x;
 vec4 tex=texture2D(panels,uv);
 vec4 micro=texture2D(panels,uv.yx*3.75);
 vec3 scratch=texture2D(noiseMap,uv*4.).rgb;
 float grain=tex.r*.72+micro.r*.32+(scratch.r-.5)*.056;
 float grime=texture2D(noiseMap,uv*vec2(2.,.62)).g;
 float coat=texture2D(noiseMap,uv*.72).g;
 grain=clamp(grain+(grime-.48)*.168+(coat-.49)*.07,0.,1.14);
 float mask=tex.a;
 float ao=mix(.036,1.49,grain)*(.42+.58*smoothstep(.08,.47,tex.r));
 vec3 w=mat.rgb;
 if(info.z>.5&&mat.a<.5&&mat.r>.59&&mat.g>.58){
   vec2 plates=vec2(abs(loc.x),loc.z);
   float course=plates.x*.63-plates.y*.17;
   float stripe=smoothstep(.21,.23,abs(course-4.26));
   float inlay=smoothstep(.022,.04,abs(course-3.969));
   w*=.853*mix(vec3(.119,.138,.153),vec3(.904,.947,.99),stripe);
   w=mix(vec3(.52,.315,.101),w,inlay);
   float metal=texture2D(panels,uv*1.49).r;
   w*=.39+.87*metal;
   float line=abs(fract(plates.y*3. + plates.x*.25)-.5);
   float guide=abs(fract((plates.x-plates.y*.54)*.95)-.5);
   if(plates.x>3.&&loc.y<1.2){
     float width=smoothstep(.019,.027,guide);
     w*=mix(vec3(.37,.329,.282),vec3(.943,.954,.962),width);
     w*=1.-.641*(1.-smoothstep(.012,.039,line))*(1.-smoothstep(.025,.072,guide));
   }
   float deck=abs(fract(plates.y*.66+plates.x*.09)-.5);
   float rivet=abs(fract(plates.x*6.)-.5);
   w*=1.-.48*(1.-smoothstep(.001,.008,deck));
   w*=1.-.64*step(rivet,.06)*(1.-smoothstep(.002,.007,abs(deck-.022)));
   float soot=smoothstep(.54,.94,coat*.72+grime*.38);
   w*=mix(vec3(1.),vec3(.42,.39,.32),soot);
   if(loc.y>1.52&&plates.x>2.6){
     float edge=plates.y-loc.y*1.54;
     w*=mix(vec3(.42,.302,.136),vec3(.9,.904,.87),smoothstep(.031,.047,abs(edge+.571)));
   }
 }
 // Recessed rib plating and aspect-dependent anisotropy for large hulls.
 float vessel=step(.01,info.x)*step(-.49,info.z)*(1.-step(.5,info.z));
 float inlay=0.,joint=0.,fillet=0.;
 if(vessel>.5&&mat.a<.5){
   vec2 raw=gridUV(loc,ln);
   vec2 plates=raw*mix(vec2(1.98,4.43),vec2(1.17,3.61),info.y);
   plates.y+=info.y*(.42*plates.x+.097*abs(plates.x*1.3));
   plates.x+=floor(plates.y)*.381;
   float wdt=max(.008,length(fwidth(plates))*.49);
   vec2 edges=.5-abs(fract(plates)-.5);
   float d=min(edges.x,edges.y);
   joint=1.-smoothstep(.004,.014+wdt,d);
   fillet=1.-smoothstep(.003,.008+wdt,abs(d-.022));
   float id=fract(sin(dot(floor(plates),vec2(167.71,31.73)))*1361.893);
   float visibility=1.-smoothstep(.025,.43,wdt);
   float leak=smoothstep(.34,.74,grime*.72+scratch.g*.39);
   w*=mix(1.,.53+.746*id+.179*leak,visibility);
   ao*=1.-joint*.86*visibility;
   w+=fillet*visibility*(.045+.153*leak);
   inlay=step(.72,id)*visibility*(1.-smoothstep(.003,.009+wdt,abs(edges.y-.113)))*smoothstep(.13,.18,edges.x);
   inlay*=step(.081,fract(plates.x*14.));
   joint*=visibility;fillet*=visibility;
 }
 float windows=tex.g,painted=mat.a;
 vec3 emission=vec3(0.);
 if(painted>1.5&&painted<2.5){
  ao=0.;emission=w*(info.z>.5?.48+min(1.1,drive*.25):.61);
  if(info.y>.5)emission*=.51;
  if(info.z>.5&&w.b>2.){
    float turbulence=texture2D(noiseMap,loc.xy*1.13+t*.013).g;
    emission*=w.r>1.?.31:.141;
    emission*=.3+.94*turbulence;
  }
 }else if(painted>.5&&painted<1.5){
  vec2 s=gridUV(loc,ln)*vec2(2.77,3.19);
  s.x+=mod(floor(s.y),2.)*.5;
  vec2 d=abs(fract(s)-.5);
  float gap=smoothstep(.459,.499,max(d.x,d.y));
  w=mix(vec3(.45,.053,.012)*(.83+.4*grain),vec3(.052,.046,.045),gap);
  emission=w*.078;windows=0.;
 }else if(painted>2.5){ao=.4;windows=0.;}
 vec3 tint=info.y>.5?vec3(.58,.18,1.51):vec3(1.5,.652,.202);
 emission+=tint*(windows*.61+micro.g*.064)*float(painted<.5);
 vec3 N=norm;
 float rough=.244+tex.b*.263+.061*micro.b-.056*(coat-.5);
 float wide=length(fwidth(uv));
 if(wide<.0048){
   vec2 stepU=vec2(.00049,0.);
   vec2 bevel=vec2(texture2D(panels,uv+stepU).r-texture2D(panels,uv-stepU).r,texture2D(panels,uv+stepU.yx).r-texture2D(panels,uv-stepU.yx).r);
   vec3 dp1=dFdx(wp),dp2=dFdy(wp);
   vec3 tangent=normalize(dp1*dFdy(uv).y-dp2*dFdx(uv).y+vec3(.0000001));
   vec3 binorm=normalize(dp2*dFdx(uv).x-dp1*dFdy(uv).x+vec3(.0000001));
   vec2 detail=texture2D(noiseMap,uv*7.9).rb-.5;
   vec2 bump=.327*bevel+.017*detail+.021*(micro.rb-.5);
   N=normalize(N+tangent*bump.x+binorm*bump.y);
   rough=mix(rough,.197+.267*tex.b+.17*grime, .51);
 }
 rough=clamp(rough+.114*joint-.136*fillet+.064*(grime-.5),.171,.719);
 float nl=max(0.,dot(N,sun)),nv=max(.001,dot(N,v));
 float sh=getShadow(shadowP.xyz,max(0.,dot(norm,sun)));
 vec3 R=reflect(-v,N);
 float rim=pow(1.-min(1.,nv),4.);
 vec3 halfV=normalize(sun+v);
 float nh=sat(dot(halfV,N));
 float r2=pow(rough,4.);
 float k=pow(1.+rough,2.)*.125;
 float lobe=nh*nh*(r2-1.)+1.;
 float spec=r2/(12.56637*lobe*lobe*(nv*(1.-k)+k)*(nl*(1.-k)+k));
 spec=min(spec,info.z>.5?6.1:1.85);
 vec3 ambient=mix(vec3(.005,.008,.012),vec3(.011,.019,.033),N.y*.5+.5);
 ambient+=vec3(.043,.066,.101)*max(0.,dot(N,planet))*(1.-back*.86);
 vec3 fresnel=mix(vec3(.046)+w*.46,vec3(.79),pow(1.-sat(dot(halfV,v)),5.));
 vec3 keyColor=mix(vec3(2.56,2.49,2.34),vec3(2.44,2.24,2.01),back);
 // Cool terrestrial bounce rolls off quickly above the planet's limb.
 float limb=dot(R,normalize(planet));
 float sea=smoothstep(.33-rough*.51,.38+rough*.44,limb);
 vec3 reflected=mix(vec3(.007,.012,.023),vec3(.099,.164,.261),sea);
 reflected+=vec3(.125,.221,.31)*exp(-abs(limb-.38)*(3.6+4.*(1.-rough)));
 float edge=pow(max(0.,dot(N,normalize(vec3(.84,.27,-.54)))),5.);
 vec3 c=ao*(w*ambient+keyColor*nl*sh*(w*.78+spec*fresnel*1.34));
 c+=ao*(reflected*(.082+rim*.86+grain*.123)+vec3(.146,.202,.282)*edge*(.18+rim*.34));
 float gloss=pow(sat(dot(R,sun)),5.7);
 c+=ao*fresnel*reflected*(.43+rim*.65)*(1.32-rough);
 c+=ao*sh*gloss*keyColor*(.034+.486*rim)*(.48+fresnel);
 c+=vec3(.029,.052,.091)*rim*min(1.,ao);
 c+=fresnel*ao*pow(max(0.,dot(R,normalize(vec3(-.62,.14,-.822)))),19.)*vec3(.34,.42,.56)*sh;
 if(info.y>.5){
   c*=vec3(.64,.61,.793);
   if(info.z<-.05&&info.z>-.49&&mat.a<.5){
     vec2 plate=gridUV(loc,ln)*vec2(4.1,13.8);
     plate.x+=.091*floor(plate.y)+.26*plate.y;
     vec2 edgeLine=abs(fract(plate)-.5);
     float aa=max(.016,length(fwidth(plate))*.38);
     float width=max(edgeLine.x,edgeLine.y);
     float seam=1.-smoothstep(.386-aa,.5+aa,width);
     float vein=(1.-smoothstep(.05,.32,aa))*(1.-smoothstep(.007,.062+aa,abs(edgeLine.y-.386)));
     float stripe=step(.71,fract(57.315*sin(dot(floor(plate),vec2(4.74,.92)))))*vein;
     vec3 skyBounce=vec3(.071,.082,.123)*(.096+max(0.,N.y))*(.48+seam);
     c+=skyBounce*min(.92,ao)*(.62+.79*coat);
     c+=vec3(.019,.024,.042)*(fillet+.32*seam)*(.42+.58*sh);
     c+=vec3(.24,.137,.58)*stripe*step(.26,grime)*step(.28,edgeLine.x);
     c*=.73+.27*seam;
     c+=vec3(.31,.214,.091)*pow(sat(dot(N,normalize(vec3(-.68,.19,.69)))),9.)*(.11+.57*rim)*ao;
   }
   c+=ao*rim*vec3(.052,.038,.091);
   float fres=pow(1.-nv,2.21);
   c+=ao*fres*(.28+tex.b)*vec3(.046,.065,.136);
   c*=.756+.626*smoothstep(.24,.86,coat);
   float core=pow(1.-clamp(length(loc.xz)*.137,0.,1.),2.);
   c+=ao*core*vec3(.054,.014,.115)*(.36+rim);
 }
 if(info.z>.5){
  c+=ao*(1.-back)*w*(vec3(.127,.154,.19)*max(.0,dot(N,normalize(vec3(.49,.87,-.12))))+vec3(.057,.021,.008)*max(.0,dot(N,normalize(vec3(-1.,.2,-.28)))));
  if(abs(jetSide)>.008){
   float edgeJet=max(0.,-sign(loc.x)*jetSide)*smoothstep(3.,7.,abs(loc.x))*smoothstep(.6,4.2,loc.z);
   c+=vec3(.017,.139,.315)*edgeJet*(.16+rim+max(0.,-N.y));
  }
  float glow=0.;
  for(int i=0;i<3;i++){
    vec3 nozzle=i==0?vec3(1.02,.01,7.82):i==1?vec3(2.78,-.038,7.45):vec3(4.04,-.17,7.03);
    vec3 d=(vec3(abs(loc.x),loc.y,loc.z)-nozzle)/(i==0?.936:i==1?.677:.486);
    float ring=abs(length(d.xy)-.6);
    glow+=exp(-abs(d.z+.42)*2.-ring*5.7);
    if(abs(d.z+.56)<.56 && length(d.xy)<.915){
      float rad=length(d.xy),a=atan(d.y,d.x);
      float tooth=.5+.5*cos(40.*a+.35);
      float heat=texture2D(noiseMap,d.xy*.48+t*.026).g;
      float arcs=.31+.69*pow(abs(sin(a*9.+t*.52+rad*7.)),2.);
      float wall=exp(-abs(rad-.646)*6.25);
      c+=ao*wall*(.41+.67*tooth)*vec3(.011,.047,.097)*(.54+heat);
      if(painted>1.5&&painted<2.5){
        float hot=exp(-rad*rad*(37.+8.*heat));
        float streak=exp(-abs(rad-.453)*78.)+exp(-abs(rad-.247)*82.);
        vec3 liner=vec3(.046,.244,.52)*(.33+.14*tooth+.38*arcs+heat)*(.42+drive);
        emission=(liner+vec3(.23,.76,1.36)*streak*(.34+arcs)+vec3(1.52,2.3,3.4)*hot)*(.64+drive+heat*.44);
      }
    }
  }
  c+=vec3(.008,.037,.081)*glow*(.42+.49*drive)*ao;
 }
 emission+=inlay*mix(vec3(.968,.416,.117),vec3(.416,.148,.931)*(.72+.28*sin(t*1.41+loc.z)),info.y);
 vec3 blast=flashAt-wp;float intensity=flashPower/(.56+dot(blast,blast)*.015);
 c+=vec3(1.36,.344,.083)*intensity*(.021+.85*max(0.,dot(normalize(blast),N)))*ao*(info.z>.5?.52:1.);
 if(info.z<-.5)emission+=vec3(4.4,1.05,.17)*exp(-abs(tear)*3.6);
 if(pit0.w>0.){
   float distTo=min(min(crater(pit0,loc),crater(pit1,loc)),min(crater(pit2,loc),min(crater(pit3,loc),crater(pit4,loc))));
   float grit=texture2D(noiseMap,loc.xz*.6+loc.yy*.19).g;
   float pit=distTo+.32*grit+.089*sin(loc.y*84.+loc.x*37.);
   if(pit<.38)discard;
   float edge=smoothstep(.55,1.48,pit);
   c*=.049+.951*edge;emission*=edge;
   emission+=vec3(5.2,.86,.11)*exp(-abs(pit-.53)*9.4)*(.29+.79*grit)*(.81+.18*sin(t*9.+loc.z*18.));
 }
 c+=emission;
 if(beamPower>.001){
   vec3 delta=beamStart-wp;
   vec3 toward=delta+beamAxis*max(0.,dot(-delta,beamAxis));
   float bounce=beam*exp(-length(toward)/max(1.,beamRadius*3.1));
   float lum=beamPower*beamPower*exp(-length(delta)*.00193);
   float lit=sat(dot(N,normalize(toward+vec3(.001))));
   c+=ao*vec3(.47,.142,.98)*((.09+sat(dot(N,normalize(delta))))*.23*lum+(.058+lit*.56+rim*.48)*bounce);
   c+=vec3(.77,.55,1.)*pow(sat(dot(R,normalize(toward+vec3(.001)))),10.)*bounce;
 }
 if(info.z>.5&&back>.5){
   // The opening gate sweeps the metal hull with a wide moving reflection.
   float front=pow(sat(dot(R,normalize(vec3(-.34+.5*fold,.23,-1.)))),3.);
   float sweep=exp(-abs(loc.z+12.-gate*19.)*.43);
   c+=vec3(.184,.407,.74)*gate*ao*(.03+.37*front+.23*rim+.48*sweep)*(.2+rim+fold);
   c*=shine;
 }
 float fog=1.-exp(-max(.0,dist-39.)*.000272);
 c=mix(c,vec3(.012,.019,.035),fog*.61);
 if(info.z<-.05&&info.z>-.49){
  float net=cells(gridUV(wp,normalize(nrm))*.182);
  if(collapse<0.){
   for(int i=0;i<5;i++){
    float age=t-ripples[i].w;
    if(age>=0.&&age<1.07){
     float d=distance(wp,ripples[i].xyz)*.0033;
     if(d<1.7)c=max(c,c*.71+.74*arcShield(wp,shieldLoss,age,d,net,rim));
    }
   }
  }else if(collapse<.87){
    float front=abs(length(wp-beamStart)*.00052-collapse*1.64);
    c+=vec3(.316,.63,1.)*exp(-front*19.)*(.49+net)*(1.-smoothstep(.4,.87,collapse));
  }
 }
 if(pit0.w<0.){
  float age=t+pit0.w+1.;
  if(age>=0.&&age<1.07){
   float cell=cells(gridUV(loc,ln)*1.27);
   c+=arcShield(loc,.17,age,length(loc-pit0.xyz)*.11,cell,rim)*(info.z>.5?.69:1.);
  }
 }
 gl_FragColor=vec4(c,1.);
}`;

export const fxVert=`
attribute vec3 startP,endP,energy;
attribute vec4 param;
varying vec4 k;
varying vec3 tint;
varying vec2 vUv;
void main(){
 vUv=uv; k=param;tint=energy;
 vec4 a=viewMatrix*vec4(startP,1.);
 if(k.y<.5){
   vec4 b=viewMatrix*vec4(endP,1.);
   vec2 diff=b.xy*max(.01,-a.z)-a.xy*max(.01,-b.z);
   vec2 side=normalize(vec2(-diff.y,diff.x)+vec2(.00001));
   a=mix(a,b,uv.x);a.xy+=side*position.y*k.x;
 }else a.xy+=position.xy*k.x;
 gl_Position=projectionMatrix*a;
}`;
export const fxFrag=`
uniform sampler2D noiseMap;
uniform float t;
varying vec4 k;
varying vec2 vUv;
varying vec3 tint;
float h(vec2 p){return texture2D(noiseMap,p).g;}
void main(){
 vec2 p=vUv*2.-1.;float a=k.z,r=length(p),f;
 vec3 c=tint;
 if(k.y<.5){
  float y=abs(p.y);
  f=(exp(-y*y*120.)+.41*exp(-y*4.)-.0056)*(1.-smoothstep(.83,1.,abs(p.x)));
  if(k.w>.5)f*=smoothstep(-1.,.62,p.x);
 }else if(k.y<1.5){
  f=(.16/(.061+18.*r*r)+.13*exp(-5.*r))*max(0.,1.-r*r);
 }else if(k.y<2.5){
  // Evolving plasma front. Map turbulence onto a moving sphere.
  if(r>1.)discard;
  vec2 q=p*(.63+.37*r)/(a*.56+.65)+vec2(k.w,.03*t);
  q+=vec2(h(q*.31+k.w),h(q*.32-k.w))*.134;
  float d=.51*h(q*.66)+.24*h(q*1.26)+.16*h(q*3.28)+.09*h(q*7.73);
  float ball=smoothstep(.0,.24,1.-r)*max(0.,.47-r*.73+.98*d);
  float fr=max(.0,ball+(.38-a)*.72+(d-.51)*2.73);
  c*=mix(vec3(.46,.024,.005),vec3(1.81,.41,.043),smoothstep(.19,.72,fr));
  c=mix(c,vec3(2.35,1.37,.61)*tint,smoothstep(.73,1.3,fr));
  f=(fr*fr*2.8+.43*ball)*(1.-smoothstep(.26,1.,a))*smoothstep(0.,.22,1.-r);
 }else if(k.y<3.5){
  f=exp(-abs(r-.76)*85.)*max(0.,1.-a)*(.48+.7*h(vec2(sin(atan(p.y,p.x))*4.,a)));
 }else if(k.y<4.5){
  f=exp(-abs(p.y)*77.)*pow(max(0.,1.-abs(p.x)),2.);
 }else if(k.y>5.5){
  if(r>.999)discard;
  vec2 v=p*mat2(cos(a),-sin(a),sin(a),cos(a));
  float swirl=h(v*1.12+a*.32)+.31*h(v*3.75-a*.4);
  float ang=atan(v.y,v.x)+1.7*r+swirl*.67;
  vec2 uv=vec2(cos(ang),sin(ang))*r;
  float g=.37*h(uv*2.14+vec2(a*.17,0.))+.29*h(uv*3.51)+.21*h(uv*6.94)+.13*h(uv*13.83);
  g=smoothstep(.17,.91,g);
  float w=r+g*.15+swirl*.062;
  float rim=exp(-abs(w-.62)*23.)+.31*exp(-abs(w-.774)*87.);
  c=mix(tint,vec3(.93,.68,1.23),smoothstep(.57,.98,g));
  f=(rim*.34+(.37+.48*r)*smoothstep(.156,.48,r)*(1.-smoothstep(.47,.87,r)))*pow(g,3.)*2.69;
  f+=exp(-abs(r-.47)*79.)*g*.28;
 }else{
  vec2 st=p*(1.38-.64*a)+vec2(a*.11,k.w);float b=h(st)*.72+.28*h(st*3.);
  float m=pow(max(.0,1.-r),.79)*smoothstep(.29,.61,b);
  c=mix(vec3(.006,.008,.011),vec3(.12,.032,.009),b*max(0.,1.-a*2.));gl_FragColor=vec4(c,m*(1.-a*a));return;
 }
 gl_FragColor=vec4(c*f,1.);
}`;
export const pre=`varying vec2 screen;uniform sampler2D tex;uniform float first;uniform vec2 px;
void main(){
 vec3 c=texture2D(tex,screen+px*vec2(.5,.5)).rgb+texture2D(tex,screen+px*vec2(-.5,.5)).rgb+texture2D(tex,screen+px*vec2(.5,-.5)).rgb+texture2D(tex,screen+px*vec2(-.5,-.5)).rgb;
 c*=.25;
 float m=max(c.r,max(c.g,c.b));
 gl_FragColor=vec4(min(c*mix(1.,smoothstep(.42,1.71,m),first),vec3(6.2)),1.);
}`;
export const post=uniforms+grade+`
uniform sampler2D frame,b1,b2,b3,surfaceZ;
uniform vec2 px;
float contact(vec2 uv){
  float z=texture2D(surfaceZ,uv).r;
  if(z>.99944||quality<.5)return 1.;
  float depth=.12/max(.000001,1.000015-z);
  vec2 delta=vec2(.905,.426);
  float occ=0.;
  for(int i=0;i<12;i++){
   delta=mat2(-.73736,-.67549,.67549,-.73736)*delta;
   float r=1.55+float(i*i)*.117;
   vec2 off=delta*r*px;
   float z1=textureLod(surfaceZ,uv+off,0.).r;
   float z2=textureLod(surfaceZ,uv-off,0.).r;
   vec2 dz=depth-.12/max(vec2(.000001),vec2(1.000015)-vec2(z1,z2));
   vec2 o=smoothstep(vec2(.000022),vec2(.00078),dz/(depth*r))*(1.-smoothstep(vec2(.01),vec2(.031),dz/depth));
   occ+=max(0.,o.x+o.y-.51);
  }
  return clamp(1.-occ*.055,.39,1.);
}
uniform float blast,shift,beam,beamPower,beamRadius,beamLength,ion,airBrake,jetSide;
uniform vec3 beamHead,beamAxis;
// Analytic closest approach of a camera ray to the finite carrier lance.
// Opaque scene depth clips the column at the cockpit, wings and intervening ships.
vec3 column(vec2 uv){
 vec3 ray=cam*normalize(vec3((uv-.5)*vec2(ratio,1.)*(2.*tanFov),-1.));
 float z=texture2D(surfaceZ,uv).r;
 float farT=.12/(1.00000992-z)/max(.01,dot(ray,-cam[2]));
 float axisDot=dot(ray,beamAxis),base=dot(beamHead,beamAxis);
 float v=(dot(ray,beamHead)-axisDot*base)/max(.000002,1.-axisDot*axisDot);
 float tRay=clamp(v,1.5,farT);
 float u=clamp(tRay*axisDot-base,0.,beamLength);
 vec3 near=beamHead+beamAxis*u;
 tRay=clamp(dot(near,ray),1.5,farT);
 float reach=smoothstep(2.,85.,tRay);
 float radius=beamRadius*(.52+.48*beam);
 float r=length(near-ray*tRay)/radius;
 float cameraD=length(beamHead-beamAxis*min(0.,base))/radius;
 float view=mix(.17,1.,smoothstep(.12,1.26,cameraD));
 float soft=1./(1.+r*r*2.24);
 vec3 glow=vec3(.43,.085,1.)*soft*.57;
 if(r<2.3){
  vec3 side=(near-ray*tRay)/radius;
  vec2 flow=vec2(dot(side,vec3(.77,.46,.39))*1.56,u*.00176-t*3.25);
  float n=noise(flow*.76+vec2(0.,noise(flow*1.5)*.18));
  float knot=noise(flow*vec2(4.21,1.73)-vec2(.19*t,t*2.5));
  float dist=r+.18*(n-.5)+.144*(knot-.5);
  float filament=pow(sat(.38+.49*cos(31.*dist+n*8.+sin(u*.06-t*12.))+.22*knot),4.);
  float halo=exp(-2.83*abs(dist-.63));
  glow+=vec3(.61,.16,2.16)*halo*(.32+filament*2.37+.37*n);
  glow+=vec3(2.19,.59,4.33)*(1.-smoothstep(.18,.67,dist));
  glow+=vec3(5.83,4.67,6.35)*(1.-smoothstep(.07,.53,dist));
 }
 return glow*beam*view*(.027+.973*reach)*smoothstep(0.,18.,farT);
}
vec3 tonemap(vec3 x){
 x=max(vec3(0.),x);
 return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),.0,1.);
}
vec3 smoothAA(vec2 uv){
 vec3 base=texture2D(frame,uv).rgb;
 if(quality<.5)return base;
 vec3 f=vec3(.245,.66,.095);
 vec3 n=texture2D(frame,uv+vec2(0.,px.y)).rgb;
 vec3 e=texture2D(frame,uv+vec2(px.x,0.)).rgb;
 vec3 s=texture2D(frame,uv-vec2(0.,px.y)).rgb;
 vec3 w=texture2D(frame,uv-vec2(px.x,0.)).rgb;
 vec2 g=vec2(dot(n-s,f),dot(w-e,f));
 vec2 d=g/(.075+max(abs(g.x),abs(g.y)));
 vec3 sm=(texture2D(frame,uv+px*d*.44).rgb+texture2D(frame,uv-px*d*.44).rgb)*.5;
 return mix(base,sm,smoothstep(.065,.41,length(g))*.76);
}
void main(){
 vec2 p=screen-.5;
 if(abs(p.y)>.5-bars) {gl_FragColor=vec4(0.,0.,0.,1.);return;}
 vec2 uv=screen;
 float rr=dot(p,p);
 float dist=length(p*vec2(ratio,1.));
 float shock=exp(-abs(dist-(1.-pulse)*.96)*52.)*pulse;
 uv-=p*(shock*.057+kick*.015);
 if(ion>.004){
   float strip=floor(uv.y*119.)+floor(t*26.)*.14;
   float shear=hsh(vec2(strip,4.8))-.5;
   uv.x+=shear*ion*(.003+.012*step(.403,abs(shear)))*smoothstep(.045,.5,dist);
 }
 float wild=fold*.92+shift*1.35+kick*.23+airBrake*.16;
 vec3 c=smoothAA(uv)*contact(uv);
 if(wild>.01){
  vec3 smear=vec3(0.);
  for(int i=0;i<6;i++)smear+=textureLod(frame,uv-p*(float(i)+.83)*.036*wild+vec2(float(i)*.005*airBrake*jetSide,0.),0.).rgb;
  c=mix(c,smear*.166667,smoothstep(.058-.035*shift,.38-.17*shift,rr)*min(.83,wild*1.55));
  c.r=mix(c.r,texture2D(frame,uv+p*wild*.013).r,.5);
  c.b=mix(c.b,texture2D(frame,uv-p*wild*.018).b,.5);
 }
 c+=texture2D(b1,uv).rgb*.125+texture2D(b2,uv).rgb*.14+texture2D(b3,uv).rgb*.168;
 if(quality>.5){
  vec3 ray=vec3(0.);
  for(int i=1;i<5;i++){
    vec2 dx=vec2(.0039*float(i),0.);
    ray+=(textureLod(b2,uv+dx,0.).rgb+textureLod(b2,uv-dx,0.).rgb)*(1.-.17*float(i));
  }
  c+=ray*vec3(.005,.007,.009);
 }
 if(beam>.001)c+=column(uv);
 if(ion>.01){
   float fadeEdge=smoothstep(.17,.57,dist);
   c.b+=abs(texture2D(frame,uv+vec2(ion*.004,0.)).b-c.b)*ion*.37;
   c+=vec3(.071,.12,.285)*ion*fadeEdge*(.34+pow(max(.0,sin(p.y*1780.+t*33.)),8.));
 }
 c+=vec3(.38,.73,1.29)*(shock*.31+blast*1.16+shift*.17);
 c+=vec3(.52,.14,.034)*heat*.21;
 vec2 distp=(p-flare.xy)*vec2(ratio,1.);
 float fl=flare.z*.24;
 vec2 g1=(p+flare.xy*.72)*vec2(ratio,1.);
 vec2 g2=(p+flare.xy*.4)*vec2(ratio,1.);
 c+=fl*(vec3(.12,.086,.054)*(1.-smoothstep(.0,.013,dot(g1,g1)))*.25+vec3(.06,.12,.155)*exp(-abs(length(g2)-.063)*350.)*.32);
 c*=1.-.93*rr;
 vec3 col=tonemap(c*1.035);
 col=mix(vec3(dot(col,vec3(.22,.71,.07))),col,.852);
 col=pow(col,vec3(.467,.466,.462));
 col+=vec3(.006,.009,.012);
 col+=(hsh(gl_FragCoord.xy+fract(t)*300.)-.5)*.012;
 gl_FragColor=vec4(darkGold(col*fade),1.);
}`;

