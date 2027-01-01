"""Open every concept map of a book on a desktop and a phone and use all of it.

    python tools/concept-maps/check.py <base-url> <slug> [desktop|phone]      (CHROME = path of chrome.exe)

Every concept and arrow is chosen, the map is built step by step, the test mode is played to the end, and the
picture is saved. Wanted: no errors, no text out of its box, nothing wider than the screen, the chosen arrow in sight.
"""
import os
import sys
from playwright.sync_api import sync_playwright

BASE, SLUG = sys.argv[1].rstrip('/'), sys.argv[2]
SIZES = {'desktop': dict(viewport={'width': 1440, 'height': 900}), 'phone': dict(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True)}
MAP_JS = """() => {
  const bad = [], m = IDEA_DATA.maps.find(m => '#' + m.id === location.hash), $ = q => document.querySelector(q), all = q => [...document.querySelectorAll(q)];
  const hit = e => e.dispatchEvent(new MouseEvent('click', { bubbles: true })), want = (ok, t) => { if (!ok) bad.push(m.id + ': ' + t); };
  const wide = () => document.documentElement.scrollWidth - innerWidth;
  want($('.im-idea h1').textContent === m.question && $('.im-idea p').textContent === m.idea, 'question or idea');
  want(all('.mm-node').length === m.nodes.length && all('.mm-link').length === m.links.length, 'number of parts');
  want(wide() <= 1, 'wider than the screen by ' + wide());
  for (const e of all('.mm-node, .mm-link')) { const r = e.querySelector('rect').getBBox(); for (const t of e.querySelectorAll('text')) { const b = t.getBBox(); if (!/^\\d+$/.test(t.textContent) && (b.width > r.width - 2 || b.y < r.y - 1 || b.y + b.height > r.y + r.height + 3)) bad.push(m.id + ': text out of its box: ' + t.textContent); } }
  m.links.forEach((l, i) => { hit(all('.mm-link')[i]); const t = $('.im-side').textContent; want(t.includes(l.label) && t.includes(l.why), 'reason of arrow ' + i); want(all('#mmSvg > g[opacity="1"]').length === 3, 'light on arrow ' + i); });
  m.nodes.forEach((n, i) => { hit(all('.mm-node')[i]); const t = $('.im-side').textContent; want(t.includes(n.text) && all('.im-side li').length === m.links.filter(l => l.a === n.key || l.b === n.key).length, 'text of concept ' + n.key); });
  want(wide() <= 1, 'wider than the screen with the panel');
  hit($('#imBuild')); for (let k = 1; k <= m.links.length; k++) { want(all('.mm-link[opacity="1"]').length === k, 'step ' + k); hit($('#imNext')); } want(!$('#imNext'), 'end of the steps');
  hit($('#mmRecallBtn')); want(all('#mmOutline .ask').length === m.links.length && !all('#mmSvg text').some(t => m.links[0].label === t.textContent), 'test mode hides the words');
  m.links.forEach((l, i) => hit(all('.mm-link')[i])); want($('#mmRecallBadge').textContent.match(/\\d+/g).join() === [m.links.length, m.links.length].join() && !all('#mmOutline .ask').length, 'end of the test');
  hit($('#mmRecallBtn')); want($('#mmRecallBadge').hidden, 'test mode closes');
  return bad; }"""

SEEN = """() => { const e = [...document.querySelectorAll('.mm-link[opacity="1"]')].pop().getBoundingClientRect(), s = document.querySelector('.im-side'), low = getComputedStyle(s).position === 'fixed' ? s.getBoundingClientRect().top : innerHeight; return e.top >= -2 && e.bottom <= low + 2; }"""

with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME'))
    bad = []
    for name in sys.argv[3:] or list(SIZES):
        x = b.new_context(accept_downloads=True, **SIZES[name]); g = x.new_page(); before = len(bad)
        g.on('pageerror', lambda e: bad.append(f'{name}: {e}')); g.on('console', lambda m: bad.append(f'{name}: {m.text}') if m.type == 'error' else None)
        g.goto(f'{BASE}/{SLUG}/mindmaps/'); g.wait_for_selector('#mmSvg .mm-node')
        ids = g.evaluate('IDEA_DATA.maps.map(m => m.id)')
        for i in ids:
            g.evaluate('i => { location.hash = i }', i); g.wait_for_function("i => location.hash === '#' + i && document.querySelector('.im-idea h1').textContent === IDEA_DATA.maps.find(m => m.id === i).question", arg=i)
            bad += [f'{name} {t}' for t in g.evaluate(MAP_JS)]
        for i in ids:                                     # real steps: the arrow must be in sight, above the panel
            g.evaluate('i => { location.hash = i; scrollTo(0, 0) }', i); g.wait_for_timeout(60); g.locator('#imBuild').click()
            for _ in range(2 if i != ids[-1] else 5):
                g.wait_for_timeout(450)
                if not g.evaluate(SEEN): bad.append(f'{name} {i}: the arrow of a step is out of sight')
                g.locator('#imNext').click()
            g.keyboard.press('Escape')
        for a in g.evaluate("[...document.querySelectorAll('.im-top a')].map(a => a.href)"):
            r = g.request.get(a)
            if not r.ok: bad.append(f'{name}: {a} {r.status}')
        with g.expect_download() as d: g.locator('#imPng').click()
        if os.environ.get('PNG_DIR'): d.value.save_as(os.path.join(os.environ['PNG_DIR'], f'{name}-{d.value.suggested_filename}'))
        g.goto(f'{BASE}/{SLUG}/mindmaps/details.html'); g.wait_for_timeout(500)
        if g.locator('#mindmapRoot .mm-node, #mindmapRoot .mm-out-unit').count() < 1: bad.append(f'{name}: the page with all terms is empty')
        print(f'{SLUG} {name}: {len(ids)} maps', 'PASSED' if len(bad) == before else 'FAILED'); x.close()
    b.close()
print('\n'.join(bad)); sys.exit(bool(bad))
