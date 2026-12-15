// Fire ports use the same local frame as Yard (nose points down -Z).
// drift is the lateral thruster release time, mass scales received impulses.
// Hull values are in simulation units. Rates describe exponential response per second.
export const wing=[
 {model:'dragon',name:'应龙',role:'突击',accent:'#98eaff',skill:'天穹断裂',duration:0,cool:12,
  wind:.71,delay:.42,shield:340,regen:7,speed:53,boost:111,side:29,accel:2.26,coast:1.68,turn:10.6,bank:.33,dash:3.2,
  ports:[[-1.82,.61,-5.73],[1.82,.61,-5.73]],vents:[[6.25,-.38,4.08],[7.76,-.26,4.94]],drift:.32,mass:1,
  cadence:.255,power:1,voice:'shot',tone:1,nose:14.19,light:[.36,1.83,4.21]},
 {model:'swift',name:'朱雀',role:'截击',accent:'#ffab89',skill:'赤羽超频',duration:5,cool:16,
  wind:.53,delay:.32,shield:255,regen:8,speed:71,boost:141,side:42,accel:3.5,coast:2.35,turn:15.7,bank:.49,dash:2.35,
  ports:[[-3.34,.42,-5.12],[3.34,.42,-5.12]],vents:[[5.52,-.62,4.46],[6.94,-.54,5.41]],drift:.215,mass:.82,
  cadence:.202,power:1,voice:'swift',tone:1.38,nose:11.8,light:[4.8,1.18,.34],jets:[[-1.43,0,6.46,.86],[1.43,0,6.46,.86]]},
 {model:'bastion',name:'玄武',role:'重装',accent:'#f6ce86',skill:'玄甲壁垒',duration:5.5,cool:19,
  wind:.89,delay:.58,shield:485,regen:6,speed:41,boost:81,side:21,accel:1.45,coast:1.13,turn:6.35,bank:.19,dash:4.5,
  ports:[[-3.68,.27,-11.72],[3.68,.27,-11.72]],vents:[[6.17,-.82,3.92],[7.57,-.61,3.41]],drift:.49,mass:1.47,
  cadence:.49,power:2,voice:'heavy',tone:.72,nose:12.35,light:[4.9,2.94,.78],jets:[-1,1].flatMap(k=>[[k*3.68,0,7.2,1.26],[k*6.07,0,6.23,.79]])},
 {model:'oracle',name:'白泽',role:'支援',accent:'#91f5cd',skill:'星霖修复',duration:5,cool:22,
  wind:.77,delay:.44,shield:385,regen:9,speed:49,boost:99,side:34,accel:1.95,coast:1.37,turn:8.5,bank:.29,dash:3.5,
  ports:[[-9.31,.05,-6.26],[9.31,.05,-6.26]],vents:[[5.45,-.72,3.56],[7.61,-.04,2.08]],drift:.372,mass:1.13,
  cadence:.32,power:1,voice:'arc',tone:1.13,nose:13.1,light:[.31,3.9,2.44],jets:[[0,0,5.55,1.13],[-5.05,.32,4.88,.73],[5.05,.32,4.88,.73]]}
];
export const stages=[
 ['护住昆仑','拦截先头部队，掩护己方母舰'],
 ['突入敌阵','跟随突击编队，向断环母舰推进'],
 ['瓦解护盾','分别击破三处金色节点，摧毁护盾'],
 ['摧毁母舰','护盾已破，攻击任意舰体。剩余 10% 时反应堆暴露']
];
// Movement, shot timing and combat audio share the same archetype.
export const hostile={
 alien: {range:160,pace:1.2,drift:12,speed:502,hit:48,gap:1,voice:'foe',color:[1.43,.64,3.18]},
 sickle:{range:75,pace:2.25,drift:36,speed:620,hit:27,gap:.75,voice:'slash',color:[3.1,.34,1.56]},
 spire: {range:395,pace:.69,drift:6,speed:375,hit:94,gap:1.31,voice:'pierce',color:[2.65,1.52,4.55]},
 halo:  {range:234,pace:1.4,drift:21,speed:454,hit:54,gap:1.16,voice:'drain',color:[.65,1.36,4.85]}
};
