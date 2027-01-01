"""Pictures of every scene of a chapter (middle and end) on one contact sheet, and a search for texts that rest on each other
or on the caption band. Parts run side by side.

    CHROME=... uv run --with playwright --with pillow python tools/linear-algebra-geometry/look.py ch02 [ch03 ...] [--only beat,beat] [--at 0.3,0.6,1]
-> books/linear-algebra-geometry/review/chNN/look.jpg
"""
import argparse, asyncio, io, os
from pathlib import Path
from PIL import Image, ImageDraw
from playwright.async_api import async_playwright
BASE = os.environ.get("BASE", "http://127.0.0.1:8765/linear-algebra-geometry/")
ROOT = Path(__file__).resolve().parents[2]
TEXTS = r"""
([i, t]) => {
  const read = () => [...scene.querySelectorAll('text')].map(e => {
    let o = 1; for (let n = e; n && n.id !== 'stage'; n = n.parentElement) o *= +getComputedStyle(n).opacity;
    const r = e.getBoundingClientRect(); return { e, o, x: r.left, y: r.top + r.height * .24, w: r.width, h: r.height * .52, s: e.textContent.trim() };
  });
  seek(i, false); P.t = t; evalTo(t); const a = read(); P.t = t + .25; evalTo(t + .25); const b = read();
  const k = document.getElementById('stage').getBoundingClientRect(), z = k.width / 1600, out = [];
  const still = a.filter((q, n) => b[n] && b[n].e === q.e && q.s && q.o > .55 && b[n].o > .55 && Math.hypot(b[n].x - q.x, b[n].y - q.y) < .6);
  for (let m = 0; m < still.length; m++) {
    const p = still[m];
    if ((p.y + p.h - k.top) / z > 752) out.push(['low', p.s]);
    if (p.x < k.left + 4 || p.x + p.w > k.right - 4) out.push(['edge', p.s]);
    for (let n = m + 1; n < still.length; n++) { const q = still[n], dx = Math.min(p.x + p.w, q.x + q.w) - Math.max(p.x, q.x), dy = Math.min(p.y + p.h, q.y + q.h) - Math.max(p.y, q.y); if (dx > 3 * z && dy > 3 * z) out.push(['on', p.s + ' / ' + q.s]); }
  }
  return out;
}"""
async def main():
    ap = argparse.ArgumentParser(); ap.add_argument("chapters", nargs="+"); ap.add_argument("--only", default=""); ap.add_argument("--at", default=""); a = ap.parse_args()
    async with async_playwright() as p:
        br = await p.chromium.launch(executable_path=os.environ.get("CHROME"), args=["--mute-audio", "--autoplay-policy=no-user-gesture-required"])
        for ch in a.chapters:
            async def page():
                c = await br.new_context(viewport={"width": 1120, "height": 690}); await c.add_init_script("Math.random = () => .9999999;")
                g = await c.new_page(); g.on("pageerror", lambda e: print(ch, "ERROR", str(e)[:200])); await g.goto(BASE + ch + "/"); await g.wait_for_timeout(600); await g.keyboard.press("Space"); await g.add_style_tag(content=".paused-mark { display: none !important }"); return g
            g0 = await page(); beats = await g0.evaluate("BEATS.map(b => [b.id, !!b.ask, TIMINGS[b.id]?.dur || 5])"); await g0.context.close()
            only = [x for x in a.only.split(",") if x]
            jobs = []
            for i, (bid, ask, d) in enumerate(beats):
                if bid == "finish" or (only and bid not in only): continue
                for f in ([1] if ask else [float(x) for x in a.at.split(",")] if a.at else [.5, 1]): jobs.append((i, bid, ask, d, f))
            shots, notes = {}, {}
            async def worker(part):
                g = await page()
                for i, bid, ask, d, f in part:
                    if ask: await g.evaluate(f"seek({i}, true)"); await g.wait_for_timeout(900); await g.evaluate("() => { const t = Math.max(P.t, 3); evalTo(t); }"); await g.wait_for_timeout(300)
                    else: await g.evaluate("([i, t]) => { seek(i, false); setPlaying(false); P.t = t; evalTo(t); }", [i, d * f + (.3 if f == 1 else 0)])
                    shots[(i, f)] = (bid, d * f, Image.open(io.BytesIO(await g.locator("#stage").screenshot(timeout=90000))).convert("RGB"))
                    if f == 1 and not ask:
                        for s in range(1, int(d) + 1, 1):
                            for kind, w in await g.evaluate(TEXTS, [i, s]): notes.setdefault((bid, kind, w), []).append(s)
                await g.context.close()
            n = 4; await asyncio.gather(*(worker(jobs[k::n]) for k in range(n) if jobs[k::n]))
            ims = [shots[k] for k in sorted(shots)]; W = 500; cells = []
            for bid, t, im in ims:
                im = im.resize((W, round(im.height * W / im.width)), Image.LANCZOS); c = Image.new("RGB", (W, im.height + 16), (70, 70, 70)); c.paste(im, (0, 16)); ImageDraw.Draw(c).text((4, 2), f"{bid} {t:.1f}", fill=(255, 230, 120)); cells.append(c)
            cols = 4; H = cells[0].height; sh = Image.new("RGB", (cols * W, -(-len(cells) // cols) * H))
            for k, c in enumerate(cells): sh.paste(c, (k % cols * W, k // cols * H))
            out = ROOT / "books" / "linear-algebra-geometry" / "review" / ch; out.mkdir(parents=True, exist_ok=True); sh.save(out / "look.jpg", quality=86)
            print(ch, len(cells), "pictures;", "no resting overlaps" if not notes else "")
            for (bid, kind, w), s in sorted(notes.items()): print("  ", bid, kind, w[:90], f"{min(s)}-{max(s)}s")
        await br.close()
asyncio.run(main())
