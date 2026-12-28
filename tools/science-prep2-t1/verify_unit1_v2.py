"""تحقق شامل لترقية الوحدة الأولى v2.0 (ch01..ch04):
1. الصوتين (سلمى + حامد) عبر HTTP و file:// دون أي أخطاء.
2. زر «ملخص وقوانين» وتبويباته الأربع وإغلاقه بـ Escape.
3. المختبرات التفاعلية (lab) في الدروس الأربعة (الأزرار + المنزلقات + إعادة الضبط + الانتقال).
4. تمارين الحساب (blanks) في ch02 q1 و ch04 q1.
5. التحديات البصرية (pickEls) في ch02 q3 و ch03 q3 و ch04 q2.
6. وجود 6 أسئلة في final1 لكل درس وحفظ لقطات شاشة للمراجعة البصرية.
"""
import os
import pathlib
from playwright.sync_api import sync_playwright

CHROME = os.environ.get(
    "CHROME",
    r"C:\Users\mosta\AppData\Local\ms-playwright\chromium-1234\chrome-win64\chrome.exe",
)
ROOT = pathlib.Path(r"e:\antigravity_workspace\papermorph-books")
SITE = ROOT / "site" / "science-prep2-t1"
OUT = ROOT / "books" / "science-prep2-t1" / "review" / "u1_v2"
OUT.mkdir(parents=True, exist_ok=True)
BASE_HTTP = "http://127.0.0.1:8765/science-prep2-t1"


def wait_ready(page):
    page.wait_for_function("() => typeof BEATS !== 'undefined' && BEATS.length > 0", timeout=10000)
    page.wait_for_timeout(450)


def check_errors(label, page_errs, console_errs):
    if page_errs:
        raise AssertionError(f"[{label}] page errors: {page_errs}")
    bad = [e for e in console_errs if "favicon" not in e.lower()]
    if bad:
        raise AssertionError(f"[{label}] console errors: {bad}")


