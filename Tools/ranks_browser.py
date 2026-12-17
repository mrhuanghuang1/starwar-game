"""Real Chrome smoke checks. Public checks are read-only. Only loopback sees test runs."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlsplit
import json,os,re,secrets
site=os.getenv('SITE','http://127.0.0.1:8788/').rstrip('/')+'/'
local=urlsplit(site).hostname=='127.0.0.1'
out=Path('checks')
out.mkdir(exist_ok=True)
legacy={'id':secrets.token_hex(16),'callsign':'飞行员-旧版','best':193319}
with sync_playwright() as pw:
 args=['--enable-webgl','--ignore-gpu-blocklist','--mute-audio']
 if not local and os.getenv('HTTPS_PROXY'):args.append('--proxy-server='+os.getenv('HTTPS_PROXY'))
 b=pw.chromium.launch(channel='chrome',headless=True,args=args)
 def debug(route):
  # Expose the game's existing review controls in this local test page only.
  assert local and urlsplit(route.request.url).hostname=='127.0.0.1'
  res=route.fetch()
  js,n=re.subn(r'[\w$]+&&\(window\.r=','true&&(window.r=',res.text(),count=1)
  assert n==1
  route.fulfill(response=res,body=js)
 def launch(phone=False,offline=False,old=False):
  errors=[];calls=[]
  p=b.new_page(viewport=({'width':844,'height':390} if phone else {'width':1440,'height':810}),
       has_touch=phone,is_mobile=phone,device_scale_factor=1)
  p.on('pageerror',lambda e:errors.append(str(e)[:220]))
  p.on('response',lambda r:calls.append((urlsplit(r.url).path,r.status)) if '/api/ranks' in r.url else None)
  if local:
   p.route('**/flight-*.js',debug)
   if old:p.add_init_script("localStorage.setItem('earth.guard.record.v1',"+json.dumps(json.dumps(legacy))+");")
   if offline:p.route(re.compile(r'/api/ranks(?:/|$)'),lambda route:route.fulfill(status=503,body='{}',content_type='application/json'))
  else:
   p.route('**/api/ranks**',lambda r:r.continue_() if r.request.method=='GET' else r.abort())
  p.goto(site,wait_until='domcontentloaded',timeout=60000)
  assert urlsplit(p.url).hostname==urlsplit(site).hostname
  p.locator('#starRanks').wait_for(timeout=45000)
  p.wait_for_function("!document.querySelector('#launch').disabled && !document.querySelector('#srRows').innerText.includes('读取')",timeout=90000)
  assert p.inner_text('.sr-title b')=='TOP 30' and not p.locator('#raceOpen').count()
  if offline:assert '暂时' in p.inner_text('#srRows')
  else:
   assert ('/api/ranks',200) in calls,calls
   if not local:assert 0<p.locator('#srRows .sr-item').count()<=30
  assert not errors,errors
  assert p.evaluate("starRanks.scrollWidth<=starRanks.clientWidth+1 && starRanks.getBoundingClientRect().left>document.querySelector('#launch').getBoundingClientRect().right")
  p.wait_for_timeout(500)
  p.screenshot(path=out/('ranks-'+('offline' if offline else 'phone' if phone else 'pc')+'.png'))
  return p,errors,calls
 def wait_call(p,calls,path):
  for _ in range(100):
   if ('/api/ranks/'+path,200) in calls:return
   p.wait_for_timeout(100)
  raise AssertionError(calls)
 def begin(p,phone=False):
  tap=lambda s:p.locator(s).tap() if phone else p.locator(s).click()
  tap('#jump')
  p.locator('#pilotName[open]').wait_for(timeout=5000)
  if not local:
   tap('#cancelName')
   assert p.is_visible('#menu')
   return
  p.fill('#callsign','<test>');tap('#saveName');assert '请输入' in p.inner_text('#validMsg')
  p.fill('#callsign','试飞');tap('#saveName')
  p.wait_for_function("document.body.classList.contains('ingame')")
  assert p.evaluate("JSON.parse(localStorage.getItem('earth.guard.record.v2')).name")=='试飞'
 for phone in (False,True):
  p,errors,calls=launch(phone)
  begin(p,phone)
  if local:
   wait_call(p,calls,'start')
   if phone:
    p.evaluate("sim.changePhase(2);sim.brokenNodes=2;sim.fail('任务中止');sim.failedAt-=3.01")
    wait_call(p,calls,'progress')
    p.locator('#results .sr-item.own').wait_for(timeout=6000)
    assert '破盾 2/3' in p.inner_text('#results .sr-item.own')
    assert p.locator('#pilotDeck #mission #task').count()==1
   else:
    # Let real signed segment timers elapse without playing a full round.
    p.wait_for_timeout(12400)
    p.evaluate('sim.t=977/60+12.4;sim.shots=100;sim.hits=56;sim.changePhase(3)')
    wait_call(p,calls,'split')
    p.wait_for_timeout(8300)
    p.evaluate('sim.t=977/60+20.7;sim.hits+=10;sim.damageBody(sim.body.max,true)')
    wait_call(p,calls,'finish')
    p.evaluate('sim.t=sim.solvedAt+8.6')
    p.locator('#results .sr-item.own').wait_for(timeout=6500)
    assert '地球守住了' in p.inner_text('#heroTitle')
    assert '00:20.' in p.inner_text('#results .sr-item.own')
   p.wait_for_timeout(600)
   p.screenshot(path=out/('ranks-result-'+('phone' if phone else 'pc')+'.png'))
   p.click('#leave');p.locator('#menu #starRanks').wait_for()
   assert '试飞' in p.inner_text('.sr-personal')
  else:assert calls==[('/api/ranks',200)],calls
  assert not errors,errors
  print('phone' if phone else 'desktop','OK',calls,flush=True)
  p.close()
 if local:
  p,errors,calls=launch(old=True)
  p.click('.sr-personal');assert p.is_checked('#linkOld')
  p.fill('#callsign','试飞');p.click('#saveName')
  p.wait_for_selector('.sr-item.own .sr-import')
  assert '03:13.319' in p.inner_text('.sr-item.own')
  p.click('.sr-personal');assert not p.is_visible('#linkPrompt')
  p.fill('#callsign','新代号');p.click('#saveName')
  p.wait_for_function("document.querySelector('.sr-item.own').textContent.includes('新代号')")
  assert json.loads(p.evaluate("localStorage.getItem('earth.guard.record.v1')"))==legacy
  assert not errors and p.locator('.sr-item.own').count()==1,errors
  print('v1 import and rename OK',flush=True);p.close()
  p,errors,calls=launch(offline=True)
  begin(p);p.wait_for_timeout(400)
  assert not errors and p.evaluate("debug.app==='play'"),errors
  print('D1 unavailable, battle started OK',flush=True);p.close()
 b.close()
