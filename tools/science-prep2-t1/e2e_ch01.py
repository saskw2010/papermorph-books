"""فحص شامل (End-to-End) للدرس الأول: حالات المادة (ch01) باستخدام Chromium."""
import asyncio
import os
from playwright.async_api import async_playwright

URL = os.environ.get("URL", "http://localhost:8765/science-prep2-t1/ch01/")
CHROME = os.environ.get("CHROME")
ANSWERS = {
    "q1": ["1"],
    "q2": ["#1;3;2"],
    "final1": ["1", "1", "1", "1"],
}

SAME_FRAME = r"""
([i, t]) => {
  const snap = () => scene.innerHTML.replace(/(cam)\d+/g, '$1#').replace(/(\d+\.\d{2})\d+/g, '$1');
  seek(i, false); P.t = t; evalTo(t); const a = snap();
  seek(i, false); for (let u = 0; u < t; u += 1 / 60) evalTo(u); evalTo(t);
  return a === snap();
}
"""

CARD = r"""
() => {
  const st = document.getElementById('stage').getBoundingClientRect(), k = st.width / 1600;
  const c = document.querySelector('.card.quiz'), pe = c.querySelector('.prompt'), cr = c.getBoundingClientRect(), pr = pe.getBoundingClientRect();
  const blocks = [...pe.querySelectorAll('table, figure, img')].filter(e => !e.parentElement.closest('table, figure'));
  const prose = pr.height - blocks.reduce((s, e) => s + e.getBoundingClientRect().height, 0);
  const lines = prose / (parseFloat(getComputedStyle(pe).lineHeight) * k);
  const ctl = [...c.querySelectorAll('.opt, input.box, .btn:not([hidden])')].map(b => b.getBoundingClientRect());
  const inside = b => b.width > 0 && b.left >= cr.left - 1 && b.right <= cr.right + 1 && b.top >= cr.top - 1 && b.bottom <= cr.bottom + 1;
  return { promptW: pr.width / k, lines, ok: ctl.every(inside), bottom: (cr.bottom - st.top) / k };
}
"""

async def main():
    async with async_playwright() as p:
        launch_kw = {"args": ["--autoplay-policy=no-user-gesture-required"]}
        if CHROME:
            launch_kw["executable_path"] = CHROME
        b = await p.chromium.launch(**launch_kw)
        pg = await b.new_page(viewport={"width": 1440, "height": 900})
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("console", lambda m: m.type == "error" and errs.append(m.text))

        # أيضاً نفحص صفحة الغلاف والفهرس الرئيسية (ننتظر اكتمال حركة الدخول)
        await pg.goto("http://localhost:8765/science-prep2-t1/")
        await pg.wait_for_timeout(2400)
        await pg.screenshot(path=r"e:\antigravity_workspace\papermorph-books\books\science-prep2-t1\review\ch01\cover.png")
        await pg.click('a[href="#contents"]')
        await pg.wait_for_timeout(1600)
        await pg.screenshot(path=r"e:\antigravity_workspace\papermorph-books\books\science-prep2-t1\review\ch01\contents.png")

        await pg.goto(URL)
        await pg.wait_for_timeout(600)
        ev, key = pg.evaluate, (lambda k: pg.keyboard.press(k))
        ids = await ev("BEATS.map(b => b.id)")
        asks = await ev("BEATS.map(b => !!b.ask)")

        # تشغيل وإيقاف مؤقت
        await key("Space"); await pg.wait_for_timeout(2000)
        assert await ev("P.playing && P.t > 0.8"), "lesson plays"
        await key("Space"); t1 = await ev("P.t"); await pg.wait_for_timeout(500)
        assert await ev(f"!P.playing && P.t === {t1}"), "pause freezes"

        # تطابق إعادة العرض (deterministic seek)
        for i, bid in enumerate(ids):
            if asks[i]:
                continue
            d = await ev(f"TIMINGS['{bid}'].dur")
            for t in (round(d * 0.55, 2), round(d - 0.3, 2)):
                assert await ev(SAME_FRAME, [i, t]), f"beat {bid} at {t} s replays the same frame"

        # تخطيط بطاقات الأسئلة في دقّتين مختلفتين
        for vw, vh in [(1280, 800), (1920, 1080)]:
            await pg.set_viewport_size({"width": vw, "height": vh})
            for i, bid in enumerate(ids):
                if not asks[i] or bid == "finish":
                    continue
                await ev(f"seek({i}, true)"); await pg.wait_for_timeout(700)
                m = await ev(CARD)
                assert m["promptW"] > 380 and m["lines"] <= 5 and m["ok"] and m["bottom"] <= 901, (vw, bid, m)
        await pg.set_viewport_size({"width": 1440, "height": 900})

        # الإجابة عن جميع الأسئلة والتحقق من التقييم وبطاقة النهاية
        for bid, steps in ANSWERS.items():
            await ev(f"seek({ids.index(bid)}, true)"); await pg.wait_for_timeout(500)
            for s in steps:
                if s.startswith("#"):
                    rows = pg.locator(".card.quiz .grid .row")
                    for r, cols in enumerate(s[1:].split(";")):
                        for c in filter(None, cols.split("+")):
                            await rows.nth(r).locator(".opt").nth(int(c) - 1).click()
                    await key("Enter")
                else:
                    await key(s)
                await pg.wait_for_timeout(300)
                fb_cls = await ev("document.querySelector('.card .fb')?.className || ''")
                fb_txt = await pg.inner_text(".card .fb")
                assert "ok" in fb_cls or any(w in fb_txt for w in ("صحيح", "أحسنت", "ممتاز", "رائع")), (bid, s, fb_cls, fb_txt)
                await key("Enter"); await pg.wait_for_timeout(250)

        await pg.wait_for_timeout(500)
        assert await ev("BEATS[P.i].id") == "finish" and await pg.is_visible(".card.fin"), "practice leads to finish card"
        await pg.screenshot(path=r"e:\antigravity_workspace\papermorph-books\books\science-prep2-t1\review\ch01\finish.png")
        n = await ev("CHAPTER.number")
        assert n in (await ev("JSON.parse(localStorage.getItem(BOOK_PROGRESS_KEY))"))["done"], "chapter marked done"

        # التأكد من إعادة بناء كل لقطة بدون أخطاء
        for i in range(len(ids)):
            await ev(f"seek({i}, false)")
        assert not errs, errs
        print(f"{URL} ({len(ids)} beats, chromium): playback, replay, quiz layout, answers, finish - PASSED")
        await b.close()

asyncio.run(main())
