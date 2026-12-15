import os,shutil
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'))
 for width in (390,1360):
  t=b.new_page(viewport=dict(width=width,height=860))
  errors=[]
  t.on('pageerror',lambda e:errors.append(str(e)))
  t.set_default_timeout(6000)
  base=os.getenv('GAME_URL','http://localhost:8097/')
  t.goto(base+'laboratory/')
  def route(k):
   t.evaluate('k=>location.hash=k',k)
   t.wait_for_function('k=>location.hash==="#"+k',arg=k)
   t.wait_for_timeout(100)
  def answer(i):
   t.wait_for_selector('#options')
   if t.locator('.verify').count():
    t.click('.verify')
    assert t.locator('#options button').first.is_disabled()
    for n in ([0,1,2] if i==0 else [3]): t.click('[data-item="'+str(n)+'"]')
    t.click('.verify')
   t.locator('#options button').nth(i).click()
   t.wait_for_selector('#feedback a')
   assert t.evaluate('document.body.scrollWidth<=innerWidth')
  route('report')
  t.wait_for_selector('text=Why is Maya so tired?')
  t.click('text=Receive specimens')
  t.locator('#options button').first.click()
  answer(1);t.click('#feedback a');answer(0);t.click('#feedback a')
  def focus():
   t.wait_for_function("()=>document.querySelector('#guide')?.textContent.includes('Adjust focus')")
   t.evaluate("()=>{for(const [k,v] of [['f',60],['l',100]]){const el=document.getElementById(k);el.value=v;el.dispatchEvent(new Event('input'))}}")
  focus()
  t.click('[data-z="2"]')
  t.locator('canvas').scroll_into_view_if_needed()
  r=t.locator('canvas').bounding_box()
  t.mouse.click(r['x']+r['width']*.175,r['y']+r['height']*.636)
  t.click('[data-answer="0"]')
  t.click('#readout a.primary')
  answer(2);t.click('#feedback a');answer(1);t.click('#feedback a')
  t.wait_for_selector('text=What Maya hears')
  route('tour')
  for j in range(6):t.locator('.pin').nth(j).click()
  for k,i in [('bank',1),('director',1),('huddle',0),('tissue',0)]:
   route(k);answer(i)
  route('histology');focus();t.click('.hint');t.click('.center');t.click('[data-answer="1"]')
  t.wait_for_selector('#readout a.primary')
  assert not errors,errors
  print(width,'passed')
