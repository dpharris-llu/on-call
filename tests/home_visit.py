import os,shutil
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'))
 for w in [390,1360]:
  t=b.new_page(viewport={'width':w,'height':860})
  errors=[]
  t.on('pageerror',lambda e:errors.append(str(e)))
  t.set_default_timeout(4500)
  t.goto(os.getenv('GAME_URL','http://localhost:8097/'))
  t.click('[data-unit=home]')
  def click(part):t.get_by_role('button',name=part).first.click()
  click('Knock');click('I promise');click('I’m your');click('Clean hands')
  t.wait_for_selector('.dot')
  t.evaluate("""async()=>{for(let s of scenes){let im=new Image();im.src=s.url;await im.decode();if(im.naturalWidth!==s.w)throw Error(s.url)}}""")
  def note(title):
   click(title);click('Ask Elena');click('Document finding')
   t.wait_for_function("dialog.onclose===null")
  note('Family photographs')
  click('Mateo’s room');click('Respect that')
  note('Wall below sill');note('Inhaler')
  click('Walk the neighborhood');click('Step outside')
  note('Sidewalk')
  click('Juniper Park');note('Goal')
  click('Compare walking routes')
  click('Cedar via');click('Review evidence')
  click('Possible exposures');click('Build plan')
  t.locator('article button').nth(6).click();click('Acknowledge')
  for i in [0,1,2]:
   t.locator('article button').nth(i).click();click('Agree on this step')
  click('Complete visit')
  for i in range(3):click('Advance to day')
  click('ED use was lower');assert 'Seasonal' in t.inner_text('#interpret')
  assert 'Other families' in t.inner_text('main')
  assert t.evaluate('document.body.scrollWidth<=innerWidth')
  assert not errors, errors
  print(w,'passed')
