
import {Float32BufferAttribute,Vector3} from 'three';
const iron=0, white=1, dark=2, gold=3, black=5, blue=7, amber=9, copper=10, ice=11, visor=12;
const tau=Math.PI*2,cos=Math.cos,sin=Math.sin;
export const drives=[];
for(let sign of [-1,1])for(let [x,y,z,r] of [[1.02,.01,7.82,.936],[2.78,-.038,7.45,.677],[4.04,-.17,7.03,.486]])drives.push([sign*x,y,z,r]);

export function flagship(Yard){
 const g=new Yard(1946),rnd=g.rand;
 function skin(rows,m){g.skin(rows,m)}
 function ring(x,y,z,r,b,h,m,n=36){g.ring(x,y,z,r,b,h,m,n)}
 function turbine(x,y,z,r){
   // Deep fluted bell and staggered refractory petals, all offsets in radii.
   const lathe=(a,b,l,u,m,closed=false,n=40)=>g.tube([x,y,z+r*a],[x,y,z+r*b],l*r,u*r,m,n,closed);
   lathe(-4.4,-2.17,.83,1.14,dark,true,16);
   lathe(-2.18,-1.37,1.13,1.11,iron);
   lathe(-1.38,-.12,1.08,1,dark);
   lathe(-.12,0,1,.94,iron);
   lathe(0,-.21,.94,.86,dark);
   lathe(-.21,-.49,.85,.66,iron);
   lathe(-.49,-.74,.66,.57,dark);
   lathe(-.74,-.72,.57,.57,blue,true);
   lathe(-.68,-.67,.365,.365,ice,true);
   lathe(-.713,-.643,.398,.374,dark);
   for(let [d,l,b,w,m] of [[-2.13,1.16,1.08,.11,dark],[-1.47,1.14,1.07,.09,iron],[-1.32,1.14,1.05,.064,gold],[-1.22,1.13,1.04,.117,dark],[-.98,1.09,1.01,.021,iron],[-.18,1.03,.95,.038,iron],[-.04,.992,.94,.039,dark],[-.27,.83,.786,.028,iron],[-.46,.663,.628,.026,blue],[-.57,.599,.55,.027,iron],[-.62,.53,.474,.038,dark],[-.65,.367,.319,.021,ice]])ring(x,y,z+d*r,l*r,b*r,w*r,m,40);
   for(let i=0;i<40;i++){
     g.orient(x,y,z,i*tau/40);
     const cell=(d,a,l,h,w,m,u=0)=>g.box(r*a,r*u,r*d,r*h,r*w,r*l,m);
     cell(-.84,1.064,.73,.072,.172,i%4?iron:dark);
     cell(-.67,1.104,.23,.03,.09,dark);
     cell(-1.85,1.139,.42,.05,.082,dark);
     cell(-.33,.757,.16,.088,.047,dark);
     cell(-.11,.895,.17,.04,.035,iron);
     cell(-.31,.743,.03,.014,.038,i%3?iron:dark);
     cell(-.78,1.119,.161,.024,.041,iron,.042);
     cell(-1.71,1.196,.23,.082,.083,dark);
     cell(-1.76,1.248,.061,.04,.084,i%7?iron:gold);
     cell(-.028,.932,.081,.087,.02,dark);
     cell(-.044,.914,.016,.036,.082,iron);
     // Independently recessed cooling fins around the combustion liner.
     cell(-.413,.701,.061,.073,.019,iron,.012);
     cell(-.492,.609,.083,.051,.023,dark);
     cell(-.569,.552,.082,.028,.012,i%2?iron:dark);
     cell(-.448,.653,.055,.068,.016,i%5?dark:iron);
     cell(-1.81,1.249,.057,.047,.041,dark,-.033);
     cell(-.74,1.122,.158,.031,.021,i%8?dark:gold,-.076);
     cell(-.193,1.081,.13,.022,.012,iron,-.036);
     if(i%2===0){
      cell(-.39,1.067,.61,.062,.147,dark);cell(-.33,1.102,.253,.026,.087,iron);
      cell(-.16,1.119,.015,.005,.046,i%4?gold:amber);
      cell(-.031,.99,.037,.044,.015,iron)
     }
   }g.orient()
 }
 // Octagonal central pressure hull with tunnel under the paired flight decks.
 g.body([[-11.4,0,-.13,.18,.12],[-7,0,-.15,.83,.42],[-3.1,0,-.14,1.63,.68],[1,0,-.17,2.84,1.06],[4.7,0,-.12,3.2,1.03],[6.52,0,-.09,2.18,.74]],[dark,iron,dark,dark,iron,dark,dark,iron]);
 g.body([[-7,0,.17,.191,.074],[-1.3,0,.72,.61,.33],[2.87,0,1.01,.79,.42],[5.6,0,.84,.68,.25]],[iron,dark,dark,dark]);
 // Broken, overlapping upper plating. The bevel catches the grazing key light.
 for(let s of [-1,1]){
  const panel=(pts,y,h,m,slope=-.046,pitch=0,bev=.043)=>{
   let x0=0,z0=0;for(let p of pts){x0+=p[0]/pts.length;z0+=p[1]/pts.length}
   let edge=pts.map(([x,z])=>[s*x,y+x*slope+z*pitch,z]);
   let upper=pts.map(([x,z])=>[s*(x+(x0-x)*bev),y+h+x*slope+z*pitch,z+(z0-z)*bev]);
   for(let j=0;j<pts.length;j++){let k=(j+1)%pts.length;g.face([edge[j],edge[k],upper[k],upper[j]],m,j%2?.63:.8)}
   g.face(upper,m,1);g.face(edge,dark,.38)
  };
  let bar=(p,q,r,m,endR=r,n=6)=>g.tube([p[0]*s,p[1],p[2]],[q[0]*s,q[1],q[2]],r,endR,m,n);
  // Underwing load bearing frame.
  g.body([[-7.42,s*.91,0,.114,.07],[-2.12,s*2.21,-.11,1.05,.58],[2.8,s*3.99,-.2,2.42,.51],[5.1,s*6.13,-.313,2.46,.326],[5.61,s*6.78,-.42,1.81,.22]],[iron,dark,dark,iron,iron,dark]);
  g.body([[-8.61,s*.68,.02,.26,.18],[-2.16,1.61*s,.18,.75,.56],[.92,2.43*s,.132,1.24,.71],[4.97,s*2.81,.06,1.57,.79],[6.21,s*2.56,.04,1.23,.57]],[dark,iron,dark,iron,dark]);
  for(let j=0;j<6;j++){
   let x=2.39+j*.61;
   bar([x-.84,.067,-3.97+j*1.14],[x+1.96,-.09,4.95+j*.075],.17,iron,.12)
  }
  // Discrete flight feathers. Each plate projects past the one beneath it.
  for(let j=0;j<5;j++){
   let z=-7.82+j*1.97,x=1.21+j*.69,tx=4.24+j*1.69,tz=-2.08+j*2.129;
   let p=[[x,z],[x+.76,z+.58],[tx-.68,tz-1.06],[tx,tz],[tx-1.62,tz-.545],[x+.17,z+2.56]];
   let y=.394+.03*j;
   panel(p,y-.39,.28,dark,-.058);
   panel(p,y-.097,.084,iron,-.058);
   panel([[x+.08,z+.014],[x+.71,z+.61],[tx-.66,tz-1.018],[tx-.08,tz-.068],[tx-1.57,tz-.634],[x+.256,z+2.04]],y,.091,white,-.058,0,.028);
   let p1=[x+.57,y+.119-.058*(x+.57),z+.654],p2=[tx-.5,y+.119-.058*(tx-.5),tz-.598];
   bar(p1,p2,.046,gold,.017,5);
   for(let k=0;k<7;k++){
    let f=(k+.6)/8.5,xx=(x+.29)*(1-f)+(tx-1.564)*f,zz=(z+2.12)*(1-f)+(tz-.49)*f;
    g.box(s*xx,y-.058*xx-.033,zz,.146,.081,.204,k%3?iron:dark);
    if(k%3===0)g.box(s*xx,y-.058*xx+.012,zz+.09,.069,.026,.049,amber)
   }
  }
  // Staggered wing armour: separate skin, ventral infill, heat gutters and
  // a fine bright chamfer. The overlaps cast real shadows on the lower deck.
  for(let j=0;j<4;j++){
    let x=2.11+j*.641,z=-5.98+j*2.053;
    let u=5.37+j*1.63,v=-.552+j*2.173;
    let roof=.87+.073*j;
    const outline=[[x,z],[x+.583,z+.527],[u-.394,v-.707],[u,v],[u-1.254,v-.468],[x+.36,z+2.41]];
    panel(outline,roof-.197,.167,dark,-.086,.013,.018);
    panel(outline,roof-.025,.023,iron,-.086,.013,.042);
    panel([[x+.102,z+.141],[x+.55,z+.581],[u-.444,v-.711],[u-.145,v-.117],[u-1.242,v-.546],[x+.442,z+2.18]],roof+.011,.053,white,-.086,.013,.032);
    let y=(a,b)=>roof+.074-.086*a+b*.013;
    bar([x+.549,y(x+.549,z+.686),z+.686],[u-.541,y(u-.541,v-.731),v-.731],.014,gold,.011);
    for(let k=0;k<7;k++){
      let a=x+.49+(u-x-1.86)*k/7,b=z+2.29+(v-z-2.8)*k/7;
      g.box(s*a,y(a,b)-.124,b,.125,.071,.101,iron);
      if(k%3===0)g.box(s*a,y(a,b)-.112,b+.056,.066,.014,.014,amber)
    }
  }
  // Faceted nacelles and independent slotted wing trailing edges.
  panel([[2.15,-4.46],[3.08,-3.28],[6.93,2.92],[7.81,4.86],[5.26,4.5],[3.24,1.42]],.397,.21,iron,-.074);
  for(let j=0;j<6;j++){
    let x=4.53+j*.797,z=5.26+j*.126;
    let p=[[x-.67,1.56+j*.615],[x+.18,2.15+j*.531],[x+.76,z+.44],[x-.05,z-.19]];
    panel(p,.026,.22,dark,-.047);
    panel(p,.25,.086,j===0?iron:white,-.047,0,.065);
    bar([x+.04,.217-.047*x,z-.14],[x+.57,.18-.047*x,z+.28],.039,iron);
    for(let k=0;k<4;k++)g.box(s*(x+.046+k*.128),.128-.047*x,z+.105*k-.114,.068,.07,.076,dark)
  }
  panel([[3.71,-.14],[5.62,1.77],[9.66,5.705],[7.7,5.37],[4.54,3.06]],.704,.112,iron,-.071);
  panel([[3.83,.042],[5.76,2.11],[8.98,5.25],[7.54,4.78],[4.82,3.03]],.822,.065,white,-.071);
  bar([4.3,.531,1.2],[7.93,.329,4.85],.036,gold,.014);
  bar([4.86,.396,3.64],[7.89,.12,5.59],.054,dark,.024);
  // Exposed machinery lies in the structural shadow between the layered plates.
  function conduit(x,y,z,width,d,count){
   for(let i=0;i<count;i++){
    let a=x+(rnd()-.5)*width,b=z+(rnd()-.5)*d,h=.017+rnd()**2*.149;
    let w=.021+rnd()*.105,l=.036+rnd()*.293;
    g.box(s*a,y+h/2,b,w,h,l,rnd()>.45?dark:iron);
    if(i%3===0)g.box(s*a,y+h+.004,b,w*.7,.024,l*.74,i%17===0?gold:dark);
    if(i%12===0)g.box(s*a,y+h+.018,b+.09,.027,.011,.031,i%48?amber:blue);
   }
  }
  for(let [x,y,z,w,d,count] of [[.72,1.01,2.72,.52,5.38,251],[1.93,.88,2.45,.54,5.91,202],[2.99,.691,3.71,.93,4.62,243],[3.89,.463,4.74,.67,3.08,157],[4.79,.241,3.79,.7,1.61,71],[.83,.614,-4.37,.52,3.87,146]]){
    g.box(s*x,y-.086,z,w+.01,.166,d,dark);conduit(x,y,z,w,d,count);
    for(let j=0;j<4;j++){let xx=x+(.2-.125*j)*w;bar([xx,y+.14,z-.46*d],[xx,y+.141,z+.47*d],.018,j===1?iron:dark)}
  }
  // Recessed slits, mechanical baffles, rail bearings and fastening tabs.
  for(let [x,y,z,w,l] of [[.49,1.452,2.96,.18,2.24],[1.02,1.046,5.08,.45,.94],[2.8,.77,1.59,.31,3.05],[3.62,.536,3.84,.42,1.46],[.51,.94,-3.341,.218,1.96],[.478,.623,-6.894,.172,1.11]]){
   g.box(s*x,y-.082,z,w,.165,l,dark);
   conduit(x,y,z,w,l,82)
  }
  for(let j=0;j<3;j++){
    let x=1.326+.647*j,z=-3.58+j*1.69;
    bar([x,.693,z],[x+.657,.732,z+2.49],.046,iron,.047);
    for(let i=1;i<12;i++){
     let q=i/12,xx=x+.657*q;
     g.box(s*xx,.764,z+2.49*q,.154,.061,.079,dark);
     g.box(s*xx,.796,z+2.49*q,.078,.014,.046,i%4?iron:gold)
    }
  }
  for(let i=0;i<19;i++){
    let x=2.137+i*.008,z=-.93+.341*i;
    bar([x-.117,.913,z],[x+.53,.774,z+.61],.068,i%4?iron:dark);
    bar([x-.117,.967,z],[x+.52,.844,z+.61],.024,i%6?dark:gold);
  }
  // Twin split spears, glass navigation recess and gold leading seam.
  g.body([[-14.25,s*.204,-.132,.047,.067],[-10,s*.514,.04,.362,.307],[-5.6,s*.964,.27,.628,.496],[-.94,s*1.384,.507,.793,.652],[2.35,s*1.419,.52,.72,.678],[5.71,s*1.35,.187,.748,.83]],[white,white,iron,dark,iron,dark,iron,white]);
  bar([.159,-.093,-13.8],[.326,.551,-7.62],.021,iron,.028);
  bar([.198,-.084,-14.03],[1.89,.83,-3.16],.021,gold,.048);
  panel([[.46,-11.28],[.94,-8.81],[1.18,-6.72],[.58,-7.25]],1.136,.052,white,0,.088);
  panel([[.57,-7.16],[1.25,-6.67],[1.91,-2.71],[1.27,-1.99],[.84,-2.32]],1.198,.074,white,0,.062);
  panel([[.835,-2.27],[1.19,-1.932],[1.74,-2.46],[1.83,1.43],[1.05,1.12]],1.219,.091,white);
  panel([[1.072,1.22],[1.87,1.54],[1.943,4.815],[1.36,5.43],[.89,4.6]],1.235,.081,white,-.03,-.023);
  bar([1.42,.967,-3.72],[1.61,1.248,1.16],.041,gold,.032);
  g.body([[-5.67,s*1.84,.408,.052,.088],[-2.27,s*2.421,.656,.393,.305],[.21,s*3.11,.632,.49,.349],[2.71,s*3.91,.423,.313,.291],[3.94,s*4.433,.236,.036,.035]],[white,white,iron,dark,dark,iron,iron,white]);
  bar([2,.65,-4.84],[4.332,.573,2.96],.053,iron,.027);
  bar([2.36,.998,-1.53],[3.54,.955,.795],.031,gold);
  // Swept dorsal stabilisers and actuators
  const fin=(v,m,dx=.081)=>skin([-dx,dx].map(d=>v.map(([y,z])=>[s*(2.16+y*.589+d),y,z])),m);
  fin([[.63,-.28],[2.57,3.02],[3.22,4.87],[3.05,5.6],[.66,4.9]],dark);
  fin([[.88,.35],[2.51,3.06],[3.16,4.86],[2.74,4.98],[.94,3.96]],white,.109);
  fin([[1.11,1.08],[1.352,1.67],[2.813,4.59],[2.64,4.52]],gold,.122);
  bar([2.67,.867,.039],[4.041,3.23,4.93],.041,iron);
  bar([2.79,.75,2.06],[3.861,2.7,4.82],.115,dark,.055,7);
  for(let i=0;i<16;i++){
    let z=1.99+.256*i;g.box(1.89*s,1.11,z,.42,.071,.129,i%4===0?gold:dark)
  }
  // Individual hatches and markings on the swept outer wings.
  for(let i=0;i<5;i++){
   const ae=4.24+i*1.69,be=-2.08+i*2.129,jump=1.39+.91*i;
   let h=.502+.03*i;
   let right=ae-.69, left=right-.87;
   panel([[left,be-.911],[left+.18,be-.867],[right,be-.203],[right-.24,be-.301]],h,.018,iron,-.058);
   for(let j=0;j<5;j++){
    let x=left+.213+j*.121;
    g.box(x*s,h-x*.058+.025,be-.815+j*.099,.093,.008,.061,j%3?dark:gold)
   }
   bar([ae-.28,h-ae*.058-.199,be-.174],[jump,h-jump*.058-.245,be-(2.6+.57*i)],.035,iron);
  }
  for(let k=0;k<3;k++){
    let [x,y,z,r]=drives[k+(s===1?3:0)];
    for(let j=0;j<9;j++){
      let b=z-(3.63-.201*j)*r;
      g.box(x,y+r*1.044,b,r*1.319,.11,r*.15,dark);
      g.box(x,y+r*1.141,b,r*1.226,.091,r*.10,j===7?gold:iron)
    }
  }
  g.orb(s*10.83,-.156,6.25,.038,.045,.066,s===1?ice:amber,8)
 }
 g.body([[-7.24,0,.59,.116,.067],[-3.26,0,1.025,.355,.187],[-.32,0,1.228,.431,.201],[2.69,0,1.334,.512,.214],[5.96,0,1.01,.33,.163]],[iron,iron,dark,dark,iron]);
 g.body([[-2.94,0,1.227,.102,.049],[-.652,0,1.473,.362,.186],[.41,0,1.559,.346,.156],[1.46,0,1.481,.34,.06]],[visor,visor,iron,dark]);
 for(let j=0;j<13;j++){
  let z=1.69+j*.28,y=1.57-Math.max(0,z-2.67)*.104;
  g.box(0,y,z,.82,.054,.165,dark);
  g.box(0,y+.037,z+.067,.29,.031,.042,j%3?iron:gold)
 }
 // Recessed bridge, sensor galleries and a mast with shielded feed lines.
 for(let flank of [-1,1]){
   const rail=(x,y,z,a,b,c,r,m)=>g.tube([x*flank,y,z],[a*flank,b,c],r,r*.8,m,6);
   for(let j=0;j<20;j++){
     let z=-2.66+j*.246,y=1.39+Math.min(.2,(z+2.9)*.091);
     let x=.37+.05*sin(j*.256),w=.056+.138*rnd();
     g.box(x*flank,y-.07,z,w,.22,.237,j%4?dark:iron);
     if(j%6<3)g.box(x*flank,y+.026,z,.068,.018,.055,amber)
   }
   for(let j=0;j<3;j++)rail(.338+.055*j,1.24,-2.86,.33+.055*j,1.57,1.77,.023,j==1?gold:iron);
   for(let i=0;i<6;i++){
    let x=.44+.031*i;
    rail(x,1.28,3.2,x,1.11,5.52,.019,i%2?iron:dark)
   }
   // Service gantries span the aft engine bays.
   for(let j=0;j<3;j++){
    let [x,y,z,r]=drives[3+j],offset=y+r*1.16;
    for(let h=0;h<8;h++){
      let a=x+(.12*h-.43)*r;
      g.box(a*flank,offset,z-r*1.49,.095*r,.096*r,.234*r,h%3?dark:iron);
      if(h%3)g.box(a*flank,offset,z-r*1.36,.035*r,.024*r,.014*r,amber)
    }
    rail(x-.47*r,offset+.042,z-r*1.59,x+.49*r,offset+.042,z-r*1.59,.025*r,iron);
   }
   for(let k=0;k<5;k++){
     let x=2.84+.065*k;
     rail(x,1.03,2.49,x+.16,1.655,3.73,.021,iron);
     rail(x+.16,1.655,3.73,x+.22,1.542,4.81,.015,dark);
   }
 }
 g.body([[-1.94,0,1.47,.09,.031],[-.55,0,1.71,.38,.168],[.54,0,1.732,.47,.244],[1.67,0,1.548,.28,.08]],[iron,dark,iron,dark]);
 for(let j=0;j<3;j++){
   let y=1.817+j*.127;
   g.box(0,y,.08,.985-.13*j,.118,.61,dark);
   g.box(0,y+.049,.08,1.09-.13*j,.037,.711,iron);
   for(let flank of [-1,1])for(let i=0;i<9;i++){
     if(rnd()>.31)g.box(flank*(.494-.065*j),y,.06+(i-4)*.061,.015,.018,.045,amber)
   }
 }
 for(let j=0;j<8;j++){
   let x=.085*(j-4),z=.13+.22*sin(j*2.1),y=2.27+.42*rnd()+(j===4?.471:0);
   g.tube([x,1.93,z],[x,y,z+.062],.027,.008,iron,7);
   if(!(j%3))g.box(x,y,z+.061,.122,.029,.03,dark)
 }
 for(let a of drives)turbine(...a);
 return g.end()
}

