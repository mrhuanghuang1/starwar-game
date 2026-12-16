"""Browser and Worker smoke checks. Test writes are restricted to the local emulator."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os,re
from urllib.parse import urlsplit
site=os.getenv('SITE','http://127.0.0.1:8788/').rstrip('/')+'/'
local=urlsplit(site).hostname=='127.0.0.1'
out=Path('checks')
out.mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',headless=True,args=['--enable-webgl','--ignore-gpu-blocklist','--mute-audio'])
 def launch(mobile=False,offline=False):
  errors=[]; calls=[]
  p=b.new_page(viewport=({'width':844,'height':390} if mobile else {'width':1280,'height':720}),
       has_touch=mobile,is_mobile=mobile,device_scale_factor=1)
  p.on('pageerror',lambda e:errors.append(str(e)[:220]))
  p.on('response',lambda r:calls.append((urlsplit(r.url).path,r.status)) if '/api/ranks' in r.url else None)
  if offline:p.route(re.compile(r'/api/ranks(?:/|$)'),lambda route:route.fulfill(status=503,body='{}',content_type='application/json'))
  p.goto(site,wait_until='domcontentloaded',timeout=45000)
  p.locator('#raceOpen').wait_for(timeout=45000)
  assert not calls
  return p,errors,calls
 def panel(p,mobile,offline=False):
  tap=lambda sel: p.locator(sel).tap() if mobile else p.locator(sel).click()
  p.wait_for_function('!document.getElementById("launch").disabled',timeout=65000)
  which='phone' if mobile else 'pc'
  if not offline:p.screenshot(path=out/('ranking-menu-'+which+'.png'))
  tap('#raceOpen')
  p.wait_for_function("!document.getElementById('raceRefresh').disabled")
  if offline:assert '暂时' in p.inner_text('#raceList')
  else:assert '暂时' not in p.inner_text('#raceList')
  assert p.evaluate('raceBoard.open && raceBoard.scrollWidth<=raceBoard.clientWidth+1')
  p.screenshot(path=out/('ranking-'+which+('-offline' if offline else '')+'.png'))
  p.fill('#raceName','<test>');tap('#raceSave');assert '请输入' in p.inner_text('#raceInfo')
  p.fill('#raceName','星港测试');tap('#raceSave');assert '已保存' in p.inner_text('#raceInfo')
  tap('#raceClose');assert not p.is_visible('#raceBoard')
  tap('#jump')
  p.wait_for_function('document.body.classList.contains("ingame")')
 def event(p,kind,ms):
  assert local and urlsplit(p.url).hostname=='127.0.0.1'
  p.evaluate("""([kind,ms])=>document.dispatchEvent(new CustomEvent('earth:run',{detail:{
    kind,ms,won:kind==='finish',phase:3,nodes:3,shield:0,hull:kind==='finish'?0:100,
    hits:kind==='finish'?65:50,shots:89,kills:5,home:83
  }}))""",[kind,ms])
 def wait_call(p,calls,path,code):
  for _ in range(160):
   if ('/api/ranks/'+path,code) in calls:return
   p.wait_for_timeout(100)
  raise AssertionError(calls)
 p,errors,calls=launch()
 panel(p,False)
 wait_call(p,calls,'start',200)
 assert not errors,errors
 print('menu and battle start OK',calls)
 if local:
  # Real clock and real D1 on localhost. No synthetic victories on the public site.
  p.wait_for_timeout(12200)
  event(p,'split',12300)
  wait_call(p,calls,'split',200)
  p.wait_for_timeout(8300)
  event(p,'finish',20600)
  wait_call(p,calls,'finish',200)
  p.wait_for_function("JSON.parse(localStorage.getItem('earth.guard.record.v1')).tag")
  assert not errors,errors
  print('local D1 saved',calls)
 p.close()
 p,errors,calls=launch(True)
 panel(p,True)
 wait_call(p,calls,'start',200)
 assert not errors,errors
 print('touch menu and battle start OK',calls)
 p.close()
 if local:
  p,errors,calls=launch(True,True)
  panel(p,True,True);wait_call(p,calls,'start',503)
  event(p,'split',80000);event(p,'finish',130000)
  p.wait_for_function("JSON.parse(localStorage.getItem('earth.guard.record.v1')).best===130000")
  assert p.evaluate('document.body.classList.contains("ingame") && raceNote.textContent.includes("仅保存至本机")')
  assert not errors,errors
  print('unavailable API + local best OK',calls)
 b.close()
