import {OrbitScore} from './score.js';
export class AudioBus {
 constructor(){this.on=true;this.music=true;this.ctx=null;this.lastHit=0}
 unlock(){
  if(!window.AudioContext)return;
  if(!this.ctx){
   const c=this.ctx=new AudioContext(),m=this.mix=c.createGain(),comp=c.createDynamicsCompressor();
   m.gain.value=this.on?.66:0;comp.threshold.value=-13;comp.ratio.value=5;m.connect(comp);comp.connect(c.destination);
   this.score=new OrbitScore(c,m);
   this.buf=c.createBuffer(1,2*c.sampleRate,c.sampleRate);let d=this.buf.getChannelData(0);
   for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
   this.engine=c.createGain();this.engine.gain.value=.0001;this.engine.connect(m);
   this.low=c.createOscillator();this.low.type='sine';this.low.frequency.value=49;this.low.connect(this.engine);this.low.start();
   let sand=c.createBufferSource(),filter=this.wind=c.createBiquadFilter();sand.buffer=this.buf;sand.loop=true;
   filter.type='lowpass';filter.frequency.value=165;filter.Q.value=1.1;
   let lift=c.createGain();lift.gain.value=1.9;sand.connect(filter);filter.connect(lift);lift.connect(this.engine);sand.start()
  }
  this.ctx.resume();this.updateGain()
 }
 updateGain(){if(!this.on||this.quiet||!this.music)this.score?.end();if(this.ctx)this.mix.gain.setTargetAtTime(this.on&&!this.quiet?.67:0,this.ctx.currentTime,.04)}
 mute(toggle){this.quiet=toggle;this.updateGain()}
 soundtrack(g,started){
  if(!this.score)return;
  if(!started||g.failed||g.solved){this.score.end(true);return}
  if(this.music&&this.on&&!this.quiet)this.score.update(g.phase,g.barrier<=g.shipSpec.shield*.4||!!g.incoming||g.ray.until>0||g.ray.power>0||g.ray.arc.warn)
 }
 hum(amount,power,timbre=1){
  const c=this.ctx;if(!c||!this.on)return;const t=c.currentTime;
  this.engine.gain.setTargetAtTime(.024+amount*.071+power*.033,t,.15);
  this.low.frequency.setTargetAtTime((38+amount*28+power*31)*timbre,t,.16);
  this.wind.frequency.setTargetAtTime((180+amount*320+power*1680)*timbre,t,.13)
 }
 wave(a,b,vol,len,at=0,source='sine',pan=0,attack=.007){
  let c=this.ctx;if(!c||!this.on||this.quiet)return;
  let now=c.currentTime+at,n=c.createGain(),src,dest,freq;
  if(source==='air'){
   src=c.createBufferSource();src.buffer=this.buf;src.loop=true;dest=c.createBiquadFilter();dest.type='lowpass';dest.Q.value=1.65;src.connect(dest);freq=dest.frequency
  }else{src=dest=c.createOscillator();src.type=source;freq=src.frequency}
  freq.setValueAtTime(a,now);freq.exponentialRampToValueAtTime(b,now+len);
  n.gain.setValueAtTime(.00001,now);n.gain.linearRampToValueAtTime(vol,now+attack);n.gain.exponentialRampToValueAtTime(.0001,now+len);
  dest.connect(n);
  if(pan){let p=c.createStereoPanner();p.pan.value=pan;n.connect(p);p.connect(this.mix)}else n.connect(this.mix);
  src.start(now);src.stop(now+len+.02)
 }
 sound(id,v=1,pan=0){
  if(!this.ctx||!this.on)return;
  const tone=(a,b,h,l,d=0,s='sine',i=.007)=>this.wave(a,b,h*v,l,d,s,pan,i);
  if(id==='rift'){
   tone(1580,104,.42,1.16,0,'air',.72);tone(253,47,.154,1.57,.08,'triangle',.76);
   tone(76,32,.46,1.47,.91);tone(265,2920,.35,1.32,.98,'air',.17);
   tone(402,764,.062,1.44,.84,'sine',.32)
  }else if(id==='arcWarn'){
   tone(243,1470,.14,1.56,0,'triangle',1.32);tone(480,3300,.24,1.52,0,'air',1.29);
   tone(935,691,.1,.18);tone(935,691,.1,.18,.19)
  }else if(id==='arcSnap'){
   tone(4720,165,.53,.39,0,'air');tone(276,38,.32,.59,.013);
   tone(1870,163,.19,.19,.106,'air')
  }else if(id==='auxWarn'){
   tone(398,581,.087,.29);tone(574,774,.062,.19,.21)
  }else if(id==='auxBeam'){
   tone(1480,323,.093,.156,0,'triangle');tone(3700,590,.083,.206,0,'air')
  }else if(id==='track'){
   tone(56,189,.145,1.71,0,'triangle',1.32);tone(310,1510,.41,1.71,.03,'air',1.25);
   for(const t of [0,.51,1.02])tone(616,479,.123,.225,t,'sine')
  }else if(id==='fixed'){
   tone(764,1040,.15,.216);tone(764,1040,.129,.216,.24);tone(135,947,.17,1.08,.02,'triangle',.97)
  }else if(id==='sweep'){
   tone(174,31,.48,1.94);tone(6120,151,.49,1.87,0,'air',.041);tone(238,49,.28,1.57,.076,'triangle');
   tone(570,85,.65,2.61,.086,'air',.64);tone(1621,427,.098,1.74,.018)
  }else if(id==='shield'){
   const f=950+Math.random()*250;
   tone(f,f*.42,.13,.16);tone(f*.61,f*1.31,.096,.35,.032);tone(2950,619,.21,.19,.004,'air')
  }else if(id==='static'){
   for(const d of [0,.054,.19,.256,.43])tone(6700,630,.21,.119,d,'air')
  }else if(id==='vector'){
   tone(410,1790,.29,.28,0,'air',.043);tone(1330,132,.31,.64,.046,'air',.07);tone(149,61,.16,.37)
  }else if(id==='wind'){
   tone(85,674,.17,.52,0,'sine',.37);tone(188,3900,.44,.57,.03,'air',.41)
  }else if(id==='charged'){
   tone(195,779,.13,.71,0,'triangle',.53);tone(116,2360,.28,.65,.035,'air',.39)
  }else if(id==='ready'||id==='armed'){
   const f=id==='ready'?738:1046;tone(f,f,.067,.2);tone(f*1.5,f*1.5,.053,.26,.069)
  }else if(id==='impact'){
   const n=.84+Math.random()*.31;tone(1490*n,113,.24,.24,.006,'air');
   tone(376*n,83,.097,.16,.019,'triangle');tone(94,43,.15,.34)
  }else if(id==='alarm'){
   tone(390,308,.16,.26);tone(390,308,.13,.33,.31)
  }else if(id==='wake'){
   tone(144,48,.96,3.2,0,'air',.34);tone(49,33,.216,3.05,.018,'sine',.42);
   tone(274,69,.68,2.87,.23,'air',.41)
  }else if(id==='fly'){
   // Offset arrival between the two channels as an escort crosses the lens.
   for(let side of [1,-1]){
     let dt=side>0?0:.168;
     this.wave(side>0?178:116,side>0?77:34,.157*v,1.2,dt,'sine',side*pan,.21);
     this.wave(side>0?2700:1360,94,.69*v,1.48,dt,'air',side*pan,.19)
   }
  }else if(id==='strain'){
   tone(87,45,.18,2.01,0,'triangle',.12);tone(480,76,.74,1.98,0,'air',.28);
   for(let n=0;n<4;n++)tone(225+n*116,84+n*52,.036/(1+n),1.31,.033*n,'sine',.21);
  }else if(id==='charge'){
   tone(78,241,.185,1.13,0,'sine',.97);tone(126,2480,.65,1.09,.03,'air',.97)
  }else if(id==='rend'){
   tone(1860,118,.09,.42);tone(121,32,.46,1.7);tone(6100,222,.83,.83,.014,'air')
  }else if(id==='boom'||id==='hit'){
   if(this.ctx.currentTime-this.lastHit<.055&&v<1)return;
   this.lastHit=this.ctx.currentTime;
   tone(105,25,.43,1.56);tone(4700,100,.57,1.34,.012,'air');tone(410,79,1.12,1.8,.066,'air',.06)
  }else if(id==='heavy'){
   tone(83,36,.21,.91,.061);tone(540,86,.114,.22,.027,'triangle');tone(166,27,.54,.93);tone(1280,64,.51,.65,.023,'air');tone(214,38,.36,.55,.052,'triangle')
  }else if(id==='swift'){
   tone(2510,837,.069,.112,.035,'triangle');tone(1820,271,.124,.153,0,'triangle');tone(351,76,.24,.176,.012);tone(6230,882,.16,.19,0,'air')
  }else if(id==='arc'){
   for(const d of [0,.041,.107])tone(440+3300*d,2212,.068,.089,d,'triangle');tone(682,112,.24,.31);tone(1370,390,.104,.42,.042);tone(3120,285,.33,.46,0,'air')
  }else if(id==='stage'||id==='relay'){
   const stage=id==='stage';
   (stage?[220,330,440,659.25]:[784,523.25,1046.5]).forEach((hz,i)=>tone(hz,hz*1.002,stage?.118:.079,stage?.77:.31,i*(stage?.095:.074),'sine',.019));
   tone(stage?147:366,48,.21,.83,0,'air',.06)
  }else if(id==='break'){
   tone(2220,227,.19,.59,0,'triangle');tone(4740,124,.38,.71,.02,'air');tone(440,65,.21,.48,.082)
  }else if(id==='foe'||id==='slash'||id==='pierce'||id==='drain'){
   const f={foe:550,slash:1680,pierce:195,drain:906}[id];
   tone(f,id==='drain'?1730:73,.14,id==='pierce'?.78:.32,0,'triangle');
   tone(f*3,182,.29,.53,.019,'air');
   if(id==='slash')tone(1620,134,.1,.23,.108,'triangle');
   if(id==='pierce')tone(87,44,.34,.71,.09)
  }else if(id==='overdrive'){
   tone(110,812,.17,.53,0,'triangle',.23);tone(270,5630,.42,.72,.057,'air',.23)
  }else if(id==='wall'){
   tone(265,45,.32,1.06);tone(66,88,.22,1.32,0,'triangle',.12);tone(830,61,.82,.89,0,'air')
  }else if(id==='mend'){
   [349.2,523.25,659.25,1046.5,1318.5].forEach((hz,i)=>tone(hz*.92,hz,.1,.76,.091*i,'sine',.06))
  }else if(id==='shot'){
   tone(457,426,.054,.38,.039);tone(1498,1091,.045,.26,.008);tone(1420,62,.154,.34,0,'triangle');tone(255,39,.38,.63);tone(8500,320,.34,.52,.01,'air');tone(690,47,.051,.52,.05)
  }else if(id==='fold'){
   tone(42,317,.295,1.46,0,'sine',.75);tone(155,9200,.78,1.42,0,'air',.78)
  }else if(id==='pass'){
   tone(1400,67,.81,1.44,0,'air',.17);tone(112,32,.23,1.13,.035,'sine',.17)
  }else if(id==='jump'){
   tone(70,590,.24,.25);tone(3300,99,.77,.54,0,'air');tone(143,36,.36,.42,.12)
  }else if(id==='lock'){tone(1160,1370,.056,.135);tone(1520,1520,.039,.154,.08)}
  else if(id==='rescue'){[493.88,740,987.77].forEach((a,i)=>tone(a,a,.081,.65,.109*i))}
  else if(id==='ultimate'){tone(464,42,.44,1.33);tone(82,27,.66,1.91);tone(4900,77,1.04,2.12,.065,'air')}
 }
}
