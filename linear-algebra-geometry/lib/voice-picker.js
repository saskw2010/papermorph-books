// منتقي صوت الراوي المزدوج لكتب Papermorph العربية (سلمى 👩 / حامد 👨) + إصلاح التشغيل عبر file://
// يُحمّل قبل engine.js في صفحات الدروس لتعطيل AudioContext على file:// فقط وتفادي كتم CORS.
// يمكن تخصيص الأصوات أو مفتاح التخزين عبر window.VOICE_CONFIG قبل تحميل هذا الملف.
'use strict';

(() => {
  // على بروتوكول file:// يمنع Chrome/Edge قراءة MP3 عبر MediaElementAudioSource (CORS) فيخرج صوتاً صفرياً.
  // تعطيل AudioContext على file:// فقط يتيح لـ engine.js تشغيل <audio> الأصلي بصوت كامل ونقي.
  if (location.protocol === 'file:') {
    try {
      Object.defineProperty(window, 'AudioContext', { value: undefined, configurable: true });
      Object.defineProperty(window, 'webkitAudioContext', { value: undefined, configurable: true });
    } catch {
      window.AudioContext = undefined;
      window.webkitAudioContext = undefined;
    }
  }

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

  const CFG = window.VOICE_CONFIG || {};
  const SLUG = CFG.slug || detectBookSlug();
  const KEY = CFG.storageKey || `${SLUG}:voice`;
  const VOICES = CFG.voices || {
    'en': { code: 'en', label: 'Jenny', short: '👩 Jenny', full: '🎙️ Voice: Jenny (Female) ⇄' },
    'en-m': { code: 'en-m', label: 'Guy', short: '👨 Guy', full: '🎙️ Voice: Guy (Male) ⇄' },
  };
  const CODES = Object.keys(VOICES);
  const DEFAULT_CODE = CFG.defaultVoice && VOICES[CFG.defaultVoice] ? CFG.defaultVoice : CODES[0];

  function isValid(v) {
    return typeof v === 'string' && Object.prototype.hasOwnProperty.call(VOICES, v);
  }

  function readInitial() {
    try {
      const q = new URLSearchParams(location.search).get('voice');
      if (isValid(q)) {
        localStorage.setItem(KEY, q);
        return q;
      }
      const saved = localStorage.getItem(KEY);
      if (isValid(saved)) return saved;
    } catch {}
    return DEFAULT_CODE;
  }

  let lang = readInitial();
  let activeChapter = null;

  function pickTimings() {
    if (lang === 'en-m' && window.TIMINGS_ENM) return window.TIMINGS_ENM;
    if (lang === 'en' && window.TIMINGS_EN) return window.TIMINGS_EN;
    if (lang === 'ar-m' && window.TIMINGS_ARM) return window.TIMINGS_ARM;
    if (lang === 'ar' && window.TIMINGS_AR) return window.TIMINGS_AR;
    const altKey = 'TIMINGS_' + lang.replace(/[^a-z0-9]/gi, '').toUpperCase();
    if (window[altKey]) return window[altKey];
    return window.TIMINGS;
  }

  function apply(chapter) {
    if (chapter) {
      activeChapter = chapter;
      chapter.language = lang;
    }
    const t = pickTimings();
    if (t) window.TIMINGS = t;
  }

  function updateButtons() {
    const info = VOICES[lang];
    const otherLabels = CODES.map(c => VOICES[c].label).join(' and ');
    document.querySelectorAll('.voice-btn').forEach(btn => {
      const isFull = btn.dataset.mode === 'full';
      btn.textContent = isFull ? info.full : info.short;
      btn.setAttribute('aria-label', `Switch narrator voice (now: ${info.label})`);
      btn.setAttribute('title', `Switch narrator between ${otherLabels} — now: ${info.label}`);
      btn.dataset.voice = lang;
    });
  }

  function switchTo(next) {
    if (!isValid(next)) return;
    lang = next;
    try { localStorage.setItem(KEY, lang); } catch {}
    updateButtons();
    if (activeChapter) {
      apply(activeChapter);
    } else if (typeof window.CHAPTER === 'object' && window.CHAPTER) {
      apply(window.CHAPTER);
    } else if (typeof CHAPTER === 'object' && CHAPTER) {
      apply(CHAPTER);
    }
    if (typeof seek === 'function' && typeof P === 'object' && P && typeof P.i === 'number') {
      const keepPlay = !!P.playing;
      const keepStarted = !!P.started;
      seek(P.i, keepStarted ? keepPlay : false);
    }
  }

  function toggle() {
    const idx = CODES.indexOf(lang);
    const next = CODES[(idx + 1) % CODES.length];
    switchTo(next);
  }

  function makeBtn(mode, extraCls = '') {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `voice-btn ${extraCls}`.trim();
    b.dataset.mode = mode;
    b.addEventListener('click', ev => {
      ev.preventDefault();
      ev.stopPropagation();
      toggle();
    });
    return b;
  }

  function mount() {
    const bar = document.getElementById('bar');
    if (bar && !bar.querySelector('.voice-btn')) {
      const anchor = document.getElementById('bSpeed') || document.getElementById('bCap') || bar.lastElementChild;
      const btn = makeBtn('short', 'bar-voice');
      if (anchor && anchor.parentNode === bar) bar.insertBefore(btn, anchor);
      else bar.append(btn);
    }
    const coverActs = document.querySelector('#cover .acts');
    if (coverActs && !coverActs.querySelector('.voice-btn')) {
      coverActs.append(makeBtn('full', 'btn quiet cover-voice'));
    }
    const contentsTop = document.querySelector('#contents header.top');
    if (contentsTop && !contentsTop.querySelector('.voice-btn')) {
      const prog = contentsTop.querySelector('.prog');
      const btn = makeBtn('short', 'top-voice');
      if (prog) contentsTop.insertBefore(btn, prog);
      else contentsTop.append(btn);
    }
    updateButtons();
  }

  window.VOICE_PICK = {
    get lang() { return lang; },
    get key() { return KEY; },
    apply,
    toggle,
    set(next) {
      if (!isValid(next) || next === lang) return;
      switchTo(next);
    },
    mount,
    VOICES,
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      mount();
      setTimeout(mount, 250);
    });
  } else {
    mount();
    setTimeout(mount, 250);
  }
})();
