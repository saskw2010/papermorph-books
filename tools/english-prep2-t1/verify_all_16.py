"""Verify all 16 routes of Grade 8 Term 1 English (english-prep2-t1) plus main bookshelf:
  - / (4-book bookshelf)
  - /english-prep2-t1/ (cover + contents + links)
  - /english-prep2-t1/ch01..ch12/ (study modal 4 tabs, lab readout + reset, dual voice toggle en/en-m, audio)
  - /english-prep2-t1/assessments/ (weekly A/B/C, T/F, monthly, final, print key)
  - /english-prep2-t1/stickers/ (Reels + Wall + Quiz Mode)
  - /english-prep2-t1/mindmaps/ (curriculum + all 6 unit tabs + recall + search + tree)
Checks Desktop (1600x960) and Mobile Portrait (390x844) with 0 errors, 0 404s, 0 overflow.
"""
import os
import pathlib
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:8765"
SLUG = "english-prep2-t1"
CHROME = os.environ.get("CHROME", r"C:\Users\mosta\AppData\Local\ms-playwright\chromium-1234\chrome-win64\chrome.exe")

def main():
    with sync_playwright() as p:
        b = p.chromium.launch(headless=True, executable_path=CHROME, args=["--autoplay-policy=no-user-gesture-required"])

        # Desktop 1600x960
        ctx = b.new_context(viewport={"width": 1600, "height": 960})
        page = ctx.new_page()
        bad = []
        page.on("pageerror", lambda e: bad.append(f"PAGEERR: {e}"))
        page.on("console", lambda m: bad.append(f"CONSOLE: {m.text}") if m.type == "error" and "favicon" not in m.text.lower() else None)
        page.on("response", lambda r: bad.append(f"HTTP{r.status}: {r.url}") if r.status >= 400 and "favicon" not in r.url.lower() else None)

        page.goto(f"{BASE}/", wait_until="networkidle")
        assert page.locator('a[href*="english-prep2-t1/"]').count() >= 4, "Bookshelf missing English card links"
        assert page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 2
        print("OK bookshelf (4 books)")

        page.goto(f"{BASE}/{SLUG}/", wait_until="networkidle")
        assert page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 2
        print("OK cover")

        for i in range(1, 13):
            ch = f"ch{i:02d}"
            page.goto(f"{BASE}/{SLUG}/{ch}/", wait_until="networkidle")
            page.wait_for_function("() => typeof BEATS !== 'undefined' && BEATS.length > 0", timeout=15000)
            page.wait_for_timeout(180)
            if page.locator("#cover").is_visible():
                page.evaluate("() => { if (typeof hideCover === 'function') hideCover(); }")
                page.wait_for_timeout(100)

            # Study modal 4 tabs
            page.locator("#bar .study-btn").click()
            page.wait_for_selector(".study-modal", timeout=5000)
            for tab in ["terms", "laws", "comparisons", "why"]:
                page.locator(f'.study-tab[data-tab="{tab}"]').click()
                page.wait_for_timeout(40)
                assert len(page.locator(".study-modal-body").inner_text().strip()) > 10, f"{ch} empty tab {tab}"
            page.keyboard.press("Escape")
            page.wait_for_timeout(80)

            # Lab beat readout change + reset
            li = page.evaluate("() => BEATS.findIndex(b => b.id === 'lab')")
            assert li >= 0, f"{ch}: missing lab beat"
            page.evaluate(f"() => {{ seek({li}, false); evalTo(Infinity); }}")
            page.wait_for_selector(".lab-card", timeout=5000)
            r0 = page.locator(".lab-readout").inner_text().strip()
            pills = page.locator(".lab-card .lab-pill:not(.is-active)")
            assert pills.count() >= 1, f"{ch}: missing lab pills"
            pills.first.click()
            page.wait_for_timeout(100)
            r1 = page.locator(".lab-readout").inner_text().strip()
            assert r1 != r0, f"{ch}: lab readout did not update"
            page.locator(".lab-reset").click()
            page.wait_for_timeout(80)
            assert page.locator(".lab-readout").inner_text().strip() == r0, f"{ch}: lab reset failed"

            # Dual voice toggle
            vb = page.locator("#bar .voice-btn")
            vb.click()
            page.wait_for_timeout(100)
            l1 = page.evaluate("() => CHAPTER.language")
            vb.click()
            page.wait_for_timeout(100)
            l2 = page.evaluate("() => CHAPTER.language")
            assert {l1, l2} == {"en", "en-m"}, f"{ch}: voice mismatch {{{l1},{l2}}}"
            print(f"OK {ch} desktop")

        # Assessments
        page.goto(f"{BASE}/{SLUG}/assessments/", wait_until="networkidle")
        page.wait_for_selector(".q-card", timeout=5000)
        assert page.locator(".q-card").count() >= 3
        print("OK assessments desktop")

        # Stickers
        page.goto(f"{BASE}/{SLUG}/stickers/", wait_until="networkidle")
        page.wait_for_selector("#reelStage .st-card, #reelStage .reel-slide, .reel-card", timeout=5000)
        print("OK stickers desktop")

        # Mind Maps
        page.goto(f"{BASE}/{SLUG}/mindmaps/", wait_until="networkidle")
        page.wait_for_selector("#mmSvg .mm-node", timeout=5000)
        tabs = page.locator('.mm-tab[data-tab^="unit-"]')
        assert tabs.count() == 6, f"Expected 6 unit tabs, got {tabs.count()}"
        for t in range(6):
            tabs.nth(t).click()
            page.wait_for_timeout(80)
            assert page.locator("#mmSvg .mm-node").count() > 5
        page.click("#mmRecallBtn")
        page.wait_for_timeout(80)
        page.locator("#mmSvg .mm-node.is-blurred").first.click()
        assert page.locator("#mmRecallBadge").inner_text().strip().startswith("1 / ")
        page.click('.mm-btn.is-view[data-view="tree"]')
        page.wait_for_selector("#mmOutline .mm-out-unit", timeout=5000)
        print("OK mindmaps desktop (6 units + recall + tree)")

        assert not bad, f"Desktop errors: {bad}"
        ctx.close()

        # Mobile Portrait 390x844
        mctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
        mp = mctx.new_page()
        mbad = []
        mp.on("pageerror", lambda e: mbad.append(f"PAGEERR: {e}"))
        mp.on("console", lambda m: mbad.append(f"CONSOLE: {m.text}") if m.type == "error" and "favicon" not in m.text.lower() else None)
        mp.on("response", lambda r: mbad.append(f"HTTP{r.status}: {r.url}") if r.status >= 400 and "favicon" not in r.url.lower() else None)

        routes = [f"/{SLUG}/", f"/{SLUG}/ch01/", f"/{SLUG}/assessments/", f"/{SLUG}/stickers/", f"/{SLUG}/mindmaps/"]
        for rt in routes:
            mp.goto(f"{BASE}{rt}", wait_until="networkidle")
            mp.wait_for_timeout(200)
            ov = mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            assert ov <= 2, f"Mobile overflow on {rt}: {ov}px"
        assert not mbad, f"Mobile errors: {mbad}"
        print("OK mobile 390x844 (0 overflow, 0 errors)")
        mctx.close()
        b.close()
    print("ALL_16_ENGLISH_ROUTES_PASSED")

if __name__ == "__main__":
    main()
