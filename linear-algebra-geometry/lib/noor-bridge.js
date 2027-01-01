// جسر الربط الاختياري بين كتب Papermorph ومنصة Noor Arena (window.NOOR_BRIDGE)
// يعمل بصمت تام (No-Op) عند فتح الكتاب منفرداً بدون سياق منصة نور، ولا يُرسل أي مفاتيح إجابة للمسابقات.
'use strict';

window.NOOR_BRIDGE = (() => {
  const SOURCE = 'noor-papermorph';
  const VERSION = '1.0';
  const params = new URLSearchParams(location.search || '');
  const hashParams = new URLSearchParams((location.hash || '').replace(/^#/, ''));
  const cfg = Object.assign({}, window.NOOR_CONFIG || {});

  const noorToken = params.get('noorToken') || cfg.token || null;
  const noorSession = params.get('noorSession') || cfg.sessionId || null;
  const deepBeatId = params.get('beat') || hashParams.get('beat') || cfg.initialBeat || null;
  const rawChallengeUrl = params.get('challengeUrl') || cfg.challengeUrl || null;
  const embedded = (() => {
    try { return window.parent && window.parent !== window; } catch { return true; }
  })();
  const active = Boolean(noorToken || noorSession || deepBeatId || cfg.endpoint || embedded);

  function sanitizeUrl(raw) {
    if (!raw) return null;
    try {
      const u = new URL(raw, location.href);
      if (u.origin === location.origin) return u.toString();
      if (u.protocol === 'https:') return u.toString();
    } catch {}
    return null;
  }

  const challengeUrl = sanitizeUrl(rawChallengeUrl);
  const endpointUrl = sanitizeUrl(cfg.endpoint);
  const targetOrigin = typeof cfg.targetOrigin === 'string' && cfg.targetOrigin ? cfg.targetOrigin : '*';

  function detectBookMeta() {
    const ds = (document.documentElement && document.documentElement.dataset) || {};
    const parts = (location.pathname || '').split('/').filter(Boolean);
    const chIdx = parts.findIndex(p => /^ch\d+$/i.test(p));
    return {
      bookSlug: cfg.bookSlug || ds.bookSlug || (chIdx > 0 ? parts[chIdx - 1] : 'noor-book'),
      chapterId: cfg.chapterId || ds.chapterId || (chIdx >= 0 ? parts[chIdx] : 'index'),
    };
  }

  const meta = detectBookMeta();
  const watchedBeats = new Map();
  let lastBeatId = null;
  let lastBeatIdx = -1;
  let activeSeconds = 0;
  let beatActiveSeconds = 0;
  let startedEmitted = false;
  let completedEmitted = false;
  let lastInteractionMs = Date.now();
  let tickTimer = null;
  let hooksInstalled = false;

  const AFK_IDLE_MS = Number(cfg.afkIdleMs || 60000);

  function markActivity() {
    lastInteractionMs = Date.now();
  }

  function isUserActive() {
    if (document.visibilityState !== 'visible') return false;
    return (Date.now() - lastInteractionMs) <= AFK_IDLE_MS;
  }

  function send(type, payload) {
    if (!active) return;
    const message = {
      source: SOURCE,
      version: VERSION,
      type,
      timestamp: new Date().toISOString(),
      sessionId: noorSession,
      payload: Object.assign({}, meta, payload || {}),
    };
    if (embedded) {
      try { window.parent.postMessage(message, targetOrigin); } catch {}
    }
    if (endpointUrl && typeof fetch === 'function') {
      try {
        const headers = { 'Content-Type': 'application/json' };
        if (noorToken) headers['Authorization'] = `Bearer ${noorToken}`;
        fetch(endpointUrl, {
          method: 'POST',
          headers,
          body: JSON.stringify(message),
          keepalive: true,
        }).catch(() => {});
      } catch {}
    }
  }

  function emitBeatWatched(beatId) {
    if (!beatId) return;
    const prev = watchedBeats.get(beatId) || 0;
    const next = prev + beatActiveSeconds;
    watchedBeats.set(beatId, next);
    send('BEAT_WATCHED', {
      beatId,
      activeSeconds: Math.round(next),
      watchedCount: watchedBeats.size,
    });
  }

  function startAntiAfkClock() {
    if (tickTimer || !active) return;
    ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(evt => {
      window.addEventListener(evt, markActivity, { passive: true });
    });
    tickTimer = window.setInterval(() => {
      if (!isUserActive()) return;
      if (typeof P === 'object' && P && P.started) {
        activeSeconds += 1;
        beatActiveSeconds += 1;
        const idx = typeof P.i === 'number' ? P.i : -1;
        const beat = Array.isArray(window.BEATS) && idx >= 0 ? window.BEATS[idx] : null;
        const bid = beat && beat.id ? beat.id : (idx >= 0 ? `beat-${idx}` : null);
        if (bid && bid !== lastBeatId) {
          if (lastBeatId) emitBeatWatched(lastBeatId);
          lastBeatId = bid;
          lastBeatIdx = idx;
          beatActiveSeconds = 0;
        }
      }
    }, 1000);
  }

  function openChallenge(skillId) {
    if (!challengeUrl) {
      send('OPEN_CHALLENGE_REQUESTED', { skillId: skillId || null });
      return false;
    }
    try {
      const u = new URL(challengeUrl, location.href);
      u.searchParams.set('book', meta.bookSlug);
      u.searchParams.set('chapter', meta.chapterId);
      if (skillId) u.searchParams.set('skill', skillId);
      send('OPEN_CHALLENGE_REQUESTED', { skillId: skillId || null, url: u.toString() });
      if (embedded) {
        window.parent.postMessage({
          source: SOURCE,
          version: VERSION,
          type: 'NAVIGATE_CHALLENGE',
          payload: { url: u.toString(), skillId: skillId || null },
        }, targetOrigin);
      } else {
        window.location.href = u.toString();
      }
      return true;
    } catch {
      return false;
    }
  }

  function injectChallengeButton(container, skillId) {
    if (!container || (!challengeUrl && !embedded)) return;
    if (container.querySelector('.noor-challenge-btn')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'noor-challenge-btn';
    btn.dir = 'rtl';
    btn.textContent = cfg.challengeLabel || '🏆 Start the Noor challenge';
    btn.addEventListener('click', ev => {
      ev.preventDefault();
      ev.stopPropagation();
      openChallenge(skillId);
    });
    container.append(btn);
  }

  function wrapEngineHooks() {
    if (hooksInstalled) return;
    hooksInstalled = true;

    if (typeof window.progress === 'function' && !window.progress.__noorWrapped) {
      const origProgress = window.progress;
      const wrapped = function (...args) {
        const res = origProgress.apply(this, args);
        if (lastBeatId) emitBeatWatched(lastBeatId);
        if (!startedEmitted) {
          startedEmitted = true;
          const voice = (window.VOICE_PICK && window.VOICE_PICK.lang) || (window.CHAPTER && window.CHAPTER.language) || 'ar';
          send('LESSON_STARTED', { voice });
        }
        return res;
      };
      wrapped.__noorWrapped = true;
      window.progress = wrapped;
    }

    if (typeof window.finishCard === 'function' && !window.finishCard.__noorWrapped) {
      const origFinish = window.finishCard;
      const wrapped = function (...args) {
        const res = origFinish.apply(this, args);
        if (lastBeatId) emitBeatWatched(lastBeatId);
        if (!completedEmitted) {
          completedEmitted = true;
          const totalBeats = Array.isArray(window.BEATS) ? window.BEATS.length : watchedBeats.size;
          send('LESSON_COMPLETED', {
            watchedBeats: watchedBeats.size,
            totalBeats,
            activeSeconds: Math.round(activeSeconds),
          });
        }
        setTimeout(() => {
          const fc = document.querySelector('.card.screen, .finish-card');
          if (fc) injectChallengeButton(fc, cfg.defaultSkillId || null);
        }, 120);
        return res;
      };
      wrapped.__noorWrapped = true;
      window.finishCard = wrapped;
    }
  }

  function tryDeepLinkBeat() {
    if (!deepBeatId) return;
    let attempts = 0;
    const poll = () => {
      attempts += 1;
      if (Array.isArray(window.BEATS) && window.BEATS.length > 0 && typeof window.seek === 'function') {
        const idx = window.BEATS.findIndex(b => b && b.id === deepBeatId);
        if (idx >= 0) {
          if (typeof window.hideCover === 'function') window.hideCover();
          window.seek(idx, false);
          if (typeof window.evalTo === 'function') window.evalTo(Infinity);
          lastBeatId = deepBeatId;
          lastBeatIdx = idx;
          send('DEEP_LINK_OPENED', { beatId: deepBeatId, beatIndex: idx });
        }
        return;
      }
      if (attempts < 40) setTimeout(poll, 150);
    };
    poll();
  }

  function reportQuickCheck(itemId, right, total) {
    if (!itemId) return;
    markActivity();
    send('QUICK_CHECK_RESULT', {
      itemId,
      right: Number(right || 0),
      total: Number(total || 1),
    });
  }

  function boot() {
    if (!active) return;
    wrapEngineHooks();
    startAntiAfkClock();
    if (!startedEmitted) {
      startedEmitted = true;
      const voice = (window.VOICE_PICK && window.VOICE_PICK.lang) || (window.CHAPTER && window.CHAPTER.language) || 'ar';
      send('LESSON_STARTED', { voice, deepBeatId });
    }
    tryDeepLinkBeat();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      boot();
      setTimeout(wrapEngineHooks, 400);
    });
  } else {
    boot();
    setTimeout(wrapEngineHooks, 400);
  }

  return {
    get active() { return active; },
    get meta() { return meta; },
    get activeSeconds() { return Math.round(activeSeconds); },
    get lastBeatIndex() { return lastBeatIdx; },
    emit: send,
    reportQuickCheck,
    openChallenge,
    injectChallengeButton,
  };
})();
