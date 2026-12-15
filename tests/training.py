import os, shutil
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    b = p.chromium.launch(executable_path=shutil.which('chromium'))
    for width in (390, 1360):
        t = b.new_page(viewport=dict(width=width, height=850))
        errors = []
        t.on('pageerror', lambda e: errors.append(str(e)))
        t.goto(os.getenv('GAME_URL','http://127.0.0.1:8093/'))
        with t.expect_popup() as opened:
            t.click('text=Clinical Training Center')
        t=opened.value
        t.on('pageerror',lambda e: errors.append(str(e)))
        t.wait_for_selector('.hero')
        t.click('.hero a')
        t.click('.tile')
        t.click('text=Next term')
        t.click('text=Skip to check')
        t.wait_for_selector('.choice')
        t.evaluate("""() => {
          const check=v=>{if(!v)throw Error(main.innerText)}
          const fit=()=>check(document.body.scrollWidth<=innerWidth)
          check(new Set(all.map(t=>t.word)).size===72)
          function run(){
            while(index<queue.length){
              fit()
              const [t,k]=queue[index]
              if(k==='spell'){
                $('input').value=t.word
                $('form').requestSubmit()
              }else if(k==='build'){
                for(const [p] of t.parts) [...document.querySelectorAll('#builder button:enabled')].find(b=>b.textContent===clean(p)).click()
                $('#builder .primary').click()
              }else [...document.querySelectorAll('.choice')].find(b=>b.textContent===(k==='term'?t.word:t.meaning)).click()
              check(results.at(-1).ok)
              if(mode!=='exam')$('article .primary').click()
            }
            fit()
          }
          for(let i=0;i<12;i++){start('check',i);run()}
          start('exam');run()
          check(state.done.length===12&&state.best===24)
          start('build');run()
          for(let i=0;i<12;i++){lesson(i);fit();check(!!document.querySelector('figure'));document.querySelector('button.dot')?.click()}
          start('visual');run();check(results.length===12)
          liverLab();pickOrgan(0);liverLab(2);run();check(main.innerText.includes('Explain hepatomegaly'))
          start('check',0)
          $('.choice[onclick^="answer(false"]').click()
        }""")
        t.reload()
        t.click('#count')
        t.wait_for_selector('input')
        t.fill('input',t.evaluate('queue[0][0].word'))
        t.press('input','Enter')
        t.click('text=See results')
        assert t.evaluate('state.miss.length===0 && state.best===24')
        t.click('nav a[href="#library"]')
        t.fill('input','glyc')
        assert t.locator('details').count()==2
        assert not errors, errors
        print(width,'passed')
