import os, shutil
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=shutil.which("chromium"), args=["--no-sandbox"])
    for width in [1250,390]:
        page = b.new_page(ignore_https_errors=True,viewport={"width":width,"height":880})
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(os.getenv("GAME_URL","http://localhost:8097/")+"step1/")
        page.screenshot(path=f"/tmp/round{width}.png")
        page.get_by_text("Join rounds with sound").click()
        page.wait_for_function("document.querySelector('#briefing').currentTime>0")
        assert not page.locator("audio").count()
        if width == 390:
            page.get_by_text("Skip to interview").click()
        else:
            page.wait_for_function("document.querySelector('#briefing').textTracks[0].cues?.length === 6")
            page.locator("#briefing").evaluate("v=>v.currentTime=v.duration-0.5")
        page.wait_for_selector(".choices button")
        def choose(i):
            page.locator(".choices button").nth(i).click()
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        choose(0)
        choose(-1)
        choose(1)
        choose(0)
        choose(2)
        choose(0)
        choose(0)
        page.wait_for_function("document.querySelector('video').currentTime>0")
        choose(0)
        choose(2)
        choose(0)
        choose(0)
        assert "After rounds" in page.inner_text("main")
        assert not errors,errors
        print(width,"passed")
    b.close()
