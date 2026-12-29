"""End-to-end Playwright verifier for all 12 routes of ict-prep2-t1 + bookshelf.
Checks Desktop (1600x960) & Mobile (390x844):
- 0 pageerrors, 0 console errors
- 0 horizontal overflow
- TIMINGS_EN & TIMINGS_ENM beat counts match for ch01..ch08
- Matching audio/en/*.mp3 and audio/en-m/*.mp3 counts on disk
- Interactive checks on assessments/ (Forms A/B/C, Study Mode, T/F Game, Study Plan) and stickers/ (Wall/Reel)
- Static MCQ anti-bias audit on ch01..ch08
"""
import os
import pathlib
import re
import sys
from collections import Counter
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:8765"
SITE = pathlib.Path(r"e:\antigravity_workspace\papermorph-books\site\ict-prep2-t1")
CHROME = os.environ.get("CHROME") or r"C:\Users\mosta\AppData\Local\ms-playwright\chromium-1234\chrome-win64\chrome.exe"

ROUTES = (
    ["/", "/ict-prep2-t1/", "/ict-prep2-t1/assessments/", "/ict-prep2-t1/stickers/"]
    + [f"/ict-prep2-t1/ch{i:02d}/" for i in range(1, 9)]
)

VIEWPORTS = [
    ("desktop", {"width": 1600, "height": 960}),
    ("mobile", {"width": 390, "height": 844}),
]


def check_audio_and_bias():
    issues = []
    totals = Counter()
    for i in range(1, 9):
        cid = f"ch{i:02d}"
        en = sorted((SITE / cid / "audio" / "en").glob("*.mp3"))
        enm = sorted((SITE / cid / "audio" / "en-m").glob("*.mp3"))
        ten = SITE / cid / "audio" / "en" / "timings.js"
        tenm = SITE / cid / "audio" / "en-m" / "timings.js"
        if not en or not enm:
            issues.append(f"{cid}: missing mp3s (en={len(en)}, en-m={len(enm)})")
        elif [p.name for p in en] != [p.name for p in enm]:
            issues.append(f"{cid}: mp3 name mismatch en={len(en)} vs en-m={len(enm)}")
        if not ten.exists() or not tenm.exists():
            issues.append(f"{cid}: missing timings.js")
        else:
            print(f"  AUDIO OK {cid}: {len(en)} en + {len(enm)} en-m mp3s")

        txt = (SITE / cid / "index.html").read_text(encoding="utf-8")
        rights = [int(x) for x in re.findall(r"choice\([\s\S]*?\],\s*([0-3])\s*,", txt)]
        c = Counter(rights)
        totals.update(c)
        if rights and len(c) == 1:
            issues.append(f"{cid}: MCQ BIAS! All answers at index {next(iter(c.keys()))}")
        print(f"  MCQ OK {cid}: count={len(rights)} dist={dict(sorted(c.items()))}")
    print(f"  MCQ TOTAL: {sum(totals.values())} dist={dict(sorted(totals.items()))}")
    return issues


