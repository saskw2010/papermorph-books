'use strict';
// مشغّل مركز الفيديوهات الهجين: فلاتر الوحدة/الدرس/النوع + متعدد المخازن (Failover) + حفظ المشاهدة محلياً
(function () {
  const DATA = window.VIDEOS_DATA;
  if (!DATA) return;

  const WATCHED_KEY = `${DATA.bookSlug}:videos-watched`;
  const AUTO_KEY = `${DATA.bookSlug}:videos-autoplay`;

  const params = new URLSearchParams(location.search);
  let filterUnit = params.get('unit') !== null ? Number(params.get('unit')) : -1;
  let filterCh = params.get('ch') || '';
  let filterType = params.get('type') || 'all';
  let searchQ = '';
  let activeId = params.get('v') || '';
  let activeSourceIdx = 0;

  const playerFrame = document.getElementById('playerFrame');
  const playerInfo = document.getElementById('playerInfo');
  const playlistEl = document.getElementById('playlistItems');
  const progFill = document.getElementById('progFill');
  const progTxt = document.getElementById('progTxt');
  const chkAuto = document.getElementById('chkAuto');
  const unitStrip = document.getElementById('unitStrip');
  const typeStrip = document.getElementById('typeStrip');
  const searchIn = document.getElementById('searchInput');

  function getWatched() {
    try { return new Set(JSON.parse(localStorage.getItem(WATCHED_KEY) || '[]')); }
    catch { return new Set(); }
  }
  function saveWatched(set) {
    try { localStorage.setItem(WATCHED_KEY, JSON.stringify([...set])); } catch {}
  }
  function toggleWatched(id, forceTrue) {
    const s = getWatched();
    if (forceTrue) s.add(id);
    else if (s.has(id)) s.delete(id);
    else s.add(id);
    saveWatched(s);
    updateProgress();
    renderPlaylist();
    renderInfo(getFiltered().find(v => v.id === activeId) || DATA.videos.find(v => v.id === activeId));
  }

  function updateProgress() {
    const s = getWatched();
    const done = DATA.videos.filter(v => s.has(v.id)).length;
    const total = DATA.videos.length;
    const pct = total ? Math.round((done * 100) / total) : 0;
    progFill.style.width = pct + '%';
    progTxt.textContent = `شاهدت ${done} من ${total} (${pct}%)`;
  }

  function getFiltered() {
    const q = searchQ.trim().toLowerCase();
    return DATA.videos.filter(v => {
      if (filterUnit !== -1 && v.unit !== filterUnit) return false;
      if (filterCh && v.chapterId !== filterCh) return false;
      if (filterType !== 'all' && v.type !== filterType) return false;
      if (q && !(v.title.toLowerCase().includes(q) || v.desc.toLowerCase().includes(q))) return false;
      return true;
    });
  }

  function youtubeEmbed(url) {
    const m = String(url).match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{11})/);
    const id = m ? m[1] : url;
    return `https://www.youtube.com/embed/${id}?rel=0`;
  }

  function renderFilters() {
    const uDefs = [{ v: -1, lbl: `الكل (${DATA.videos.length})` }];
    DATA.units.forEach(u => {
      const cnt = DATA.videos.filter(x => x.unit === u.unit).length;
      uDefs.push({ v: u.unit, lbl: `وحدة ${u.unit} (${cnt})` });
    });
    const genCnt = DATA.videos.filter(x => x.unit === 0).length;
    if (genCnt) uDefs.push({ v: 0, lbl: `عام / جولات (${genCnt})` });

    unitStrip.innerHTML = '';
    uDefs.forEach(d => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'f-btn' + (filterUnit === d.v ? ' active' : '');
      b.textContent = d.lbl;
      b.onclick = () => { filterUnit = d.v; filterCh = ''; renderFilters(); renderPlaylist(true); };
      unitStrip.append(b);
    });

    const tDefs = [
      { v: 'all', lbl: 'كل الأنواع' },
      { v: 'lesson', lbl: '🎬 شرح كامل' },
      { v: 'short', lbl: '📱 شورتس 9:16' },
      { v: 'studio3d', lbl: '🧊 استوديو 3D' },
      { v: 'walkthrough', lbl: '🧭 جولة المنصة' },
    ];
    typeStrip.innerHTML = '';
    tDefs.forEach(d => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'f-btn' + (filterType === d.v ? ' active' : '');
      b.textContent = d.lbl;
      b.onclick = () => { filterType = d.v; renderFilters(); renderPlaylist(true); };
      typeStrip.append(b);
    });
  }

  function loadPlayer(video, sourceIdx) {
    if (!video) {
      playerFrame.innerHTML = '<div style="color:#b4c5d6;padding:30px;text-align:center;">لا يوجد فيديو مطابق لهذا الفلتر.</div>';
      playerInfo.innerHTML = '';
      return;
    }
    activeId = video.id;
    activeSourceIdx = sourceIdx || 0;
    const sources = video.sources || [];
    const src = sources[activeSourceIdx] || sources[0];
    const reg = (DATA.storageRegistry && src && DATA.storageRegistry[src.provider]) || { label: 'مخزن فيديو', kind: 'mp4' };

    playerFrame.classList.toggle('is-portrait', video.aspect === '9:16');
    playerFrame.innerHTML = '';

    if (!src) {
      playerFrame.innerHTML = '<div style="color:#fecaca;padding:24px;">لا يوجد مصدر تشغيل متاح لهذا الفيديو.</div>';
    } else if (reg.kind === 'youtube') {
      const iframe = document.createElement('iframe');
      iframe.src = youtubeEmbed(src.url);
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      playerFrame.append(iframe);
    } else {
      // لا نستخدم crossOrigin="anonymous" حتى لا تتعطل إعادة توجيه GitHub Releases (302)
      const vid = document.createElement('video');
      vid.controls = true;
      vid.playsInline = true;
      vid.preload = 'metadata';
      if (video.poster) vid.poster = video.poster;
      vid.src = src.url;
      if (video.vtt) {
        const tr = document.createElement('track');
        tr.kind = 'subtitles';
        tr.srclang = 'ar';
        tr.label = 'العربية';
        tr.src = video.vtt;
        tr.default = true;
        vid.append(tr);
      }
      vid.addEventListener('error', () => {
        if (activeSourceIdx + 1 < sources.length) {
          loadPlayer(video, activeSourceIdx + 1);
        } else {
          const err = document.getElementById('vidErrBanner');
          if (err) {
            err.hidden = false;
            err.textContent = '⚠️ تعذّر تحميل الفيديو مباشرة من المصدر الحالي — يمكنك الضغط على «تحميل MP4» أو التحقق من اتصال الإنترنت.';
          }
        }
      });
      vid.addEventListener('ended', () => {
        toggleWatched(video.id, true);
        if (chkAuto.checked) {
          const list = getFiltered();
          const curIdx = list.findIndex(x => x.id === video.id);
          if (curIdx >= 0 && curIdx + 1 < list.length) {
            loadPlayer(list[curIdx + 1], 0);
            renderPlaylist();
          }
        }
      });
      playerFrame.append(vid);
    }

    renderInfo(video);
    renderPlaylist();
    try {
      const u = new URL(location.href);
      u.searchParams.set('v', video.id);
      history.replaceState(null, '', u.toString());
    } catch {}
  }

  function renderInfo(video) {
    if (!video) return;
    const watched = getWatched().has(video.id);
    const sources = video.sources || [];
    const curSrc = sources[activeSourceIdx] || sources[0];
    const curReg = (DATA.storageRegistry && curSrc && DATA.storageRegistry[curSrc.provider]) || { label: 'CDN', kind: 'mp4' };

    const storagePills = sources.map((s, idx) => {
      const meta = (DATA.storageRegistry && DATA.storageRegistry[s.provider]) || { label: s.provider };
      return `<button type="button" class="f-btn ${idx === activeSourceIdx ? 'active' : ''}" data-sidx="${idx}">${meta.label}</button>`;
    }).join('');

    const lessonLink = video.chapterId && video.chapterId !== 'general'
      ? `<a class="act-btn primary" href="../${video.chapterId}/">📘 افتح الدرس التفاعلي</a>`
      : `<a class="act-btn primary" href="../../lab-3d/">🧊 افتح المختبر 3D</a>`;

    const downloadLink = curSrc && curReg.kind === 'mp4'
      ? `<a class="act-btn" href="${curSrc.url}" target="_blank" rel="noopener">⬇️ تحميل MP4 (${video.sizeLabel})</a>`
      : '';

    playerInfo.innerHTML = `
      <div class="meta-badges">
        <span class="badge amber">${video.typeLabel}</span>
        <span class="badge">⏱ ${video.duration}</span>
        <span class="badge">📐 ${video.resolution}</span>
        <span class="badge good">☁️ ${curReg.label}</span>
      </div>
      <h2>${video.title}</h2>
      <p>${video.desc}</p>
      <div class="player-actions">
        ${lessonLink}
        <button type="button" class="act-btn good ${watched ? 'is-done' : ''}" id="btnToggleWatched">${watched ? '✓ تمت المشاهدة' : '○ تحديد كمُشاهَد'}</button>
        ${downloadLink}
      </div>
      <div class="err-banner" id="vidErrBanner" hidden></div>
      <div class="storage-bar">
        <span>المخزن النشط (جاهز لتعدد المخازن):</span>
        ${storagePills}
      </div>`;

    const tw = playerInfo.querySelector('#btnToggleWatched');
    if (tw) tw.onclick = () => toggleWatched(video.id, false);
    playerInfo.querySelectorAll('[data-sidx]').forEach(btn => {
      btn.onclick = () => loadPlayer(video, Number(btn.dataset.sidx));
    });
  }

  function renderPlaylist(pickFirstIfMissing) {
    const list = getFiltered();
    const watched = getWatched();
    playlistEl.innerHTML = '';

    if (!list.length) {
      playlistEl.innerHTML = '<div class="pl-empty">لا توجد فيديوهات مطابقة للبحث أو الفلتر.</div>';
      return;
    }
    if (pickFirstIfMissing && !list.some(v => v.id === activeId)) {
      loadPlayer(list[0], 0);
      return;
    }

    list.forEach(v => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pl-item' + (v.id === activeId ? ' active' : '');
      btn.innerHTML = `
        <div class="pl-thumb">
          <img src="${v.poster}" alt="${v.title}" loading="lazy">
          <span class="pl-dur">${v.duration}</span>
          ${watched.has(v.id) ? '<span class="pl-watched">✓</span>' : ''}
        </div>
        <div class="pl-meta">
          <strong>${v.title}</strong>
          <span>${v.typeLabel} · ${v.sizeLabel}</span>
        </div>`;
      btn.onclick = () => loadPlayer(v, 0);
      playlistEl.append(btn);
    });
  }

  chkAuto.checked = localStorage.getItem(AUTO_KEY) !== '0';
  chkAuto.onchange = () => {
    try { localStorage.setItem(AUTO_KEY, chkAuto.checked ? '1' : '0'); } catch {}
  };
  searchIn.oninput = () => { searchQ = searchIn.value; renderPlaylist(false); };

  renderFilters();
  updateProgress();
  const initialList = getFiltered();
  const initialVideo = initialList.find(v => v.id === activeId) || initialList[0] || DATA.videos[0];
  loadPlayer(initialVideo, 0);
})();
