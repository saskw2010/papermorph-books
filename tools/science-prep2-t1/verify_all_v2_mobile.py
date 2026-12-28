"""تحقق شامل لكل الكتاب v2.0 + اختبار الريسبونسف على الموبايل (Portrait 390×844 و Landscape 844×390):
- سطح المكتب (1600×960): فحص ch05..ch11 (ملخص وقوانين 4 تبويبات، المختبر التفاعلي، إعادة الضبط، blanks، pickEls، 6 أسئلة final1، الصوتين).
- الموبايل الطولي (390×844): الغلاف والفهرس دون overflow أفقي، شريط #bar، المختبر التفاعلي كـ Dock سفلي أصلي، ونافذة الملخص كـ Bottom Sheet.
- الموبايل الأفقي (844×390): درس ch08 دون overflow أو أخطاء.
"""
import os
import pathlib
from playwright.sync_api import sync_playwright

CHROME = os.environ.get(
    "CHROME",
    r"C:\Users\mosta\AppData\Local\ms-playwright\chromium-1234\chrome-win64\chrome.exe",
)
ROOT = pathlib.Path(r"e:\antigravity_workspace\papermorph-books")
OUT = ROOT / "books" / "science-prep2-t1" / "review" / "v2_all"
OUT.mkdir(parents=True, exist_ok=True)
BASE = "http://127.0.0.1:8765/science-prep2-t1"


def wait_ready(page):
    page.wait_for_function("() => typeof BEATS !== 'undefined' && BEATS.length > 0", timeout=10000)
    page.wait_for_timeout(400)


def check_errs(label, pe, ce):
    if pe:
        raise AssertionError(f"[{label}] page errors: {pe}")
    bad = [e for e in ce if "favicon" not in e.lower()]
    if bad:
        raise AssertionError(f"[{label}] console errors: {bad}")


