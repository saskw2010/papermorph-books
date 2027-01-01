"""Browser checks of a chapter, in four independent parts that run side by side in one browser:
replay (each lesson beat redraws the same frame), layout (every question card at two sizes), answers (right answers lead
to the finish card and are saved), wrong (a wrong answer gets its own explanation), plus the lab controls.

    python SKILL/scripts/serve.py 8765 site &
    CHROME=... uv run --with playwright python tools/linear-algebra-geometry/e2e.py ch01 [ch02 ...]

answers.json holds, per question beat, one step per question: '3' picks the third option as written in the chapter (the
shuffle is switched off here); '=a,b' fills the boxes; '#1;2' answers a grid row by row; '@2' clicks the second target.
"""
import asyncio, json, os, sys
from pathlib import Path
from playwright.async_api import async_playwright
BASE = os.environ.get("BASE", "http://127.0.0.1:8765/linear-algebra-geometry/")
ALL = json.loads((Path(__file__).parent / "answers.json").read_text(encoding="utf-8"))
NO_SHUFFLE = "Math.random = () => .9999999;"
SAME = r"""
([i, t]) => {
  const snap = () => scene.innerHTML.replace(/(cam|la-clip)\d+/g, '$1#').replace(/(\d+\.\d{2})\d+/g, '$1');
  seek(i, false); P.t = t; evalTo(t); const a = snap();
  seek(i, false); for (let u = 0; u < t; u += 1 / 30) evalTo(u); evalTo(t);
  return a === snap();
}"""
CARD = r"""
() => {
  const st = document.getElementById('stage').getBoundingClientRect(), k = st.width / 1600;
  const c = document.querySelector('.card.quiz'), pe = c.querySelector('.prompt'), cr = c.getBoundingClientRect(), pr = pe.getBoundingClientRect();
  const blocks = [...pe.querySelectorAll('table, figure, img, .la-mat')].filter(e => !e.parentElement.closest('table, figure, .la-mat'));
  const prose = pr.height - blocks.reduce((s, e) => s + e.getBoundingClientRect().height, 0);
  const ctl = [...c.querySelectorAll('.opt, input.box, .btn:not([hidden])')].map(b => b.getBoundingClientRect());
  const inside = b => b.width > 0 && b.left >= cr.left - 1 && b.right <= cr.right + 1 && b.top >= cr.top - 1 && b.bottom <= cr.bottom + 1;
  return { promptW: Math.round(pr.width / k), lines: +(prose / (parseFloat(getComputedStyle(pe).lineHeight) * k)).toFixed(1), ok: ctl.every(inside), bottom: Math.round((cr.bottom - st.top) / k) };
}"""

def card_ok(m): return m["promptW"] > 380 and m["lines"] <= 4 and m["ok"] and m["bottom"] <= 901

async def answer(pg, s):
    if s.startswith("="):
        for j, v in enumerate(s[1:].split(",")): await pg.locator(".card input.box").nth(j).fill(v)
        await pg.keyboard.press("Enter")
    elif s.startswith("#"):
        rows = pg.locator(".card.quiz .grid .row")
        for r, cols in enumerate(s[1:].split(";")):
            for c in filter(None, cols.split("+")): await rows.nth(r).locator(".opt").nth(int(c) - 1).click()
        await pg.keyboard.press("Enter")
    elif s.startswith("@"): await pg.locator("#stage .ring").nth(int(s[1:]) - 1).click()
    else: await pg.keyboard.press(s)

async def ask(pg, i):
    if not await pg.evaluate("P.started"): await pg.keyboard.press("Space")   # the chapter's cover takes no answers
    await pg.evaluate(f"seek({i}, true)")
    await pg.wait_for_function("document.querySelector('.card.quiz .prompt')?.getBoundingClientRect().width > 0 && !!P.keys", timeout=15000)
    await pg.wait_for_timeout(350)