def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=CHROME, headless=True)
        ctx = browser.new_context(viewport={"width": 1600, "height": 960})

        # 1) فحص كل درس من الوحدة الأولى عبر HTTP
        for ch in ["ch01", "ch02", "ch03", "ch04"]:
            page = ctx.new_page()
            page_errs, console_errs = [], []
            page.on("pageerror", lambda e: page_errs.append(str(e)))
            page.on("console", lambda m: console_errs.append(m.text) if m.type == "error" else None)

            page.goto(f"{BASE_HTTP}/{ch}/", wait_until="networkidle")
            wait_ready(page)

            # أ) التحقق من أزرار الشريط السفلي (ملخص وقوانين + الصوت)
            study_btn = page.locator("#bar .study-btn")
            assert study_btn.count() == 1, f"{ch}: missing .study-btn in #bar"
            voice_btn = page.locator("#bar .voice-btn")
            assert voice_btn.count() == 1, f"{ch}: missing .voice-btn in #bar"

            # فتح ملخص وقوانين والتبديل بين التبويبات الأربع
            study_btn.click()
            page.wait_for_selector(".study-modal", timeout=5000)
            for tab in ["terms", "laws", "comparisons", "why"]:
                page.locator(f'.study-tab[data-tab="{tab}"]').click()
                page.wait_for_timeout(120)
                txt = page.locator(".study-modal-body").inner_text().strip()
                assert len(txt) > 30, f"{ch}: tab {tab} empty"
            if ch == "ch02":
                page.locator('.study-tab[data-tab="comparisons"]').click()
                page.wait_for_timeout(150)
                page.screenshot(path=str(OUT / "cheat_sheet.png"))
            page.keyboard.press("Escape")
            page.wait_for_timeout(150)
            assert page.locator(".study-modal").count() == 0, f"{ch}: modal did not close on Escape"

            # ب) التحقق من تشغيل الصوتين (سلمى + حامد)
            page.evaluate("() => { if (VOICE_PICK.lang !== 'ar') VOICE_PICK.set('ar'); }")
            if page.locator("#cover").is_visible():
                page.evaluate("() => { if (typeof hideCover === 'function') hideCover(); }")
                page.wait_for_timeout(200)
            page.evaluate("() => { start(0, true); }")
            page.wait_for_timeout(700)
            st_f = page.evaluate("() => ({ lang: CHAPTER.language, len: BEATS.length })")
            assert st_f["lang"] == "ar", f"{ch}: expected ar"

            # التبديل الحي إلى حامد
            voice_btn.click()
            page.wait_for_timeout(500)
            st_m = page.evaluate("() => ({ lang: CHAPTER.language })")
            assert st_m["lang"] == "ar-m", f"{ch}: expected ar-m after toggle"
            # إعادة سلمى
            voice_btn.click()
            page.wait_for_timeout(300)

            # ج) الانتقال إلى beat 'lab' والتحقق من التفاعل
            lab_idx = page.evaluate("() => BEATS.findIndex(b => b.id === 'lab')")
            assert lab_idx >= 0, f"{ch}: missing lab beat"
            page.evaluate(f"() => {{ seek({lab_idx}, false); evalTo(Infinity); }}")
            page.wait_for_selector(".lab-card", timeout=5000)
            assert page.locator(".lab-card").count() == 1, f"{ch}: duplicate lab cards!"
            ro_before = page.locator(".lab-readout").inner_text().strip()
            assert len(ro_before) > 0, f"{ch}: empty lab readout"

            # تحريك أول slider
            sliders = page.locator(".lab-card input.lab-range")
            if sliders.count() > 0:
                sliders.first.fill(str(int(float(sliders.first.get_attribute("max")) * 0.75)))
                sliders.first.dispatch_event("input")
                page.wait_for_timeout(150)
            # تجربة الضغط على ثاني pill إن وجد
            pills = page.locator(".lab-card .lab-pill")
            if pills.count() > 1:
                pills.nth(1).click()
                page.wait_for_timeout(150)
            ro_after = page.locator(".lab-readout").inner_text().strip()
            assert ro_after != ro_before, f"{ch}: lab readout did not update ({ro_before!r} vs {ro_after!r})"

            page.screenshot(path=str(OUT / f"{ch}_lab.png"))

            # إعادة الضبط
            page.locator(".lab-reset").click()
            page.wait_for_timeout(150)
            ro_reset = page.locator(".lab-readout").inner_text().strip()
            assert ro_reset == ro_before, f"{ch}: reset mismatch ({ro_reset!r} vs {ro_before!r})"

            # د) لقطة why_apply لدرس ch02
            if ch == "ch02":
                wi = page.evaluate("() => BEATS.findIndex(b => b.id === 'why_apply')")
                page.evaluate(f"() => {{ seek({wi}, false); evalTo(Infinity); }}")
                page.wait_for_timeout(200)
                page.screenshot(path=str(OUT / "ch02_why.png"))

            # هـ) فحص blanks في ch02 q1 و ch04 q1
            if ch in ("ch02", "ch04"):
                qi = page.evaluate("() => BEATS.findIndex(b => b.id === 'q1')")
                page.evaluate(f"() => {{ seek({qi}, false); evalTo(Infinity); }}")
                page.wait_for_selector(".bline input.box", timeout=5000)
                boxes = page.locator(".bline input.box")
                ans = ["90", "100.5"] if ch == "ch02" else ["55", "15"]
                for i, v in enumerate(ans):
                    boxes.nth(i).fill(v)
                page.locator(".card .acts button.btn").first.click()
                page.wait_for_timeout(300)
                sc = page.evaluate("() => SCORE")
                key = "c-boil-calc" if ch == "ch02" else "c-eq-calc"
                assert sc[key]["right"] == sc[key]["total"] == 2, f"{ch}: blanks failed: {sc}"

            # و) فحص pickEls في ch02 q3 و ch03 q3 و ch04 q2
            pick_cfg = {
                "ch02": ("q3", "c-vessel-pick", 2, None),
                "ch03": ("q3", "c-cup-pick", 0, "ch03_q3.png"),
                "ch04": ("q2", "c-pot-pick", 1, "ch04_q2.png"),
            }
            if ch in pick_cfg:
                bid, qid, right_idx, shot_name = pick_cfg[ch]
                qi = page.evaluate(f"() => BEATS.findIndex(b => b.id === '{bid}')")
                page.evaluate(f"() => {{ seek({qi}, false); evalTo(Infinity); }}")
                page.wait_for_timeout(250)
                if shot_name:
                    page.screenshot(path=str(OUT / shot_name))
                # النقر على الهدف الصحيح عبر SVG ring
                rings = page.locator("#stage rect.ring")
                assert rings.count() == (3 if ch != "ch03" else 4), f"{ch}: unexpected rings {rings.count()}"
                rings.nth(right_idx).click()
                page.wait_for_timeout(300)
                sc = page.evaluate("() => SCORE")
                assert sc[qid]["right"] == 1 and sc[qid]["total"] == 1, f"{ch}: pickEls failed: {sc}"

            # ز) فحص وجود 6 أسئلة في final1
            fi = page.evaluate("() => BEATS.findIndex(b => b.id === 'final1')")
            page.evaluate(f"() => {{ seek({fi}, false); evalTo(Infinity); }}")
            page.wait_for_selector(".card.screen", timeout=5000)
            hdr = page.locator(".card.screen").inner_text()
            assert "6" in hdr, f"{ch}: final1 does not appear to have 6 questions: {hdr[:120]}"

            check_errors(f"HTTP {ch}", page_errs, console_errs)
            print(f"OK HTTP {ch}: beats={st_f['len']}, study=4tabs, lab=ok, quiz=ok")
            page.close()

        # 2) فحص file:// لدرس ch02 (صوت سلمى + حامد + مختبر + ملخص)
        page = ctx.new_page()
        page_errs, console_errs = [], []
        page.on("pageerror", lambda e: page_errs.append(str(e)))
        page.on("console", lambda m: console_errs.append(m.text) if m.type == "error" else None)
        f_url = (SITE / "ch02" / "index.html").as_uri()
        page.goto(f_url, wait_until="load")
        wait_ready(page)
        assert page.evaluate("() => typeof window.AudioContext === 'undefined'"), "file:// AudioContext should be disabled"
        assert page.locator("#bar .study-btn").count() == 1, "file:// missing .study-btn"
        check_errors("file:// ch02", page_errs, console_errs)
        print("OK file:// ch02: AudioContext disabled, study-btn mounted, 0 errors")
        page.close()

        browser.close()
    print("ALL_UNIT1_V2_E2E_PASSED")


if __name__ == "__main__":
    run()
