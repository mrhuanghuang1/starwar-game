import {OUT} from '../Source/world.js';
import {stages} from '../Source/hangar.js';
const $=id=>document.getElementById(id),pct=n=>Math.ceil(Math.min(1,Math.max(0,n))*100);
const text=(el,v)=>{if(el.textContent!==v)el.textContent=v};
const fill=(el,f)=>{
 const v=pct(f)+'%';if(el.dataset.fill!==v){el.dataset.fill=v;el.style.setProperty('--charge',v)}
};
function ability(el,ready,charge,time,name){
 const fraction=charge??ready;
 el.classList.toggle('charging',charge!=null);
 el.classList.toggle('cool',charge==null&&ready<.999);
 fill(el,fraction);
 text(el.lastElementChild,charge!=null?(charge>=1?'松开':Math.floor(charge*100)+'%'):ready>=.999?name:time.toFixed(1)+'s')
}
export function instrumentPanel(){
 const banner=$('warning'),electric=$('electric'),swap=$('tSwap'),nav=$('tNav');
 let last=-10,until=-1,seen=-1,loss=0,previousField=false;
 function reset(){
   last=-10;until=seen=-1;previousField=false;
   banner.hidden=electric.hidden=true
 }
 function warn(kind,title,detail='',fraction=0){
   banner.hidden=false;
   if(banner.dataset.kind!==kind)banner.dataset.kind=kind;
   text($('alarm'),title);text($('hint'),detail);fill($('clock'),fraction)
 }
 function draw(g){
   const t=g.t,r=g.ray,a=r.arc,field=g.alive&&g.ion>.008;
   // Capture the edge every frame, independent of the lower instrument refresh rate.
   const hit=g.alive&&a.active&&a.hit&&seen!==a.fire;
   if(hit){seen=a.fire;until=t+1.65;loss=Math.round(a.loss)}
   const changed=field!==previousField;
   if(hit||changed){
     if(hit||field){
       electric.hidden=false;
       electric.dataset.mode=hit?'hit':'drain';
       electric.getAnimations?.().forEach(ani=>{ani.currentTime=0})
     }
     previousField=field;
   }else if(t>=until&&!field)electric.hidden=true;
   if(t>=last&&t-last<.066&&!hit&&!changed)return;
   last=t;
   const spec=g.shipSpec,shield=g.barrier/spec.shield,low=shield<=.4,enemy=g.bossOpen?g.body:g.boss;
   const elapsed=Math.floor(t-OUT),delay=Math.max(0,g.lastDash+spec.dash-t);
   ability($('tDash'),1-delay/spec.dash,g.dashAt?g.chargeFraction(false):null,delay,'闪跃');
   ability($('tUlt'),g.energy,g.ultAt?g.chargeFraction(true):null,(1-g.energy)*spec.cool,spec.skill.slice(0,2));
   $('tUlt').setAttribute('aria-label',spec.skill);
   text(nav.lastElementChild,g.pilot&&!g.returning?'接管':'接近');
   nav.setAttribute('aria-pressed',String(!!g.pilot&&!g.returning));
   $('tBase').setAttribute('aria-pressed',String(!!g.returning));
   $('tCam').setAttribute('aria-pressed',String(!!g.cockpit));
   swap.classList.toggle('danger',low&&g.alive);
   $('vitals').classList.toggle('danger',low);
   text(swap,t<g.nextSwitch?Math.ceil(g.nextSwitch-t)+'s':'换舰');
   text($('task'),'0'+(g.phase+1)+'  /  '+(g.returning?'返航补盾':g.phase===2?'节点 '+g.brokenNodes+'/3':g.reactor.active?'攻击弱点 ×5':stages[g.phase][0]));
   fill($('stepBar'),(g.phase+g.progress)/4);
   text($('earth'),'昆仑  '+pct(g.home.hp/g.home.max)+'%');
   text($('ring'),(g.bossOpen?'舰体  ':'断环  ')+pct(enemy.hp/enemy.max)+'%');
   fill($('earthBar'),g.home.hp/g.home.max);fill($('ringBar'),enemy.hp/enemy.max);
   text($('craft'),spec.name+'号');
   text($('shield'),shield>0?'护盾 '+pct(shield)+'%':'护盾已破');
   text($('tally'),Math.floor(elapsed/60)+':'+String(elapsed%60).padStart(2,'0')+'　击毁 '+g.score);
   fill($('lifeBar'),shield);
   const arcLeft=a.fire-t,clear=r.locked&&r.safe,side='摇杆横推到底';
   const resist=t<g.coverUntil||g.slot===2&&g.skillEnd>t;
   const drain=resist?'暂时免疫':g.barrier>0?'护盾 −'+Math.round(9+55*g.ion)+'/秒':'护盾已破';
   const zap=loss?'护盾 −'+loss:g.barrier>0?'未损失护盾':'护盾已破';
   if(!g.alive){electric.hidden=true;warn('info','正在接管友舰');return}
   if(r.until>0){
     warn(clear?'safe':'danger',(clear?'已脱离射线':r.locked?'立即侧推':'主炮锁定')+'  '+r.until.toFixed(1)+'s',
       (field?'⚡ '+drain+'　':'')+(clear?'保持距离':side)+(r.pair?(r.second?' · 2/2':' · 1/2'):''),r.until/r.duration)
   }else if(a.active&&a.warn){
     warn(a.safe?'safe':'arc',(a.safe?'已离开放电区':'⚡ 电弧锁定')+'  '+arcLeft.toFixed(1)+'s',a.safe?'保持距离':side,arcLeft/(a.fire-a.at))
   }else if(t<until)warn('arc','⚡ 电弧命中　'+zap,field?'持续掉盾 · 远离舰体':'', (until-t)/1.65);
   else if(field)warn('arc','⚡ 电磁干扰　'+drain,'加速远离敌舰',g.ion);
   else if(r.followup)warn('danger','主炮将再次锁定',side);
   else if(g.incoming?.end>t||r.light.warn)warn('danger','敌舰齐射　横移规避');
   else if(a.active&&!a.hit)warn('safe','已避开电弧');
   else if(low&&!g.docked&&!g.returning)warn('danger',g.barrier>0?'护盾告急':'护盾已破',g.roster.some((o,i)=>i!==g.slot&&o.alive)?'点换舰或返航补盾':'点返航补盾');
   else if(g.docked&&shield<1)warn('safe','昆仑号补盾中');
   else if(g.msg&&g.msgUntil>t)warn('info',g.msg.replace(/WASD/g,'摇杆').replace('B 返航','点返航').replace(/\s+/g,' '));
   else if(g.fleet.rift.open)warn('info','虫洞开启 · 敌舰突入');
   else if(t-g.phaseAt<2.8)warn('info',stages[g.phase][1]);
   else banner.hidden=true
 }
 return {draw,reset}
}
