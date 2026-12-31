// بطاقة إنجاز الطالب المحلية + مشاركة واتساب + تصدير بطاقة PNG عالية الدقة (1080×1350)
// تعمل 100% محلياً (Static + localStorage) بدون تعديل أي درس من ch01..ch11.
'use strict';

window.STUDENT_CARD = (() => {
  const SLUG = 'pebc-antibiotics-cps';
  const BOOK_TITLE = 'Antibiotics — CPS (PEBC Part I)';
  const BOOK_SUBTITLE = 'PEBC Part I · Interactive Guide v3.0';
  const LIVE_URL = 'https://saskw2010.github.io/papermorph-books/pebc-antibiotics-cps/';
  const TOTAL_CHAPTERS = 6;

  const PROFILE_KEY = `${SLUG}:student-profile`;
  const SCORES_KEY = `${SLUG}:scores`;
  const STICKERS_KEY = `${SLUG}:stickers-state`;

  let modalEl = null;

  function safeParse(raw, fallback) {
    try {
      const v = JSON.parse(raw || 'null');
      return v && typeof v === 'object' ? v : fallback;
    } catch {
      return fallback;
    }
  }

  function detectBookRootPathname() {
    try {
      const p = location.pathname || '/';
      // من داخل /stickers/ أو /chNN/ نعود إلى مجلد الكتاب الجذر
      const m = p.match(/^(.*\/pebc-antibiotics-cps\/)/i);
      if (m) return m[1];
      if (p.endsWith('/stickers/') || p.endsWith('/stickers/index.html')) {
        return new URL('../', location.href).pathname;
      }
      if (/\/ch\d+\/(index\.html)?$/i.test(p)) {
        return new URL('../', location.href).pathname;
      }
      return new URL('.', location.href).pathname;
    } catch {
      return `/${SLUG}/`;
    }
  }

  function readProfile() {
    const p = safeParse(localStorage.getItem(PROFILE_KEY), {});
    return {
      name: typeof p.name === 'string' ? p.name.trim() : '',
      classroom: typeof p.classroom === 'string' ? p.classroom.trim() : '',
    };
  }

  function saveProfile(name, classroom) {
    const clean = {
      name: (name || '').trim().slice(0, 60),
      classroom: (classroom || '').trim().slice(0, 40),
      updatedAt: Date.now(),
    };
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(clean)); } catch {}
    return clean;
  }

  function readProgressDoneCount() {
    try {
      const rootPath = detectBookRootPathname();
      const candidateKeys = [
        'animebook:progress:' + rootPath,
        'animebook:progress:/papermorph-books/pebc-antibiotics-cps/',
        'animebook:progress:/pebc-antibiotics-cps/',
      ];
      const doneSet = new Set();
      candidateKeys.forEach(k => {
        const obj = safeParse(localStorage.getItem(k), {});
        if (Array.isArray(obj.done)) {
          obj.done.forEach(n => {
            if (Number.isInteger(n) && n >= 1 && n <= TOTAL_CHAPTERS) doneSet.add(n);
          });
        }
      });
      return doneSet.size;
    } catch {
      return 0;
    }
  }

  function readScoresSummary() {
    const all = safeParse(localStorage.getItem(SCORES_KEY), {});
    let right = 0, total = 0, chaptersScored = 0;
    Object.values(all).forEach(v => {
      if (!v) return;
      const r = Number(v.right || 0);
      const t = Number(v.total || 0);
      if (t > 0) {
        right += r;
        total += t;
        chaptersScored += 1;
      }
    });
    return {
      right,
      total,
      chaptersScored,
      accuracyPct: total > 0 ? Math.round((right * 100) / total) : null,
    };
  }

  function readStickersSummary() {
    const st = safeParse(localStorage.getItem(STICKERS_KEY), {});
    const mastered = Array.isArray(st.mastered) ? new Set(st.mastered).size : 0;
    const favs = Array.isArray(st.favs) ? new Set(st.favs).size : 0;
    const total = (window.STICKERS_DATA && Array.isArray(window.STICKERS_DATA.stickers))
      ? window.STICKERS_DATA.stickers.length
      : 96;
    return { mastered, favs, total };
  }

  function getSummary() {
    const profile = readProfile();
    const doneCount = readProgressDoneCount();
    const pct = Math.round((doneCount * 100) / TOTAL_CHAPTERS);
    const scores = readScoresSummary();
    const stickers = readStickersSummary();

    let stars = 1;
    let rankTitleAr = 'مكتشف العلوم 🌱';
    if (pct >= 100 || (pct >= 80 && stickers.mastered >= 40)) {
      stars = 5;
      rankTitleAr = 'بطل العلوم الذهبي 🏆';
    } else if (pct >= 70 || stickers.mastered >= 35) {
      stars = 4;
      rankTitleAr = 'نجم ليلة الامتحان ⭐';
    } else if (pct >= 40 || stickers.mastered >= 15) {
      stars = 3;
      rankTitleAr = 'طالب متميّز 🚀';
    } else if (doneCount >= 1 || stickers.mastered >= 3 || scores.total >= 1) {
      stars = 2;
      rankTitleAr = 'متدرّب مجتهد ✨';
    }

    const today = new Date();
    const dateStr = `${today.getFullYear()}/${String(today.getMonth() + 1).padStart(2, '0')}/${String(today.getDate()).padStart(2, '0')}`;

    return {
      profile,
      doneCount,
      totalChapters: TOTAL_CHAPTERS,
      pct,
      quizRight: scores.right,
      quizTotal: scores.total,
      accuracyPct: scores.accuracyPct,
      masteredStickers: stickers.mastered,
      favStickers: stickers.favs,
      totalStickers: stickers.total,
      stars,
      rankTitleAr,
      dateStr,
      liveUrl: LIVE_URL,
    };
  }

  function buildWhatsAppText(sum) {
    const s = sum || getSummary();
    const studentName = s.profile.name || 'طالب متميّز';
    const cls = s.profile.classroom ? ` (${s.profile.classroom})` : '';
    const lines = [
      `🏅 *بطاقة إنجازي في ${BOOK_TITLE}*`,
      `👤 الطالب: *${studentName}*${cls}`,
      `🎖️ اللقب: ${s.rankTitleAr}`,
      `✅ الدروس المكتملة: *${s.doneCount} من ${s.totalChapters}* (${s.pct}%)`,
    ];
    if (s.accuracyPct !== null) {
      lines.push(`🎯 دقة التمارين: *${s.accuracyPct}%* (${s.quizRight}/${s.quizTotal})`);
    }
    lines.push(`✨ استيكرات ليلة الامتحان المتقَنة: *${s.masteredStickers} من ${s.totalStickers}*`);
    lines.push(`📅 التاريخ: ${s.dateStr}`);
    lines.push(`🔗 جرّب الكتاب واستيكرات المراجعة: ${s.liveUrl}`);
    return lines.join('\n');
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function renderCardDataUrl(sum) {
    const s = sum || getSummary();
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext('2d');

    // خلفية متدرجة فخمة (كحلي / تيل)
    const grad = ctx.createLinearGradient(0, 0, 1080, 1350);
    grad.addColorStop(0, '#0e1e2b');
    grad.addColorStop(0.55, '#132838');
    grad.addColorStop(1, '#1d1c34');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1350);

    // هالات ضوئية ناعمة
    const glow1 = ctx.createRadialGradient(200, 180, 20, 200, 180, 420);
    glow1.addColorStop(0, 'rgba(77, 182, 229, 0.25)');
    glow1.addColorStop(1, 'rgba(77, 182, 229, 0)');
    ctx.fillStyle = glow1;
    ctx.fillRect(0, 0, 1080, 1350);

    const glow2 = ctx.createRadialGradient(890, 1100, 20, 890, 1100, 460);
    glow2.addColorStop(0, 'rgba(242, 166, 90, 0.22)');
    glow2.addColorStop(1, 'rgba(242, 166, 90, 0)');
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, 1080, 1350);

    // إطار ذهبي مزدوج
    roundRect(ctx, 48, 48, 984, 1254, 42);
    ctx.strokeStyle = 'rgba(242, 166, 90, 0.65)';
    ctx.lineWidth = 4;
    ctx.stroke();

    roundRect(ctx, 68, 68, 944, 1214, 34);
    ctx.strokeStyle = 'rgba(77, 182, 229, 0.28)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.direction = 'rtl';

    // الشارة العلوية
    roundRect(ctx, 300, 120, 480, 68, 34);
    ctx.fillStyle = 'rgba(242, 166, 90, 0.16)';
    ctx.fill();
    ctx.strokeStyle = '#f2a65a';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = '#ffd18c';
    ctx.font = 'bold 30px "Cairo", "Segoe UI", "Tahoma", sans-serif';
    ctx.fillText('بطاقة إنجاز طالب — متابعة وتفوّق', 540, 165);

    // عنوان الكتاب
    ctx.fillStyle = '#f3f1ea';
    ctx.font = '900 56px "Cairo", "Segoe UI", "Tahoma", sans-serif';
    ctx.fillText(BOOK_TITLE, 540, 280);
    ctx.fillStyle = '#a8b7c4';
    ctx.font = '600 30px "Cairo", "Segoe UI", "Tahoma", sans-serif';
    ctx.fillText(BOOK_SUBTITLE, 540, 336);

    // النجوم
    const starsStr = '★'.repeat(s.stars) + '☆'.repeat(5 - s.stars);
    ctx.fillStyle = '#f2a65a';
    ctx.font = 'bold 74px "Segoe UI", sans-serif';
    ctx.fillText(starsStr, 540, 445);

    // اسم الطالب والفصل
    ctx.fillStyle = '#a8b7c4';
    ctx.font = '600 28px "Cairo", "Segoe UI", "Tahoma", sans-serif';
    ctx.fillText('تُمنح هذه البطاقة للطالب / الطالبة', 540, 520);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 66px "Cairo", "Segoe UI", "Tahoma", sans-serif';
    ctx.fillText(s.profile.name || 'بطل العلوم', 540, 608);

    if (s.profile.classroom) {
      ctx.fillStyle = '#4db6e5';
      ctx.font = '700 32px "Cairo", "Segoe UI", "Tahoma", sans-serif';
      ctx.fillText(s.profile.classroom, 540, 666);
    }

    // شريط اللقب
    roundRect(ctx, 240, 712, 600, 76, 22);
    ctx.fillStyle = 'rgba(82, 209, 151, 0.16)';
    ctx.fill();
    ctx.strokeStyle = '#52d197';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = '#52d197';
    ctx.font = '800 36px "Cairo", "Segoe UI", "Tahoma", sans-serif';
    ctx.fillText(s.rankTitleAr, 540, 763);

    // 3 بطاقات إحصائية
    const boxes = [
      { label: 'الدروس المكتملة', val: `${s.doneCount} / ${s.totalChapters}`, col: '#4db6e5' },
      { label: 'دقة التمارين', val: s.accuracyPct !== null ? `${s.accuracyPct}%` : '—', col: '#52d197' },
      { label: 'استيكرات متقَنة', val: `${s.masteredStickers}`, col: '#f2a65a' },
    ];
    boxes.forEach((b, i) => {
      const bx = 708 - i * 318; // من اليمين إلى اليسار
      const by = 842;
      roundRect(ctx, bx, by, 280, 196, 24);
      ctx.fillStyle = 'rgba(24, 39, 51, 0.92)';
      ctx.fill();
      ctx.strokeStyle = '#335066';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = b.col;
      ctx.font = '900 54px "Cairo", "Segoe UI", sans-serif';
      ctx.fillText(b.val, bx + 140, by + 95);

      ctx.fillStyle = '#cbd5e1';
      ctx.font = '700 26px "Cairo", "Segoe UI", "Tahoma", sans-serif';
      ctx.fillText(b.label, bx + 140, by + 152);
    });

    // شريط نسبة التقدم
    roundRect(ctx, 110, 1094, 860, 26, 13);
    ctx.fillStyle = '#0d1720';
    ctx.fill();
    const fillW = Math.max(26, Math.round((860 * Math.max(0, Math.min(100, s.pct))) / 100));
    roundRect(ctx, 110 + (860 - fillW), 1094, fillW, 26, 13);
    ctx.fillStyle = '#4db6e5';
    ctx.fill();

    // تذييل البطاقة
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 25px "Cairo", "Segoe UI", "Tahoma", sans-serif';
    ctx.fillText(`تاريخ الإصدار: ${s.dateStr}  •  نسبة إنجاز المنهج: ${s.pct}%`, 540, 1180);

    ctx.direction = 'ltr';
    ctx.fillStyle = '#4db6e5';
    ctx.font = '700 22px "Segoe UI", sans-serif';
    ctx.fillText('saskw2010.github.io/papermorph-books/pebc-antibiotics-cps/', 540, 1236);

    return canvas.toDataURL('image/png');
  }

  function downloadCardPng(sum) {
    const dataUrl = renderCardDataUrl(sum);
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = 'science-prep2-achievement.png';
    document.body.append(a);
    a.click();
    a.remove();
    return dataUrl;
  }

  function close() {
    if (!modalEl) return;
    modalEl.remove();
    modalEl = null;
  }

  function open() {
    close();
    const backdrop = document.createElement('div');
    backdrop.className = 'sc-modal-backdrop';
    backdrop.setAttribute('dir', 'rtl');
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');

    const modal = document.createElement('div');
    modal.className = 'sc-modal';

    const head = document.createElement('div');
    head.className = 'sc-modal-head';
    const h2 = document.createElement('h2');
    h2.textContent = '🏅 بطاقة إنجازي ومشاركة النتائج';
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'sc-close';
    closeBtn.textContent = '✕ إغلاق';
    closeBtn.addEventListener('click', close);
    head.append(h2, closeBtn);

    const body = document.createElement('div');
    body.className = 'sc-modal-body';

    const renderBody = (toastText = '') => {
      body.replaceChildren();
      const s = getSummary();
      const waMsg = buildWhatsAppText(s);
      const waHref = `https://wa.me/?text=${encodeURIComponent(waMsg)}`;
      const pngUrl = renderCardDataUrl(s);

      // نموذج الاسم والفصل
      const prof = document.createElement('div');
      prof.className = 'sc-profile-box';
      const pTitle = document.createElement('div');
      pTitle.className = 'sc-profile-title';
      pTitle.textContent = '👤 بياناتك (تُحفظ محلياً على جهازك فقط)';
      const row = document.createElement('div');
      row.className = 'sc-form-row';
      const nameInp = document.createElement('input');
      nameInp.className = 'sc-input';
      nameInp.placeholder = 'اكتب اسمك الثلاثي';
      nameInp.value = s.profile.name;
      nameInp.id = 'scNameInput';
      const clsInp = document.createElement('input');
      clsInp.className = 'sc-input';
      clsInp.placeholder = 'الفصل (مثال: 2/1)';
      clsInp.value = s.profile.classroom;
      clsInp.id = 'scClassInput';
      const saveBtn = document.createElement('button');
      saveBtn.type = 'button';
      saveBtn.className = 'sc-save-btn';
      saveBtn.textContent = '💾 حفظ';
      saveBtn.addEventListener('click', () => {
        saveProfile(nameInp.value, clsInp.value);
        renderBody('تم حفظ بياناتك وتحديث بطاقة الإنجاز ✓');
      });
      row.append(nameInp, clsInp, saveBtn);
      prof.append(pTitle, row);
      body.append(prof);

      // اللقب والنجوم
      const banner = document.createElement('div');
      banner.className = 'sc-rank-banner';
      const rn = document.createElement('div');
      rn.className = 'sc-rank-name';
      rn.textContent = s.rankTitleAr;
      const st = document.createElement('div');
      st.className = 'sc-stars';
      st.textContent = '★'.repeat(s.stars) + '☆'.repeat(5 - s.stars);
      banner.append(rn, st);
      body.append(banner);

      // المؤشرات الثلاثة
      const kpis = document.createElement('div');
      kpis.className = 'sc-kpis';
      [
        ['الدروس المكتملة', `${s.doneCount} / ${s.totalChapters}`, ''],
        ['دقة التمارين', s.accuracyPct !== null ? `${s.accuracyPct}%` : '—', 'good'],
        ['استيكرات متقَنة', `${s.masteredStickers}`, 'gold'],
      ].forEach(([lbl, val, cls]) => {
        const k = document.createElement('div');
        k.className = 'sc-kpi';
        const v = document.createElement('div');
        v.className = `sc-kpi-val ${cls}`.trim();
        v.textContent = val;
        const l = document.createElement('div');
        l.className = 'sc-kpi-lbl';
        l.textContent = lbl;
        k.append(v, l);
        kpis.append(k);
      });
      body.append(kpis);

      // أزرار المشاركة والتصدير
      const acts = document.createElement('div');
      acts.className = 'sc-actions';

      const waLink = document.createElement('a');
      waLink.className = 'sc-wa-btn';
      waLink.href = waHref;
      waLink.target = '_blank';
      waLink.rel = 'noopener';
      waLink.textContent = '📲 مشاركة التقرير على جروب واتساب';

      const pngBtn = document.createElement('button');
      pngBtn.type = 'button';
      pngBtn.className = 'sc-png-btn';
      pngBtn.textContent = '🖼️ تحميل بطاقة PNG';
      pngBtn.addEventListener('click', () => {
        downloadCardPng(getSummary());
        toastEl.textContent = 'تم تحميل صورة بطاقة الإنجاز ✓';
      });

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'sc-copy-btn';
      copyBtn.textContent = '📋 نسخ نص التقرير';
      copyBtn.addEventListener('click', () => {
        const txt = buildWhatsAppText(getSummary());
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(() => {
            toastEl.textContent = 'تم نسخ التقرير — الصقه في أي جروب ✓';
          }).catch(() => {
            toastEl.textContent = 'استخدم زر واتساب للمشاركة المباشرة.';
          });
        } else {
          toastEl.textContent = 'استخدم زر واتساب للمشاركة المباشرة.';
        }
      });

      acts.append(waLink, pngBtn, copyBtn);
      body.append(acts);

      const toastEl = document.createElement('div');
      toastEl.className = 'sc-toast';
      toastEl.textContent = toastText;
      body.append(toastEl);

      // معاينة مصغّرة للصورة
      const prevWrap = document.createElement('div');
      prevWrap.className = 'sc-preview-wrap';
      const img = document.createElement('img');
      img.className = 'sc-preview-img';
      img.alt = 'معاينة بطاقة إنجاز الطالب';
      img.src = pngUrl;
      prevWrap.append(img);
      body.append(prevWrap);

      const note = document.createElement('div');
      note.className = 'sc-note';
      note.textContent = 'للمتابعة اليومية السريعة على جروبات الفصل وولي الأمر — أمّا المسابقات الرسمية والجوائز الكبرى فتُدار عبر منصة نور أرينا على السيرفر.';
      body.append(note);
    };

    modal.append(head, body);
    backdrop.append(modal);
    backdrop.addEventListener('click', ev => {
      if (ev.target === backdrop) close();
    });
    document.body.append(backdrop);
    modalEl = backdrop;
    renderBody();
  }

  function makeTriggerBtn(label, extraCls = '') {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `sc-btn ${extraCls}`.trim();
    b.textContent = label;
    b.addEventListener('click', ev => {
      ev.preventDefault();
      ev.stopPropagation();
      open();
    });
    return b;
  }

  function mountAuto() {
    const coverActs = document.querySelector('#cover .acts');
    if (coverActs && !coverActs.querySelector('.sc-btn')) {
      coverActs.append(makeTriggerBtn('🏅 بطاقة إنجازي', 'btn quiet cover-sc-btn'));
    }
    const contentsTop = document.querySelector('#contents header.top');
    if (contentsTop && !contentsTop.querySelector('.sc-btn')) {
      const prog = contentsTop.querySelector('.prog');
      const btn = makeTriggerBtn('🏅 My Card', 'top-sc-btn');
      if (prog) contentsTop.insertBefore(btn, prog);
      else contentsTop.append(btn);
    }
  }

  document.addEventListener('keydown', ev => {
    if (modalEl && ev.key === 'Escape') {
      ev.preventDefault();
      close();
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      mountAuto();
      setTimeout(mountAuto, 250);
    });
  } else {
    mountAuto();
    setTimeout(mountAuto, 250);
  }

  return {
    open,
    close,
    getSummary,
    saveProfile,
    buildWhatsAppText,
    renderCardDataUrl,
    downloadCardPng,
    mountAuto,
  };
})();
