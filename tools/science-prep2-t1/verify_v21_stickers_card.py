"""تحقق شامل من ميزات v2.1.0:
- صفحة استيكرات ليلة الامتحان (`stickers/`): العدد >= 120، الفلاتر (وحدة/درس/نوع/مفضلة)، الخلط، وضع اختبر نفسك + كشف الإجابة،
  تبديل الريلز <-> الجدار، حفظ الإتقان والمفضلة بعد reload، وعدم وجود overflow أفقي على الموبايل (390×844).
- بطاقة الطالب ومشاركة واتساب (`student-card.js`): حفظ الاسم والفصل بعد reload، رابط wa.me يحتوي الاسم والرابط الحي،
  وتوليد صورة PNG صالحة عبر Canvas (> 15 KB).
- التشغيل Offline عبر file:// لصفحة stickers/index.html بدون أخطاء.
- التقاط 4 لقطات مراجعة بصرية في books/science-prep2-t1/review/v21/.
"""
import os
import pathlib
import urllib.parse
from playwright.sync_api import sync_playwright

CHROME = os.environ.get(
    "CHROME",
    r"C:\Users\mosta\AppData\Local\ms-playwright\chromium-1234\chrome-win64\chrome.exe",
)
ROOT = pathlib.Path(r"e:\antigravity_workspace\papermorph-books")
OUT = ROOT / "books" / "science-prep2-t1" / "review" / "v21"
OUT.mkdir(parents=True, exist_ok=True)
BASE = "http://127.0.0.1:8765/science-prep2-t1"


def check_errs(label, pe, ce):
    if pe:
        raise AssertionError(f"[{label}] page errors: {pe}")
    bad = [e for e in ce if "favicon" not in e.lower()]
    if bad:
        raise AssertionError(f"[{label}] console errors: {bad}")


