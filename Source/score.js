// Eight-bar orbital theme, rendered on the audio clock. No decoded sample buffers.
const harmony=[
 [38,57,62,65,76],[38,57,60,65,69],[34,53,57,62,72],[34,53,60,62,69],
 [41,53,57,60,67],[36,55,60,64,74],[31,53,58,62,69],[33,52,57,62,64],
 [38,53,57,62,69],[36,55,58,64,72],[34,53,57,62,65],[34,53,60,62,72],
 [31,55,58,62,65],[36,55,60,64,67],[33,52,57,62,69],[33,52,57,61,67]
];
const tick=60/100/2, hz=n=>440*2**((n-69)/12);
export class OrbitScore{
 constructor(ctx,out){
  this.c=ctx;this.out=out;this.index=0;
  const wave=a=>ctx.createPeriodicWave(new Float32Array(a.length),Float32Array.from(a));
  this.strings=wave([0,1,.39,.205,.13,.07,.082,.047,.031,.024,.021,.01]);
  this.pluck=wave([0,1,.58,.23,.065,.014]);
 }
 start(){
  const c=this.c,channel=this.channel=c.createGain();
  channel.gain.value=0;channel.connect(this.out);
  const pan=x=>{const p=c.createStereoPanner();p.pan.value=x;p.connect(channel);return p};
  this.voices=[pan(-.64),pan(.64),channel];
  this.next=c.currentTime+.055;this.gain=-1
 }
 end(rewind=false){
  if(rewind)this.index=0;
  if(!this.channel)return;
  const channel=this.channel;
  channel.gain.setTargetAtTime(0,this.c.currentTime,rewind?.38:.04);
  this.channel=null;this.index-=this.index%8;
  setTimeout(()=>channel.disconnect(),rewind?2350:340)
 }
 voice(freq,when,attack,life,gain,pan=2,wave=this.strings,until=freq){
  const c=this.c,osc=c.createOscillator(),env=c.createGain();
  if(wave)osc.setPeriodicWave(wave);
  osc.frequency.value=freq;
  if(until!==freq)osc.frequency.exponentialRampToValueAtTime(until,when+life*.61);
  env.gain.setValueAtTime(0,when);
  env.gain.linearRampToValueAtTime(gain,when+attack);
  if(attack>.32)env.gain.setValueAtTime(gain*.91,when+life*.58);
  env.gain.exponentialRampToValueAtTime(.000025,when+life);
  osc.connect(env);env.connect(this.voices[pan]);osc.start(when);osc.stop(when+life+.03)
 }
 play(i,t,phase){
  const beat=i%8,bar=(i>>3)%16,ch=harmony[bar],root=hz(ch[0]);
  if(!beat){
   for(let j=1;j<=3;j++){
    const f=hz(ch[j]);
    this.voice(f*.998,t,.68,3.72,.029-j*.003,0);
    this.voice(f*1.0025,t+.022*j,.81,3.62,.028-j*.003,1)
   }
   this.voice(root,t,.081,2.93,.064,2,this.pluck);
   if(bar%4===0||phase>=2&&!(bar%2))this.voice(hz(ch[4]),t+.15,.8,3.8,.018,1,null)
  }
  // An understated triplet-like 3+3+2 ostinato grows into a double pulse.
  if(!beat||beat===3||beat===6||phase>1&&beat===4){
   const amp=!beat?.079:beat===3?.039:.031;
   this.voice(root*(beat===3?1.5:1),t,.024,.54,amp,2,this.pluck);
   if(!beat||phase>0&&beat===6)this.voice(112,t,.013,.48,.074,2,null,44)
  }
  if((bar%4===1&&(beat===0||beat===5))||(bar%4===2&&beat===3)||(bar%4===3&&!beat)){
   const tone=hz(ch[beat===5?2:bar%4===3?1:3]+12);
   this.voice(tone,t,.048,1.76,.03,0,this.pluck);
   this.voice(tone,t+tick*1.5,.065,1.42,.012,1,null)
  }
  if(phase>0&&(beat===2||beat===7||phase>1&&beat===5||phase>2&&beat===1))
   this.voice(hz(ch[1+((bar+beat)%3)]),t,.043,.39,.031,beat%2,this.pluck)
 }
 update(phase,danger){
  if(!this.channel)this.start();
  const now=this.c.currentTime,volume=(.39+phase*.038)*1.2*(danger?.54:1);
  if(this.gain!==volume){
   this.channel.gain.setTargetAtTime(volume,now,this.gain<0?1.16:danger?.08:.52);
   this.gain=volume
  }
  if(this.next<now-.07)this.next=now+.02;
  while(this.next<now+.19){
   this.play(this.index++,Math.max(now,this.next),phase);
   this.next+=tick
  }
 }
}
