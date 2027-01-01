// Question bank of the book: chapter tests, true or false, unit tests, written exams, glossary, study plan.
'use strict';
(() => {
  const DATA = window.LA_ASSESS, VIEW = document.getElementById('view');
  const $$ = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...kids.filter(k => k != null)); return e; };
  const store = (key, value) => {
    try {
      if (value === undefined) return JSON.parse(localStorage.getItem(`${DATA.slug}:${key}`) || '{}') || {};
      localStorage.setItem(`${DATA.slug}:${key}`, JSON.stringify(value));
    } catch { return {}; }
  };
  const button = (text, click, cls = '') => { const b = $$('button', `pill ${cls}`.trim(), text); b.type = 'button'; b.onclick = click; return b; };

  // ---- text with $mathematics$ and {m|matrices}
  const WORDS = /^(det|rk|dim|tr|Ker|Im|cos|sin|arctan|trace|and|or|for)$/;
  function math(s) {
    const box = $$('span', 'm');
    for (const part of s.split(/([A-Za-z]+)/)) {
      if (!part) continue;
      if (/^[A-Za-z]+$/.test(part) && !WORDS.test(part)) box.append($$('i', '', part));
      else box.append(box.lastChild?.nodeName === 'I' && /^[ᵀᵏⁿ⁰¹²³⁴-⁹⁻]/.test(part) ? '\u200a' + part : part);
    }
    return box;
  }
  function matrix(s) {
    const [body, bar] = s.split('|'), rows = body.split(';').map(r => r.split(','));
    const box = $$('span', 'mat');
    box.style.setProperty('--n', rows[0].length);
    box.setAttribute('role', 'img');
    box.setAttribute('aria-label', `matrix, rows: ${rows.map(r => r.join(' ')).join('; ')}`);
    for (const r of rows) r.forEach((c, j) => box.append($$('span', Number(bar) === j && bar ? 'line' : '', ...math(c.trim()).childNodes)));
    return box;
  }
  function rich(s) {
    const out = document.createDocumentFragment();
    if (/^[−\d(][−\d\s(),./]*$/.test(s)) { out.append(math(s)); return out; }
    for (const part of s.split(/(\$[^$]*\$|\{m\|[^}]*\})/)) {
      if (part.startsWith('$')) out.append(math(part.slice(1, -1)));
      else if (part.startsWith('{m|')) out.append(matrix(part.slice(3, -1)));
      else if (part) out.append(part);
    }
    return out;
  }

  // ---- a set of questions. 'learn': the explanation follows each answer. 'exam': everything is marked at the end.
  let clock = 0;
  function quiz(host, questions, { mode = 'learn', minutes = 0, title, best }) {
    clearInterval(clock);
    const picked = questions.map(() => null), cards = [];
    let over = false, left = minutes * 60;
    host.append($$('div', 'paper', $$('h2', '', title), $$('p', '', `${DATA.title}. Name: ..............................`)));
    const count = $$('span'), time = $$('span'), bar = $$('div', 'bar', count, time);
    host.append(bar);
    const right = () => picked.filter((p, i) => p === questions[i].ans).length;
    const show = () => {
      const done = picked.filter(p => p !== null).length;
      if (!done && !over) { count.textContent = `${questions.length} questions`; return; }
      count.textContent = mode === 'exam' && !over ? `${done} of ${questions.length} answered` : `${right()} right of ${over ? questions.length : done}${over ? '' : ` (${questions.length} questions)`}`;
    };
    const mark = i => {
      const { opts, why } = cards[i], q = questions[i];
      opts.forEach((b, j) => { b.disabled = true; b.classList.remove('pick'); if (j === q.ans) b.classList.add('yes'); else if (j === picked[i]) b.classList.add('no'); });
      why.hidden = false;
      why.classList.toggle('no', picked[i] !== q.ans);
      why.prepend($$('b', '', picked[i] === q.ans ? 'Right. ' : picked[i] === null ? 'No answer. ' : 'Not quite. '));
    };
    const save = () => { if (!best) return; const b = store('best'); b[best] = Math.max(b[best] || 0, Math.round(100 * right() / questions.length)); store('best', b); };
    const finish = () => {
      if (over) return;
      over = true; clearInterval(clock);
      questions.forEach((_, i) => mark(i));
      end.remove(); show(); save();
      const by = new Map();
      questions.forEach((q, i) => { const k = q.ch || 0, v = by.get(k) || [0, 0]; v[1]++; if (picked[i] === q.ans) v[0]++; by.set(k, v); });
      const weak = [...by].filter(([k, [a, n]]) => k && a < n);
      const res = $$('div', 'box', $$('h2', '', `Result: ${right()} of ${questions.length} (${Math.round(100 * right() / questions.length)}%)`));
      res.append($$('p', 'lead', weak.length ? 'Look again at these chapters:' : 'Everything is right. Well done.'));
      if (weak.length) res.append($$('div', 'row', ...weak.map(([k, [a, n]]) => { const l = $$('a', 'pill', `Chapter ${k}: ${a} of ${n}`); l.href = `../ch${String(k).padStart(2, '0')}/`; return l; })));
      bar.after(res);
      bar.scrollIntoView({ block: 'start' });
    };
    questions.forEach((q, i) => {
      const why = $$('div', 'why', rich(q.exp)), stem = $$('p', 'stem', rich(q.q));
      why.hidden = true;
      const opts = q.opts.map((o, j) => {
        const b = $$('button', 'opt', $$('b', '', 'ABCD'[j]), $$('span', '', rich(o)));
        b.type = 'button';
        b.onclick = () => {
          picked[i] = j;
          if (mode === 'learn') { mark(i); if (picked.every(p => p !== null)) { over = true; save(); } } else opts.forEach((x, n) => x.classList.toggle('pick', n === j));
          show();
        };
        return b;
      });
      cards.push({ opts, why });
      const meta = $$('div', 'meta', $$('span', '', `Question ${i + 1}`), $$('span', '', q.topic), $$('span', '', { L1: 'basic', L2: 'standard', L3: 'harder', L4: 'challenge' }[q.level]));
      host.append($$('div', 'q', meta, stem, $$('div', 'opts', ...opts), why));
    });
    const end = button('Finish and mark the test', finish, 'go');
    if (mode === 'exam') {
      host.append(end);
      const tick = () => {
        if (!document.body.contains(time)) { clearInterval(clock); return; }
        time.textContent = `⏱️ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
        if (left-- <= 0) finish();
      };
      tick(); clock = setInterval(tick, 1000);
    }
    host.append($$('div', 'paper', $$('h3', '', 'Answers'), $$('ol', '', ...questions.map(q => $$('li', '', $$('b', '', `${'ABCD'[q.ans]}. `), rich(q.exp))))));
    show();
  }

  // ---- the sections
  let chapter = 1, form = 'A', test = 0, tfUnit = 0;
  const two = n => String(n).padStart(2, '0');

  function forms() {
    const c = DATA.chapters[chapter - 1], best = store('best'), box = $$('div', 'box');
    const sel = $$('select');
    sel.setAttribute('aria-label', 'Chapter');
    for (const u of DATA.units) {
      const g = $$('optgroup'); g.label = `Unit ${u.unit}: ${u.title}`;
      for (const n of u.chapters) { const o = $$('option', '', `${n}. ${DATA.chapters[n - 1].title}`); o.value = n; o.selected = n === chapter; g.append(o); }
      sel.append(g);
    }
    sel.onchange = () => { chapter = Number(sel.value); form = 'A'; draw(); };
    const film = $$('a', 'pill', '🎬 Chapter film'); film.href = `../ch${two(chapter)}/`;
    box.append($$('div', 'row', sel, ...'ABC'.split('').map(f => { const k = best[`${chapter}${f}`]; return button(`Form ${f}${k === undefined ? '' : ` · ${k}%`}`, () => { form = f; draw(); }, f === form ? 'on' : ''); }), film, button('🖨️ Print', () => print())));
    box.append($$('h2', 'screen', `Chapter ${chapter}: ${c.title}`), $$('p', 'lead screen', `${c.skills.join('. ')}. The three forms ask the same things with new numbers.`));
    quiz(box, c.forms[form], { title: `Chapter ${chapter}: ${c.title}, form ${form}`, best: `${chapter}${form}` });
    VIEW.append(box);
  }

  function tf() {
    const list = DATA.trueFalse.filter(x => !tfUnit || x.unit === tfUnit).map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    let at = 0, good = 0, run = 0;
    const box = $$('div', 'box'), arena = $$('div');
    box.append($$('div', 'row', button(`All (${DATA.trueFalse.length})`, () => { tfUnit = 0; draw(); }, tfUnit ? '' : 'on'), ...DATA.units.map(u => button(`Unit ${u.unit}`, () => { tfUnit = u.unit; draw(); }, tfUnit === u.unit ? 'on' : ''))), arena);
    const next = () => {
      arena.replaceChildren();
      if (at >= list.length) { arena.append($$('p', 'say', `${good} right of ${list.length}`), $$('div', 'row mid', button('Play again', draw, 'go'))); return; }
      const x = list[at], after = $$('div'), say = $$('p', 'say', rich(x.q));
      const answer = v => {
        pair.forEach(b => { b.disabled = true; });
        const ok = v === x.ans; if (ok) { good++; run++; } else run = 0;
        const go = button('Next', () => { at++; next(); }, 'on');
        after.append($$('div', ok ? 'why' : 'why no', $$('b', '', ok ? 'Right. ' : `No, this is ${x.ans ? 'true' : 'false'}. `), rich(x.exp)), $$('p', 'row mid', go));
        go.focus();
      };
      const pair = [button('True', () => answer(true)), button('False', () => answer(false))];
      arena.append($$('div', 'bar', $$('span', '', `${at + 1} of ${list.length}`), $$('span', '', `${good} right`), $$('span', '', `${run} in a row`)), $$('div', 'meta mid', $$('span', '', `Chapter ${x.ch}: ${DATA.chapters[x.ch - 1].title}`)), say, $$('div', 'row mid', ...pair), after);
    };
    next();
    VIEW.append(box);
  }

  function start(host, t, best) {
    const go = button(`Start: ${t.questions.length} questions, ${t.minutes} minutes`, () => { lead.remove(); quiz(host, t.questions, { mode: 'exam', minutes: t.minutes, title: t.title, best }); }, 'go');
    const k = store('best')[best], lead = $$('div', '', $$('h2', '', t.title), $$('p', 'lead', `You can change your answers until you finish. The marks and the explanations come at the end.${k === undefined ? '' : ` Your best result: ${k}%.`}`), go);
    host.append(lead);
  }

  function unitTests() {
    const box = $$('div', 'box');
    box.append($$('div', 'row', ...DATA.tests.map((_, i) => button(`Unit ${i + 1}`, () => { test = i; draw(); }, i === test ? 'on' : ''))));
    start(box, DATA.tests[test], `unit${test + 1}`);
    VIEW.append(box);
  }

  function written(e) {
    const box = $$('div', 'box', $$('h2', '', e.title), $$('p', 'lead', `${e.covers}. Time: ${e.minutes} minutes. ${e.note}`), $$('div', 'row', button('🖨️ Print the questions', () => print()), button('Open all solutions', () => box.querySelectorAll('details').forEach(d => { d.open = true; }))));
    for (const x of e.exercises) {
      box.append($$('h3', '', `${x.title} (${x.points} points)`), $$('p', 'part', rich(x.text)));
      x.parts.forEach((p, i) => box.append($$('p', 'part', $$('b', '', `${'abcdefg'[i]}) `), rich(p.q)), $$('details', '', $$('summary', '', 'Solution'), $$('ol', '', ...p.steps.map(s => $$('li', '', rich(s)))))));
    }
    return box;
  }

  function finalExam() {
    const box = $$('div', 'box'), all = {};
    for (const q of DATA.final.questions) { const u = DATA.chapters[q.ch - 1].unit; all[u] = (all[u] || 0) + 1; }
    const rows = DATA.units.map(u => $$('tr', '', $$('td', '', `${u.unit}. ${u.title}`), $$('td', '', `${u.chapters[0]} to ${u.chapters.at(-1)}`), $$('td', '', `${all[u.unit]}`)));
    box.append($$('div', 'scroll screen', $$('table', '', $$('thead', '', $$('tr', '', $$('th', '', 'Unit'), $$('th', '', 'Chapters'), $$('th', '', 'Questions'))), $$('tbody', '', ...rows))), $$('p'));
    start(box, DATA.final, 'final');
    VIEW.append(box, written(DATA.finalWritten));
  }

  function words() {
    const box = $$('div', 'box'), find = $$('input'), body = $$('tbody', 'words'), n = $$('span', 'lead');
    find.type = 'search'; find.placeholder = 'Search, for example: kernel'; find.setAttribute('aria-label', 'Search the glossary');
    const list = DATA.glossary.slice().sort((a, b) => a.term.localeCompare(b.term, 'en'));
    const fill = () => {
      const t = find.value.trim().toLowerCase(), hit = list.filter(g => !t || `${g.term} ${g.form} ${g.def}`.toLowerCase().includes(t));
      n.textContent = `${hit.length} of ${list.length} words`;
      body.replaceChildren(...hit.map(g => { const a = $$('a', '', `Chapter ${g.ch}`); a.href = `../ch${two(g.ch)}/`; return $$('tr', '', $$('td', '', $$('b', '', g.term)), $$('td', '', $$('span', 'm', g.form)), $$('td', '', g.def), $$('td', '', a)); }));
    };
    find.oninput = fill; fill();
    box.append($$('div', 'row', find, n), $$('div', 'scroll', $$('table', '', $$('thead', '', $$('tr', '', ...['Word', 'Notation', 'Meaning', 'Chapter'].map(h => $$('th', '', h)))), body)));
    VIEW.append(box);
  }

  function plan() {
    const tasks = [];   // [id, text, weight, link]
    for (const c of DATA.chapters) {
      tasks.push([`c${c.n}`, `Chapter ${c.n}: ${c.title} (${c.minutes} min), then form A`, 3, `../ch${two(c.n)}/`]);
      const u = DATA.units.find(x => x.chapters.at(-1) === c.n);
      if (u) tasks.push([`u${u.unit}`, `Unit ${u.unit}: mind map, cards and the timed unit test`, 2, '../mindmaps/']);
      if (c.n === 11) tasks.push(['mid', 'Mock midterm on paper, then read the solutions', 4, '#midterm']);
    }
    tasks.push(['bc', 'Forms B and C of your weakest chapters', 4, '#forms'], ['fin', 'Final exam: 30 questions, 75 minutes', 3, '#final'], ['finw', 'Final exam on paper, then read the solutions', 4, '#final'], ['night', 'Exam-night cards: traps and rules', 2, '../stickers/']);
    const done = store('plan'), box = $$('div', 'box'), days = $$('input'), grid = $$('div', 'days');
    days.type = 'number'; days.min = 3; days.max = 60; days.value = done.days || 21; days.id = 'days';
    const fill = () => {
      const d = Math.max(3, Math.min(60, Number(days.value) || 21)), total = tasks.reduce((a, t) => a + t[2], 0);
      done.days = d; store('plan', done);
      const split = Array.from({ length: d }, () => []);
      let sum = 0;
      for (const t of tasks) { split[Math.min(d - 1, Math.floor((sum + t[2] / 2) * d / total))].push(t); sum += t[2]; }
      grid.replaceChildren(...split.map((list, i) => $$('div', 'day', $$('h3', '', `Day ${i + 1}`), ...(list.length ? list : [[`r${i}`, 'Rest, or repeat the true or false round', 0, '#tf']]).map(([id, text, , link]) => {
        const c = $$('input'), a = $$('a', '', text); c.type = 'checkbox'; c.checked = !!done[id]; c.onchange = () => { done[id] = c.checked; store('plan', done); }; a.href = link;
        return $$('label', '', c, $$('span', '', a));
      }))));
    };
    days.oninput = fill;
    const label = $$('label', '', 'How many days do you have?'); label.htmlFor = 'days';
    box.append($$('h2', '', 'Your study plan'), $$('p', 'lead', 'The plan covers the whole course in order. Your ticks stay on this device.'), $$('div', 'row', label, days), grid);
    fill();
    VIEW.append(box);
  }

  const TABS = { forms, tf, tests: unitTests, midterm: () => VIEW.append(written(DATA.midtermWritten)), final: finalExam, words, plan };
  let tab = 'forms';
  function draw() {
    clearInterval(clock);
    VIEW.replaceChildren();
    for (const b of document.querySelectorAll('[data-tab]')) { b.classList.toggle('on', b.dataset.tab === tab); b.setAttribute('aria-selected', b.dataset.tab === tab); }
    TABS[tab]();
  }
  function fromHash() {
    const m = location.hash.slice(1).match(/^(\w+?)(?:-(\d+)([ABC]?))?$/);
    if (m && TABS[m[1]]) { tab = m[1]; if (tab === 'forms' && m[2] >= 1 && m[2] <= 20) { chapter = Number(m[2]); form = m[3] || 'A'; } }
    draw();
  }
  for (const b of document.querySelectorAll('[data-tab]')) b.onclick = () => { if (location.hash === `#${b.dataset.tab}`) { tab = b.dataset.tab; draw(); } else location.hash = b.dataset.tab; };
  addEventListener('hashchange', fromHash);
  fromHash();
})();
