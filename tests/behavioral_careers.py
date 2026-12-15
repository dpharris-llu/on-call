import os,shutil
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'))
 for w in [390,1360]:
  t=b.new_page(viewport={'width':w,'height':850})
  errors=[]
  t.on('pageerror',lambda e:errors.append(str(e)))
  t.set_default_timeout(6000)
  t.goto(os.getenv('GAME_URL','http://localhost:8097/')+'careers/')
  t.click('a[href="./behavioral/"]')
  t.wait_for_selector('.opening')
  t.screenshot(path='/tmp/sbh'+str(w)+'.jpg')
  t.click('text=Meet Mateo')
  t.locator('.answer').first.click()
  t.click('text=Try the work')
  t.evaluate("""async()=>{
    function fit(){if(document.body.scrollWidth>innerWidth)throw Error(main.innerText)}
    for(const u of ['people.jpg','scan.png','../../public-health/people.jpg']){let im=new Image();im.src=u;await im.decode()}
    for(let i=0;i<7;i++){
      for(let j=0;j<3;j++){shadow(i);respond(i,j);fit()}
      task(i);let a=stories[i].answer
      for(const k of [...a].reverse())add(i,k)
      check(i);if(!main.textContent.includes('Rebuild'))throw Error('retry')
      task(i);for(const k of a)add(i,k)
      check(i);$('#result button').click();fit()
      if(!main.textContent.includes(stories[i].action))throw Error('end')
      stamp(i,2)
    }
    compare(3,4);fit();roles();fit();host();fit();path();fit();passport();fit()
  }""")
  t.click('#pass')
  t.reload()
  t.wait_for_selector('text=7 of 7 visits')
  t.click('text=Compare my first two')
  t.wait_for_selector('select')
  assert len(t.locator('select').all())==2
  assert not errors,errors
  print(w,'passed')