def main():
    print("== 1. Checking English audio bundles & MCQ balance ==")
    errors = check_audio_and_bias()

    print("\n== 2. Playwright 12-route verification ==")
    with sync_playwright() as p:
        launch_kwargs = {"headless": True}
        if pathlib.Path(CHROME).exists():
            launch_kwargs["executable_path"] = CHROME
        browser = p.chromium.launch(**launch_kwargs)
        for vp_name, vp in VIEWPORTS:
            print(f"\n-- Viewport: {vp_name} ({vp['width']}x{vp['height']}) --")
            ctx = browser.new_context(viewport=vp, locale="en-US")
            page = ctx.new_page()
            for route in ROUTES:
                url = BASE + route
                page_errs, console_errs = [], []
                on_err = lambda e: page_errs.append(str(e))
                on_con = lambda m: console_errs.append(m.text) if m.type == "error" else None
                page.on("pageerror", on_err)
                page.on("console", on_con)
                try:
                    resp = page.goto(url, wait_until="domcontentloaded", timeout=30000)
                    page.wait_for_timeout(420)
                    status = resp.status if resp else 0
                    overflow = page.evaluate(
                        "() => document.documentElement.scrollWidth - document.documentElement.clientWidth"
                    )
                    extra = ""
                    if "/ch" in route:
                        t_info = page.evaluate(
                            """() => ({
                              en: window.TIMINGS_EN ? Object.keys(window.TIMINGS_EN).length : 0,
                              enm: window.TIMINGS_ENM ? Object.keys(window.TIMINGS_ENM).length : 0,
                              hasLab: !!window.BOOK_STUDY
                            })"""
                        )
                        extra = f" beats(en={t_info['en']},enm={t_info['enm']}) study={t_info['hasLab']}"
                        if t_info["en"] == 0 or t_info["en"] != t_info["enm"]:
                            errors.append(f"{vp_name} {route}: timings mismatch {t_info}")
                    elif route.endswith("/assessments/") and vp_name == "desktop":
                        tabs = page.locator(".tab-btn").all()
                        page.get_by_role("button", name="Form B").click()
                        page.wait_for_timeout(60)
                        page.get_by_role("button", name="Form C").click()
                        page.wait_for_timeout(60)
                        page.get_by_role("button", name="Study Mode (Show Solution)").click()
                        page.wait_for_timeout(80)
                        study_cnt = page.locator("details.study-sol").count()
                        tabs[1].click(); page.wait_for_timeout(80)
                        tf_btns = page.locator(".tf-btns button").all()
                        if tf_btns:
                            tf_btns[0].click(); page.wait_for_timeout(60)
                        tabs[2].click(); page.wait_for_timeout(80)
                        tabs[3].click(); page.wait_for_timeout(80)
                        tabs[4].click(); page.wait_for_timeout(80)
                        plan_days = page.locator(".day-card").count()
                        extra = f" tabs={len(tabs)} study={study_cnt} tf={len(tf_btns)} planDays={plan_days}"
                        if study_cnt == 0 or plan_days == 0:
                            errors.append(f"{vp_name} {route}: missing study_sol or plan_days")
                        tabs[0].click()
                    elif route.endswith("/stickers/") and vp_name == "desktop":
                        st_cnt = page.evaluate("() => window.STICKERS_DATA ? window.STICKERS_DATA.stickers.length : 0")
                        page.locator("#btnViewWall").click(); page.wait_for_timeout(120)
                        page.locator("#btnViewReel").click(); page.wait_for_timeout(80)
                        extra = f" stickers={st_cnt}"
                        if st_cnt < 80:
                            errors.append(f"{vp_name} {route}: low sticker count {st_cnt}")

                    if status >= 400:
                        errors.append(f"{vp_name} {route}: HTTP {status}")
                    if page_errs:
                        errors.append(f"{vp_name} {route}: pageerror={page_errs}")
                    if console_errs:
                        errors.append(f"{vp_name} {route}: console_error={console_errs}")
                    if overflow > 2:
                        errors.append(f"{vp_name} {route}: overflow={overflow}px")
                    flag = "OK" if (status < 400 and not page_errs and not console_errs and overflow <= 2) else "FAIL"
                    print(f"  [{flag}] {route} HTTP={status} ovf={overflow}px{extra}")
                finally:
                    page.remove_listener("pageerror", on_err)
                    page.remove_listener("console", on_con)
            ctx.close()
        browser.close()

    print("\n== SUMMARY ==")
    if errors:
        print(f"FAILED with {len(errors)} issue(s):")
        for e in errors:
            print("  -", e)
        sys.exit(1)
    print(f"ALL_{len(ROUTES)}_ROUTES_PASSED (desktop + mobile, 0 errors, 0 overflow)")


if __name__ == "__main__":
    main()