async def chapter(b, ch):
    errs, bad = [], []
    want = ALL[ch]
    async def page(w=1440, h=900):
        c = await b.new_context(viewport={"width": w, "height": h})
        await c.add_init_script(NO_SHUFFLE)
        pg = await c.new_page()
        pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: m.type == "error" and errs.append(m.text))
        pg.on("response", lambda r: r.status >= 400 and errs.append(f"{r.status} {r.url}"))
        await pg.goto(BASE + ch + "/"); await pg.wait_for_timeout(700)
        return pg, await pg.evaluate("BEATS.map(b => b.id)"), await pg.evaluate("BEATS.map(b => !!b.ask)")

    async def replay():
        pg, ids, asks = await page()
        await pg.keyboard.press("Space")
        try: await pg.wait_for_function("P.playing && P.t > .8", timeout=15000)   # the first clip may still be loading
        except Exception: bad.append("does not play")
        await pg.keyboard.press("Space")
        for i, bid in enumerate(ids):
            if asks[i]: continue
            d = await pg.evaluate(f"TIMINGS['{bid}'].dur")
            for t in (round(d * .55, 2), round(d - .3, 2)):
                if not await pg.evaluate(SAME, [i, t]): bad.append(f"replay differs: {bid} at {t}")
        await pg.context.close()

    async def layout(w, h):
        pg, ids, asks = await page(w, h)
        for bid, steps in want.items():
            await ask(pg, ids.index(bid))
            for n, s in enumerate(steps):
                m = await pg.evaluate(CARD)
                if not card_ok(m): bad.append(f"card {w}x{h} {bid}#{n + 1} {m}")
                await answer(pg, s); await pg.wait_for_timeout(120)
                m = await pg.evaluate(CARD)
                if not (m["ok"] and m["bottom"] <= 901): bad.append(f"card with feedback {w}x{h} {bid}#{n + 1} {m}")
                await pg.keyboard.press("Enter"); await pg.wait_for_timeout(250)
        await pg.context.close()

    async def answers():
        pg, ids, asks = await page()
        missing = [x for x, a in zip(ids, asks) if a and x not in want and x not in ("finish", "lab")]
        if missing: bad.append(f"no answers written for {missing}")
        for bid, steps in want.items():
            await ask(pg, ids.index(bid))
            for s in steps:
                await answer(pg, s)
                fb = await pg.inner_text(".card .fb")
                if "Correct" not in fb: bad.append(f"{bid} {s}: {fb[:120]}")
                await pg.keyboard.press("Enter"); await pg.wait_for_timeout(250)
        if not await pg.is_visible(".card.fin"): bad.append("no finish card")
        else:
            fin = await pg.inner_text(".card.fin")
            if "not attempted" in fin.lower(): bad.append("finish card: " + fin.replace("\n", " ")[:160])
        n = await pg.evaluate("CHAPTER.number")
        if n not in (await pg.evaluate("JSON.parse(localStorage.getItem(BOOK_PROGRESS_KEY) || '{}')")).get("done", []): bad.append("not marked done")
        await pg.context.close()

    async def wrong():
        pg, ids, asks = await page()
        for bid, steps in want.items():
            await ask(pg, ids.index(bid))
            for n, s in enumerate(steps):
                w = {"=": "=" + ",".join("99" for _ in s[1:].split(",")), "@": "@1" if s != "@1" else "@2"}.get(s[0])
                if s[0] == "#": w = "#" + ";".join("1" if c != "1" else "2" for c in s[1:].split(";"))
                await answer(pg, w or ("1" if s != "1" else "2"))
                fb = (await pg.inner_text(".card .fb")).strip()
                if "Correct" in fb or len(fb) < 25: bad.append(f"wrong answer, weak feedback {bid}#{n + 1}: {fb!r}")
                # start the beat again, answer everything up to the next question
                await ask(pg, ids.index(bid))
                for s2 in steps[:n + 1]:
                    await answer(pg, s2); await pg.keyboard.press("Enter"); await pg.wait_for_timeout(150)
        if "lab" in ids:
            await pg.evaluate(f"seek({ids.index('lab')}, true)"); await pg.wait_for_timeout(600)
            before = await pg.evaluate("scene.innerHTML")
            moved = 0
            for r in await pg.locator(".card input[type=range]").all():
                for v in ("min", "max"):
                    await r.evaluate("(e, v) => { e.value = e[v]; e.dispatchEvent(new Event('input', { bubbles: true })); }", v)
                    now = await pg.evaluate("scene.innerHTML"); moved += now != before; before = now
                    if "NaN" in now or "undefined" in now or "Infinity" in now: bad.append("lab draws NaN/undefined")
            for b in await pg.locator(".card .lab-pills button").all():
                await b.click(); now = await pg.evaluate("scene.innerHTML"); moved += now != before; before = now
                if "NaN" in now or "undefined" in now or "Infinity" in now: bad.append("lab draws NaN/undefined")
            if not moved: bad.append("lab controls change nothing")
        await pg.context.close()

    await asyncio.gather(replay(), layout(1280, 800), layout(1920, 1080), answers(), wrong())
    print(f"{ch}: {'PASSED' if not errs and not bad else 'FAILED'}", *["  console/page: " + e for e in errs], *["  " + x for x in bad], sep="\n", flush=True)
    return not errs and not bad

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get("CHROME"), args=["--autoplay-policy=no-user-gesture-required", "--mute-audio"])
        res = [await chapter(b, ch) for ch in (sys.argv[1:] or ALL)]
        await b.close()
    sys.exit(0 if all(res) else 1)

asyncio.run(main())
