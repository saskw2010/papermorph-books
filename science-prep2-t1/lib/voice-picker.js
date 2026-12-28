// منتقي صوت الراوي (سلمى 👩 / شاكر 👨) + إصلاح تشغيل الصوت المباشر عبر file://
// يُحمّل قبل engine.js في صفحات الدروس حتى يُعطّل AudioContext على file:// فقط لتجنب كتم CORS.
'use strict';

(() => {
  // على file:// يمنع Chrome/Edge قراءة ملفات MP3 عبر MediaElementAudioSource (CORS) فيخرج صوتاً صفرياً.
  // تعطيل AudioContext فقط على بروتوكول file:// يجعل engine.js يشغل عنصر <audio> الأصلي بصوت كامل ونقي.
  if (location.protocol === 'file:') {
    try {
      Object.defineProperty(window, 'AudioContext', { value: undefined, configurable: true });
      Object.defineProperty(window, 'webkitAudioContext', { value: undefined, configurable: true });
    } catch {
      window.AudioContext = undefined;
      window.webkitAudioContext = undefined;
    }
  }

  const KEY = 'science-prep2-t1:voice';
  const VOICES = {
    'ar': { code: 'ar', label: 'سلمى', short: '👩 سلمى', full: '🎙️ الصوت: سلمى (أنثى) ⇄' },
    'ar-m': { code: 'ar-m', label: 'حامد', short: '👨 حامد', full: '🎙️ الصوت: حامد (رجل) ⇄' },
  };

  function readInitial() {
    try {
      const q = new URLSearchParams(location.search).get('voice');
      if (q === 'ar' || q === 'ar-m') {
        localStorage.setItem(KEY, q);
        return q;
      }
      const saved = localStorage.getItem(KEY);
      if (saved === 'ar' || saved === 'ar-m') return saved;
    } catch {}
    return 'ar';
  }

  let lang = readInitial();
  let activeChapter = null;

  function pickTimings() {
    if (lang === 'ar-m' && window.TIMINGS_ARM) return window.TIMINGS_ARM;
    if (lang === 'ar' && window.TIMINGS_AR) return window.TIMINGS_AR;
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
    document.querySelectorAll('.voice-btn').forEach(btn => {
      const isFull = btn.dataset.mode === 'full';
      btn.textContent = isFull ? info.full : info.short;
      btn.setAttribute('aria-label', `تبديل صوت الراوي (الحالي: ${info.label})`);
      btn.setAttribute('title', `تبديل صوت الراوي بين سلمى وحامد — الحالي: ${info.label}`);
      btn.dataset.voice = lang;
    });
  }

  function toggle() {
    lang = lang === 'ar' ? 'ar-m' : 'ar';
    try { localStorage.setItem(KEY, lang); } catch {}
    updateButtons();
    if (activeChapter) {
      apply(activeChapter);
    } else if (typeof window.CHAPTER === 'object' && window.CHAPTER) {
      apply(window.CHAPTER);
    } else if (typeof CHAPTER === 'object' && CHAPTER) {
      apply(CHAPTER);
    }
    // إذا كنا داخل درس: نعيد بناء اللقطة الحالية فوراً بالصوت وتوقيتات الكلمات الجديدة
    if (typeof seek === 'function' && typeof P === 'object' && P && typeof P.i === 'number') {
      const keepPlay = !!P.playing;
      const keepStarted = !!P.started;
      seek(P.i, keepStarted ? keepPlay : false);
    }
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
    // داخل الدرس: نضع زراً مدمجاً داخل شريط التحكم #bar
    const bar = document.getElementById('bar');
    if (bar && !bar.querySelector('.voice-btn')) {
      const anchor = document.getElementById('bSpeed') || document.getElementById('bCap') || bar.lastElementChild;
      const btn = makeBtn('short', 'bar-voice');
      if (anchor && anchor.parentNode === bar) bar.insertBefore(btn, anchor);
      else bar.appendChild(btn);
    }
    // داخل صفحة الغلاف والفهرس: أزرار أنيقة واضحة
    const coverActs = document.querySelector('#cover .acts');
    if (coverActs && !coverActs.querySelector('.voice-btn')) {
      coverActs.appendChild(makeBtn('full', 'btn quiet cover-voice'));
    }
    const contentsTop = document.querySelector('#contents header.top');
    if (contentsTop && !contentsTop.querySelector('.voice-btn')) {
      const prog = contentsTop.querySelector('.prog');
      const btn = makeBtn('short', 'top-voice');
      if (prog) contentsTop.insertBefore(btn, prog);
      else contentsTop.appendChild(btn);
    }
    updateButtons();
  }

  window.VOICE_PICK = {
    get lang() { return lang; },
    apply,
    toggle,
    set(next) {
      if (next !== 'ar' && next !== 'ar-m') return;
      if (next === lang) return;
      toggle();
    },
    mount,
    VOICES,
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      mount();
      // قد ينشئ engine.js شريط #bar بعد DOMContentLoaded بقليل
      setTimeout(mount, 250);
    });
  } else {
    mount();
    setTimeout(mount, 250);
  }
})();
