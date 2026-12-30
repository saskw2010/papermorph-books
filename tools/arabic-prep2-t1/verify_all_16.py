"""Verify all 16 routes of Grade 8 Term 1 Arabic Language (arabic-prep2-t1) + 6-book portal + back links:
  - / (6 books incl. arabic-prep2-t1)
  - /science-prep2-t1/ (verify new back-to-landing link href="../")
  - /arabic-prep2-t1/ (verify back-to-landing link href="../")
  - /arabic-prep2-t1/ch01..ch12/ (study modal 4 tabs, lab pills + readout + reset, dual voice toggle ar/ar-m, .bar-home href="../../")
  - /arabic-prep2-t1/assessments/
  - /arabic-prep2-t1/stickers/
  - /arabic-prep2-t1/mindmaps/ (curriculum + 3 unit tabs + recall + tree)
Desktop 1600x960 + Mobile 390x844, 0 errors, 0 404s, 0 overflow.
"""
import os
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:8765"
SLUG = "arabic-prep2-t1"
CHROME = os.environ.get("CHROME", r"C:\Users\mosta\AppData\Local\ms-playwright\chromium-1234\chrome-win64\chrome.exe")

def main():
    with sync_playwright() as p:
        b = p.chromium.launch(headless=True, executable_path=CHROME, args=["--autoplay-policy=no-user-gesture-required"])

        ctx = b.new_context(viewport={"width": 1600, "height": 960})
        page = ctx.new_page()
        bad = []
        page.on("pageerror", lambda e: bad.append(f"PAGEERR: {e}"))
        page.on("console", lambda m: bad.append(f"CONSOLE: {m.text}") if m.type == "error" and "favicon" not in m.text.lower() else None)
        page.on("response", lambda r: bad.append(f"HTTP{r.status}: {r.url}") if r.status >= 400 and "favicon" not in r.url.lower() else None)

        page.goto(f"{BASE}/", wait_until="networkidle")
        assert page.locator(".book-card").count() == 6, "Expected 6 book cards on portal"
        assert page.locator('a[href*="arabic-prep2-t1/"]').count() >= 4
        assert page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 2
        print("OK portal (6 books)")

        page.goto(f"{BASE}/science-prep2-t1/", wait_until="networkidle")
        assert page.locator('#cover a[href="../"]').count() >= 1, "Science cover missing back-to-landing link"
        print("OK science cover back-to-landing link")

        page.goto(f"{BASE}/{SLUG}/", wait_until="networkidle")
        assert page.locator('#cover a[href="../"]').count() >= 1, "Arabic cover missing back-to-landing link"
        assert page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 2
        print("OK arabic cover")

        for i in range(1, 13):
            ch = f"ch{i:02d}"
            page.goto(f"{BASE}/{SLUG}/{ch}/", wait_until="networkidle")
            page.wait_for_function("() => typeof BEATS !== 'undefined' && BEATS.length > 0", timeout=15000)
            page.wait_for_timeout(140)
            if page.locator("#cover").is_visible():
                page.evaluate("() => { if (typeof hideCover === 'function') hideCover(); }")
                page.wait_for_timeout(80)

            assert page.locator('#bar a.bar-home[href="../../"]').count() == 1, f"{ch} missing .bar-home link"

            page.locator("#bar .study-btn:not(.bar-home)").click()
            page.wait_for_selector(".study-modal", timeout=5000)
            for tab in ["terms", "laws", "comparisons", "why"]:
                page.locator(f'.study-tab[data-tab="{tab}"]').click()
                page.wait_for_timeout(30)
                assert len(page.locator(".study-modal-body").inner_text().strip()) > 10, f"{ch} empty tab {tab}"
            page.keyboard.press("Escape")
            page.wait_for_timeout(60)

            li = page.evaluate("() => BEATS.findIndex(b => b.id === 'lab')")
            assert li >= 0, f"{ch}: missing lab beat"
            page.evaluate(f"() => {{ seek({li}, false); evalTo(Infinity); }}")
            page.wait_for_selector(".lab-card", timeout=5000)
            r0 = page.locator(".lab-readout").inner_text().strip()
            pills = page.locator(".lab-card .lab-pill:not(.is-active)")
            assert pills.count() >= 1, f"{ch}: missing lab pills"
            pills.first.click()
            page.wait_for_timeout(80)
            assert page.locator(".lab-readout").inner_text().strip() != r0, f"{ch}: lab readout stuck"
            page.locator(".lab-reset").click()
            page.wait_for_timeout(60)
            assert page.locator(".lab-readout").inner_text().strip() == r0, f"{ch}: lab reset failed"

            vb = page.locator("#bar .voice-btn")
            vb.click(); page.wait_for_timeout(80)
            l1 = page.evaluate("() => CHAPTER.language")
            vb.click(); page.wait_for_timeout(80)
            l2 = page.evaluate("() => CHAPTER.language")
            assert {l1, l2} == {"ar", "ar-m"}, f"{ch}: voice mismatch {{{l1},{l2}}}"
            print(f"OK {ch} desktop (home + modal + lab + dual voice)")

        page.goto(f"{BASE}/{SLUG}/assessments/", wait_until="networkidle")
        page.wait_for_selector(".q-card", timeout=5000)
        assert page.locator(".q-card").count() >= 3
        print("OK assessments desktop")

        page.goto(f"{BASE}/{SLUG}/stickers/", wait_until="networkidle")
        page.wait_for_selector("#reelStage .sticker-card", timeout=5000)
        print("OK stickers desktop")

        page.goto(f"{BASE}/{SLUG}/mindmaps/", wait_until="networkidle")
        page.wait_for_selector("#mmSvg .mm-node", timeout=5000)
        tabs = page.locator('.mm-tab[data-tab^="unit-"]')
        assert tabs.count() == 3
        for t in range(3):
            tabs.nth(t).click(); page.wait_for_timeout(80)
            assert page.locator("#mmSvg .mm-node").count() > 5
        page.click("#mmRecallBtn"); page.wait_for_timeout(80)
        page.locator("#mmSvg .mm-node.is-blurred").first.click()
        assert page.locator("#mmRecallBadge").inner_text().strip().startswith("1 / ")
        page.click('.mm-btn.is-view[data-view="tree"]')
        page.wait_for_selector("#mmOutline .mm-out-unit", timeout=5000)
        print("OK mindmaps desktop (3 units + recall + tree)")

        assert not bad, f"Desktop errors: {bad}"
        ctx.close()

        mctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
        mp = mctx.new_page()
        mbad = []
        mp.on("pageerror", lambda e: mbad.append(f"PAGEERR: {e}"))
        mp.on("console", lambda m: mbad.append(f"CONSOLE: {m.text}") if m.type == "error" and "favicon" not in m.text.lower() else None)
        mp.on("response", lambda r: mbad.append(f"HTTP{r.status}: {r.url}") if r.status >= 400 and "favicon" not in r.url.lower() else None)

        for rt in ["/", f"/{SLUG}/", f"/{SLUG}/ch01/", f"/{SLUG}/assessments/", f"/{SLUG}/stickers/", f"/{SLUG}/mindmaps/"]:
            mp.goto(f"{BASE}{rt}", wait_until="networkidle")
            mp.wait_for_timeout(180)
            ov = mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            assert ov <= 2, f"Mobile overflow on {rt}: {ov}px"
        assert not mbad, f"Mobile errors: {mbad}"
        print("OK mobile 390x844 (0 overflow, 0 errors)")
        mctx.close()
        b.close()
    print("ALL_16_ARABIC_ROUTES_PASSED")

if __name__ == "__main__":
    main()
