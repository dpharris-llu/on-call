import os,shutil
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=shutil.which('chromium'))
    for w in [390,1360]:
        t=b.new_page(viewport={'width':w,'height':850})
        errors=[]
        t.on('pageerror',lambda e: errors.append(str(e)))
        t.on('dialog',lambda d:d.accept())
        t.set_default_timeout(5000)
        t.goto(os.getenv('GAME_URL','http://localhost:8097/'))
        t.click('text=Public Health Practice')
        t.click('text=Enter Arroyo')
        def fit():
            assert t.evaluate("document.body.scrollWidth<=innerWidth")
        fit()
        t.click('text=Compare visit rates')
        fit()
        t.click('button:text-is("Arroyo")')
        t.click('nav >> text=Map')
        for i in [2,4,1,6]:
            t.locator('.pin').nth(i).click()
            t.click('text=Observe demeanor')
            if i==2:t.locator('.choice').last.click()
            t.locator('.choice').first.click()
            t.locator('.choice').first.click()
            t.click('text=Close ×')
        t.click('nav >> text=Evidence')
        for x in t.locator('input').all():x.check()
        t.click('text=Draft proposal')
        t.locator('[name=claim]').nth(1).check()
        t.locator('[name=metric]').nth(1).check()
        for i in [0,4,6,8]:t.locator('input[type=checkbox]').nth(i).check()
        assert t.locator('input[type=checkbox]').nth(3).is_disabled()
        fit()
        t.click('text=Submit plan')
        t.click('text=Advance to Year 1')
        t.click('text=Advance to Year 3')
        t.wait_for_selector('text=Case complete')
        fit()
        assert not errors,errors
        print(w,'passed')
