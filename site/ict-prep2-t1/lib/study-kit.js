// أدوات الدراسة والمختبر التفاعلي المشتركة لكتب Papermorph العربية (معيار Noor Edu Studio v2.0)
// تُصدّر كائناً واحداً فقط: window.BOOK_STUDY (مع اسم بديل للتوافق window.SCI_STUDY)
'use strict';

window.BOOK_STUDY = (() => {
  const DEFAULT_TAB_LABELS = {
    terms: 'المصطلحات',
    laws: 'القوانين والأرقام',
    comparisons: 'مقارنات',
    why: 'علّل وماذا يحدث لو',
  };

  function detectBookSlug() {
    try {
      const ds = document.documentElement && document.documentElement.dataset && document.documentElement.dataset.bookSlug;
      if (ds) return ds.trim();
      const parts = (location.pathname || '').split('/').filter(Boolean);
      const chIdx = parts.findIndex(p => /^ch\d+$/i.test(p));
      if (chIdx > 0) return parts[chIdx - 1];
      if (parts.length > 0 && parts[parts.length - 1] !== 'index.html') return parts[parts.length - 1];
      if (parts.length > 1) return parts[parts.length - 2];
    } catch {}
    return 'noor-book';
  }

  const config = {
    slug: detectBookSlug(),
    labTag: '🧪 مختبر تفاعلي',
    tabLabels: Object.assign({}, DEFAULT_TAB_LABELS),
  };

  let activeSheet = null;
  let modalEl = null;
  let activeTab = 'terms';
  let keyBound = false;

  function configure(opts) {
    if (!opts || typeof opts !== 'object') return config;
    if (typeof opts.slug === 'string' && opts.slug.trim()) config.slug = opts.slug.trim();
    if (typeof opts.labTag === 'string' && opts.labTag.trim()) config.labTag = opts.labTag.trim();
    if (opts.tabLabels && typeof opts.tabLabels === 'object') {
      config.tabLabels = Object.assign({}, config.tabLabels, opts.tabLabels);
    }
    return config;
  }

  function hideRotKey() {
    return `${config.slug}:hide-rot`;
  }

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function isTypingTarget(t) {
    if (!t) return false;
    const tag = (t.tagName || '').toLowerCase();
    return tag === 'input' || tag === 'textarea' || tag === 'select' || t.isContentEditable;
  }

  function renderTabContent(container, sheet, tab) {
    container.replaceChildren();
    if (!sheet) {
      container.append(el('p', 'study-empty', 'لا توجد بيانات ملخص لهذا الدرس بعد.'));
      return;
    }

    if (tab === 'terms') {
      const list = sheet.terms || [];
      if (!list.length) {
        container.append(el('p', 'study-empty', 'لا توجد مصطلحات مسجلة.'));
        return;
      }
      const grid = el('div', 'study-terms-grid');
      list.forEach(([ar, en, def]) => {
        const card = el('div', 'study-term-card');
        const head = el('div', 'study-term-head');
        head.append(el('strong', 'study-term-ar', ar));
        if (en) {
          const enSpan = el('span', 'study-term-en', en);
          enSpan.dir = 'ltr';
          head.append(enSpan);
        }
        card.append(head);
        if (def) card.append(el('p', 'study-term-def', def));
        grid.append(card);
      });
      container.append(grid);
      return;
    }

    if (tab === 'laws') {
      const list = sheet.laws || [];
      if (!list.length) {
        container.append(el('p', 'study-empty', 'لا توجد قوانين أو أرقام مسجلة.'));
        return;
      }
      const wrap = el('div', 'study-laws-list');
      list.forEach(([title, formula, note]) => {
        const item = el('div', 'study-law-card');
        item.append(el('div', 'study-law-title', title));
        if (formula) {
          const f = el('div', 'study-law-formula', formula);
          f.dir = 'auto';
          item.append(f);
        }
        if (note) item.append(el('div', 'study-law-note', note));
        wrap.append(item);
      });
      container.append(wrap);
      return;
    }

    if (tab === 'comparisons') {
      const tables = sheet.comparisons || [];
      if (!tables.length) {
        container.append(el('p', 'study-empty', 'لا توجد مقارنات مسجلة.'));
        return;
      }
      tables.forEach(tb => {
        const sec = el('div', 'study-comp-sec');
        if (tb.title) sec.append(el('h3', 'study-comp-title', tb.title));
        const scroller = el('div', 'study-table-wrap');
        const table = el('table', 'study-table');
        if (tb.headers && tb.headers.length) {
          const thead = document.createElement('thead');
          const tr = document.createElement('tr');
          tb.headers.forEach(hd => tr.append(el('th', '', hd)));
          thead.append(tr);
          table.append(thead);
        }
        const tbody = document.createElement('tbody');
        (tb.rows || []).forEach(r => {
          const tr = document.createElement('tr');
          r.forEach((cell, idx) => tr.append(el('td', idx === 0 ? 'study-td-key' : '', cell)));
          tbody.append(tr);
        });
        table.append(tbody);
        scroller.append(table);
        sec.append(scroller);
        container.append(sec);
      });
      return;
    }

    if (tab === 'why') {
      const list = sheet.whyList || [];
      if (!list.length) {
        container.append(el('p', 'study-empty', 'لا توجد أسئلة علّل أو ماذا يحدث لو مسجلة.'));
        return;
      }
      const wrap = el('div', 'study-why-list');
      list.forEach(([q, a], i) => {
        const item = el('div', 'study-why-item');
        const qRow = el('div', 'study-why-q');
        qRow.append(el('span', 'study-why-num', String(i + 1)));
        qRow.append(el('span', '', q));
        item.append(qRow);
        item.append(el('div', 'study-why-a', a));
        wrap.append(item);
      });
      container.append(wrap);
    }
  }

  function closeSheet() {
    if (!modalEl) return;
    modalEl.remove();
    modalEl = null;
  }

  function openSheet(initialTab) {
    if (!activeSheet) return;
    if (typeof P === 'object' && P && P.playing && typeof togglePlay === 'function') {
      togglePlay();
    }
    if (initialTab) activeTab = initialTab;
    closeSheet();

    const backdrop = el('div', 'study-modal-backdrop');
    backdrop.setAttribute('dir', 'rtl');
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', activeSheet.title || 'ملخص وقوانين الدرس');

    const modal = el('div', 'study-modal');

    // الترويسة
    const header = el('div', 'study-modal-head');
    const titles = el('div', 'study-modal-titles');
    titles.append(el('h2', '', `📘 ${activeSheet.title || 'ملخص وقوانين الدرس'}`));
    if (activeSheet.subtitle) titles.append(el('p', '', activeSheet.subtitle));
    header.append(titles);

    const actions = el('div', 'study-modal-actions');
    const printBtn = el('button', 'study-act-btn', '🖨️ طباعة الملخص');
    printBtn.type = 'button';
    printBtn.addEventListener('click', () => window.print());
    const closeBtn = el('button', 'study-act-btn study-close-btn', '✕ إغلاق');
    closeBtn.type = 'button';
    closeBtn.addEventListener('click', closeSheet);
    actions.append(printBtn, closeBtn);
    header.append(actions);
    modal.append(header);

    // التبويبات
    const tabsBar = el('div', 'study-tabs');
    tabsBar.setAttribute('role', 'tablist');
    const body = el('div', 'study-modal-body');

    const labels = Object.assign({}, config.tabLabels, activeSheet.tabLabels || {});
    const tabDefs = [
      ['terms', labels.terms],
      ['laws', labels.laws],
      ['comparisons', labels.comparisons],
      ['why', labels.why],
    ];

    const tabButtons = [];
    const setTab = key => {
      activeTab = key;
      tabButtons.forEach(([k, b]) => {
        const on = k === key;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      renderTabContent(body, activeSheet, key);
      body.scrollTop = 0;
    };

    tabDefs.forEach(([key, label]) => {
      const b = el('button', 'study-tab', label);
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.dataset.tab = key;
      b.addEventListener('click', () => setTab(key));
      tabButtons.push([key, b]);
      tabsBar.append(b);
    });

    modal.append(tabsBar);
    modal.append(body);

    // تذييل قصير
    const foot = el('div', 'study-modal-foot', 'اختصار سريع: اضغط M لفتح الملخص أو Esc للإغلاق — متاح في أي لحظة أثناء الدرس.');
    modal.append(foot);

    backdrop.append(modal);
    backdrop.addEventListener('click', ev => {
      if (ev.target === backdrop) closeSheet();
    });

    document.body.append(backdrop);
    modalEl = backdrop;
    setTab(activeTab);
    closeBtn.focus();
  }

  function mountButton() {
    if (!activeSheet) return;
    const bar = document.getElementById('bar');
    if (!bar || bar.querySelector('.study-btn')) return;
    if (!bar.querySelector('.bar-home')) {
      const homeA = document.createElement('a');
      homeA.className = 'bar-home';
      homeA.style.cssText = 'display:inline-flex;align-items:center;gap:5px;height:36px;margin-inline:4px;padding:0 12px;border-radius:999px;background:rgba(255,255,255,.08);border:1.5px solid rgba(255,255,255,.22);color:var(--chalk,#fff);font:700 15px/1 var(--ui,system-ui,sans-serif);text-decoration:none;white-space:nowrap;';
      homeA.href = '../../';
      homeA.style.textDecoration = 'none';
      homeA.title = 'العودة للصفحة الرئيسية للصف الثاني الإعدادي';
      homeA.append(document.createTextNode('🏠'));
      homeA.append(el('span', 'm-hide', ' Portal'));
      bar.insertBefore(homeA, bar.firstChild);
    }
    const btn = el('button', 'study-btn bar-study');
    btn.type = 'button';
    btn.dir = 'rtl';
    btn.append(document.createTextNode('📘 ملخص'));
    btn.append(el('span', 'm-hide', ' وقوانين'));
    btn.title = 'فتح ملخص الدرس والقوانين والمقارنات (M)';
    btn.setAttribute('aria-label', 'فتح ملخص وقوانين الدرس');
    btn.addEventListener('click', ev => {
      ev.preventDefault();
      ev.stopPropagation();
      if (modalEl) closeSheet();
      else openSheet();
    });
    const voiceBtn = bar.querySelector('.voice-btn');
    if (voiceBtn && voiceBtn.parentNode === bar) {
      bar.insertBefore(btn, voiceBtn);
    } else {
      const anchor = document.getElementById('bSpeed') || document.getElementById('bCap') || bar.lastElementChild;
      if (anchor && anchor.parentNode === bar) bar.insertBefore(btn, anchor);
      else bar.append(btn);
    }
  }

  function mountMobileHint() {
    if (document.querySelector('.mobile-rotate-hint')) return;
    try {
      if (sessionStorage.getItem(hideRotKey()) === '1') return;
    } catch {}
    const hint = el('div', 'mobile-rotate-hint');
    hint.setAttribute('dir', 'rtl');
    const goBtn = el('button', 'mobile-rotate-go', '📱 وضع أفقي كامل');
    goBtn.type = 'button';
    goBtn.addEventListener('click', ev => {
      ev.preventDefault();
      ev.stopPropagation();
      if (typeof toggleFull === 'function') toggleFull();
      else if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
    });
    const closeBtn = el('button', 'mobile-rotate-x', '✕');
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', 'إخفاء');
    closeBtn.addEventListener('click', ev => {
      ev.preventDefault();
      ev.stopPropagation();
      hint.remove();
      try { sessionStorage.setItem(hideRotKey(), '1'); } catch {}
    });
    hint.append(goBtn, closeBtn);
    document.body.append(hint);
  }

  function bindKeys() {
    if (keyBound) return;
    keyBound = true;
    document.addEventListener('keydown', ev => {
      if (modalEl) {
        if (ev.key === 'Escape') {
          ev.preventDefault();
          ev.stopPropagation();
          closeSheet();
        } else if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(ev.key) && !isTypingTarget(ev.target)) {
          ev.stopPropagation();
        }
        return;
      }
      if (!activeSheet || isTypingTarget(ev.target) || ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (ev.key === 'm' || ev.key === 'M' || ev.key === 'ة') {
        ev.preventDefault();
        ev.stopPropagation();
        openSheet();
      }
    }, true);
  }

  function register(sheet) {
    activeSheet = sheet || null;
    if (sheet && sheet.slug) configure({ slug: sheet.slug });
    bindKeys();
    mountButton();
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        mountButton();
        mountMobileHint();
        setTimeout(mountButton, 250);
        setTimeout(mountButton, 700);
      });
    } else {
      mountMobileHint();
      setTimeout(mountButton, 250);
      setTimeout(mountButton, 700);
    }
  }

  function isMobilePortrait() {
    return window.innerWidth <= 760 && window.innerHeight > window.innerWidth;
  }

  // بناء شريط النشاط/المختبر التفاعلي: داخل BAND على سطح المكتب والأفقي، وDock سفلي أصلي على الموبايل الطولي
  function labAsk(cfg) {
    return done => {
      const state = Object.assign({}, cfg.initial || {});
      const updaters = [];
      let hostCard = null;
      let isDocked = false;

      const c = el('div', 'card lab-card');

      const top = el('div', 'lab-top');
      const titleWrap = el('div', 'lab-title-wrap');
      titleWrap.append(el('span', 'lab-tag', cfg.tag || config.labTag));
      titleWrap.append(el('span', 'lab-title', cfg.title || 'جرّب بنفسك'));
      top.append(titleWrap);

      const readout = el('div', 'lab-readout', '');
      top.append(readout);

      const acts = el('div', 'lab-acts');
      const resetBtn = el('button', 'btn quiet lab-reset', '↺ إعادة الضبط');
      resetBtn.type = 'button';
      const nextBtn = el('button', 'btn go lab-done', cfg.doneLabel || 'أكملت التجربة ←');
      nextBtn.type = 'button';
      acts.append(resetBtn, nextBtn);
      top.append(acts);
      c.append(top);

      if (cfg.prompt) {
        c.append(el('div', 'lab-prompt', cfg.prompt));
      }

      const controlsWrap = el('div', 'lab-controls');
      (cfg.controls || []).forEach(given => {
        // type 'choice' with { value, label, color } options is another way to write 'pills'
        const ctrl = given.type === 'choice' ? { ...given, type: 'pills', options: (given.options || []).map(o => Array.isArray(o) ? o : [o.value, o.label, o.color]) } : given;
        const box = el('div', `lab-ctrl lab-ctrl-${ctrl.type}`);
        if (ctrl.label) box.append(el('span', 'lab-ctrl-label', ctrl.label));

        if (ctrl.type === 'range') {
          const inp = document.createElement('input');
          inp.type = 'range';
          inp.className = 'lab-range';
          inp.min = String(ctrl.min ?? 0);
          inp.max = String(ctrl.max ?? 100);
          inp.step = String(ctrl.step ?? 1);
          inp.value = String(state[ctrl.key] ?? ctrl.value ?? ctrl.min ?? 0);
          inp.style.touchAction = 'none';
          inp.setAttribute('aria-label', ctrl.label || ctrl.key);

          const valPill = el('span', 'lab-val', '');
          valPill.dir = 'ltr';

          const fmt = v => {
            const txt = ctrl.format ? ctrl.format(v) : `${v}${ctrl.unit ? ' ' + ctrl.unit : ''}`;
            valPill.textContent = txt;
          };

          inp.addEventListener('input', () => {
            state[ctrl.key] = Number(inp.value);
            fmt(state[ctrl.key]);
            emit();
          });
          inp.addEventListener('keydown', ev => {
            if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(ev.key)) {
              ev.stopPropagation();
            }
          });
          updaters.push(() => {
            inp.value = String(state[ctrl.key]);
            fmt(state[ctrl.key]);
          });
          box.append(inp, valPill);
        } else if (ctrl.type === 'pills') {
          const row = el('div', 'lab-pills');
          const btns = (ctrl.options || []).map(([val, text, color]) => {
            const b = el('button', 'lab-pill', text);
            b.type = 'button';
            if (color) b.style.setProperty('--pill-col', color);
            b.addEventListener('click', ev => {
              ev.preventDefault();
              ev.stopPropagation();
              state[ctrl.key] = val;
              sync();
              emit();
            });
            b.addEventListener('keydown', ev => {
              if (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight') ev.stopPropagation();
            });
            row.append(b);
            return [val, b];
          });
          updaters.push(() => {
            btns.forEach(([val, b]) => {
              const on = state[ctrl.key] === val;
              b.classList.toggle('is-active', on);
              b.setAttribute('aria-pressed', on ? 'true' : 'false');
            });
          });
          box.append(row);
        } else if (ctrl.type === 'toggle') {
          const b = el('button', 'lab-toggle', '');
          b.type = 'button';
          b.addEventListener('click', ev => {
            ev.preventDefault();
            ev.stopPropagation();
            state[ctrl.key] = !state[ctrl.key];
            sync();
            emit();
          });
          updaters.push(() => {
            const on = !!state[ctrl.key];
            b.classList.toggle('is-active', on);
            b.setAttribute('aria-pressed', on ? 'true' : 'false');
            b.textContent = on ? (ctrl.onText || 'مفعّل ✓') : (ctrl.offText || 'غير مفعّل');
          });
          box.append(b);
        }
        controlsWrap.append(box);
      });
      c.append(controlsWrap);

      function sync() {
        updaters.forEach(fn => fn());
      }

      function emit() {
        if (typeof cfg.readout === 'function') {
          readout.textContent = cfg.readout(state);
        }
        if (typeof cfg.onChange === 'function') {
          cfg.onChange(state);
        }
      }

      function mountLabDock() {
        const wantMobile = isMobilePortrait();
        if (hostCard && wantMobile === isDocked) return;
        if (hostCard) {
          hostCard.remove();
          hostCard = null;
        }
        document.body.classList.remove('mobile-lab-open');
        isDocked = wantMobile;
        if (wantMobile) {
          c.classList.remove('band');
          c.classList.add('lab-card-mobile');
          c.removeAttribute('style');
          c.setAttribute('dir', document.documentElement.dir || 'rtl');
          document.body.append(c);
          document.body.classList.add('mobile-lab-open');
          hostCard = c;
        } else {
          c.classList.remove('lab-card-mobile');
          const bandBox = card(BAND, 'lab-host');
          bandBox.style.padding = '0';
          bandBox.style.border = '0';
          bandBox.style.background = 'transparent';
          bandBox.style.boxShadow = 'none';
          c.style.position = 'static';
          c.style.width = '100%';
          bandBox.append(c);
          hostCard = bandBox;
        }
      }

      resetBtn.addEventListener('click', ev => {
        ev.preventDefault();
        ev.stopPropagation();
        Object.assign(state, cfg.initial || {});
        sync();
        emit();
      });

      nextBtn.addEventListener('click', ev => {
        ev.preventDefault();
        ev.stopPropagation();
        done();
      });

      mountLabDock();
      window.addEventListener('resize', mountLabDock);
      sync();
      emit();

      if (typeof P === 'object' && P && Array.isArray(P.cleanup)) {
        P.cleanup.push(() => {
          window.removeEventListener('resize', mountLabDock);
          document.body.classList.remove('mobile-lab-open');
          if (c.parentNode === document.body) c.remove();
          if (hostCard && hostCard.parentNode) hostCard.remove();
          if (typeof cfg.onLock === 'function') cfg.onLock();
        });
      }
    };
  }

  return { configure, register, openSheet, closeSheet, labAsk };
})();

