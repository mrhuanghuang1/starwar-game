"""Short, deterministic checks. Run from the repo root with Chrome and Python Playwright."""
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image,ImageChops
from io import BytesIO
import os,sys
base=Path(__file__).resolve().parents[1]
out=base/'checks'
out.mkdir(exist_ok=True)
class H(SimpleHTTPRequestHandler):
 extensions_map={**SimpleHTTPRequestHandler.extensions_map,'.webp':'image/webp'}
 def log_message(self,*_):pass
 def handle(self):
  try:super().handle()
  except (BrokenPipeError,ConnectionResetError,ConnectionAbortedError):pass
def serve(folder):
 srv=ThreadingHTTPServer(('127.0.0.1',0),lambda *a,**kw:H(*a,directory=str(folder),**kw))
 Thread(target=srv.serve_forever,daemon=True).start()
 return 'http://127.0.0.1:%d/'%srv.server_port
target=os.getenv('SITE') or serve(base/'dist')
old=base.parent/'yinglong17'/'dist'
baseline=serve(old) if old.exists() else None
def shot(p,title):
 return p.screenshot(path=out/(title+'.png'),scale='css')
def manual_fire(p):
 # Isolate a ship just off the sight but inside the old assist cone.
 result=p.evaluate("""()=>{
  seek(18.4);
  const g=sim,o=g.foes[0],check=(ok,why)=>{if(!ok)throw Error(why)};
  for(const x of g.foes)x.active=false;
  g.camP.setScalar(0);g.pos.setScalar(0);g.camQ.identity();g.bore=0;
  Object.assign(o,{active:true,hull:'alien',hp:12,scale:1,hit:5.3,depart:0});
  o.rot.identity();o.p.set(23,0,-400);g.current=g.route=g.target=o;
  g.fire();check(o.hp===12 && g.beams[g.bp-1].miss,'off-axis shot hit');
  check(g.beams[g.bp-1].end.x===0&&!g.underReticle(),'shot bent toward neighbor');
  g.skillPower=1;g.unleash();
  check(g.packets.length===5&&g.packets.every(p=>!p.shot.object&&p.shot.point.x===0),'automatic skill selection');
  g.abilities(g.t+1.3);check(o.hp===12,'blind skill hit');
  o.p.x=0;g.fire();check(o.hp===11&&!g.beams[g.bp-1].miss,'center shot missed');
  g.unleash();const point=g.packets[0].shot.point.clone();
  o.p.x=55;g.abilities(g.t+.25);
  check(g.packets.every(p=>p.shot.point.equals(point)),'pulse tracked moving ship');
  g.abilities(g.t+1.3);check(o.hp===11,'moving ship hit outside original ray');
  o.p.x=0;g.unleash();g.abilities(g.t+1.3);
  check(o.hp<11,'aimed skill did not hit');
  return [g.io.mobile?'phone':'desktop',g.shots,g.hits]
 }""")
 print('manual aim OK',result)