def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=CHROME, headless=True)

        # ---- 1) سطح المكتب: ch05..ch11 ----
        ctx = browser.new_context(viewport={"width": 1600, "height": 960})
        for ch in ["ch05", "ch06", "ch07", "ch08", "ch09", "ch10", "ch11"]:
            page = ctx.new_page()
            pe, ce = [], []
            page.on("pageerror", lambda e: pe.append(str(e)))
            page.on("console", lambda m: ce.append(m.text) if m.type == "error" else None)

            page.goto(f"{BASE}/{ch}/", wait_until="networkidle")
            wait_ready(page)

            # إخفاء الغلاف
            if page.locator("#cover").is_visible():
                page.evaluate("() => { if (typeof hideCover === 'function') hideCover(); }")
                page.wait_for_timeout(150)

            # أ) ملخص وقوانين (4 تبويبات)
            study_btn = page.locator("#bar .study-btn")
            assert study_btn.count() == 1, f"{ch}: missing study-btn"
            study_btn.click()
            page.wait_for_selector(".study-modal", timeout=5000)
            for tab in ["terms", "laws", "comparisons", "why"]:
                page.locator(f'.study-tab[data-tab="{tab}"]').click()
                page.wait_for_timeout(90)
                assert len(page.locator(".study-modal-body").inner_text().strip()) > 25, f"{ch}: empty {tab}"
            page.keyboard.press("Escape")
            page.wait_for_timeout(120)
            assert page.locator(".study-modal").count() == 0, f"{ch}: modal stuck open"

            # ب) المختبر التفاعلي
            li = page.evaluate("() => BEATS.findIndex(b => b.id === 'lab')")
            assert li >= 0, f"{ch}: missing lab beat"
            page.evaluate(f"() => {{ seek({li}, false); evalTo(Infinity); }}")
            page.wait_for_selector(".lab-card", timeout=5000)
            ro0 = page.locator(".lab-readout").inner_text().strip()
            pills = page.locator(".lab-card .lab-pill:not(.is-active)")
            if pills.count() > 0:
                pills.first.click()
                page.wait_for_timeout(120)
            sliders = page.locator(".lab-card input.lab-range")
            if sliders.count() > 0:
                s0 = sliders.first
                mx = float(s0.get_attribute("max"))
                mn = float(s0.get_attribute("min"))
                mid = int(mn + (mx - mn) * 0.75)
                s0.fill(str(mid))
                s0.dispatch_event("input")
                page.wait_for_timeout(120)
            ro1 = page.locator(".lab-readout").inner_text().strip()
            assert ro1 != ro0, f"{ch}: lab readout unchanged ({ro0!r})"
            page.screenshot(path=str(OUT / f"{ch}_lab.png"))
            page.locator(".lab-reset").click()
            page.wait_for_timeout(120)
            assert page.locator(".lab-readout").inner_text().strip() == ro0, f"{ch}: reset failed"

            # ج) blanks في ch06 و ch08
            if ch == "ch06":
                qi = page.evaluate("() => BEATS.findIndex(b => b.id === 'q1')")
                page.evaluate(f"() => {{ seek({qi}, false); evalTo(Infinity); }}")
                page.wait_for_selector(".bline input.box", timeout=5000)
                boxes = page.locator(".bline input.box")
                boxes.nth(0).fill("8")
                boxes.nth(1).fill("3")
                page.locator(".card .acts button.btn").first.click()
                page.wait_for_timeout(200)
                sc = page.evaluate("() => SCORE")
                assert sc["c-mass-calc"]["right"] == 2, f"ch06 blanks failed: {sc}"
            elif ch == "ch08":
                qi = page.evaluate("() => BEATS.findIndex(b => b.id === 'q1')")
                page.evaluate(f"() => {{ seek({qi}, false); evalTo(Infinity); }}")
                page.wait_for_selector(".bline input.box", timeout=5000)
                boxes = page.locator(".bline input.box")
                for i in range(3):
                    boxes.nth(i).fill("6")
                page.locator(".card .acts button.btn").first.click()
                page.wait_for_timeout(200)
                sc = page.evaluate("() => SCORE")
                assert sc["c-photo-eq"]["right"] == 1, f"ch08 blanks failed: {sc}"

            # د) pickEls في ch05, ch07, ch08, ch09, ch10, ch11
            picks = {
                "ch05": ("q3", "c-precip-pick", 1),
                "ch07": ("q3", "c-prot-pick", 3),
                "ch08": ("q3", "c-leaf-pick", 0),
                "ch09": ("q3", "c-resp-pick", 0),
                "ch10": ("q3", "c-fig9-pick", 1),
                "ch11": ("q3", "c-mica-pick", 1),
            }
            if ch in picks:
                bid, qid, ridx = picks[ch]
                qi = page.evaluate(f"() => BEATS.findIndex(b => b.id === '{bid}')")
                page.evaluate(f"() => {{ seek({qi}, false); evalTo(Infinity); }}")
                page.wait_for_timeout(220)
                page.locator("#stage rect.ring").nth(ridx).click()
                page.wait_for_timeout(200)
                sc = page.evaluate("() => SCORE")
                assert sc[qid]["right"] == 1, f"{ch} pickEls failed: {sc}"

            # هـ) 6 أسئلة في final1
            fi = page.evaluate("() => BEATS.findIndex(b => b.id === 'final1')")
            page.evaluate(f"() => {{ seek({fi}, false); evalTo(Infinity); }}")
            page.wait_for_selector(".card.screen", timeout=5000)
            assert "6" in page.locator(".card.screen").inner_text(), f"{ch}: final1 missing 6"

            # و) تبديل الصوتين
            vb = page.locator("#bar .voice-btn")
            vb.click()
            page.wait_for_timeout(200)
            l1 = page.evaluate("() => CHAPTER.language")
            vb.click()
            page.wait_for_timeout(200)
            l2 = page.evaluate("() => CHAPTER.language")
            assert {l1, l2} == {"ar", "ar-m"}, f"{ch}: voice toggle failed {l1},{l2}"

            check_errs(f"Desktop {ch}", pe, ce)
            print(f"OK Desktop {ch}")
            page.close()
        ctx.close()

        # ---- 2) الموبايل الطولي (390×844) ----
        mctx = browser.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
        mp = mctx.new_page()
        pe, ce = [], []
        mp.on("pageerror", lambda e: pe.append(str(e)))
        mp.on("console", lambda m: ce.append(m.text) if m.type == "error" else None)

        # الغلاف
        mp.goto(f"{BASE}/", wait_until="networkidle")
        mp.wait_for_timeout(500)
        ov = mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
        assert ov <= 2, f"mobile cover horizontal overflow: {ov}px"
        mp.screenshot(path=str(OUT / "mobile_cover.png"))

        # الفهرس
        mp.goto(f"{BASE}/#contents", wait_until="networkidle")
        mp.wait_for_timeout(600)
        ov = mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
        assert ov <= 2, f"mobile contents horizontal overflow: {ov}px"
        mp.screenshot(path=str(OUT / "mobile_contents.png"))

        # ch01 المختبر التفاعلي + Bottom-Sheet
        mp.goto(f"{BASE}/ch01/", wait_until="networkidle")
        wait_ready(mp)
        mp.evaluate("() => { if (typeof hideCover === 'function') hideCover(); }")
        li = mp.evaluate("() => BEATS.findIndex(b => b.id === 'lab')")
        mp.evaluate(f"() => {{ seek({li}, false); evalTo(Infinity); }}")
        mp.wait_for_selector(".lab-card-mobile", timeout=5000)
        mp.wait_for_timeout(250)
        mp.screenshot(path=str(OUT / "mobile_ch01_lab.png"))
        # تجربة زر داخل Dock الموبايل
        r0 = mp.locator(".lab-card-mobile .lab-readout").inner_text()
        mp.locator(".lab-card-mobile .lab-pill:not(.is-active)").first.click()
        mp.wait_for_timeout(150)
        r1 = mp.locator(".lab-card-mobile .lab-readout").inner_text()
        assert r1 != r0, "mobile lab dock pill did not update readout"

        # فتح نافذة ملخص وقوانين كـ Bottom Sheet
        mp.evaluate("() => SCI_STUDY.openSheet('terms')")
        mp.wait_for_selector(".study-modal", timeout=5000)
        mp.wait_for_timeout(250)
        mp.screenshot(path=str(OUT / "mobile_cheat_sheet.png"))
        mp.keyboard.press("Escape")
        mp.wait_for_timeout(150)

        # ch06 المختبر التفاعلي على الموبايل
        mp.goto(f"{BASE}/ch06/", wait_until="networkidle")
        wait_ready(mp)
        mp.evaluate("() => { if (typeof hideCover === 'function') hideCover(); }")
        li = mp.evaluate("() => BEATS.findIndex(b => b.id === 'lab')")
        mp.evaluate(f"() => {{ seek({li}, false); evalTo(Infinity); }}")
        mp.wait_for_selector(".lab-card-mobile", timeout=5000)
        mp.wait_for_timeout(250)
        mp.screenshot(path=str(OUT / "mobile_ch06_lab.png"))

        check_errs("Mobile Portrait", pe, ce)
        print("OK Mobile Portrait (390x844)")
        mctx.close()

        # ---- 3) الموبايل الأفقي (844×390) ----
        lctx = browser.new_context(viewport={"width": 844, "height": 390}, has_touch=True, is_mobile=True)
        lp = lctx.new_page()
        pe, ce = [], []
        lp.on("pageerror", lambda e: pe.append(str(e)))
        lp.on("console", lambda m: ce.append(m.text) if m.type == "error" else None)
        lp.goto(f"{BASE}/ch08/", wait_until="networkidle")
        wait_ready(lp)
        lp.evaluate("() => { if (typeof hideCover === 'function') hideCover(); }")
        li = lp.evaluate("() => BEATS.findIndex(b => b.id === 'lab')")
        lp.evaluate(f"() => {{ seek({li}, false); evalTo(Infinity); }}")
        lp.wait_for_selector(".lab-card", timeout=5000)
        lp.wait_for_timeout(250)
        lp.screenshot(path=str(OUT / "mobile_landscape_ch08.png"))
        check_errs("Mobile Landscape", pe, ce)
        print("OK Mobile Landscape (844x390)")
        lctx.close()

        browser.close()
    print("ALL_V2_DESKTOP_AND_MOBILE_PASSED")


if __name__ == "__main__":
    run()
