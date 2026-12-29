"""End-to-end Playwright verifier for all 21 routes of math-prep2-t1 + bookshelf.
Checks Desktop (1600x960) & Mobile (390x844):
- 0 pageerrors, 0 console errors
- 0 horizontal overflow
- TIMINGS_AR & TIMINGS_ARM beat counts match for ch01..ch17
- Matching audio/ar/*.mp3 and audio/ar-m/*.mp3 counts on disk
- Interactive checks on assessments/ and stickers/
"""
import os
import pathlib
import sys
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:8765"
SITE = pathlib.Path(r"e:\antigravity_workspace\papermorph-books\site\math-prep2-t1")
CHROME = os.environ.get("CHROME") or r"C:\Users\mosta\AppData\Local\ms-playwright\chromium-1234\chrome-win64\chrome.exe"

ROUTES = (
    ["/", "/math-prep2-t1/", "/math-prep2-t1/assessments/", "/math-prep2-t1/stickers/"]
    + [f"/math-prep2-t1/ch{i:02d}/" for i in range(1, 18)]
)

VIEWPORTS = [
    ("desktop", {"width": 1600, "height": 960}),
    ("mobile", {"width": 390, "height": 844}),
]


def check_audio_files():
    issues = []
    for i in range(1, 18):
        cid = f"ch{i:02d}"
        ar = sorted((SITE / cid / "audio" / "ar").glob("*.mp3"))
        arm = sorted((SITE / cid / "audio" / "ar-m").glob("*.mp3"))
        tar = SITE / cid / "audio" / "ar" / "timings.js"
        tarm = SITE / cid / "audio" / "ar-m" / "timings.js"
        if not ar or not arm:
            issues.append(f"{cid}: missing mp3s (ar={len(ar)}, ar-m={len(arm)})")
        elif [p.name for p in ar] != [p.name for p in arm]:
            issues.append(f"{cid}: mp3 name mismatch ar={len(ar)} vs ar-m={len(arm)}")
        if not tar.exists() or not tarm.exists():
            issues.append(f"{cid}: missing timings.js")
        else:
            print(f"  AUDIO OK {cid}: {len(ar)} ar + {len(arm)} ar-m mp3s")
    return issues


def main():
    print("== 1. Checking audio bundles on disk ==")
    audio_issues = check_audio_files()
    errors = list(audio_issues)

    print("== 2. Playwright 21-route verification ==")
    with sync_playwright() as p:
        launch_kwargs = {"headless": True}
        if pathlib.Path(CHROME).exists():
            launch_kwargs["executable_path"] = CHROME
        browser = p.chromium.launch(**launch_kwargs)
        for vp_name, vp in VIEWPORTS:
            print(f"\n-- Viewport: {vp_name} ({vp['width']}x{vp['height']}) --")
            ctx = browser.new_context(viewport=vp, locale="ar-EG")
            page = ctx.new_page()
            for route in ROUTES:
                url = BASE + route
                page_errs = []
                console_errs = []
                on_err = lambda e: page_errs.append(str(e))
                on_con = lambda m: console_errs.append(m.text) if m.type == "error" else None
                page.on("pageerror", on_err)
                page.on("console", on_con)
                try:
                    resp = page.goto(url, wait_until="domcontentloaded", timeout=30000)
                    page.wait_for_timeout(450)
                    status = resp.status if resp else 0
                    overflow = page.evaluate(
                        "() => document.documentElement.scrollWidth - document.documentElement.clientWidth"
                    )
                    extra = ""
                    if "/ch" in route:
                        t_info = page.evaluate(
                            """() => ({
                              ar: window.TIMINGS_AR ? Object.keys(window.TIMINGS_AR).length : 0,
                              arm: window.TIMINGS_ARM ? Object.keys(window.TIMINGS_ARM).length : 0,
                              hasLab: !!window.BOOK_STUDY
                            })"""
                        )
                        extra = f" beats(ar={t_info['ar']},arm={t_info['arm']}) study={t_info['hasLab']}"
                        if t_info["ar"] == 0 or t_info["ar"] != t_info["arm"]:
                            errors.append(f"{vp_name} {route}: timings mismatch {t_info}")
                    elif route.endswith("/assessments/") and vp_name == "desktop":
                        # Exercise tabs + Weekly Form A/B/C + Study Mode + T/F game + Study Plan
                        tabs = page.locator(".tab-btn").all()
                        extra = f" tabs={len(tabs)}"
                        # Weekly Form B & Study Mode
                        page.get_by_role("button", name="المجموعة ب").click()
                        page.wait_for_timeout(80)
                        page.get_by_role("button", name="المجموعة ج").click()
                        page.wait_for_timeout(80)
                        page.get_by_role("button", name="وضع المذاكرة (اعرض الحل)").click()
                        page.wait_for_timeout(100)
                        study_cnt = page.locator("details.study-sol").count()
                        if study_cnt == 0:
                            errors.append(f"{vp_name} {route}: Study Mode rendered 0 collapsible solutions")
                        # T/F game tab click
                        tabs[1].click()
                        page.wait_for_timeout(120)
                        tf_btns = page.locator(".tf-btns button").all()
                        if tf_btns:
                            tf_btns[0].click()
                            page.wait_for_timeout(100)
                        # Monthly & Final tabs
                        tabs[2].click()
                        page.wait_for_timeout(100)
                        tabs[3].click()
                        page.wait_for_timeout(100)
                        # Study Plan tab
                        tabs[4].click()
                        page.wait_for_timeout(120)
                        plan_days = page.locator(".day-card").count()
                        extra += f" study={study_cnt} tf={len(tf_btns)} planDays={plan_days}"
                        if plan_days == 0:
                            errors.append(f"{vp_name} {route}: Study Plan rendered 0 day cards")
                        tabs[0].click()
                    elif route.endswith("/stickers/") and vp_name == "desktop":
                        st_cnt = page.evaluate("() => (window.STICKERS_DATA && window.STICKERS_DATA.stickers) ? window.STICKERS_DATA.stickers.length : 0")
                        page.locator("#btnViewWall").click()
                        page.wait_for_timeout(150)
                        page.locator("#btnViewReel").click()
                        page.wait_for_timeout(100)
                        extra = f" stickers={st_cnt}"
                        if st_cnt < 200:
                            errors.append(f"{vp_name} {route}: unexpected sticker count {st_cnt}")

                    if status >= 400:
                        errors.append(f"{vp_name} {route}: HTTP {status}")
                    if page_errs:
                        errors.append(f"{vp_name} {route}: pageerror={page_errs}")
                    if console_errs:
                        errors.append(f"{vp_name} {route}: console_error={console_errs}")
                    if overflow > 2:
                        errors.append(f"{vp_name} {route}: horizontal overflow={overflow}px")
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