// اسم بديل للتوافق مع كتب العلوم المبنية سابقاً
window.SCI_STUDY = window.BOOK_STUDY;

// لقطة صامتة لدرجات تمارين الدرس داخل localStorage لاستخدامها في بطاقة إنجاز الطالب ومشاركة واتساب
(() => {
  const SLUG = (document.documentElement && document.documentElement.dataset && document.documentElement.dataset.bookSlug) || 'math-prep2-t1';
  const SCORES_KEY = `${SLUG}:scores`;
  function snapshotScore() {
    try {
      if (typeof CHAPTER !== 'object' || !CHAPTER || !CHAPTER.number) return;
      if (typeof SCORE !== 'object' || !SCORE) return;
      const entries = Object.values(SCORE);
      if (!entries.length) return;
      let right = 0, total = 0;
      entries.forEach(v => {
        if (!v) return;
        right += Number(v.right || 0);
        total += Number(v.total || 0);
      });
      if (!total) return;
      const all = JSON.parse(localStorage.getItem(SCORES_KEY) || '{}') || {};
      all[String(CHAPTER.number)] = { right, total, updatedAt: Date.now() };
      localStorage.setItem(SCORES_KEY, JSON.stringify(all));
    } catch {}
  }
  window.addEventListener('pagehide', snapshotScore);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') snapshotScore();
  });
  setInterval(snapshotScore, 8000);
})();