def main():
    with sync_playwright() as p:
        kw = {"headless": True}
        if os.path.exists(CHROME):
            kw["executable_path"] = CHROME
        browser = p.chromium.launch(**kw)

        # ---- 1) Desktop (1440×900) ----
        ctx = browser.new_context(viewport={"width": 1440, "height": 900})
        pg = ctx.new_page()
        pe, ce = [], []
        pg.on("pageerror", lambda e: pe.append(str(e)))
        pg.on("console", lambda m: ce.append(m.text) if m.type == "error" else None)

        # الغلاف والفهرس + أزرار استيكرات وبطاقة الإنجاز
        pg.goto(f"{BASE}/", wait_until="networkidle")
        pg.wait_for_timeout(400)
        assert pg.locator('#cover a[href="stickers/"]').count() == 1, "Cover missing stickers link"
        assert pg.locator("#cover .sc-btn").count() == 1, "Cover missing student card button"

        # صفحة الاستيكرات
        pg.goto(f"{BASE}/stickers/", wait_until="networkidle")
        pg.wait_for_selector(".reel-slide .sticker-card", timeout=10000)
        total = pg.evaluate("() => window.STICKERS_DATA.stickers.length")
        assert total >= 120, f"Expected >= 120 stickers, got {total}"
        pg.screenshot(path=str(OUT / "desktop_stickers_reel.png"))
        print(f"OK Desktop stickers total: {total}")

        # تصفية بالنوع: فخاخ امتحان (22)
        pg.locator('#typeStrip button[data-filter-type="trap"]').click()
        pg.wait_for_timeout(150)
        trap_cnt = pg.locator(".reel-slide").count()
        assert trap_cnt == 22, f"Expected 22 exam traps, got {trap_cnt}"

        # وضع اختبر نفسك + كشف الإجابة
        pg.locator("#btnQuizMode").click()
        pg.wait_for_timeout(150)
        rev = pg.locator(".reel-slide .st-reveal-btn").first
        assert rev.count() == 1, "Quiz mode did not show reveal button"
        rev.click()
        pg.wait_for_timeout(120)
        assert pg.locator(".reel-slide .st-back").first.is_visible(), "Reveal button did not show answer"
        pg.locator("#btnQuizMode").click()  # إطفاء
        pg.wait_for_timeout(120)

        # أتقنتها + مفضلة + بقاء بعد reload
        pg.locator(".reel-slide .sticker-card").first.locator("button.st-act").nth(0).click()
        pg.locator(".reel-slide .sticker-card").first.locator("button.st-act").nth(1).click()
        pg.wait_for_timeout(150)
        pg.reload(wait_until="networkidle")
        pg.wait_for_selector(".reel-slide .sticker-card", timeout=10000)
        m_txt = pg.locator("#masteryTxt").inner_text()
        assert "أتقنت 1" in m_txt, f"Mastery did not persist: {m_txt}"
        fav_lbl = pg.locator('#typeStrip button[data-filter-type="favs"]').inner_text()
        assert "(1)" in fav_lbl, f"Favorite did not persist: {fav_lbl}"

        # خلط عشوائي + تبديل للجدار
        pg.locator("#btnShuffle").click()
        pg.wait_for_timeout(150)
        pg.locator("#btnViewWall").click()
        pg.wait_for_timeout(200)
        assert pg.locator("#wallStage .sticker-card").count() == total
        pg.screenshot(path=str(OUT / "desktop_stickers_wall.png"))

        # فلتر الوحدة
        pg.locator("#unitStrip button").nth(2).click()  # وحدة 2
        pg.wait_for_timeout(150)
        u2_cnt = pg.locator("#wallStage .sticker-card").count()
        assert 10 < u2_cnt < total, f"Unit 2 filter unexpected count: {u2_cnt}"
        print(f"OK Desktop filters/quiz/persist/wall (Unit 2: {u2_cnt})")

        check_errs("Desktop v2.1", pe, ce)
        ctx.close()

        # ---- 2) Mobile Portrait (390×844) ----
        mctx = browser.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
        mp = mctx.new_page()
        mpe, mce = [], []
        mp.on("pageerror", lambda e: mpe.append(str(e)))
        mp.on("console", lambda m: mce.append(m.text) if m.type == "error" else None)

        # الغلاف والفهرس دون overflow
        mp.goto(f"{BASE}/", wait_until="networkidle")
        mp.wait_for_timeout(450)
        ov0 = mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
        assert ov0 <= 2, f"Mobile cover overflow: {ov0}px"

        mp.goto(f"{BASE}/#contents", wait_until="networkidle")
        mp.wait_for_timeout(450)
        ov1 = mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
        assert ov1 <= 2, f"Mobile contents overflow: {ov1}px"

        # صفحة الاستيكرات على الموبايل (وضع الريل)
        mp.goto(f"{BASE}/stickers/", wait_until="networkidle")
        mp.wait_for_selector(".reel-slide .sticker-card", timeout=10000)
        mp.wait_for_timeout(250)
        ov2 = mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
        assert ov2 <= 2, f"Mobile stickers overflow: {ov2}px"
        mp.screenshot(path=str(OUT / "mobile_stickers_reel.png"))

        # بطاقة الطالب + حفظ الاسم + رابط واتساب + توليد PNG
        mp.locator("#btnStudentCard").click()
        mp.wait_for_selector("#scNameInput", timeout=5000)
        mp.locator("#scNameInput").fill("يوسف أحمد")
        mp.locator("#scClassInput").fill("2/1")
        mp.locator(".sc-save-btn").click()
        mp.wait_for_timeout(250)

        wa_href = mp.locator(".sc-wa-btn").get_attribute("href")
        assert wa_href and wa_href.startswith("https://wa.me/?text="), f"Bad WA href: {wa_href}"
        decoded = urllib.parse.unquote(wa_href)
        assert "يوسف أحمد" in decoded and "2/1" in decoded and "saskw2010.github.io/papermorph-books/science-prep2-t1/" in decoded, decoded

        data_url = mp.evaluate("() => STUDENT_CARD.renderCardDataUrl()")
        assert data_url.startswith("data:image/png;base64,") and len(data_url) > 15000, f"PNG too small: {len(data_url)}"
        mp.screenshot(path=str(OUT / "mobile_student_card.png"))

        # تحقق من حفظ الاسم بعد reload
        mp.reload(wait_until="networkidle")
        mp.wait_for_timeout(250)
        saved_name = mp.evaluate("() => STUDENT_CARD.getSummary().profile.name")
        assert saved_name == "يوسف أحمد", f"Profile name did not persist: {saved_name}"

        check_errs("Mobile Portrait v2.1", mpe, mce)
        print(f"OK Mobile Portrait (0 overflow, WA share, PNG {len(data_url)} chars)")
        mctx.close()

        # ---- 3) Offline file:// test for stickers ----
        fctx = browser.new_context(viewport={"width": 1280, "height": 800})
        fp = fctx.new_page()
        fpe, fce = [], []
        fp.on("pageerror", lambda e: fpe.append(str(e)))
        fp.on("console", lambda m: fce.append(m.text) if m.type == "error" else None)
        stickers_file = (ROOT / "site" / "science-prep2-t1" / "stickers" / "index.html").resolve()
        fp.goto(stickers_file.as_uri())
        fp.wait_for_selector(".reel-slide .sticker-card", timeout=10000)
        assert fp.evaluate("() => window.STICKERS_DATA.stickers.length") >= 120
        check_errs("Offline file:// stickers", fpe, fce)
        print("OK Offline file:// stickers")
        fctx.close()

        browser.close()
    print("ALL_V21_STICKERS_AND_CARD_PASSED")


if __name__ == "__main__":
    main()
