import os,shutil
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=shutil.which('chromium'))
    for w in [390,1360]:
        t=b.new_page(viewport={'width':w,'height':850})
        errors=[]
        t.on('pageerror',lambda e: errors.append(str(e)))
        t.set_default_timeout(7000)
        t.goto(os.getenv('GAME_URL','http://localhost:8097/')+'careers/')
        t.click('text=Explore campus')
        assert t.locator('.pin').count()==6
        t.click('.pin')
        t.click('.heart')
        t.click('nav >> text=Careers')
        for q in ['IT','HR','revenue cycle']:
            t.fill('input',q)
            assert t.locator('.profile').count()
        t.click('nav >> text=Follow Maya')
        t.click('text=Start at')
        t.wait_for_selector('.shift')
        t.evaluate("""()=>{
          const check=()=>{if(document.body.scrollWidth>innerWidth)throw Error(main.innerText)}
          for(const r of roles){
            shadow(r)
            for(const j of [0,1]){
              check()
              const options=[...document.querySelectorAll('.answer')]
              options.find(b=>b.textContent!==r.tasks[j][1]).click()
              if(!$('#reply').textContent.includes('Try again'))throw Error('retry')
              options.find(b=>b.textContent===r.tasks[j][1]).click()
              $('#reply button').click()
            }
            check()
            if(!main.textContent.includes(r.tryIt))throw Error('pathway')
            stamp(r.i,3)
          }
        }""")
        t.click('#pass')
        t.reload()
        t.wait_for_selector('text=All twelve stamps earned!')
        assert t.locator('.stamp').count()==12 and t.locator('.profile').count()==1
        assert not errors,errors
        print(w,'passed')
