'use strict';
// زر ونافذة فيديو سياقية داخل كل درس — تستخدم فئة .bar-video مستقلة عن .study-btn
(function () {
  function detectChapterId() {
    try {
      if (typeof CHAPTER !== 'undefined' && CHAPTER && Number.isInteger(CHAPTER.number)) {
        return 'ch' + String(CHAPTER.number).padStart(2, '0');
      }
      const m = (location.pathname || '').match(/\/(ch\d+)\//i);
      if (m) return m[1].toLowerCase();
    } catch {}
    return '';
  }

  let modal = null;
  let activeVidEl = null;

  function closeModal() {
    if (activeVidEl) {
      try { activeVidEl.pause(); } catch {}
      activeVidEl = null;
    }
    if (modal) {
      modal.remove();
      modal = null;
    }
  }

  function openModal(videos, chId) {
    closeModal();
    if (typeof setPlaying === 'function') {
      try { setPlaying(false); } catch {}
    }

    const DATA = window.VIDEOS_DATA || { storageRegistry: {} };
    modal = document.createElement('div');
    modal.className = 'vid-modal-backdrop';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(5,9,15,0.82);backdrop-filter:blur(6px);' +
      'display:flex;align-items:center;justify-content:center;padding:16px;direction:rtl;font-family:"Segoe UI","Cairo","Tahoma",sans-serif;';

    const box = document.createElement('div');
    box.style.cssText = 'width:100%;max-width:920px;max-height:92vh;overflow-y:auto;background:#121c27;' +
      'border:2px solid #2e445c;border-radius:18px;box-shadow:0 24px 64px rgba(0,0,0,0.6);color:#f4f7fb;';

    const head = document.createElement('div');
    head.style.cssText = 'display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid #2e445c;';
    const titleEl = document.createElement('strong');
    titleEl.style.fontSize = '16px';
    titleEl.textContent = '🎬 فيديوهات الدرس التوضيحية';
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.textContent = '✕ إغلاق';
    closeBtn.style.cssText = 'padding:6px 14px;border-radius:999px;border:1.5px solid #f87171;background:rgba(248,113,113,0.16);color:#fecaca;font:700 13px/1.2 inherit;cursor:pointer;';
    closeBtn.onclick = closeModal;
    head.append(titleEl, closeBtn);

    const tabs = document.createElement('div');
    tabs.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;padding:10px 16px;background:#0f1822;border-bottom:1px solid #2e445c;';

    const stage = document.createElement('div');
    stage.style.cssText = 'background:#05090f;display:flex;align-items:center;justify-content:center;padding:10px;min-height:260px;';

    const foot = document.createElement('div');
    foot.style.cssText = 'display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;padding:12px 16px;';
    const descEl = document.createElement('span');
    descEl.style.cssText = 'font-size:13px;color:#b4c5d6;';
    const fullLink = document.createElement('a');
    fullLink.href = `../videos/?ch=${encodeURIComponent(chId)}`;
    fullLink.textContent = '🎬 فتح مركز الفيديوهات الكامل ←';
    fullLink.style.cssText = 'padding:7px 14px;border-radius:999px;background:#f59e0b;color:#0b1118;text-decoration:none;font:800 13px/1.2 inherit;white-space:nowrap;';
    foot.append(descEl, fullLink);

    function playIdx(i) {
      const v = videos[i];
      if (!v) return;
      tabs.querySelectorAll('button').forEach((b, bi) => {
        b.style.background = bi === i ? '#f59e0b' : '#192635';
        b.style.color = bi === i ? '#0b1118' : '#f4f7fb';
        b.style.borderColor = bi === i ? '#f59e0b' : '#2e445c';
      });
      stage.innerHTML = '';
      if (activeVidEl) { try { activeVidEl.pause(); } catch {} }
      const src = (v.sources && v.sources[0]) || null;
      const reg = (DATA.storageRegistry && src && DATA.storageRegistry[src.provider]) || { kind: 'mp4' };
      if (src && reg.kind === 'youtube') {
        const ifr = document.createElement('iframe');
        const m = String(src.url).match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{11})/);
        ifr.src = `https://www.youtube.com/embed/${m ? m[1] : src.url}?rel=0`;
        ifr.style.cssText = 'width:100%;aspect-ratio:16/9;border:0;border-radius:10px;';
        ifr.allowFullscreen = true;
        stage.append(ifr);
        activeVidEl = null;
      } else if (src) {
        const vid = document.createElement('video');
        vid.controls = true;
        vid.playsInline = true;
        vid.preload = 'metadata';
        vid.src = src.url;
        if (v.poster) vid.poster = `../videos/${v.poster}`;
        if (v.vtt) {
          const tr = document.createElement('track');
          tr.kind = 'subtitles'; tr.srclang = 'ar'; tr.label = 'العربية';
          tr.src = `../videos/${v.vtt}`; tr.default = true;
          vid.append(tr);
        }
        vid.style.cssText = v.aspect === '9:16'
          ? 'max-height:60vh;width:auto;max-width:100%;border-radius:12px;'
          : 'width:100%;max-height:60vh;border-radius:10px;';
        stage.append(vid);
        activeVidEl = vid;
      }
      descEl.textContent = `${v.title} — ${v.duration} (${v.resolution})`;
    }

    videos.forEach((v, i) => {
      const tb = document.createElement('button');
      tb.type = 'button';
      tb.textContent = v.typeLabel;
      tb.style.cssText = 'padding:6px 12px;border-radius:999px;border:1.5px solid #2e445c;background:#192635;color:#f4f7fb;font:700 12.5px/1.2 inherit;cursor:pointer;';
      tb.onclick = () => playIdx(i);
      tabs.append(tb);
    });

    box.append(head, tabs, stage, foot);
    modal.append(box);
    modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
    document.body.append(modal);
    playIdx(0);
  }

  document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal) closeModal(); });

  function mount() {
    const DATA = window.VIDEOS_DATA;
    if (!DATA || !Array.isArray(DATA.videos)) return;
    const chId = detectChapterId();
    const list = DATA.videos.filter(v => v.chapterId === chId);
    if (!list.length) return;
    const bar = document.getElementById('bar');
    if (!bar || bar.querySelector('.bar-video')) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'bar-video'; // مستقلة عن .study-btn تماماً
    btn.textContent = `🎬 فيديو (${list.length})`;
    btn.title = 'مشاهدة فيديوهات الدرس';
    btn.style.cssText = 'display:inline-flex;align-items:center;gap:5px;height:36px;margin-inline:4px;padding:0 12px;' +
      'border-radius:999px;background:#192635;border:1.5px solid #38bdf8;color:#bae6fd;font:700 14px/1 "Segoe UI","Cairo",sans-serif;cursor:pointer;white-space:nowrap;';
    btn.onclick = () => openModal(list, chId);

    const studyBtn = bar.querySelector('.study-btn');
    if (studyBtn && studyBtn.nextSibling) bar.insertBefore(btn, studyBtn.nextSibling);
    else bar.append(btn);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(mount, 80));
  else setTimeout(mount, 80);
  const obs = new MutationObserver(() => {
    if (document.getElementById('bar') && !document.querySelector('#bar .bar-video')) mount();
  });
  obs.observe(document.documentElement, { childList: true, subtree: true });
})();
