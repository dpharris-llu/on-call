"""Run against a served game with Python Playwright and Chromium."""
import os,shutil
from playwright.sync_api import sync_playwright
base=os.getenv('GAME_URL','http://127.0.0.1:8093/')
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'))
 for unit in ['eye','ed','ward','blantyre','rt','cardio']:
  for w in [390,1300]:
   t=b.new_page(viewport={'width':w,'height':860})
   errors=[]
   t.on('pageerror',lambda e:errors.append(str(e)))
   t.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
   t.set_default_timeout(8000)
   t.goto(base)
   t.locator('[data-unit='+unit+']').click()
   t.wait_for_url('**/?unit='+unit)
   t.wait_for_selector('section .go')
   assert t.evaluate("performance.getEntriesByType('resource').filter(e=>e.name.endsWith('.jpg')).length")==1
   for _ in range(5):t.click('section .go')
   t.click('dialog .go')
   for i in range(4):
    if i==1 and unit=='blantyre' and w==1300:t.click('[data-safe=safe]')
    t.click('[data-door="'+str(i)+'"]')
   t.click('section .go')
   for k in (['touch','safe'] if unit=='blantyre' and w!=1300 else [])+['intro','curtain','name','band']+(['fix'] if unit=='blantyre' else [])+['rub','touch']:t.click('[data-safe='+k+']')
   print(unit,t.inner_text('h1'))
   if unit=='eye':
    t.get_by_role('button',name='Chart',exact=True).first.click();assert 'Daniel Reed' in t.inner_text('dialog');t.click('dialog form button')
    for a in ['onset','side','page','listen','ride']:t.click('[data-action='+a+']')
    t.get_by_role('button',name='Exam',exact=True).click()
    t.click('#images');t.evaluate("document.querySelector('.sheet').decode()")
    t.click('text=Return to case')
    for a in ['acuity','field','pupils','fundus']:t.click('[data-action='+a+']')
    t.click('#compare')
    t.evaluate("Promise.all([...document.querySelectorAll('.viewport img')].map(i=>i.decode()))")
    assert t.locator('.viewport img').count()==2 and not t.locator('.guide').count()
    t.click('#plus');t.click('#pan');t.click('#mark')
    t.locator('.viewport').first.press('Enter');t.locator('.viewport').first.press('ArrowLeft')
    t.select_option('#finding',index=1);t.click('#recordFinding')
    t.wait_for_selector('.guide');assert t.locator('.target').count()==1
    t.click('text=Return to case');t.click('[data-action=oct]')
    t.evaluate("document.querySelector('.sheet').decode()");t.click('text=Return to case')
    t.click('text=Impression')
    t.locator('[data-choice]').first.click();assert t.inner_text('#feedback')
    t.locator('[data-choice]').nth(1).click()
    for a in ['explain','prognosis']:t.click('[data-action='+a+']')
    t.click('text=Disposition')
    for i in range(4):t.check('#r'+str(i))
    t.click('text=Give report');assert 'Routine discharge' in t.inner_text('#feedback');t.uncheck('#r3')
   elif unit=='cardio':
    t.click('text=Call hospitalist');assert 'in progress' in t.inner_text('dialog');t.click('dialog form button')
    for a in ['vitals','change','exam','support','ecg','labs','echo','interpret','plan','repeat','explain']:
     t.click('[data-action='+a+']')
     if a in ['interpret','plan']:
      good=int(a=='interpret');t.locator('[data-choice]').nth(1-good).click();assert t.inner_text('#advice');t.locator('[data-choice]').nth(good).click()
    t.click('text=Call hospitalist')
    for i in range(3):t.check('#r'+str(i))
   elif unit=='rt':
    for a in ['team','vitals','exam','support','order','oxygen']:t.click('[data-action='+a+']')
    t.locator('#paper .option').first.click();assert t.inner_text('#feedback')
    t.locator('#paper .option').nth(1).click()
    for a in ['repeat','update']:t.click('[data-action='+a+']')
    t.click('text=Give handoff')
    for i in range(3):t.check('#r'+str(i))
   elif unit!='ed':
    for a in ['team','vitals','exam','support','update','repeat']:t.click('[data-action='+a+']')
    t.click('text=Give handoff')
    for i in range(3):t.check('#r'+str(i))
   else:
    for a in ['vitals','test','team','protocol','repeat']:
     t.click('button[onclick="clinical(\''+a+'\')"]')
     if a in ['test','protocol']:t.click('#ready')
    t.click('text=Give handoff')
    for k in 'sbar':t.check('input[value='+k+']')
   t.click('text=Send report' if unit=='cardio' else 'text=Give report');print(t.inner_text('h1'),t.evaluate('document.body.scrollWidth'));assert 'Safety decisions' in t.inner_text('dialog')
   assert t.inner_text('h1')=='Shift complete'
   if unit=='eye':assert t.locator('dialog a[href]').count()==3
   assert not errors,errors
   t.evaluate("Promise.all(pics.map(async src=>{let image=new Image();image.src=src;await image.decode()}))")
   t.close()
