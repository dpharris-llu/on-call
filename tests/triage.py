import os, shutil
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'))
 for w in [1360,390]:
  t=b.new_page(viewport={'width':w,'height':860})
  errors=[]
  t.on('pageerror',lambda e:errors.append(str(e)))
  t.set_default_timeout(5000)
  t.goto(os.getenv('GAME_URL','http://127.0.0.1:8093/'))
  t.click('[data-unit=triage]')
  t.wait_for_selector('.tile')
  def assess(k,level):
   t.click('[data-person="'+str(k)+'"]')
   if level!=0:
    t.click('[data-check=quote]');t.click('[data-check=v]')
    t.click('text=Prepare for safe contact')
   t.click('[data-level="'+str(level)+'"]')
   t.click('text=Continue shift')
  for k,level in [(1,0),(2,1),(3,1),(0,2),(3,0),(4,0),(5,1),(7,1),(6,2),(11,0),(9,1),(8,1),(10,2),(9,0)]:assess(k,level)
  assert '12 of 12' in t.inner_text('main') and '2 of 2' in t.inner_text('main')
  assert t.evaluate('document.body.scrollWidth')<=w
  t.click('text=Practice again');assert t.locator('#paper .case').count()==12
  t.locator('#paper .case').nth(1).click()
  assess(1,2)
  assert '1 undertriaged' in t.inner_text('main')
  print(w,errors);assert not errors
