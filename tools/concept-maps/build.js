/* Concept maps: one idea and named relations for every lesson, unit and book.

   node tools/concept-maps/build.js <slug> [...]      (run it after build_mindmaps.py, which writes its own index.html)

   Reads  tools/concept-maps/<slug>.txt and site/<slug>/mindmaps/mindmap-data.js
   Writes site/<slug>/mindmaps/{index.html, idea-data.js, idea-map.js, idea-map.css, details.html}
   details.html is the older page with the full lists of terms, rules and traps.

   Text format
     == ch01 | unit-1 | book
     ? the question of the map
     ! the idea that answers it
     *key = Concept | symbol | what it is | ch02        (* = main concept, the lesson is optional)
     a > b : leads to | why       a ~ b : needs | why
     a x b : is not   | why       a - b : is a  | why
   Each relation reads as a sentence: concept a + words + concept b. The order of the relations is the story.
   ¦ stands for the bar of (A | b).                                                                        */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');
const ROOT = path.resolve(__dirname, '..', '..');
const KIND = { '>': 'leads', '~': 'needs', x: 'contrast', '-': 'kind' };

function parse(text, file) {
  const maps = []; let m = null; const errs = [];
  text.split(/\r?\n/).forEach((raw, i) => {
    const s = raw.trim(); if (!s || s.startsWith('#')) return;
    const bad = why => errs.push(`${file}:${i + 1} ${why}: ${s.slice(0, 70)}`);
    const cells = t => t.split('|').map(x => x.trim().replace(/¦/g, '|'));
    let r;
    if ((r = /^== *(\S+)$/.exec(s))) maps.push(m = { id: r[1], question: '', idea: '', nodes: [], links: [] });
    else if (!m) bad('text before the first map');
    else if (s[0] === '?') m.question = s.slice(1).trim();
    else if (s[0] === '!') m.idea = s.slice(1).trim();
    else if ((r = /^(\*?)(\w+) = (.+)$/.exec(s))) {
      const [label, sym, text, ref] = cells(r[3]);
      if (!text) bad('a concept needs: label | symbol | text');
      m.nodes.push({ key: r[2], hub: !!r[1], label, sym: sym || '', text: text || '', ref: ref || '' });
    } else if ((r = /^(\w+) ([>~x-]) (\w+) : (.+)$/.exec(s))) {
      const [label, why] = cells(r[4]); if (!why) bad('a relation needs its reason');
      m.links.push({ a: r[1], b: r[3], kind: KIND[r[2]], label, why: why || '' });
    } else bad('not understood');
  });
  for (const m of maps) {
    const at = w => errs.push(`${file} ${m.id}: ${w}`), keys = new Set(m.nodes.map(n => n.key));
    if (!m.question || !m.idea) at('needs a question and an idea');
    if (m.nodes.filter(n => n.hub).length !== 1) at('needs exactly one main concept');
    if (m.nodes.length < 6 || m.nodes.length > 10) at(`has ${m.nodes.length} concepts, wanted 6 to 10`);
    if (keys.size !== m.nodes.length) at('has a key twice');
    const pair = new Set();
    for (const l of m.links) {
      for (const k of [l.a, l.b]) if (!keys.has(k)) at('unknown concept ' + k);
      const p = [l.a, l.b].sort().join(); if (pair.has(p)) at('two relations for ' + p); pair.add(p);
    }
    const seen = new Set([m.nodes[0].key]); let grew = true;
    while (grew) { grew = false; for (const l of m.links) if (seen.has(l.a) !== seen.has(l.b)) { seen.add(l.a); seen.add(l.b); grew = true; } }
    if (seen.size !== keys.size) at('not connected: ' + [...keys].filter(k => !seen.has(k)));
  }
  return { maps, errs };
}

/* In an Arabic sentence, formulas and numbers with units keep their own left-to-right order (Unicode isolates).
   This is automatic. Put an unusual formula, such as an open interval, between backticks. */