def ready(url,mode,w=844,h=390):
 ctx=b.new_context(viewport={'width':w,'height':h},device_scale_factor=2 if mode else 1,
   has_touch=mode,is_mobile=mode,**({'user_agent':'Mozilla/5.0 (iPhone; CPU iPhone OS 17_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2 Mobile/15E148 Safari/604.1'} if mode else {}))
 p=ctx.new_page();req=[];errs=[]
 if not mode: p.add_init_script("let testSeed=53; Math.random=()=>((testSeed=Math.imul(testSeed,1664525)+1013904223>>>0)/4294967296)")
 p.on('pageerror',lambda e:errs.append(str(e)[:220]))
 p.on('request',lambda r:req.append(r.url.split('/')[-1]))
 p.on('console',lambda m:print('console',m.text[:160]) if m.type=='error' else None)
 # Compare identical complete WebP responses. Chrome's incremental decode
 # can round a few pixels differently depending on HTTP chunk boundaries.
 if not mode and baseline:
  # Compare the same initial WebP set. A slower cover request can otherwise
  # allow the optional 8K JPEG upgrade on just one side of the comparison.
  p.add_init_script("Object.defineProperty(navigator.connection,'saveData',{value:true,configurable:true})")
  # Use Chrome's network path for the cover too. A separate route.fetch()
  # connection can take a different route from the browser on a proxy.
  probe=ctx.new_page()
  response=probe.goto(url.rstrip('/')+'/cover.webp',timeout=45000)
  assert response.status==200
  cover=response.body()
  probe.close()
  assert cover==(old/'cover.webp').read_bytes()
  p.route('**/cover.webp',lambda route:route.fulfill(body=cover,content_type='image/webp'))
 p.goto(url+'#review',wait_until='domcontentloaded',timeout=45000)
 p.wait_for_function("window.debug||document.querySelector('#fail').textContent",timeout=65000)
 print('load',w,p.evaluate("document.querySelector('#fail').textContent || [debug.io.mobile,view.width,view.height,prologue.videoWidth,notice.hidden]"),errs)
 assert not errs and p.evaluate('!!window.debug && !document.getElementById("launch").disabled && notice.hidden')
 assert p.evaluate('debug.io.mobile')==mode
 assert ('flight-d35d6ba587.js' in req)==mode and ('flight-65c9c5189b.js' in req)!=mode
 if mode:assert not any(f.endswith('jpg') or f.startswith('approach-') for f in req)
 if url!=baseline:
  p.wait_for_function("!gradePlate.hidden && gradePlate.className==='cover' && gradePlate.width>1",timeout=30000)
  assert p.evaluate("r.u.goldAmount.value===.39 && menu.style.getPropertyValue('--cover')==='none'")
 return p,errs
def desktop(url,name):
 p,errs=ready(url,False,1280,720)
 p.evaluate("""async()=>{await document.fonts.ready;await Promise.all(document.getAnimations().filter(a=>a.effect.getTiming().iterations!==Infinity).map(a=>a.finished.catch(()=>{})));await new Promise(requestAnimationFrame)}""")
 home=shot(p,name+'-menu')
 if name!='reference':
  # Compare V17 with just the color transform removed. Keep the real graded captures.
  p.evaluate("gradePlate.hidden=true;menu.style.removeProperty('--cover')")
  plain=shot(p,name+'-menu-raw')
  assert home!=plain
  home=plain
 p.evaluate("seek(18.4);sim.render();debug.hud.draw(sim,false)")
 if baseline:assert p.evaluate("r.u.day.value.image.width===4096 && r.u.clouds.value.image.width===3584")
 pic=shot(p,name+'-game')
 if name!='reference':
  assert p.evaluate('gradePlate.hidden && gradePlate.width===1')
  p.evaluate("r.u.goldAmount.value=0;sim.render()")
  plain=shot(p,name+'-game-raw')
  assert pic!=plain
  pic=plain
  p.evaluate("r.u.goldAmount.value=.39;sim.render()")
 assert not p.evaluate("!!document.querySelector('#electric,#tFull,#screenNotice')")
 if name!='reference':manual_fire(p)
 p.evaluate('debug.run(true);sim.step(18.5,0)')
 if name!='reference':
  p.mouse.down(button='right');p.wait_for_timeout(115)
  assert p.evaluate('!sim.lock&&!debug.io.right&&!sim.shots')
  p.mouse.up(button='right')
 p.keyboard.down('d');p.keyboard.down('Shift');p.keyboard.down('Space')
 p.mouse.down();p.mouse.move(411,203);p.wait_for_timeout(145)
 assert p.evaluate("!!(sim.dashAt && debug.io.left && sim.strafe>0 && sim.jet>0)")
 p.keyboard.up('Space');p.keyboard.up('Shift');p.keyboard.up('d');p.mouse.up()
 assert p.evaluate("sim.lastDash>18 && !debug.io.left")
 p.keyboard.press('f');assert p.evaluate('sim.cockpit')
 p.keyboard.press('p');assert p.evaluate("debug.app==='pause'")
 p.keyboard.press('p');p.keyboard.press('f')
 print(name,p.evaluate("""async()=>{const frames=[];for(let i=0;i<36;i++)frames.push(await new Promise(requestAnimationFrame));
 return [Math.round(30000/(frames[35]-frames[5])),debug.snapshot().app,view.width,view.height]}"""))
 assert not errs,errs
 p.context.close()
 return home,pic
