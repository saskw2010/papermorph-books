"""Browser check of the cover, question bank, cards and mind maps, on a desktop and on a phone.

    python SKILL/scripts/serve.py 8765 site &
    uv run --with playwright python tools/linear-algebra-geometry/check_tools.py desktop|phone
"""
import os, pathlib, sys
from playwright.sync_api import sync_playwright

BASE = os.environ.get("BASE", "http://127.0.0.1:8765/linear-algebra-geometry/")
NAME = sys.argv[1] if len(sys.argv) > 1 else "desktop"
SIZE = {"desktop": dict(viewport={"width": 1366, "height": 860}), "phone": dict(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True, device_scale_factor=2)}[NAME]
OUT = pathlib.Path(__file__).resolve().parents[2] / "books" / "linear-algebra-geometry" / "review" / "tools"
OUT.mkdir(parents=True, exist_ok=True)
errors, fails = [], []


def ok(name, cond, info=""):
    if not cond: fails.append(f"{name} {info}")


with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get("CHROME") or None)
    page = b.new_context(**SIZE).new_page()
    page.on("pageerror", lambda e: errors.append(f"page: {e}"))
    page.on("console", lambda m: m.type == "error" and errors.append(f"console: {m.text}"))
    page.on("response", lambda r: r.status >= 400 and errors.append(f"{r.status} {r.url}"))
    shot = lambda n, full=False: page.screenshot(path=str(OUT / f"{NAME}-{n}.png"), full_page=full)

    def wide(name):
        over = page.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
        ok(f"{name}: page wider than the screen", over <= 1, str(over))

    # cover
    page.goto(BASE); page.wait_for_timeout(4500)
    ok("cover: 20 chapter links", page.locator(".ch[href]").count() == 20, str(page.locator(".ch[href]").count()))
    ok("cover: revision tools linked", page.locator("[data-part]:not([hidden])").count() == 9)
    shot("cover"); page.goto('about:blank'); page.goto(BASE + '#contents'); page.wait_for_timeout(1500); shot("contents"); wide("cover")

    # question bank
    A = BASE + "assessments/"
    page.goto(A); page.wait_for_selector(".q"); shot("forms"); wide("forms")
    n = page.evaluate("LA_ASSESS.chapters.length")
    for c in range(1, n + 1):
        for f in "ABC":
            page.evaluate(f"location.hash = 'forms-{c}{f}'")
            page.wait_for_function("([c, f]) => document.querySelector('select').value == c && [...document.querySelectorAll('.row .on')].some(b => b.textContent.startsWith('Form ' + f))", arg=[c, f])
            res = page.evaluate("""([c, f]) => { const qs = LA_ASSESS.chapters[c - 1].forms[f], el = [...document.querySelectorAll('.q')];
              el.forEach((e, i) => e.querySelectorAll('.opt')[qs[i].ans].click());
              const raw = document.getElementById('view').innerText;
              const cut = [...document.querySelectorAll('.opt')].filter(o => o.scrollWidth > o.clientWidth + 1).length;
              return [document.querySelector('.bar').innerText, /\\{m\\||\\$|undefined|NaN/.test(raw), el.length, document.querySelectorAll('.opt.no').length, cut,
                      document.documentElement.scrollWidth - document.documentElement.clientWidth]; }""", [c, f])
            ok(f"ch{c} form {f}", res[0].startswith("6 right of 6") and not res[1] and res[2] == 6 and res[3] == 0 and res[5] <= 1, str(res))
            if res[4] and NAME == "desktop": fails.append(f"ch{c} form {f}: {res[4]} option(s) scroll")
    page.evaluate("location.hash = 'forms-10B'"); page.wait_for_timeout(200)
    page.locator(".opt").nth(0).click(); page.locator(".opt").nth(5).click(); shot("forms-answered", True)
    ok("best result saved", page.evaluate("JSON.parse(localStorage.getItem('linear-algebra-geometry:best'))['10B']") == 100)

    page.click("[data-tab=tf]"); page.wait_for_selector(".say")
    for i in range(120):
        q = page.evaluate("document.querySelector('.say').textContent")
        page.evaluate("document.querySelectorAll('.mid .pill')[0].click()"); page.evaluate("[...document.querySelectorAll('.pill')].find(b => b.textContent === 'Next').click()")
    t = page.inner_text(".say"); ok("true/false: half are true", t == "60 right of 120", t)
    page.click("text=Play again"); page.locator(".mid .pill").nth(1).click(); shot("tf"); wide("tf")

    for tab, count in (("tests", 12), ("final", 30)):
        page.click(f"[data-tab={tab}]"); page.click("text=/^Start: /"); page.wait_for_selector(".bar")
        ok(f"{tab}: {count} questions", page.locator(".q").count() == count)
        ok(f"{tab}: no answer shown before the end", page.locator(".why:visible").count() == (0))
        page.evaluate("document.querySelectorAll('.q').forEach(e => e.querySelectorAll('.opt')[1].click())")
        page.click("text=Finish and mark the test"); page.wait_for_timeout(300)
        ok(f"{tab}: result", "Result:" in page.inner_text("#view")); shot(tab); wide(tab)
    page.click("[data-tab=tests]")
    for i in range(6):
        page.locator(".row .pill").nth(i).click(); ok(f"unit test {i + 1}", "12 questions" in page.inner_text("#view"))
    page.click("[data-tab=midterm]"); page.click("text=Open all solutions"); page.wait_for_timeout(200); shot("midterm", True); wide("midterm")
    page.click("[data-tab=final]"); page.click("text=Open all solutions"); page.wait_for_timeout(200); shot("final-written", True); wide("final written")
    page.click("[data-tab=words]"); page.fill("input[type=search]", "kernel"); page.wait_for_timeout(100); ok("glossary search", 0 < page.locator("tbody tr").count() < 20); shot("glossary"); wide("glossary")
    page.click("[data-tab=plan]"); page.fill("#days", "10"); ok("plan: 10 days", page.locator(".day").count() == 10); page.locator(".day input").first.check(); shot("plan"); wide("plan")
    for d in ("3", "30", "60"): page.fill("#days", d); ok(f"plan: {d} days", page.locator(".day").count() == int(d)); ok("plan: nothing lost", page.evaluate("document.querySelectorAll('.day input').length") >= 31)

    # cards
    page.goto(BASE + "stickers/"); page.wait_for_selector(".sticker-card"); shot("cards")
    ok("cards: all", page.locator(".reel-slide").count() == page.evaluate("STICKERS_DATA.total"))
    page.evaluate("document.getElementById('btnNextReel').click()"); page.wait_for_timeout(900); ok("cards: counter", page.inner_text("#reelCounter").startswith("2 /"), page.inner_text("#reelCounter"))
    for t in ("trap", "law", "recipe", "why", "term", "compare"):
        page.evaluate(f"document.querySelector('[data-filter-type={t}]').click()"); ok(f"cards: {t}", page.locator(".reel-slide").count() == page.evaluate(f"STICKERS_DATA.counts['{t}']"))
        page.wait_for_timeout(150); shot(f"cards-{t}")
    page.evaluate("document.querySelector('[data-filter-type=all]').click(); document.getElementById('btnQuizMode').click()")
    ok("cards: self-test hides", page.locator(".sticker-card").first.locator(".is-hidden").count() >= 1 and page.locator(".sticker-card").first.locator(".is-hidden:visible").count() == 0)
    page.locator(".st-reveal-btn").first.click(); page.evaluate("document.getElementById('btnQuizMode').click(); document.getElementById('btnViewWall').click()"); page.wait_for_timeout(300); shot("cards-wall"); wide("cards")
    ok("cards: text cut", page.evaluate("[...document.querySelectorAll('.st-formula')].filter(e => e.scrollWidth > e.clientWidth + 2).length") == 0)
    page.goto("about:blank"); page.goto(BASE + "stickers/#ch12"); page.wait_for_selector(".sticker-card"); ok("cards: link to one chapter", 10 < page.locator(".reel-slide").count() < 30)

    # mind maps
    page.goto(BASE + "mindmaps/"); page.wait_for_timeout(900); shot("map"); wide("map")
    for u in (1, 3, 6): page.goto("about:blank"); page.goto(BASE + f"mindmaps/#unit-{u}"); page.wait_for_timeout(700); shot(f"map-u{u}")
    b.close()

print(f"{NAME}: {len(errors)} errors, {len(fails)} failed checks")
for x in errors[:10] + fails[:30]: print("  ", x)
print(f"{NAME}:", "PASSED" if not errors and not fails else "FAILED")
