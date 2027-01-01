// Exam-night cards: one at a time or as a wall, with self-test, saved progress and print. Adapted from the other books of the library.
'use strict';

(() => {
  const DATA = window.STICKERS_DATA;
  if (!DATA || !Array.isArray(DATA.stickers)) return;

  const STATE_KEY = `${DATA.bookSlug}:stickers-state`;
  const TYPE_DEFS = [
    ['all', 'All', '#8b7cf6'],
    ['trap', '⚠️ Traps', '#fb7185'],
    ['law', '📐 Rules', '#60a5fa'],
    ['recipe', '🧭 Recipes', '#22d3ee'],
    ['why', '💡 Why', '#fbbf24'],
    ['term', '🔤 Definitions', '#34d399'],
    ['compare', '⚖️ Comparisons', '#c084fc'],
    ['favs', '⭐ Hard cards', '#fcd34d'],
  ];

  function loadState() {
    try {
      const obj = JSON.parse(localStorage.getItem(STATE_KEY) || '{}') || {};
      return {
        mastered: new Set(Array.isArray(obj.mastered) ? obj.mastered : []),
        favs: new Set(Array.isArray(obj.favs) ? obj.favs : []),
      };
    } catch {
      return { mastered: new Set(), favs: new Set() };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify({
        mastered: [...userState.mastered],
        favs: [...userState.favs],
      }));
    } catch {}
  }

  const userState = loadState();
  let viewMode = 'reel'; // 'reel' | 'wall'
  let unitFilter = 0;    // 0 = all
  let chapterFilter = 0; // 0 = all
  let typeFilter = 'all';
  let quizMode = false;
  let shuffledIds = null;
  let currentList = [];

  const $ = id => document.getElementById(id);
  const reelStage = $('reelStage');
  const wallStage = $('wallStage');
  const emptyState = $('emptyState');
  const reelCounter = $('reelCounter');
  const reelArrows = $('reelArrows');
  const toastEl = $('stToast');

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    clearTimeout(window.__stToastT);
    window.__stToastT = setTimeout(() => toastEl.classList.remove('is-show'), 1900);
  }

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }

  function buildShareHref(st) {
    const parts = [
      `✨ *Linear Algebra and Geometry: exam-night card*`,
      `${st.badge} | Ch ${st.chapter}: ${st.chapterTitle}`,
      `*${st.front}*`,
    ];
    if (st.formula) parts.push(`📐 ${st.formula}`);
    if (st.back) parts.push(`✅ ${st.back}`);
    parts.push(`🔗 ${DATA.liveUrl}stickers/`);
    return `https://wa.me/?text=${encodeURIComponent(parts.join('\n'))}`;
  }

  function buildCard(st, index, total) {
    const card = el('article', 'sticker-card');
    card.dataset.type = st.type;
    card.dataset.id = st.id;
    if (userState.mastered.has(st.id)) card.classList.add('is-mastered');

    const head = el('div', 'st-card-head');
    head.append(el('span', 'st-badge', st.badge));
    head.append(el('span', 'st-meta', `Chapter ${st.chapter}: ${st.chapterTitle}`));
    card.append(head);

    const body = el('div', 'st-card-body');
    body.append(el('div', 'st-front', st.front));
    if (st.sub) body.append(el('div', 'st-sub', st.sub));

    const hideAnswer = quizMode;

    const answerNodes = [];
    if (st.formula) {
      const f = el('div', 'st-formula', st.formula);
      body.append(f);
      answerNodes.push(f);
    }

    if (st.table && Array.isArray(st.table.headers) && Array.isArray(st.table.rows)) {
      const tw = el('div', 'st-tbl-wrap');
      const tbl = el('table', 'st-tbl');
      const thead = document.createElement('thead');
      const hr = document.createElement('tr');
      st.table.headers.forEach(h => hr.append(el('th', '', h)));
      thead.append(hr);
      tbl.append(thead);
      const tbody = document.createElement('tbody');
      st.table.rows.forEach(r => {
        const tr = document.createElement('tr');
        r.forEach(cell => tr.append(el('td', '', cell)));
        tbody.append(tr);
      });
      tbl.append(tbody);
      tw.append(tbl);
      body.append(tw);
      answerNodes.push(tw);
    } else if (st.steps) {
      const ol = el('ol', 'st-back');
      st.steps.forEach(s => ol.append(el('li', '', s)));
      body.append(ol);
      answerNodes.push(ol);
    }
    if (st.back) {
      const back = el('div', 'st-back', st.back);
      body.append(back);
      answerNodes.push(back);
    }

    if (hideAnswer && answerNodes.length) {
      answerNodes.forEach(n => n.classList.add('is-hidden'));
      const revBtn = el('button', 'st-reveal-btn', '👁️ Show the answer');
      revBtn.type = 'button';
      revBtn.addEventListener('click', () => {
        answerNodes.forEach(n => n.classList.remove('is-hidden'));
        revBtn.remove();
      });
      body.insertBefore(revBtn, answerNodes[0]);
    }
    card.append(body);

    const foot = el('div', 'st-card-foot');
    const leftActs = el('div', 'st-act-group');

    const doneBtn = el('button', 'st-act' + (userState.mastered.has(st.id) ? ' is-done' : ''), userState.mastered.has(st.id) ? '✅ I know it' : '☐ I know it');
    doneBtn.type = 'button';
    doneBtn.addEventListener('click', () => {
      if (userState.mastered.has(st.id)) {
        userState.mastered.delete(st.id);
        doneBtn.classList.remove('is-done');
        doneBtn.textContent = '☐ I know it';
        card.classList.remove('is-mastered');
      } else {
        userState.mastered.add(st.id);
        doneBtn.classList.add('is-done');
        doneBtn.textContent = '✅ I know it';
        card.classList.add('is-mastered');
      }
      saveState();
      updateProgress();
    });

    const favBtn = el('button', 'st-act' + (userState.favs.has(st.id) ? ' is-fav' : ''), userState.favs.has(st.id) ? '⭐ Hard' : '☆ Hard');
    favBtn.type = 'button';
    favBtn.addEventListener('click', () => {
      if (userState.favs.has(st.id)) {
        userState.favs.delete(st.id);
        favBtn.classList.remove('is-fav');
        favBtn.textContent = '☆ Hard';
        showToast('Removed from the hard cards');
      } else {
        userState.favs.add(st.id);
        favBtn.classList.add('is-fav');
        favBtn.textContent = '⭐ Hard';
        showToast('Saved in the hard cards ⭐');
      }
      saveState();
      renderTypeChips();
      if (typeFilter === 'favs') renderAll();
    });

    leftActs.append(doneBtn, favBtn);

    const rightActs = el('div', 'st-act-group');
    const lessonLink = el('a', 'st-act', '🎬 Lesson');
    lessonLink.href = `../${st.chapterId}/`;
    const waLink = el('a', 'st-act is-wa', '📲 Share');
    waLink.href = buildShareHref(st);
    waLink.target = '_blank';
    waLink.rel = 'noopener';
    rightActs.append(lessonLink, waLink);

    foot.append(leftActs, rightActs);
    card.append(foot);

    return card;
  }

  function getFiltered() {
    let list = DATA.stickers.filter(st => {
      if (unitFilter > 0 && st.unit !== unitFilter) return false;
      if (chapterFilter > 0 && st.chapter !== chapterFilter) return false;
      if (typeFilter === 'favs') return userState.favs.has(st.id);
      if (typeFilter !== 'all' && st.type !== typeFilter) return false;
      return true;
    });
    if (shuffledIds) {
      const order = new Map(shuffledIds.map((id, i) => [id, i]));
      list = list.slice().sort((a, b) => (order.get(a.id) ?? 9999) - (order.get(b.id) ?? 9999));
    }
    return list;
  }

  function updateProgress() {
    const total = DATA.stickers.length;
    const done = userState.mastered.size;
    const pct = total ? Math.round((done * 100) / total) : 0;
    $('masteryFill').style.width = `${pct}%`;
    $('masteryTxt').textContent = `You know ${done} of ${total} (${pct}%)`;
  }

  function updateReelCounter() {
    if (viewMode !== 'reel' || !currentList.length) {
      reelCounter.hidden = true;
      reelArrows.style.display = 'none';
      return;
    }
    reelCounter.hidden = false;
    reelArrows.style.display = '';
    const slideH = Math.max(1, reelStage.clientHeight + 18);
    const idx = Math.min(currentList.length, Math.max(1, Math.round(reelStage.scrollTop / slideH) + 1));
    reelCounter.textContent = `${idx} / ${currentList.length}`;
  }

  function renderUnitChips() {
    const strip = $('unitStrip');
    strip.replaceChildren();
    const defs = [[0, 'All units', '#8b7cf6']];
    DATA.units.forEach(u => defs.push([u.unit, `Unit ${u.unit}`, u.color]));
    defs.forEach(([val, lbl, col]) => {
      const b = el('button', 'st-chip' + (unitFilter === val ? ' is-active' : ''), lbl);
      b.type = 'button';
      b.style.setProperty('--chip-col', col);
      b.addEventListener('click', () => {
        unitFilter = val;
        chapterFilter = 0;
        renderUnitChips();
        renderChapterSelect();
        renderAll();
      });
      strip.append(b);
    });
  }

  function renderChapterSelect() {
    const sel = $('chapterSelect');
    sel.replaceChildren();
    const optAll = el('option', '', 'All chapters');
    optAll.value = '0';
    sel.append(optAll);
    DATA.chapters
      .filter(c => unitFilter === 0 || c.unit === unitFilter)
      .forEach(c => {
        const o = el('option', '', `${c.chapter}. ${c.title}`);
        o.value = String(c.chapter);
        if (c.chapter === chapterFilter) o.selected = true;
        sel.append(o);
      });
  }

  function renderTypeChips() {
    const strip = $('typeStrip');
    strip.replaceChildren();
    TYPE_DEFS.forEach(([key, lbl, col]) => {
      const cnt = key === 'all'
        ? DATA.stickers.length
        : key === 'favs'
          ? userState.favs.size
          : (DATA.counts[key] || 0);
      const b = el('button', 'st-chip' + (typeFilter === key ? ' is-active' : ''), `${lbl} (${cnt})`);
      b.type = 'button';
      b.dataset.filterType = key;
      b.style.setProperty('--chip-col', col);
      b.addEventListener('click', () => {
        typeFilter = key;
        renderTypeChips();
        renderAll();
      });
      strip.append(b);
    });
  }

  function renderAll() {
    currentList = getFiltered();
    $('stSubCount').textContent = `${currentList.length} cards`;
    updateProgress();

    reelStage.replaceChildren();
    wallStage.replaceChildren();

    if (!currentList.length) {
      reelStage.hidden = true;
      wallStage.hidden = true;
      emptyState.hidden = false;
      updateReelCounter();
      return;
    }

    emptyState.hidden = true;
    const isReel = viewMode === 'reel';
    reelStage.hidden = !isReel;
    wallStage.hidden = isReel;

    currentList.forEach((st, i) => {
      if (isReel) {
        const slide = el('div', 'reel-slide');
        slide.append(buildCard(st, i, currentList.length));
        reelStage.append(slide);
      } else {
        wallStage.append(buildCard(st, i, currentList.length));
      }
    });
    reelStage.scrollTop = 0;
    updateReelCounter();
  }

  function scrollReelBy(dir) {
    const step = reelStage.clientHeight + 18;
    reelStage.scrollBy({ top: dir * step, behavior: 'smooth' });
  }

  $('btnViewReel').addEventListener('click', () => {
    viewMode = 'reel';
    $('btnViewReel').classList.add('is-active');
    $('btnViewWall').classList.remove('is-active');
    renderAll();
  });
  $('btnViewWall').addEventListener('click', () => {
    viewMode = 'wall';
    $('btnViewWall').classList.add('is-active');
    $('btnViewReel').classList.remove('is-active');
    renderAll();
  });
  $('btnQuizMode').addEventListener('click', () => {
    quizMode = !quizMode;
    $('btnQuizMode').classList.toggle('is-active', quizMode);
    showToast(quizMode ? 'Self-test: the answers are hidden' : 'The answers are visible');
    renderAll();
  });
  $('btnPrint').addEventListener('click', () => window.print());
  // printing always uses the wall, also when one card is on the screen
  window.addEventListener('beforeprint', () => { if (viewMode === 'reel') currentList.forEach((st, i) => wallStage.append(buildCard(st, i, currentList.length))); });
  window.addEventListener('afterprint', () => { if (viewMode === 'reel') wallStage.replaceChildren(); });
  $('btnStudentCard').addEventListener('click', () => {
    if (window.STUDENT_CARD) window.STUDENT_CARD.open();
  });
  $('btnShuffle').addEventListener('click', () => {
    const arr = DATA.stickers.map(s => s.id);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    shuffledIds = arr;
    showToast('Shuffled');
    renderAll();
  });
  $('chapterSelect').addEventListener('change', ev => {
    chapterFilter = Number(ev.target.value || 0);
    renderAll();
  });
  $('btnResetFilters').addEventListener('click', () => {
    unitFilter = 0;
    chapterFilter = 0;
    typeFilter = 'all';
    shuffledIds = null;
    renderUnitChips();
    renderChapterSelect();
    renderTypeChips();
    renderAll();
  });
  $('btnPrevReel').addEventListener('click', () => scrollReelBy(-1));
  $('btnNextReel').addEventListener('click', () => scrollReelBy(1));
  reelStage.addEventListener('scroll', () => updateReelCounter(), { passive: true });
  window.addEventListener('resize', () => updateReelCounter());

  document.addEventListener('keydown', ev => {
    if (viewMode !== 'reel' || document.querySelector('.sc-modal-backdrop')) return;
    if (ev.key === 'ArrowDown' || ev.key === 'PageDown') {
      ev.preventDefault();
      scrollReelBy(1);
    } else if (ev.key === 'ArrowUp' || ev.key === 'PageUp') {
      ev.preventDefault();
      scrollReelBy(-1);
    }
  });

  const wanted = location.hash.match(/^#ch(\d\d)$/);   // stickers/#ch12 opens the cards of chapter 12
  if (wanted) chapterFilter = Number(wanted[1]);
  renderUnitChips();
  renderChapterSelect();
  renderTypeChips();
  renderAll();
})();
