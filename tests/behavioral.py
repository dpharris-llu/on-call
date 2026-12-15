import os,shutil
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=shutil.which('chromium'))
    for w in [390,1360]:
        t=b.new_page(viewport={'width':w,'height':860})
        errors=[]
        t.on('pageerror',lambda e: errors.append(str(e)))
        t.set_default_timeout(6000)
        t.goto(os.getenv('GAME_URL','http://localhost:8097/'))
        t.click('[data-unit=behavioral]')
        t.wait_for_selector('section .go')
        for i in range(6):
            assert t.locator('#examine button').count()==3
            t.click('section .go')
            if i==4:t.click('#paper .go')
        f=t.frame_locator('#visit')
        f.locator('.choice').first.click()
        f.locator('.choice').nth(1).click()
        before=f.locator('#log').inner_text()
        t.locator('nav button').nth(2).click()
        t.locator('nav button').last.click()
        assert f.locator('#log').inner_text()==before
        assert t.evaluate('document.body.scrollWidth<=innerWidth')
        for link in t.locator('.centers a').all():
            with t.expect_popup() as page:link.click()
            page.value.wait_for_selector('main h1')
            page.value.close()
        assert not errors,errors
        print(w,'passed')