def centre(p,sel):
 box=p.locator(sel).bounding_box();assert box,sel
 return (round(box['x']+box['width']/2),round(box['y']+box['height']/2))
def phone():
 p,errs=ready(target,True)
 def tap(sel):p.touchscreen.tap(*centre(p,sel))
 def screen(on):
  p.wait_for_function("""on=>!!document.fullscreenElement===on&&
    document.querySelector('#tFull').getAttribute('aria-pressed')===String(on)&&
    document.querySelector('#pfull').textContent===(on?'退出全屏':'全屏')""",arg=on,timeout=3500)
 shot(p,'mobile-home')
 tap('#fullscreen');screen(True)
 p.evaluate('document.exitFullscreen()');screen(False)
 tap('#settings');tap('#showFps');tap('#settings')
 tap('#guide');assert p.is_visible('#resume');tap('#resume')
 tap('#launch');p.wait_for_function("debug.app==='play'")
 p.wait_for_function("!gradePlate.hidden && gradePlate.className==='film' && gradePlate.width===prologue.videoWidth && prologue.currentTime>.1",timeout=5000)
 tap('#tSkip');p.wait_for_function("sim.t>16.75")
 assert p.evaluate('gradePlate.hidden && gradePlate.width===1')
 shot(p,'mobile-flight')
 tap('#tFull');screen(True)
 assert p.evaluate("debug.app==='play'&&!debug.io.left&&!sim.shots")
 tap('#tFull');screen(False)
 p.evaluate("Object.defineProperty(document, 'fullscreenEnabled',{configurable:true,value:false})")
 tap('#tFull');p.locator('#screenNotice').wait_for(state='visible',timeout=1800)
 assert p.evaluate("debug.app==='play'&&!document.fullscreenElement")
 p.evaluate('delete document.fullscreenEnabled')
 tap('#tPause');tap('#pfull');screen(True);tap('#resume');tap('#tFull');screen(False)
 print('fullscreen, system exit, unavailable fallback and pause sync OK')
 dev=p.context.new_cdp_session(p)
 def touch(kind,*points):
  dev.send('Input.dispatchTouchEvent',dict(type='touch'+kind,touchPoints=[dict(x=x,y=y,id=i+1) for i,(x,y) in enumerate(points)]))
 x,y=centre(p,'#stick');fx,fy=centre(p,'#tFire');dx,dy=centre(p,'#tDash')
 touch('Start',(x,y),(fx,fy))
 touch('Move',(x+53,y),(fx-20,fy-2));p.wait_for_timeout(150)
 assert p.evaluate('debug.io.keys.KeyD&&debug.io.keys.ShiftLeft&&debug.io.left&&!debug.io.right&&!sim.lock&&sim.shots>0&&sim.jet>0')
 touch('End');assert p.evaluate('!debug.io.left&&!debug.io.keys.KeyD')
 touch('Start',(dx,dy));p.wait_for_timeout(150)
 assert p.evaluate('sim.dashAt>0')
 touch('End');assert p.evaluate('!sim.dashAt&&sim.lastDash>16')
 p.evaluate('sim.energy=1;sim.roster[sim.slot].ready=0')
 touch('Start',centre(p,'#tUlt'));p.wait_for_timeout(130);assert p.evaluate('sim.ultAt>0')
 touch('Cancel');assert p.evaluate('!sim.ultAt&&sim.energy>.99')
 touch('Start',centre(p,'#tUlt'));p.wait_for_timeout(130);touch('End')
 assert p.evaluate('sim.energy<.15&&sim.lastUlt>16')
 tap('#tCam');assert p.evaluate('sim.cockpit')
 tap('#tMap');assert p.evaluate('debug.io.keys.Tab');tap('#tMap');assert not p.evaluate('debug.io.keys.Tab')
 tap('#tFlip');assert p.evaluate('sim.pivotEnd>sim.t')
 tap('#tBase');assert p.evaluate('sim.returning')
 tap('#tNav');assert p.evaluate('sim.pilot&&!sim.returning')
 tap('#tSwap');assert p.evaluate('sim.slot!==0')
 tap('#tPause');assert p.evaluate("debug.app==='pause'")
 p.select_option('#pq','0');tap('#resume')
 p.wait_for_timeout(120)
 assert p.evaluate('view.height<=432')
 shot(p,'mobile-cockpit')
 p.set_viewport_size({'width':390,'height':844})
 p.wait_for_function("debug.app==='pause' && !debug.io.left")
 assert p.is_visible('#rotate')
 for w,h in [(568,320),(667,266),(740,328),(915,412),(1024,768)]:
  p.set_viewport_size({'width':w,'height':h});p.wait_for_timeout(100)
  if p.is_visible('#resume'):tap('#resume')
  p.wait_for_timeout(100)
  assert not p.is_visible('#rotate')
  for sel in ['#tMap','#tCam','#tFull','#tFire','#tDash','#tNav','#stick','#tBase','#tPause','#tUlt','#tFlip','#tSwap','#tLift']:
   x,y=centre(p,sel)
   assert p.evaluate("([s,x,y])=>!!document.elementFromPoint(x,y)?.closest(s)",[sel,x,y]),(w,sel,x,y)
  if w==568:shot(p,'mobile-small')
 p.set_viewport_size({'width':844,'height':390});p.wait_for_timeout(150)
 p.evaluate("""()=>{debug.run(true);const g=sim,V=(...v)=>g.pos.clone().set(...v);g.step(16.31,0);
  g.pilot=false;g.cockpit=false;g.nextPulse=g.ray.light.next=g.fleet.rift.next=g.exchange.nextThreat=Infinity;g.step(88,0);
  const axis=g.boss.rot.clone().multiply(g.hullTilt.clone().invert());
  g.pos.copy(g.boss.p).add(V(-470,-215,2700).applyQuaternion(axis));
  g.yaw=-.51;g.pitch=.27;g.velocity.setScalar(0);g.ray.arc.next=89;g.step(89,.01);g.step(90.02,.01)}""")
 p.wait_for_function("alarm.textContent.includes('电弧锁定')",timeout=1800)
 p.wait_for_function("alarm.textContent.includes('电弧命中')",timeout=2500)
 print('shock',p.evaluate('[sim.barrier,alarm.textContent,sim.ray.arc.loss]'))
 assert p.evaluate('sim.barrier===308&&sim.ray.arc.loss===32&&!electric.hidden')
 shot(p,'mobile-hit')
 p.wait_for_timeout(920)
 assert p.evaluate("alarm.textContent.includes('电弧命中')")
 p.evaluate("""()=>{const g=sim; g.ray.arc.next=Infinity;g.ray.arc.cancel();
   const part=g.field;part.distance(g.pos,3000);
   g.pos.sub(part.nearest).normalize().multiplyScalar(104).add(part.nearest);
   g.velocity.setScalar(0);g.pilot=false;g.coverUntil=0;g.step(g.t+.8,.016)}""")
 p.wait_for_function("sim.ion>0 && alarm.textContent.includes('电磁干扰')",timeout=1700)
 print('drain',p.evaluate('[sim.nearHull,sim.barrier,alarm.textContent]'))
 assert p.evaluate('sim.barrier<308&&!electric.hidden')
 shot(p,'mobile-drain')
 manual_fire(p)
 assert not errs,errs
 print('touch controls, portrait pause, safe targets, cockpit, warning and damage OK')
 p.context.close()
with sync_playwright() as pw:
 args=['--enable-gpu','--enable-webgl','--ignore-gpu-blocklist','--disable-background-timer-throttling','--disable-renderer-backgrounding','--autoplay-policy=no-user-gesture-required','--disable-features=CalculateNativeWinOcclusion']
 if '--direct' in sys.argv:args.append('--no-proxy-server')
 b=pw.chromium.launch(channel='chrome',headless=True,args=args)
 if 'desktop' not in sys.argv:phone()
 if 'phone' not in sys.argv:
  a=desktop(baseline,'reference') if baseline else None
  c=desktop(target,'desktop')
  if a:
   for x,y in zip(a,c):
    diff=ImageChops.difference(*(Image.open(BytesIO(z)).convert('RGB') for z in (x,y)))
    print('pixel comparison',diff.getbbox(),'max channel delta',max(e[1] for e in diff.getextrema()))
    assert max(e[1] for e in diff.getextrema())<=1
 b.close()
