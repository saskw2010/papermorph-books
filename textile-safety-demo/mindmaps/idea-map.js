/* Concept maps: one idea and named relations. Source: tools/concept-maps/idea-map.js
   The positions come ready from build.js; this file only draws, explains and quizzes. */
(function () {
  'use strict';
  const T = {
    en: {
      book: 'Whole book', unit: 'Unit', lesson: 'Lesson', home: 'Back to the book', tests: 'Assessments', stickers: 'Exam stickers', list: 'All terms and rules',
      map: 'Map', say: 'Sentences', build: 'Build it step by step', recall: 'Test yourself', stop: 'End the test', print: 'Print', png: 'Save as picture', found: (a, b) => `${a} of ${b} relations found`,
      hint: 'Every arrow is a sentence: start at its tail, read the words on it, and end at its head. Choose an arrow to see why it is true, or a concept to see what it is.',
      recallHint: 'The words on the arrows are hidden. Say each relation aloud, then choose the arrow to check yourself.',
      leads: 'leads to, gives', needs: 'needs', contrast: 'do not confuse', kind: 'is a', num: 'number of the lesson', related: 'How it is connected', openMap: n => `Open the map of lesson ${n}`, open: n => `Go to lesson ${n}`,
      step: (a, b) => `Step ${a} of ${b}`, next: 'Next', back: 'Back', done: 'Finish', sayTitle: 'The map in sentences', close: 'Close', show: 'Show', title: 'Idea maps',
    },
    ar: {
      book: 'الكتاب كله', unit: 'الوحدة', lesson: 'الدرس', home: 'العودة إلى الكتاب', tests: 'التقييمات', stickers: 'استيكرات الامتحان', list: 'كل المصطلحات والقواعد',
      map: 'الخريطة', say: 'الجُمل', build: 'ابنِ الخريطة خطوة بخطوة', recall: 'اختبر نفسك', stop: 'إنهاء الاختبار', print: 'طباعة', png: 'حفظ كصورة', found: (a, b) => `كشفت ${a} من ${b} علاقات`,
      hint: 'كل سهم جملة: ابدأ من أوله، واقرأ الكلمات المكتوبة عليه، وانتهِ عند رأسه. اختر سهمًا لتعرف السبب، أو مفهومًا لتعرف معناه.',
      recallHint: 'الكلمات على الأسهم مخفية. قل العلاقة بصوتك، ثم اختر السهم لتتأكد.',
      leads: 'يؤدي إلى', needs: 'يحتاج إلى', contrast: 'لا تخلط بينهما', kind: 'نوع من', num: 'رقم الدرس', related: 'علاقاته بغيره', openMap: n => `افتح خريطة الدرس ${n}`, open: n => `اذهب إلى الدرس ${n}`,
      step: (a, b) => `خطوة ${a} من ${b}`, next: 'التالي', back: 'السابق', done: 'إنهاء', sayTitle: 'الخريطة في جُمل', close: 'إغلاق', show: 'اكشف', title: 'خرائط الأفكار',
    },
  };
  const C = { leads: '#9db8ff', needs: '#fbbf24', contrast: '#ff8fa3', kind: '#7fd6b4' }, DASH = { leads: '', needs: '9 6', contrast: '2 6', kind: '' };
  const NS = 'http://www.w3.org/2000/svg';
  const s = (tag, at, ...kids) => { const e = document.createElementNS(NS, tag); for (const k in at) if (at[k] !== '' && at[k] != null) e.setAttribute(k, at[k]); e.append(...kids.filter(k => k != null)); return e; };
  const h = (tag, at, ...kids) => { const e = document.createElement(tag); for (const k in at) { if (k.startsWith('on')) e.addEventListener(k.slice(2), at[k]); else if (at[k] === true) e.setAttribute(k, ''); else if (at[k] != null && at[k] !== false) e.setAttribute(k, at[k]); } e.append(...kids.flat().filter(k => k != null && k !== false)); return e; };
  const isAr = t => /[\u0600-\u06FF]/.test(t);

  function mount(D, root) {
    const L = T[D.lang === 'en' ? 'en' : 'ar'], rtl = D.dir === 'rtl', maps = new Map(D.maps.map(m => [m.id, m])), lesson = new Map(D.lessons.map(l => [l.id, l])), unit = new Map(D.units.map(u => ['unit-' + u.unit, u]));
    const S = { id: '', sel: null, recall: false, open: new Set(), step: 0 };
    const first = maps.has('book') ? 'book' : 'unit-1', sym = t => h('bdi', { class: 'sym', dir: isAr(t) ? 'rtl' : 'ltr' }, t);
    const M = () => maps.get(S.id), node = k => M().nodes.find(n => n.key === k), unitOf = id => id === 'book' ? null : id.startsWith('unit-') ? unit.get(id) : unit.get('unit-' + lesson.get(id).unit);
    const hidden = i => S.recall && !S.open.has(i);

    const tabs = h('div', { class: 'mm-tabs' }), les = h('div', { class: 'im-lessons' }), idea = h('div', { class: 'im-idea' }), badge = h('span', { id: 'mmRecallBadge', role: 'status' });
    const bRecall = h('button', { id: 'mmRecallBtn', class: 'mm-btn', type: 'button', onclick: () => { S.recall = !S.recall; S.open.clear(); S.step = 0; S.sel = null; paint(); } });
    const jump = (view, el, text) => h('button', { class: 'mm-btn is-view', type: 'button', 'data-view': view, onclick: () => el().scrollIntoView({ block: 'start', behavior: 'smooth' }) }, text);
    const stage = h('div', { class: 'im-stage' }), side = h('aside', { class: 'im-side', 'aria-live': 'polite' }), out = h('section', { id: 'mmOutline' }), next = h('div', { class: 'im-next' });
    const bar = h('div', { class: 'im-bar' },
      h('button', { class: 'mm-btn main', id: 'imBuild', type: 'button', onclick: () => { S.recall = false; S.open.clear(); S.step = 1; S.sel = null; paint(); stage.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } }, L.build), bRecall, badge, h('span', { class: 'im-gap' }),
      jump('map', () => stage, L.map), jump('tree', () => out, L.say), h('button', { class: 'mm-btn', type: 'button', onclick: () => print() }, L.print), h('button', { class: 'mm-btn', id: 'imPng', type: 'button', onclick: png }, L.png));
    const app = h('div', { class: 'im mm-app' },
      h('header', { class: 'im-top' }, h('b', {}, D.title), h('nav', {}, h('a', { href: '../' }, L.home), D.hasAssessments && h('a', { href: '../assessments/' }, L.tests), D.hasStickers && h('a', { href: '../stickers/' }, L.stickers), h('a', { href: 'details.html' }, L.list))),
      tabs, les, idea, bar, h('div', { class: 'im-main' }, stage, side), out, next);
    root.replaceChildren(app);

    const go = id => { if (location.hash !== '#' + id) history.pushState(null, '', '#' + id); show(id); scrollTo({ top: 0 }); };
    function show(id) { S.id = maps.has(id) ? id : first; S.sel = null; S.recall = false; S.open.clear(); S.step = 0; frame(); paint(); }

    function words(l, i, big) {                               // the relation as a sentence
      const e = h(big ? 'div' : 'span', { class: big ? 'say' : null, style: `--c:${C[l.kind]}` }, h('b', {}, node(l.a).label), ' ');
      e.append(hidden(i) ? h('button', { class: 'ask', type: 'button', 'aria-label': L.show, onclick: () => pick('l', i) }, '?') : h('em', {}, l.label), ' ', h('b', {}, node(l.b).label));
      return e;
    }
    function pick(type, i) { if (type === 'l') S.open.add(i); S.sel = [type, i]; S.step = 0; paint(); }

    function frame() {                                        // the parts that change only with the map
      const u = unitOf(S.id), color = u ? u.color : '#a5b4fc'; app.style.setProperty('--unit', color);
      const tab = (id, text, k) => h('button', { class: 'mm-tab' + (S.id === id || (u && id === 'unit-' + u.unit) ? ' is-on' : ''), type: 'button', 'data-tab': id, style: `--k:${k}`, onclick: () => go(id) }, text);
      tabs.replaceChildren(...(maps.has('book') ? [tab('book', L.book, '#a5b4fc')] : []), ...D.units.map(x => tab('unit-' + x.unit, D.units.length > 1 && !x.title.includes(L.unit) ? `${x.unit}. ${x.title}` : x.title, x.color)));
      const mine = u ? D.lessons.filter(l => l.unit === u.unit && maps.has(l.id)) : [];
      les.replaceChildren(...mine.map(l => h('button', { class: 'im-les' + (S.id === l.id ? ' is-on' : ''), type: 'button', 'data-map': l.id, onclick: () => go(l.id) }, `${l.n}. ${l.title}`))); les.hidden = !mine.length;
      const le = lesson.get(S.id); idea.replaceChildren(h('small', {}, le ? `${L.lesson} ${le.n} · ${le.title}` : u ? u.title : D.title), h('h1', {}, M().question), h('p', {}, M().idea));
      const order = D.lessons.filter(l => maps.has(l.id)), at = order.findIndex(l => l.id === S.id), near = (l, text) => l ? h('button', { class: 'mm-btn', type: 'button', onclick: () => go(l.id) }, text) : h('span');
      next.replaceChildren(...(at < 0 ? [] : [near(order[at - 1], order[at - 1] && `${L.lesson} ${order[at - 1].n}: ${order[at - 1].title}`), near(order[at + 1], order[at + 1] && `${L.lesson} ${order[at + 1].n}: ${order[at + 1].title}`)]));
      document.title = `${M().question} — ${L.title}`;
      for (const el of app.querySelectorAll('.is-on')) { const p = el.parentElement; p.scrollLeft += el.getBoundingClientRect().left - p.getBoundingClientRect().left - 40; }
    }

    const narrow = () => stage.clientWidth < 600;
    function svg(G) {
      const m = M(), u = unitOf(S.id), color = u ? u.color : '#a5b4fc', sel = S.sel, id = S.id;
      const nearL = new Set(), nearN = new Set();
      if (S.step) { m.links.slice(0, S.step).forEach((l, i) => { nearL.add(i); nearN.add(l.a).add(l.b); }); }
      else if (sel && sel[0] === 'l') { nearL.add(sel[1]); nearN.add(m.links[sel[1]].a).add(m.links[sel[1]].b); }
      else if (sel) { const k = m.nodes[sel[1]].key; nearN.add(k); m.links.forEach((l, i) => { if (l.a === k || l.b === k) { nearL.add(i); nearN.add(l.a).add(l.b); } }); }
      const any = S.step || sel, off = S.step ? 0.07 : 0.3, press = f => ({ click: f, key: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } } });
      const act = (g, f) => { const p = press(f); g.addEventListener('click', p.click); g.addEventListener('keydown', p.key); return g; };
      const text = (lines, x, y, lh, at) => lines.map((t, i) => s('text', { x, y: y + (i - (lines.length - 1) / 2) * lh, 'text-anchor': 'middle', 'dominant-baseline': 'central', direction: isAr(t) ? 'rtl' : 'ltr', ...at }, t));
      const svg = s('svg', { id: 'mmSvg', viewBox: `0 0 ${G.w} ${G.h}`, role: 'group', 'aria-label': m.idea, 'font-family': '"Segoe UI", Tahoma, "Noto Sans Arabic", sans-serif', style: `max-width:${Math.round(G.w * 1.15)}px` }, s('defs', {}, ...Object.keys(C).map(k => s('marker', { id: 'ar-' + k, viewBox: '0 0 10 10', refX: 8.5, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, s('path', { d: 'M0 0L10 5L0 10z', fill: C[k] })))));
      m.links.forEach((l, i) => {
        const g = G.links[i], p = g.p, cur = (S.step && i === S.step - 1) || (sel && sel[0] === 'l' && sel[1] === i), lines = hidden(i) ? ['?'] : g.lines, w = hidden(i) ? 34 : g.w, hh = hidden(i) ? 26 : g.h;
        svg.append(act(s('g', { class: 'mm-link', 'data-i': i, tabindex: 0, role: 'button', 'aria-label': hidden(i) ? `${node(l.a).label} ? ${node(l.b).label}` : `${node(l.a).label} ${l.label} ${node(l.b).label}`, style: 'cursor:pointer', opacity: any && !nearL.has(i) ? off : 1 },
          s('path', { d: `M${p[0]} ${p[1]}L${p[2]} ${p[3]}`, stroke: '#000', 'stroke-opacity': 0, 'stroke-width': 22 }),
          s('path', { d: `M${p[0]} ${p[1]}L${p[2]} ${p[3]}`, stroke: C[l.kind], 'stroke-width': cur ? 4 : 2.2, 'stroke-dasharray': DASH[l.kind], 'stroke-linecap': l.kind === 'contrast' ? 'round' : '', fill: 'none', 'marker-end': `url(#ar-${l.kind})` }),
          s('rect', { class: 'pill', x: g.x - w / 2, y: g.y - hh / 2, width: w, height: hh, rx: 7, fill: 'var(--mm-board)', stroke: cur || hidden(i) ? C[l.kind] : 'none', 'stroke-width': 1.5 }),
          ...text(lines, g.x, g.y, G.llh, { 'font-size': hidden(i) ? 16 : G.lf, 'font-weight': cur || hidden(i) ? 700 : 500, fill: C[l.kind] })), () => pick('l', i)));
      });
      m.nodes.forEach((n, i) => {
        const g = G.nodes[i], cur = sel && sel[0] === 'n' && sel[1] === i, top = g.y - (g.sym ? G.sf * 0.72 : 0), show = n.ref && n.ref !== id;
        svg.append(act(s('g', { class: 'mm-node' + (n.hub ? ' hub' : ''), 'data-key': n.key, tabindex: 0, role: 'button', 'aria-label': n.label, style: 'cursor:pointer', opacity: any && !nearN.has(n.key) ? off : 1 },
          s('rect', { class: 'box', x: g.x - g.w / 2, y: g.y - g.h / 2, width: g.w, height: g.h, rx: 12, style: `fill:${n.hub ? color : `color-mix(in srgb, ${color} 15%, #10131f)`}`, stroke: cur ? '#fff' : color, 'stroke-width': cur ? 4 : 1.8 }),
          ...text(g.lines, g.x, top, G.lh, { 'font-size': G.font, 'font-weight': 700, fill: n.hub ? '#0b0f1a' : '#f4f6fb' }),
          g.sym ? text([g.sym], g.x, top + (g.lines.length * G.lh + G.sf * 1.5) / 2, 0, { 'font-size': G.sf, fill: n.hub ? '#1b2033' : '#c9d3e6' })[0] : null,
          show ? s('circle', { cx: g.x + (rtl ? -1 : 1) * (g.w / 2 - 5), cy: g.y - g.h / 2 + 2, r: 10, fill: n.hub ? '#0b0f1a' : color }) : null,
          show ? text([String(lesson.get(n.ref).n)], g.x + (rtl ? -1 : 1) * (g.w / 2 - 5), g.y - g.h / 2 + 2.5, 0, { 'font-size': 11.5, 'font-weight': 700, fill: n.hub ? color : '#0b0f1a' })[0] : null), () => pick('n', i)));
      });
      return svg;
    }

    function panel() {
      const m = M(), sel = S.sel, kids = [h('button', { class: 'im-close', type: 'button', 'aria-label': L.close, onclick: () => { S.sel = null; S.step = 0; paint(); } }, '×')];
      if (S.step) {
        const i = S.step - 1, l = m.links[i], end = S.step === m.links.length;
        kids.push(h('small', {}, L.step(S.step, m.links.length)), words(l, i, true), h('p', {}, l.why), h('div', { class: 'row' },
          h('button', { class: 'mm-btn', id: 'imBack', type: 'button', disabled: S.step === 1, onclick: () => { S.step--; paint(); } }, L.back),
          h('button', { class: 'mm-btn main', id: 'imNext', type: 'button', onclick: () => { S.step = end ? 0 : S.step + 1; paint(); } }, end ? L.done : L.next)));
      } else if (sel && sel[0] === 'l') kids.push(words(m.links[sel[1]], sel[1], true), h('p', {}, m.links[sel[1]].why));
      else if (sel) {
        const n = m.nodes[sel[1]], le = n.ref && lesson.get(n.ref), here = lesson.get(S.id);
        kids.push(h('h2', {}, n.label), n.sym && sym(n.sym), h('p', {}, n.text), h('b', {}, L.related), h('ul', {}, m.links.map((l, i) => l.a === n.key || l.b === n.key ? h('li', {}, words(l, i)) : null)));
        if (le && le !== here) kids.push(h('div', { class: 'row' }, maps.has(le.id) && h('button', { class: 'mm-btn', type: 'button', onclick: () => go(le.id) }, L.openMap(le.n)), h('a', { class: 'im-link', href: `../${le.id}/` }, L.open(le.n))));
      } else {
        const here = lesson.get(S.id); kids.push(h('p', {}, S.recall ? L.recallHint : L.hint));
        if (here) kids.push(h('a', { class: 'im-link', href: `../${here.id}/` }, L.open(here.n)));
      }
      side.replaceChildren(...kids); const open = !!(S.step || sel); side.classList.toggle('is-open', open); app.classList.toggle('sheet', open);
    }

    function paint() {
      const m = M(), f = document.activeElement, keep = f && f.closest && (f.closest('.mm-link') ? `.mm-link[data-i="${f.closest('.mm-link').dataset.i}"]` : f.closest('.mm-node') ? `.mm-node[data-key="${f.closest('.mm-node').dataset.key}"]` : f.id ? '#' + f.id : '');
      const used = [...new Set(m.links.map(l => l.kind))];
      stage.replaceChildren(svg(narrow() ? m.tall : m.wide), h('div', { class: 'im-key' }, used.map(k => h('span', {}, s('svg', { viewBox: '0 0 38 10' }, s('path', { d: 'M2 5H36', stroke: C[k], 'stroke-width': 2.6, 'stroke-dasharray': DASH[k], 'stroke-linecap': k === 'contrast' ? 'round' : '' })), L[k])), m.nodes.some(n => n.ref && n.ref !== S.id) && h('span', {}, h('i', {}, '1'), L.num)));
      panel();
      out.replaceChildren(h('h2', {}, L.sayTitle), h('ol', {}, m.links.map((l, i) => h('li', { class: 'mm-out-unit' }, h('div', {}, words(l, i), hidden(i) ? null : h('small', {}, l.why))))));
      bRecall.textContent = S.recall ? L.stop : L.recall; bRecall.setAttribute('aria-pressed', S.recall); badge.textContent = S.recall ? L.found(S.open.size, m.links.length) : ''; badge.hidden = !S.recall;
      if (S.sel || S.step) inView();
      if (keep) { const e = app.querySelector(keep); if (e) e.focus({ preventScroll: true }); }
    }

    function inView() {                                       // on a phone the explanation is a sheet at the bottom: keep the arrow above it
      const e = S.step ? stage.querySelector(`.mm-link[data-i="${S.step - 1}"]`) : stage.querySelectorAll(S.sel[0] === 'l' ? '.mm-link' : '.mm-node')[S.sel[1]], fixed = getComputedStyle(side).position === 'fixed';
      const r = e.getBoundingClientRect(), low = (fixed ? side.getBoundingClientRect().top : innerHeight) - 14;
      if (r.bottom > low) scrollBy({ top: Math.min(r.bottom - low + 30, r.top - 14), behavior: 'smooth' }); else if (r.top < 14) scrollBy({ top: r.top - 40, behavior: 'smooth' });
    }

    function png() {                                          // the question, the idea and the map in one picture
      const m = M(), W = 1400, G = m.wide, was = [S.sel, S.step]; S.sel = null; S.step = 0; const el = svg(G); [S.sel, S.step] = was;
      const css = getComputedStyle(document.documentElement), board = css.getPropertyValue('--mm-board').trim(); el.setAttribute('width', G.w * 2); el.setAttribute('height', G.h * 2); el.removeAttribute('style');
      const probe = document.createElement('i'); document.body.append(probe);
      for (const r of el.querySelectorAll('rect')) { if (r.classList.contains('pill')) r.setAttribute('fill', board); else { probe.style.color = r.style.fill; r.style.fill = ''; const c = document.createElement('canvas').getContext('2d'); c.fillStyle = getComputedStyle(probe).color; c.fillRect(0, 0, 1, 1); const d = c.getImageData(0, 0, 1, 1).data; r.setAttribute('fill', `rgb(${d[0]},${d[1]},${d[2]})`); } }
      probe.remove();
      const img = new Image(); img.onload = () => {
        const k = (W - 60) / G.w, c = document.createElement('canvas'), x = c.getContext('2d'), fam = '"Segoe UI", Tahoma, sans-serif';
        const lines = (t, font) => { x.font = font; const o = []; let cur = ''; for (const w of t.split(' ')) { if (cur && x.measureText(cur + ' ' + w).width > W - 80) { o.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; } return o.concat(cur); };
        const q = lines(m.question, `700 34px ${fam}`), a = lines(m.idea, `400 25px ${fam}`), top = 34 + q.length * 44 + a.length * 36 + 24; c.width = W; c.height = Math.round(top + G.h * k + 30);
        x.fillStyle = board; x.fillRect(0, 0, W, c.height); x.direction = rtl ? 'rtl' : 'ltr'; x.textAlign = rtl ? 'right' : 'left'; x.textBaseline = 'top'; const X = rtl ? W - 40 : 40;
        x.fillStyle = '#fff'; x.font = `700 34px ${fam}`; q.forEach((t, i) => x.fillText(t, X, 30 + i * 44)); x.fillStyle = '#d3dcec'; x.font = `400 25px ${fam}`; a.forEach((t, i) => x.fillText(t, X, 36 + q.length * 44 + i * 36));
        x.drawImage(img, 30, top, G.w * k, G.h * k); const link = document.createElement('a'); link.download = `${D.slug}-${S.id}.png`; link.href = c.toDataURL('image/png'); link.click();
      };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(el));
    }

    addEventListener('keydown', e => { if (e.key === 'Escape' && (S.sel || S.step)) { S.sel = null; S.step = 0; paint(); } });
    addEventListener('popstate', () => show(location.hash.slice(1)));
    addEventListener('hashchange', () => { if (location.hash.slice(1) !== S.id) show(location.hash.slice(1)); });
    let was = null; new ResizeObserver(() => { const n = narrow(); if (was !== null && n !== was) paint(); was = n; }).observe(stage);
    show(location.hash.slice(1) || first);
  }
  window.IDEA_MAP = { mount };
})();