function isolate(t) {
  return t.replace(/`[^`]+`|[^\u0600-\u06FF\s`]+(?:\s+[^\u0600-\u06FF\s`]+)*/g, m => {
    if (m[0] === '`') return '\u2066' + m.slice(1, -1) + '\u2069';
    let a = 0, b = m.length; const odd = (o, c) => { const x = m.slice(a, b); return x.split(o).length !== x.split(c).length; };
    for (let go = true; go;) { go = false; if (/[.:,!?\s«»"]/.test(m[b - 1] || '') || (m[b - 1] === ')' && odd('(', ')'))) { b--; go = true; } if (/[\s«»"]/.test(m[a] || '') || (m[a] === '(' && odd('(', ')'))) { a++; go = true; } }
    const x = m.slice(a, b); return x.length > 1 && /[A-Za-z0-9\u0370-\u03FF]/.test(x) ? m.slice(0, a) + '\u2066' + x + '\u2069' + m.slice(b) : m;
  });
}

/* ---- drawing: put the concepts on a grid so that no line or word covers another ---- */
const fill = (words, max) => {
  const out = []; let cur = '';
  for (const w of words) { if (cur && (cur + ' ' + w).length > max) { out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; }
  return out.concat(cur);
};
const wrap = (text, max) => {                                 // as few lines as possible, and then lines of similar length
  const words = text.replace(/\b(\w+ \w) = (\w)/g, m => m.replace(/ /g, '\u00a0')).split(' '), n = fill(words, max).length;
  let m = Math.max(...words.map(w => w.length)); while (fill(words, m).length > n) m++;
  return fill(words, m);
};
const STYLE = {
  wide: { cols: 4, rows: 4, w: 172, hub: 196, gapX: 128, pitchY: 136, font: 15, lh: 19, chars: 19, sym: 12.5, symMax: 27, lf: 13, llh: 16, lchars: 13, pad: 16 },
  tall: { cols: 3, rows: 6, w: 114, hub: 118, gapX: 13, pitchY: 138, font: 13, lh: 16, chars: 14, sym: 11.5, symMax: 17, lf: 12, llh: 14.5, lchars: 13, pad: 8 },
};
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const hit = (a, b, g) => Math.abs(a.x - b.x) * 2 < a.w + b.w + 2 * g && Math.abs(a.y - b.y) * 2 < a.h + b.h + 2 * g;
function segRect(s, r, g) {                                   // does the segment s enter the rectangle r, grown by g
  let t0 = 0, t1 = 1; const dx = s.x2 - s.x1, dy = s.y2 - s.y1;
  for (const [p, q] of [[-dx, s.x1 - (r.x - r.w / 2 - g)], [dx, r.x + r.w / 2 + g - s.x1], [-dy, s.y1 - (r.y - r.h / 2 - g)], [dy, r.y + r.h / 2 + g - s.y1]]) {
    if (p === 0) { if (q < 0) return false; } else { const t = q / p; if (p < 0) t0 = Math.max(t0, t); else t1 = Math.min(t1, t); if (t0 > t1) return false; }
  }
  return true;
}
const side = (ax, ay, bx, by, cx, cy) => Math.sign((bx - ax) * (cy - ay) - (by - ay) * (cx - ax));
const cross = (s, t) => side(s.x1, s.y1, s.x2, s.y2, t.x1, t.y1) !== side(s.x1, s.y1, s.x2, s.y2, t.x2, t.y2) && side(t.x1, t.y1, t.x2, t.y2, s.x1, s.y1) !== side(t.x1, t.y1, t.x2, t.y2, s.x2, s.y2);
function clip(a, b, g) {                                      // from the border of a towards the centre of b
  const dx = b.x - a.x, dy = b.y - a.y, k = Math.min(dx ? (a.w / 2 + g) / Math.abs(dx) : 9, dy ? (a.h / 2 + g) / Math.abs(dy) : 9);
  return [a.x + dx * k, a.y + dy * k];
}
function draw(map, S, rtl, seed) {
  const size = t => t.length + (t.match(/[سشصض]/g) || []).length * 0.8 + (/[فبتث]( |$)/.test(t) ? 0.6 : 0);      // these letters are wider than the others
  const cw = rtl ? 0.5 : 0.53, N = map.nodes.length, idx = Object.fromEntries(map.nodes.map((n, i) => [n.key, i]));
  const box = map.nodes.map(n => {
    const lines = wrap(n.label, S.chars), sym = n.sym && n.sym.length <= S.symMax ? n.sym : '';
    return { lines, sym, w: n.hub ? S.hub : S.w, h: lines.length * S.lh + (sym ? S.sym * 1.5 : 0) + 20 };
  });
  const L = map.links.map(l => { const lines = wrap(l.label, S.lchars); return { a: idx[l.a], b: idx[l.b], kind: l.kind, lines, w: Math.max(...lines.map(size)) * S.lf * cw + 12, h: lines.length * S.llh + 5 }; });
  const pitchX = S.w + S.gapX, cells = S.cols * S.rows, hub = map.nodes.findIndex(n => n.hub), dir = rtl ? -1 : 1;
  const put = (cell) => box.map((b, i) => ({ x: (cell[i] % S.cols) * pitchX, y: Math.floor(cell[i] / S.cols) * S.pitchY, w: b.w, h: b.h }));
  function look(cell) {
    const P = put(cell); let hard = 0, soft = 0; const segs = [], labs = [];
    for (const l of L) { const [x1, y1] = clip(P[l.a], P[l.b], 2), [x2, y2] = clip(P[l.b], P[l.a], 3); segs.push({ x1, y1, x2, y2 }); }
    L.forEach((l, i) => {
      const s = segs[i], len = Math.hypot(s.x2 - s.x1, s.y2 - s.y1); soft += len * 0.35;
      if ((P[l.b].x - P[l.a].x) * dir < 0) soft += 28; if (P[l.b].y < P[l.a].y) soft += 34;
      for (let n = 0; n < N; n++) if (n !== l.a && n !== l.b && segRect(s, P[n], 7)) hard++;
      for (let j = 0; j < i; j++) { if (cross(s, segs[j]) && !(L[j].a === l.a || L[j].b === l.b || L[j].a === l.b || L[j].b === l.a)) soft += 170; }
    });
    L.forEach((l, i) => {
      const s = segs[i]; let best = null;
      for (const t of [.5, .42, .58, .34, .66]) {
        const r = { x: s.x1 + (s.x2 - s.x1) * t, y: s.y1 + (s.y2 - s.y1) * t, w: l.w, h: l.h }; let h = 0, c = Math.abs(t - .5) * 40;
        for (const p of P) if (hit(r, p, 3)) h++;
        for (const q of labs) if (hit(r, q, 3)) h++;
        segs.forEach((u, j) => { if (j !== i && segRect(u, r, 1)) c += 130; });
        const arrow = Math.hypot(Math.max(0, Math.abs(s.x2 - r.x) - r.w / 2), Math.max(0, Math.abs(s.y2 - r.y) - r.h / 2)); if (arrow < 13) c += 60;
        if (!best || h * 1000 + c < best.v) best = { v: h * 1000 + c, h, c, r };
      }
      labs.push(best.r); hard += best.h; soft += best.c;
    });
    const used = P.map(p => p.y), cx = (S.cols - 1) * pitchX / 2, top = Math.min(...used), bottom = Math.max(...used);
    soft += Math.abs(P[hub].x - cx) * 0.12 + (P[hub].y - top) * 0.1 + (bottom - top) * 0.35;
    return { hard, soft, v: hard * 2500 + soft, P, segs, labs };
  }
  let best = null; const R = rng(seed);
  for (let run = 0; run < 10 && !(run >= 3 && best.hard === 0); run++) {
    const slots = [...Array(cells).keys()]; for (let i = cells - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [slots[i], slots[j]] = [slots[j], slots[i]]; }
    let cur = look(slots), T = 900; const steps = 14000, cool = Math.pow(4 / 900, 1 / steps); if (!best || cur.v < best.v) best = cur;
    for (let k = 0; k < steps; k++, T *= cool) {
      const i = Math.floor(R() * N), j = Math.floor(R() * cells); if (i === j) continue;
      [slots[i], slots[j]] = [slots[j], slots[i]]; const nxt = look(slots);
      if (nxt.v <= cur.v || R() < Math.exp((cur.v - nxt.v) / T)) { cur = nxt; if (cur.v < best.v) best = cur; } else[slots[i], slots[j]] = [slots[j], slots[i]];
    }
  }
  const x0 = Math.min(...best.P.map(p => p.x - p.w / 2), ...best.labs.map(p => p.x - p.w / 2)) - S.pad, y0 = Math.min(...best.P.map(p => p.y - p.h / 2), ...best.labs.map(p => p.y - p.h / 2)) - S.pad;
  const x1 = Math.max(...best.P.map(p => p.x + p.w / 2), ...best.labs.map(p => p.x + p.w / 2)) + S.pad, y1 = Math.max(...best.P.map(p => p.y + p.h / 2), ...best.labs.map(p => p.y + p.h / 2)) + S.pad, r = v => Math.round(v * 10) / 10;
  return {
    hard: best.hard, w: r(x1 - x0), h: r(y1 - y0), font: S.font, lh: S.lh, sf: S.sym, lf: S.lf, llh: S.llh,
    nodes: best.P.map((p, i) => ({ x: r(p.x - x0), y: r(p.y - y0), w: r(p.w), h: r(p.h), lines: box[i].lines, sym: box[i].sym })),
    links: best.segs.map((s, i) => ({ p: [s.x1 - x0, s.y1 - y0, s.x2 - x0, s.y2 - y0].map(r), x: r(best.labs[i].x - x0), y: r(best.labs[i].y - y0), w: r(L[i].w), h: r(L[i].h), lines: L[i].lines })),
  };
}

const DRAWING = require('crypto').createHash('md5').update([fill, wrap, clip, draw, JSON.stringify(STYLE)].join()).digest('hex').slice(0, 8);
const plain = t => t.replace(/[\u2066\u2069]/g, ''), isolateSym = t => isolate(plain(t));
const shape = m => JSON.stringify([m.nodes.map(n => [n.key, n.hub, n.label, plain(n.sym)]), m.links.map(l => [l.a, l.b, l.kind, l.label])]);
function drawAll(maps, rtl, old) {                            // a map keeps its drawing until its words or the drawing code change
  const same = new Map(old.map(m => [shape(m), m])), jobs = [];
  for (const m of maps) { const o = same.get(shape(m)); if (o) { m.wide = o.wide; m.tall = o.tall; } else for (const k of ['wide', 'tall']) jobs.push([m, k]); }
  const one = () => new Promise((ok, no) => {
    const w = new Worker(__filename, { workerData: { rtl } }); let job;
    const next = () => { job = jobs.shift(); if (job) w.postMessage(job); else w.terminate().then(ok); };
    w.on('message', g => { job[0][job[1]] = g; next(); }); w.on('error', no); next();
  });
  return Promise.all(Array.from({ length: Math.min(jobs.length, Math.max(1, Math.floor(os.cpus().length / 2))) }, one));
}

async function build(slug) {
  const src = path.join(__dirname, slug + '.txt'), out = path.join(ROOT, 'site', slug, 'mindmaps');
  const { maps, errs } = parse(fs.readFileSync(src, 'utf8'), slug + '.txt');
  const box = {}; new Function('window', fs.readFileSync(path.join(out, 'mindmap-data.js'), 'utf8'))(box);
  const D = box.MINDMAP_DATA, rtl = D.dir === 'rtl', lessons = D.units.flatMap(u => u.chapters.map(c => ({ id: c.chapterId, n: c.chapter, unit: u.unit, title: c.title })));
  const known = new Set(lessons.map(l => l.id)); for (const m of maps) for (const n of m.nodes) if (n.ref && !known.has(n.ref)) errs.push(`${slug} ${m.id}: no lesson ${n.ref}`);
  const have = new Set(maps.map(m => m.id)); for (const u of D.units) if (!have.has('unit-' + u.unit)) errs.push(`${slug}: no map for unit-${u.unit}`);
  if (have.has('ch01')) for (const l of lessons) if (!have.has(l.id)) errs.push(`${slug}: no map for ${l.id}`);
  if (errs.length) throw new Error('\n' + errs.join('\n'));
  if (rtl) for (const m of maps) { m.question = isolate(m.question); m.idea = isolate(m.idea); for (const n of m.nodes) n.text = isolate(n.text); for (const l of m.links) l.why = isolate(l.why); }
  const last = {}, lastFile = path.join(out, 'idea-data.js'); if (fs.existsSync(lastFile)) new Function('window', fs.readFileSync(lastFile, 'utf8'))(last);
  await drawAll(maps, rtl, last.IDEA_DATA && last.IDEA_DATA.drawing === DRAWING ? last.IDEA_DATA.maps : []);
  if (rtl) for (const m of maps) for (const n of [...m.nodes, ...m.wide.nodes, ...m.tall.nodes]) n.sym = isolateSym(n.sym);
  for (const m of maps) for (const k of ['wide', 'tall']) if (m[k].hard) { console.log(`  ${slug} ${m.id} ${k}: ${m[k].hard} overlaps, change the map`); process.exitCode = 1; }
  const data = { drawing: DRAWING, slug, title: D.bookTitle, lang: D.lang, dir: D.dir, hasAssessments: D.hasAssessments, hasStickers: D.hasStickers, units: D.units.map(u => ({ unit: u.unit, title: u.title, color: u.color })), lessons, maps };
  const page = path.join(out, 'index.html'), old = fs.readFileSync(page, 'utf8');
  if (old.includes('NOOR_MINDMAP.mount')) fs.writeFileSync(path.join(out, 'details.html'), old);
  const details = fs.readFileSync(path.join(out, 'details.html'), 'utf8');
  fs.writeFileSync(page, details.replace('mindmap-kit.css', 'idea-map.css').replace('mindmap-data.js', 'idea-data.js').replace('mindmap-kit.js', 'idea-map.js').replace(/NOOR_MINDMAP\.mount\([^;]+;/, "IDEA_MAP.mount(window.IDEA_DATA, document.getElementById('mindmapRoot'));")
    .replace(/(<meta name="description" content=")[^"]*/, (_, a) => a + (rtl ? 'فكرة كل درس والعلاقات بين مفاهيمه: كل سهم يُقرأ كجملة، ومعه السبب.' : 'The idea of every lesson and how its concepts are related: every arrow reads as a sentence and has its reason.')));
  fs.writeFileSync(path.join(out, 'idea-data.js'), `// Written by tools/concept-maps/build.js from ${slug}.txt - edit the text file, not this one.\nwindow.IDEA_DATA = ${JSON.stringify(data)};\n`);
  for (const f of ['idea-map.js', 'idea-map.css']) fs.copyFileSync(path.join(__dirname, f), path.join(out, f));
  console.log(`${slug}: ${maps.length} maps, ${maps.reduce((a, m) => a + m.nodes.length, 0)} concepts, ${maps.reduce((a, m) => a + m.links.length, 0)} relations`);
}
if (isMainThread) (async () => { for (const s of process.argv.slice(2)) await build(s); })().catch(e => { console.error(e.message); process.exitCode = 1; });
else parentPort.on('message', ([m, k]) => parentPort.postMessage(draw(m, STYLE[k], workerData.rtl, 7)));
