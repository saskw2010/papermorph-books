// مكتبة الأدوات والمحاكاة العلمية المشتركة لكتاب العلوم — الصف الثاني الإعدادي
// تُصدّر كائناً واحداً فقط: window.SCI (لتجنب أي تعارض مع متغيرات engine.js)
'use strict';

window.SCI = (() => {
  // ألوان الحالات العلمية المعتمدة في style.json
  const C = {
    board: '#141e26',
    panel: '#1b2833',
    edge: '#2b3d4c',
    chalk: '#f3f1ea',
    dim: '#a8b7c4',
    solid: '#f2a65a',
    liquid: '#4db6e5',
    gas: '#52d197',
    plasma: '#c77dff',
    energy: '#ff6b6b',
    purple: '#b366ff',
    glass: 'rgba(180, 224, 248, 0.14)',
    glassStroke: '#8ec7e6',
    sand: '#e5bc7a',
    water: '#3ea8e0',
  };

  // دالة عشوائية حتمية (Deterministic PRNG) لضمان تطابق العرض عند القفز أو المراجعة
  function rng(seed) {
    let s = seed >>> 0;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  // بطاقة عنوان علمية أنيقة (عربي + مصطلح إنجليزي اختياري)
  function badge(parent, label, x, y, color = C.liquid, opts = {}) {
    const w = opts.w || 220;
    const h = opts.h || (opts.sub ? 78 : 54);
    const g = G(parent, { x, y, o: opts.o ?? 1 });
    mk('rect', {
      x: -w / 2, y: -h / 2, width: w, height: h, rx: 16,
      fill: '#16232d', stroke: color, 'stroke-width': 2.5,
    }, g);
    mk('rect', {
      x: -w / 2 + 12, y: -h / 2 + 10, width: 6, height: h - 20, rx: 3,
      fill: color,
    }, g);
    T(g, label, {
      x: 4, y: opts.sub ? -4 : 9,
      size: opts.size || 28, fill: C.chalk, weight: 700, anchor: 'middle',
    });
    if (opts.sub) {
      T(g, opts.sub, {
        x: 4, y: 24,
        size: 18, fill: color, weight: 600, anchor: 'middle',
      });
    }
    return g;
  }

  // سهم قوى / اتجاه واضح مع عنوان اختياري
  function sciArrow(parent, x1, y1, x2, y2, color = C.energy, label = '', opts = {}) {
    const g = G(parent, { o: opts.o ?? 1 });
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len, uy = dy / len;
    const px = -uy, py = ux;
    const sw = opts.width || 6;
    const head = opts.head || 20;
    const bx = x2 - ux * head, by = y2 - uy * head;

    mk('line', {
      x1, y1, x2: bx, y2: by,
      stroke: color, 'stroke-width': sw, 'stroke-linecap': 'round',
    }, g);
    mk('polygon', {
      points: `${x2},${y2} ${bx + px * head * 0.55},${by + py * head * 0.55} ${bx - px * head * 0.55},${by - py * head * 0.55}`,
      fill: color,
    }, g);

    if (label) {
      T(g, label, {
        x: (x1 + x2) / 2 + (opts.lx || 0),
        y: (y1 + y2) / 2 + (opts.ly ?? -16),
        size: opts.size || 24, fill: color, weight: 700, anchor: 'middle',
      });
    }
    return g;
  }

  // كأس زجاجي مدرج مع سائل قابل للتحكم
  function beaker(parent, x, y, w = 180, h = 220, opts = {}) {
    const g = G(parent, { x, y, o: opts.o ?? 1 });
    const frac = opts.liquidFrac ?? 0.68;
    const liqColor = opts.liquidColor || C.water;
    const pad = 10;
    const lh = (h - 24) * frac;
    const ly = h / 2 - pad - lh;

    // السائل داخل الكأس
    const liqRect = mk('rect', {
      x: -w / 2 + pad, y: ly, width: w - pad * 2, height: lh, rx: 10,
      fill: liqColor, 'fill-opacity': opts.liquidOpacity ?? 0.45,
    }, g);
    // سطح السائل (هلالي خفيف)
    const meniscus = mk('ellipse', {
      cx: 0, cy: ly + 3, rx: (w - pad * 2) / 2, ry: 8,
      fill: liqColor, 'fill-opacity': 0.62,
      stroke: '#cdeeff', 'stroke-width': 1.5, 'stroke-opacity': 0.6,
    }, g);
    // جسم الكأس الزجاجي
    mk('path', {
      d: `M ${-w / 2 - 12} ${-h / 2} L ${-w / 2} ${-h / 2 + 12} L ${-w / 2} ${h / 2 - 18} Q ${-w / 2} ${h / 2} ${-w / 2 + 20} ${h / 2} L ${w / 2 - 20} ${h / 2} Q ${w / 2} ${h / 2} ${w / 2} ${h / 2 - 18} L ${w / 2} ${-h / 2 + 12} L ${w / 2 + 8} ${-h / 2}`,
      fill: C.glass, stroke: C.glassStroke, 'stroke-width': 4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round',
    }, g);
    // تدريجات القياس
    for (let i = 1; i <= 4; i++) {
      const ty = h / 2 - 18 - i * ((h - 54) / 4.5);
      const tw = i % 2 === 0 ? 22 : 13;
      mk('line', {
        x1: w / 2 - 26 - tw, y1: ty, x2: w / 2 - 22, y2: ty,
        stroke: '#cfe9f7', 'stroke-width': 2, 'stroke-opacity': 0.55,
      }, g);
    }
    // لمعة زجاجية
    mk('line', {
      x1: -w / 2 + 14, y1: -h / 2 + 28, x2: -w / 2 + 14, y2: h / 2 - 34,
      stroke: '#ffffff', 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-opacity': 0.18,
    }, g);

    return {
      el: g,
      liqRect,
      meniscus,
      topY: ly,
      bottomY: h / 2 - pad,
      setColor(hex, alpha = 0.55) {
        liqRect.setAttribute('fill', hex);
        liqRect.setAttribute('fill-opacity', alpha);
        meniscus.setAttribute('fill', hex);
      },
    };
  }

  // مكعبات ثلج صلبة داخل طبق أنيق
  function iceDish(parent, x, y) {
    const g = G(parent, { x, y });
    // ظل وطبق
    mk('ellipse', { cx: 0, cy: 76, rx: 108, ry: 22, fill: '#0b1217', 'fill-opacity': 0.55 }, g);
    mk('path', {
      d: 'M -105 58 Q 0 92 105 58 L 95 72 Q 0 100 -95 72 Z',
      fill: '#233442', stroke: '#4c667a', 'stroke-width': 2,
    }, g);
    mk('ellipse', { cx: 0, cy: 58, rx: 105, ry: 18, fill: '#2c4152', stroke: '#5c7c94', 'stroke-width': 2 }, g);

    const drawCube = (cx, cy, sz, col) => {
      const cg = G(g, { x: cx, y: cy });
      mk('polygon', { points: `${-sz},0 0,${-sz * 0.55} ${sz},0 0,${sz * 0.55}`, fill: '#b8e8ff', stroke: '#e8f8ff', 'stroke-width': 1.8 }, cg);
      mk('polygon', { points: `${-sz},0 0,${sz * 0.55} 0,${sz * 1.45} ${-sz},${sz * 0.9}`, fill: col, stroke: '#e8f8ff', 'stroke-width': 1.6 }, cg);
      mk('polygon', { points: `${sz},0 0,${sz * 0.55} 0,${sz * 1.45} ${sz},${sz * 0.9}`, fill: '#2a7da8', stroke: '#e8f8ff', 'stroke-width': 1.6 }, cg);
      mk('line', { x1: -sz * 0.6, y1: sz * 0.35, x2: -sz * 0.25, y2: sz * 0.95, stroke: '#ffffff', 'stroke-width': 3, 'stroke-opacity': 0.4, 'stroke-linecap': 'round' }, cg);
    };
    drawCube(-42, 4, 34, '#59b5e0');
    drawCube(40, 8, 32, '#4ba5d1');
    drawCube(-2, -34, 36, '#71c6eb');
    return g;
  }

  // زجاجة ماء مائلة تصب داخل كوب
  function pouringLiquid(parent, x, y) {
    const g = G(parent, { x, y });
    // الكوب بالأسفل
    const cup = beaker(g, -22, 46, 110, 128, { liquidFrac: 0.45, liquidColor: C.liquid });
    // زجاجة مائلة
    const bg = G(g, { x: 64, y: -56, r: -48 });
    mk('rect', { x: -24, y: -48, width: 48, height: 84, rx: 14, fill: 'rgba(130, 205, 245, 0.25)', stroke: '#8fd1f0', 'stroke-width': 3 }, bg);
    mk('rect', { x: -12, y: -68, width: 24, height: 22, rx: 4, fill: 'rgba(130, 205, 245, 0.3)', stroke: '#8fd1f0', 'stroke-width': 2.5 }, bg);
    mk('rect', { x: -20, y: -12, width: 40, height: 42, rx: 8, fill: C.liquid, 'fill-opacity': 0.65 }, bg);
    // خيط الماء المنسكب
    const stream = mk('path', {
      d: 'M 20 -48 Q -6 -10 -12 58',
      fill: 'none', stroke: C.liquid, 'stroke-width': 11, 'stroke-linecap': 'round', 'stroke-opacity': 0.85,
    }, g);
    const ripple = mk('ellipse', {
      cx: -12, cy: 58, rx: 18, ry: 5,
      fill: 'none', stroke: '#d6f2ff', 'stroke-width': 2, 'stroke-opacity': 0.7,
    }, g);
    return {
      el: g,
      update(t) {
        const w = Math.sin(t * 9) * 2.5;
        stream.setAttribute('stroke-width', 9.5 + Math.sin(t * 11) * 1.5);
        ripple.setAttribute('rx', 12 + ((t * 28) % 24));
        ripple.setAttribute('stroke-opacity', Math.max(0.15, 0.8 - ((t * 28) % 24) / 28));
        cup.liqRect.setAttribute('y', cup.bottomY - (44 + Math.sin(t * 2) * 3));
        cup.liqRect.setAttribute('height', 44 + Math.sin(t * 2) * 3);
        cup.meniscus.setAttribute('cy', cup.bottomY - (44 + Math.sin(t * 2) * 3) + 3);
        void w;
      },
    };
  }

  // بالون منفوخ يفرغ الهواء
  function balloon(parent, x, y, color = C.gas) {
    const g = G(parent, { x, y });
    const body = G(g, { x: 16, y: -22, r: -16 });
    mk('ellipse', { cx: 0, cy: 0, rx: 56, ry: 68, fill: color, 'fill-opacity': 0.38, stroke: color, 'stroke-width': 3.5 }, body);
    mk('ellipse', { cx: -18, cy: -22, rx: 12, ry: 22, fill: '#ffffff', 'fill-opacity': 0.25, transform: 'rotate(20 -18 -22)' }, body);
    mk('polygon', { points: '-8,66 8,66 13,78 -13,78', fill: color, 'fill-opacity': 0.65 }, body);

    // تيارات الهواء الخارجة من عنق البالون
    const wisps = [];
    for (let i = 0; i < 4; i++) {
      wisps.push(mk('path', {
        d: `M 0 0 q -20 ${-8 + i * 6} -48 ${-12 + i * 10}`,
        fill: 'none', stroke: '#a8f2ce', 'stroke-width': 3.5, 'stroke-linecap': 'round', 'stroke-opacity': 0.75,
      }, g));
    }
    return {
      el: g,
      update(t) {
        const s = 0.94 + Math.sin(t * 4.5) * 0.05;
        body.setAttribute('transform', `translate(16,-22) rotate(${-16 + Math.sin(t * 7) * 2}) scale(${s})`);
        wisps.forEach((w, i) => {
          const shift = ((t * 70 + i * 28) % 90);
          const ox = 28 - shift;
          const oy = 48 + shift * 0.38;
          w.setAttribute('transform', `translate(${ox}, ${oy})`);
          w.setAttribute('stroke-opacity', Math.max(0, 0.85 - shift / 95));
        });
      },
    };
  }

  // محقن مخبري مغلق بسدادة ومكبس متحرك (رمل / ماء / هواء)
  function syringe(parent, x, y, opts = {}) {
    const type = opts.fillType || 'air';
    const color = opts.color || (type === 'sand' ? C.sand : type === 'water' ? C.liquid : C.gas);
    const label = opts.label || '';
    const g = G(parent, { x, y });

    const bw = 96;
    const bh = 250;
    const topY = -bh / 2;
    const botY = bh / 2;
    const maxFillH = 176;

    // إطار المحقن الزجاجي
    const fillBg = mk('rect', {
      x: -bw / 2 + 5, y: botY - maxFillH, width: bw - 10, height: maxFillH, rx: 4,
      fill: color, 'fill-opacity': type === 'air' ? 0.2 : type === 'water' ? 0.58 : 0.72,
    }, g);

    // محتوى خاص بكل مادة
    const dots = [];
    const fillGroup = G(g, {});
    if (type === 'sand') {
      const r = rng(101);
      for (let i = 0; i < 65; i++) {
        mk('circle', {
          cx: -bw / 2 + 12 + r() * (bw - 24),
          cy: botY - 10 - r() * (maxFillH - 22),
          r: 2.8 + r() * 2.5,
          fill: r() > 0.4 ? '#cfa15a' : '#f2d08f',
        }, fillGroup);
      }
    } else if (type === 'water') {
      mk('path', {
        d: `M ${-bw / 2 + 5} ${botY - maxFillH + 6} Q 0 ${botY - maxFillH - 2} ${bw / 2 - 5} ${botY - maxFillH + 6}`,
        fill: 'none', stroke: '#d8f4ff', 'stroke-width': 2.5,
      }, fillGroup);
    } else {
      const r = rng(202);
      for (let i = 0; i < 16; i++) {
        const d = mk('circle', {
          cx: 0, cy: 0, r: 4.5, fill: C.gas, 'fill-opacity': 0.85,
        }, fillGroup);
        dots.push({ el: d, bx: -30 + r() * 60, by: r(), ph: r() * Math.PI * 2, sp: 1.8 + r() * 2.2 });
      }
    }

    // الأنبوب الزجاجي
    mk('rect', {
      x: -bw / 2, y: topY, width: bw, height: bh, rx: 10,
      fill: 'rgba(180,224,248,0.08)', stroke: C.glassStroke, 'stroke-width': 4,
    }, g);
    // شفتي المحقن العلوية
    mk('rect', { x: -bw / 2 - 22, y: topY - 4, width: bw + 44, height: 10, rx: 5, fill: '#99bfd4' }, g);
    // تدريجات الحجم
    for (let i = 1; i <= 5; i++) {
      const ty = botY - i * (maxFillH / 5);
      mk('line', { x1: bw / 2 - 20, y1: ty, x2: bw / 2 - 4, y2: ty, stroke: '#dceff8', 'stroke-width': 2, 'stroke-opacity': 0.7 }, g);
    }

    // الفوهة السفلية والسدادة المطاطية
    mk('rect', { x: -16, y: botY, width: 32, height: 22, rx: 3, fill: C.glassStroke, 'fill-opacity': 0.5 }, g);
    mk('rect', { x: -26, y: botY + 18, width: 52, height: 24, rx: 6, fill: '#ff6b6b', stroke: '#ffb3b3', 'stroke-width': 2 }, g);

    // المكبس المتحرك (ذراع + مقبض + رأس مطاطي)
    const plunger = G(g, {});
    const py0 = botY - maxFillH;
    mk('rect', { x: -bw / 2 + 5, y: py0 - 18, width: bw - 10, height: 18, rx: 4, fill: '#354959', stroke: '#8ea8ba', 'stroke-width': 2 }, plunger);
    mk('rect', { x: -9, y: py0 - 122, width: 18, height: 106, rx: 3, fill: '#b8cedb' }, plunger);
    mk('rect', { x: -46, y: py0 - 134, width: 92, height: 16, rx: 7, fill: '#e0ecf2', stroke: '#8ea8ba', 'stroke-width': 1.5 }, plunger);

    // العنوان أسفل المحقن
    if (label) {
      T(g, label, { x: 0, y: botY + 86, size: 30, fill: color, weight: 700, anchor: 'middle' });
    }

    // مؤشر النسبة/الحجم
    const meterBg = mk('rect', { x: -44, y: botY + 106, width: 88, height: 32, rx: 10, fill: '#101a21', stroke: color, 'stroke-width': 1.8 }, g);
    const meterTx = T(g, '100%', { x: 0, y: botY + 129, size: 20, fill: C.chalk, weight: 700, anchor: 'middle' });
    void meterBg;

    function setPress(frac, t = 0) {
      const f = Math.max(0, Math.min(0.62, frac));
      const newH = maxFillH * (1 - f);
      const dy = maxFillH - newH;
      plunger.setAttribute('transform', `translate(0, ${dy.toFixed(1)})`);
      fillBg.setAttribute('y', (botY - newH).toFixed(1));
      fillBg.setAttribute('height', newH.toFixed(1));
      fillBg.setAttribute('fill-opacity', (type === 'air' ? 0.2 + f * 0.45 : type === 'water' ? 0.58 : 0.72).toFixed(2));
      meterTx.textContent = `${Math.round((1 - f) * 100)}%`;
      if (type === 'air') {
        const yTop = botY - newH + 12;
        const span = Math.max(20, newH - 24);
        dots.forEach(d => {
          const px = d.bx + Math.sin(t * d.sp + d.ph) * 8;
          const py = yTop + ((d.by + t * 0.15 * d.sp) % 1) * span;
          d.el.setAttribute('cx', px.toFixed(1));
          d.el.setAttribute('cy', py.toFixed(1));
        });
      }
    }
    setPress(0, 0);

    return { el: g, setPress, topY, botY };
  }

  // زجاجة بلاستيكية مغلقة قابلة للانضغاط (لسؤال الاختبار السريع الأول)
  function plasticBottle(parent, x, y) {
    const g = G(parent, { x, y });
    const body = mk('path', { fill: 'rgba(105, 195, 240, 0.22)', stroke: '#7ec8eb', 'stroke-width': 4, 'stroke-linejoin': 'round' }, g);
    // الغطاء المغلق
    mk('rect', { x: -24, y: -168, width: 48, height: 24, rx: 6, fill: '#f2a65a', stroke: '#ffd1a1', 'stroke-width': 2 }, g);
    // جزيئات الهواء داخل الزجاجة
    const r = rng(303);
    const pts = Array.from({ length: 18 }, () => {
      const el = mk('circle', { r: 5, fill: C.gas, 'fill-opacity': 0.85 }, g);
      return { el, u: r() * 2 - 1, v: r(), ph: r() * Math.PI * 2 };
    });

    function update(sq, t = 0) {
      const indent = sq * 34;
      const d = `M -22 -144 L 22 -144 L 22 -118 Q 56 -96 58 -60 Q ${58 - indent} 0 58 62 Q 58 108 32 118 L -32 118 Q -58 108 -58 62 Q ${-58 + indent} 0 -58 -60 Q -56 -96 -22 -118 Z`;
      body.setAttribute('d', d);
      const halfW = 46 - indent * 0.72;
      pts.forEach(p => {
        const px = p.u * halfW + Math.sin(t * 2.5 + p.ph) * 4;
        const py = -86 + p.v * 184 + Math.cos(t * 2.1 + p.ph) * 5;
        p.el.setAttribute('cx', px.toFixed(1));
        p.el.setAttribute('cy', py.toFixed(1));
      });
    }
    update(0, 0);
    return { el: g, update };
  }

  // إطار مجهري للجسيمات في الحالات الثلاث (حتمي بالكامل كدالة في الزمن t)
  function particleBox(parent, x, y, w = 360, h = 290, mode = 'solid', color = C.solid, opts = {}) {
    const g = G(parent, { x, y });
    const border = mk('rect', {
      x: -w / 2, y: -h / 2, width: w, height: h, rx: 22,
      fill: '#101a22', stroke: color, 'stroke-width': 3.5,
    }, g);

    const nodes = [];
    const r = rng(mode === 'solid' ? 11 : mode === 'liquid' ? 22 : 33);

    if (mode === 'solid') {
      // شبكة بلورية متراصة 4×4
      const cols = 4, rows = 4;
      const dx = 46, dy = 46;
      const sx = -((cols - 1) * dx) / 2;
      const sy = -((rows - 1) * dy) / 2;
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const bx = sx + i * dx;
          const by = sy + j * dy;
          const el = mk('circle', { cx: bx, cy: by, r: 17, fill: color, stroke: '#ffe7c7', 'stroke-width': 2 }, g);
          nodes.push({ el, bx, by, px: r() * 6.28, py: r() * 6.28, fx: 9 + r() * 4, fy: 9 + r() * 4 });
        }
      }
    } else if (mode === 'liquid') {
      // جسيمات قريبة من بعضها تنزلق بحرية في النصف السفلي
      const cols = 6, rows = 3;
      const dx = 44, dy = 40;
      const sx = -((cols - 1) * dx) / 2;
      const sy = h / 2 - 122;
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const bx = sx + i * dx + (j % 2 ? 12 : -8);
          const by = sy + j * dy;
          const el = mk('circle', { cx: bx, cy: by, r: 15, fill: color, stroke: '#d8f4ff', 'stroke-width': 1.8 }, g);
          nodes.push({ el, bx, by, ph: r() * 6.28, sp: 1.4 + r() * 1.1 });
        }
      }
    } else {
      // جسيمات غازية متباعدة سريعة الحركة في خطوط مستقيمة مرتدة
      const pad = 20;
      const limX = w / 2 - pad, limY = h / 2 - pad;
      for (let i = 0; i < 11; i++) {
        const el = mk('circle', { cx: 0, cy: 0, r: 11, fill: color, stroke: '#d6ffea', 'stroke-width': 1.5 }, g);
        const vx = (r() > 0.5 ? 1 : -1) * (105 + r() * 85);
        const vy = (r() > 0.5 ? 1 : -1) * (95 + r() * 80);
        nodes.push({ el, x0: (r() * 2 - 1) * limX, y0: (r() * 2 - 1) * limY, vx, vy, limX, limY });
      }
    }

    function triangleWave(val, lim) {
      const span = lim * 2;
      const p = ((val + lim) % (span * 2) + span * 2) % (span * 2);
      return p <= span ? p - lim : span - (p - span) - lim;
    }

    function update(t) {
      if (mode === 'solid') {
        nodes.forEach(n => {
          n.el.setAttribute('cx', (n.bx + Math.sin(t * n.fx + n.px) * 2.6).toFixed(1));
          n.el.setAttribute('cy', (n.by + Math.cos(t * n.fy + n.py) * 2.6).toFixed(1));
        });
      } else if (mode === 'liquid') {
        nodes.forEach(n => {
          const ox = Math.sin(t * n.sp + n.ph) * 22;
          const oy = Math.cos(t * n.sp * 0.85 + n.ph * 1.4) * 14;
          n.el.setAttribute('cx', Math.max(-w / 2 + 24, Math.min(w / 2 - 24, n.bx + ox)).toFixed(1));
          n.el.setAttribute('cy', Math.max(-h / 2 + 70, Math.min(h / 2 - 22, n.by + oy)).toFixed(1));
        });
      } else {
        nodes.forEach(n => {
          n.el.setAttribute('cx', triangleWave(n.x0 + n.vx * t, n.limX).toFixed(1));
          n.el.setAttribute('cy', triangleWave(n.y0 + n.vy * t, n.limY).toFixed(1));
        });
      }
    }
    update(0);

    if (opts.title) {
      badge(g, opts.title, 0, -h / 2 - 52, color, { w: 230, sub: opts.sub });
    }
    return { el: g, border, update };
  }

  // محاكاة الحركة البراونية (حبيبة كبيرة تتصادم مع جزيئات مائع صغيرة وترسم مساراً متعرجاً)
  function brownianBox(parent, x, y, w = 820, h = 440) {
    const g = G(parent, { x, y });
    mk('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 24, fill: '#0f1921', stroke: C.liquid, 'stroke-width': 3.5 }, g);

    // جزيئات المائع الصغيرة السريعة
    const r = rng(404);
    const smalls = Array.from({ length: 34 }, () => {
      const el = mk('circle', { r: 4.8, fill: C.liquid, 'fill-opacity': 0.55 }, g);
      return {
        el,
        x0: (r() * 2 - 1) * (w / 2 - 20),
        y0: (r() * 2 - 1) * (h / 2 - 20),
        vx: (r() > 0.5 ? 1 : -1) * (110 + r() * 110),
        vy: (r() > 0.5 ? 1 : -1) * (95 + r() * 105),
      };
    });

    // المسار المتعرج للحبيبة الكبيرة
    const trailPts = [
      [-140, 60], [-60, -25], [15, 45], [85, -70], [160, -10], [115, 95],
      [25, 65], [-55, 115], [-165, 20], [-105, -90], [-15, -110], [70, -20], [150, 75],
    ];
    const trail = mk('polyline', {
      fill: 'none', stroke: C.solid, 'stroke-width': 3.5, 'stroke-dasharray': '10 8', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-opacity': 0.85,
    }, g);
    const dust = mk('circle', { r: 22, fill: C.solid, stroke: '#fff0cf', 'stroke-width': 3.5 }, g);
    const dustGlow = mk('circle', { r: 30, fill: 'none', stroke: C.solid, 'stroke-width': 2, 'stroke-opacity': 0.45 }, g);

    function tri(val, lim) {
      const span = lim * 2;
      const p = ((val + lim) % (span * 2) + span * 2) % (span * 2);
      return p <= span ? p - lim : span - (p - span) - lim;
    }

    function update(t, showTrail = 1) {
      smalls.forEach(s => {
        s.el.setAttribute('cx', tri(s.x0 + s.vx * t, w / 2 - 18).toFixed(1));
        s.el.setAttribute('cy', tri(s.y0 + s.vy * t, h / 2 - 18).toFixed(1));
      });
      const segDur = 1.65;
      const raw = (t / segDur) % (trailPts.length - 1);
      const idx = Math.floor(raw);
      const frac = raw - idx;
      const p0 = trailPts[idx], p1 = trailPts[idx + 1];
      const dx = p0[0] + (p1[0] - p0[0]) * frac;
      const dy = p0[1] + (p1[1] - p0[1]) * frac;
      dust.setAttribute('cx', dx.toFixed(1));
      dust.setAttribute('cy', dy.toFixed(1));
      dustGlow.setAttribute('cx', dx.toFixed(1));
      dustGlow.setAttribute('cy', dy.toFixed(1));
      dustGlow.setAttribute('r', (28 + Math.sin(t * 8) * 4).toFixed(1));

      if (showTrail > 0) {
        const passed = trailPts.slice(0, idx + 1).map(p => p.join(',')).join(' ') + ` ${dx.toFixed(1)},${dy.toFixed(1)}`;
        trail.setAttribute('points', passed);
        trail.setAttribute('stroke-opacity', String(0.85 * showTrail));
      } else {
        trail.setAttribute('points', '');
      }
    }
    update(0, 0);
    return { el: g, update };
  }

  // حجرة تأين البلازما (تحول ذرات الغاز إلى أيونات موجبة + وإلكترونات حرة e-)
  function plasmaChamber(parent, x, y, w = 680, h = 290) {
    const g = G(parent, { x, y });
    mk('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 24, fill: '#151026', stroke: C.plasma, 'stroke-width': 3.5 }, g);
    // موجات مجال كهربائي خلفية
    const fieldLine = mk('path', {
      d: `M ${-w / 2 + 24} 0 Q ${-w / 4} -40 0 0 T ${w / 2 - 24} 0`,
      fill: 'none', stroke: C.plasma, 'stroke-width': 2.5, 'stroke-opacity': 0.25,
    }, g);

    const r = rng(505);
    const items = Array.from({ length: 10 }, () => {
      const bx = (r() * 2 - 1) * (w / 2 - 75);
      const by = (r() * 2 - 1) * (h / 2 - 55);
      const ig = G(g, { x: bx, y: by });
      mk('circle', { r: 17, fill: C.solid, stroke: '#ffe7c7', 'stroke-width': 2 }, ig);
      const sign = T(ig, '+', { x: 0, y: 8, size: 26, fill: '#141e26', weight: 800, anchor: 'middle' });
      const eg = G(g, { x: bx + 20, y: by - 12 });
      mk('circle', { r: 8, fill: C.liquid, stroke: '#e8faff', 'stroke-width': 1.5 }, eg);
      return {
        bx, by, ig, eg, sign,
        vx: (r() > 0.5 ? 1 : -1) * (45 + r() * 40),
        vy: (r() > 0.5 ? 1 : -1) * (35 + r() * 35),
        evx: (r() > 0.5 ? 1 : -1) * (150 + r() * 90),
        evy: (r() > 0.5 ? 1 : -1) * (120 + r() * 80),
        ph: r() * 6.28,
      };
    });

    function tri(val, lim) {
      const span = lim * 2;
      const p = ((val + lim) % (span * 2) + span * 2) % (span * 2);
      return p <= span ? p - lim : span - (p - span) - lim;
    }

    function update(t, ionize = 0) {
      const f = Math.max(0, Math.min(1, ionize));
      fieldLine.setAttribute('stroke-opacity', (0.12 + f * 0.45 + Math.sin(t * 9) * 0.08 * f).toFixed(2));
      items.forEach(it => {
        const ix = tri(it.bx + it.vx * t * (0.4 + f * 0.8), w / 2 - 40);
        const iy = tri(it.by + it.vy * t * (0.4 + f * 0.8), h / 2 - 36);
        it.ig.setAttribute('transform', `translate(${ix.toFixed(1)}, ${iy.toFixed(1)})`);
        it.sign.setAttribute('fill-opacity', f.toFixed(2));

        // الإلكترون يدور حول الذرة قبل التأيّن ثم يتحرر بسرعة بعده
        const ox = ix + Math.cos(t * 4 + it.ph) * 26;
        const oy = iy + Math.sin(t * 4 + it.ph) * 26;
        const fx = tri(it.bx + it.evx * t, w / 2 - 22);
        const fy = tri(it.by + it.evy * t, h / 2 - 22);
        const ex = ox * (1 - f) + fx * f;
        const ey = oy * (1 - f) + fy * f;
        it.eg.setAttribute('transform', `translate(${ex.toFixed(1)}, ${ey.toFixed(1)})`);
      });
    }
    update(0, 0);
    return { el: g, update };
  }

  // البلاستيدة الخضراء (الوحدة 3 - الدرس الأول)
  function chloroplast(parent, x, y, w = 520, h = 290) {
    const g = G(parent, { x, y });
    const rx = w / 2, ry = h / 2;
    // الغشاء الخارجي والداخلي (غشاء مزدوج)
    mk('ellipse', { cx: 0, cy: 0, rx, ry, fill: '#173828', stroke: '#52d197', 'stroke-width': 6 }, g);
    mk('ellipse', { cx: 0, cy: 0, rx: rx - 13, ry: ry - 13, fill: '#1e4a34', stroke: '#8ef0c0', 'stroke-width': 2.5, 'stroke-dasharray': 'none' }, g);

    // أغشية رقيقة تصل بين الجرانا (Lamellae)
    mk('path', {
      d: `M -125 -22 L 0 -18 L 125 -24 M -125 26 L 0 32 L 125 22 M -125 4 L 0 6`,
      fill: 'none', stroke: '#79d9a4', 'stroke-width': 4, 'stroke-opacity': 0.75,
    }, g);

    // 3 مجموعات من الجرانا (أقراص ثايلاكويد متراصة)
    const stacks = [-125, 0, 125];
    const discs = [];
    stacks.forEach((sx, si) => {
      const count = si === 1 ? 6 : 5;
      for (let i = 0; i < count; i++) {
        const dy = 48 - i * 19;
        const el = mk('rect', {
          x: sx - 42, y: dy - 8, width: 84, height: 15, rx: 7,
          fill: '#2fa866', stroke: '#a8f7cc', 'stroke-width': 1.5,
        }, g);
        discs.push(el);
      }
    });

    // فوتونات ضوئية قادمة وفقاعات أكسجين متصاعدة
    const photons = Array.from({ length: 4 }, (_, i) => {
      const el = mk('circle', { r: 6.5, fill: i % 2 === 0 ? '#ff6b6b' : '#4db6e5', 'fill-opacity': 0 }, g);
      return { el, sx: -160 + i * 95, ph: i * 1.1 };
    });
    const bubbles = Array.from({ length: 5 }, (_, i) => {
      const el = mk('circle', { r: 5.5, fill: '#b8f2ff', stroke: '#ffffff', 'stroke-width': 1, 'fill-opacity': 0 }, g);
      return { el, bx: -120 + i * 62, ph: i * 0.9 };
    });

    function update(t, active = 0) {
      const a = Math.max(0, Math.min(1, active));
      photons.forEach(p => {
        const f = ((t * 0.7 + p.ph) % 1);
        p.el.setAttribute('cx', (p.sx - 24 + f * 30).toFixed(1));
        p.el.setAttribute('cy', (-ry - 48 + f * 125).toFixed(1));
        p.el.setAttribute('fill-opacity', (a * (1 - f * 0.65)).toFixed(2));
      });
      bubbles.forEach(b => {
        const f = ((t * 0.45 + b.ph) % 1);
        b.el.setAttribute('cx', (b.bx + Math.sin(t * 3 + b.ph) * 8).toFixed(1));
        b.el.setAttribute('cy', (30 - f * (ry + 35)).toFixed(1));
        b.el.setAttribute('fill-opacity', (a * 0.85 * (1 - f * 0.5)).toFixed(2));
      });
      discs.forEach((d, idx) => {
        const pulse = a * (0.1 + 0.08 * Math.sin(t * 4 + idx * 0.5));
        d.setAttribute('fill', pulse > 0.14 ? '#42cc7d' : '#2fa866');
      });
    }
    update(0, 0);
    return { el: g, update };
  }

  // الميتوكوندريا (الوحدة 3 - الدرس الثاني)
  function mitochondria(parent, x, y, w = 520, h = 250) {
    const g = G(parent, { x, y });
    const rx = w / 2, ry = h / 2;
    // الغشاء الخارجي المستوي
    mk('rect', { x: -rx, y: -ry, width: w, height: h, rx: ry, fill: '#3d1e1e', stroke: '#ff7b6b', 'stroke-width': 6 }, g);
    // الحشوة الداخلية (الماتركس)
    mk('rect', { x: -rx + 18, y: -ry + 18, width: w - 36, height: h - 36, rx: ry - 18, fill: '#572a24' }, g);
    // الغشاء الداخلي المتعرج (الأعراف / Cristae)
    const cristae = mk('path', {
      d: `M -195 0
          C -195 -75, -145 -75, -145 -22
          L -145 36 C -145 64, -108 64, -108 36 L -108 -34
          C -108 -68, -68 -68, -68 -34 L -68 38
          C -68 70, -24 70, -24 38 L -24 -36
          C -24 -70, 22 -70, 22 -36 L 22 40
          C 22 70, 68 70, 68 40 L 68 -34
          C 68 -68, 110 -68, 110 -34 L 110 38
          C 110 66, 150 66, 150 38 L 150 -24
          C 150 -74, 198 -74, 198 0
          C 198 76, 145 86, 0 86
          C -145 86, -195 76, -195 0 Z`,
      fill: '#7a3b2c', 'fill-opacity': 0.55, stroke: '#f2a65a', 'stroke-width': 4.5, 'stroke-linejoin': 'round',
    }, g);

    // شرارات طاقة متوهجة داخل الميتوكوندريا
    const sparks = Array.from({ length: 8 }, (_, i) => {
      const el = mk('circle', { r: 6.5, fill: '#ffe066', 'fill-opacity': 0 }, g);
      return { el, bx: -145 + i * 42, by: (i % 2 ? -22 : 24), ph: i * 0.8 };
    });

    function update(t, active = 0) {
      const a = Math.max(0, Math.min(1, active));
      sparks.forEach(s => {
        const p = 0.5 + 0.5 * Math.sin(t * 4.5 + s.ph);
        s.el.setAttribute('cx', (s.bx + Math.sin(t * 2 + s.ph) * 8).toFixed(1));
        s.el.setAttribute('cy', (s.by + Math.cos(t * 2.5 + s.ph) * 10).toFixed(1));
        s.el.setAttribute('r', (4.5 + p * 4).toFixed(1));
        s.el.setAttribute('fill-opacity', (a * (0.4 + p * 0.6)).toFixed(2));
      });
      cristae.setAttribute('stroke', a > 0.5 ? '#ffc870' : '#f2a65a');
    }
    update(0, 0);
    return { el: g, update };
  }

  // مقطع الصفائح التكتونية المتحركة (الوحدة 4 - الدرس الأول)
  function tectonicScene(parent, x, y, w = 440, h = 250, mode = 'divergent') {
    const g = G(parent, { x, y });
    mk('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 20, fill: '#121b22', stroke: C.edge, 'stroke-width': 2.5 }, g);
    // طبقة الوشاح/الصهارة (الأسينوسفير)
    mk('rect', { x: -w / 2 + 8, y: 12, width: w - 16, height: h / 2 - 20, rx: 12, fill: '#5c221b' }, g);
    mk('rect', { x: -w / 2 + 8, y: 40, width: w - 16, height: h / 2 - 48, rx: 12, fill: '#8c2d1d', 'fill-opacity': 0.7 }, g);

    const pL = G(g, {});
    const pR = G(g, {});
    const extra = G(g, {});

    if (mode === 'divergent') {
      // صفيحتان تبتعدان وتتصاعد صهارة من المنتصف (البحر الأحمر)
      mk('rect', { x: -188, y: -26, width: 170, height: 42, rx: 6, fill: '#6c7d6e', stroke: '#a8b8a9', 'stroke-width': 2 }, pL);
      mk('rect', { x: 18, y: -26, width: 170, height: 42, rx: 6, fill: '#6c7d6e', stroke: '#a8b8a9', 'stroke-width': 2 }, pR);
      const sea = mk('rect', { x: -18, y: -14, width: 36, height: 30, rx: 4, fill: C.liquid, 'fill-opacity': 0.75 }, extra);
      const magma = mk('polygon', { points: '-12,110 12,110 22,12 -22,12', fill: '#ff6b4a', 'fill-opacity': 0.85 }, extra);
      mk('path', { d: 'M -85 95 C -85 52, -40 48, -28 32 M 85 95 C 85 52, 40 48, 28 32', fill: 'none', stroke: '#ffb36b', 'stroke-width': 3.5, 'stroke-dasharray': '7 6' }, g);
      sciArrow(g, -110, -58, -172, -58, C.gas, '', { width: 5, head: 14 });
      sciArrow(g, 110, -58, 172, -58, C.gas, '', { width: 5, head: 14 });
      return {
        el: g,
        update(t) {
          const d = 14 * (0.5 + 0.5 * Math.sin(t * 1.4));
          pL.setAttribute('transform', `translate(${(-d).toFixed(1)}, 0)`);
          pR.setAttribute('transform', `translate(${d.toFixed(1)}, 0)`);
          sea.setAttribute('x', (-18 - d).toFixed(1));
          sea.setAttribute('width', (36 + d * 2).toFixed(1));
          magma.setAttribute('fill-opacity', (0.72 + Math.sin(t * 4) * 0.14).toFixed(2));
        },
      };
    }

    if (mode === 'convergent') {
      // صفيحة محيطية تغوص أسفل قارية + بركان وسلسلة جبال
      mk('path', { d: 'M -195 -16 L -12 -16 L 62 78 L 42 92 L -28 16 L -195 16 Z', fill: '#355c78', stroke: '#7ec8eb', 'stroke-width': 2 }, pL);
      mk('rect', { x: -195, y: -32, width: 175, height: 16, rx: 3, fill: C.liquid, 'fill-opacity': 0.55 }, pL);
      mk('path', { d: 'M -24 -28 L 28 -28 L 58 -76 L 94 -28 L 195 -28 L 195 16 L -24 16 Z', fill: '#7f6e5b', stroke: '#cbb79f', 'stroke-width': 2 }, pR);
      const plume = mk('path', { d: 'M 58 -78 Q 42 -104 72 -112 Q 96 -108 82 -82 Z', fill: '#ff7b54', 'fill-opacity': 0.7 }, extra);
      sciArrow(g, -168, -62, -98, -62, C.energy, '', { width: 5, head: 14 });
      sciArrow(g, 168, -62, 112, -62, C.energy, '', { width: 5, head: 14 });
      return {
        el: g,
        update(t) {
          const d = 10 * (0.5 + 0.5 * Math.sin(t * 1.4));
          pL.setAttribute('transform', `translate(${d.toFixed(1)}, ${(d * 0.35).toFixed(1)})`);
          plume.setAttribute('fill-opacity', (0.45 + 0.4 * (0.5 + 0.5 * Math.sin(t * 3.5))).toFixed(2));
        },
      };
    }

    // transform / تطاحنية (إنزلاقية)
    mk('polygon', { points: '-175,-62 -6,-62 -6,34 -175,34', fill: '#6c7d6e', stroke: '#a8b8a9', 'stroke-width': 2 }, pL);
    mk('polygon', { points: '6,-62 175,-62 175,34 6,34', fill: '#7f6e5b', stroke: '#cbb79f', 'stroke-width': 2 }, pR);
    mk('line', { x1: 0, y1: -88, x2: 0, y2: 72, stroke: '#ff6b6b', 'stroke-width': 4, 'stroke-dasharray': '9 7' }, extra);
    sciArrow(g, -92, -8, -92, -52, C.solid, '', { width: 5, head: 14 });
    sciArrow(g, 92, -40, 92, 6, C.solid, '', { width: 5, head: 14 });
    return {
      el: g,
      update(t) {
        const d = 18 * Math.sin(t * 1.3);
        pL.setAttribute('transform', `translate(0, ${(-d).toFixed(1)})`);
        pR.setAttribute('transform', `translate(0, ${d.toFixed(1)})`);
      },
    };
  }

  // رسوم البلورات والفوهات المائية الحارة (الوحدة 4 - الدرس الثاني)
  function crystalLattice(parent, x, y, mode = 'halite', tint = '#c77dff') {
    const g = G(parent, { x, y });
    if (mode === 'halite') {
      // شبكة مكعبة متناوبة من أيونات Na+ و Cl-
      const coords = [];
      for (let ix = -1; ix <= 1; ix++) for (let iy = -1; iy <= 1; iy++) coords.push([ix * 42, iy * 42, (ix + iy) % 2 === 0]);
      mk('line', { x1: -42, y1: -42, x2: 42, y2: -42, stroke: '#557085', 'stroke-width': 2 }, g);
      mk('line', { x1: -42, y1: 0, x2: 42, y2: 0, stroke: '#557085', 'stroke-width': 2 }, g);
      mk('line', { x1: -42, y1: 42, x2: 42, y2: 42, stroke: '#557085', 'stroke-width': 2 }, g);
      mk('line', { x1: -42, y1: -42, x2: -42, y2: 42, stroke: '#557085', 'stroke-width': 2 }, g);
      mk('line', { x1: 0, y1: -42, x2: 0, y2: 42, stroke: '#557085', 'stroke-width': 2 }, g);
      mk('line', { x1: 42, y1: -42, x2: 42, y2: 42, stroke: '#557085', 'stroke-width': 2 }, g);
      coords.forEach(([cx, cy, pos]) => {
        mk('circle', { cx, cy, r: pos ? 13 : 16, fill: pos ? C.solid : C.gas, stroke: '#fff', 'stroke-width': 1.5 }, g);
        T(g, pos ? '+' : '−', { x: cx, y: cy + 6, size: 18, fill: '#141e26', weight: 800, anchor: 'middle' });
      });
      return { el: g, update() {} };
    }

    if (mode === 'quartz') {
      mk('polygon', { points: '0,-68 32,-32 32,48 0,66 -32,48 -32,-32', fill: tint, 'fill-opacity': 0.48, stroke: '#f0e8ff', 'stroke-width': 2.5 }, g);
      mk('polygon', { points: '0,-68 32,-32 0,-14 -32,-32', fill: '#ffffff', 'fill-opacity': 0.25 }, g);
      mk('line', { x1: 0, y1: -14, x2: 0, y2: 66, stroke: '#ffffff', 'stroke-width': 2, 'stroke-opacity': 0.4 }, g);
      return { el: g, update() {} };
    }

    // hydrothermal vent / فوهة مائية حارة
    mk('rect', { x: -180, y: -115, width: 360, height: 230, rx: 18, fill: '#0b2538', stroke: C.liquid, 'stroke-width': 2.5 }, g);
    mk('rect', { x: -172, y: 68, width: 344, height: 40, rx: 8, fill: '#2a3338' }, g);
    mk('polygon', { points: '-48,70 -20,8 20,8 48,70', fill: '#4f3a32', stroke: '#8c6b5a', 'stroke-width': 2 }, g);
    const specks = Array.from({ length: 14 }, (_, i) => {
      const el = mk('polygon', { points: '0,-7 6,0 0,7 -6,0', fill: i % 2 ? '#ffe066' : '#a8e6ff', 'fill-opacity': 0.85 }, g);
      return { el, bx: -20 + (i % 5) * 10, ph: i * 0.22 };
    });
    T(g, '400°C', { x: 0, y: 52, size: 20, fill: '#ff8a65', weight: 700, anchor: 'middle' });
    T(g, '2°C', { x: -120, y: -74, size: 22, fill: '#8fd8ff', weight: 700, anchor: 'middle' });
    return {
      el: g,
      update(t) {
        specks.forEach(s => {
          const f = (t * 0.45 + s.ph) % 1;
          s.el.setAttribute('transform', `translate(${(s.bx + Math.sin(t * 3 + s.ph * 6) * 26 * f).toFixed(1)}, ${(4 - f * 96).toFixed(1)}) scale(${(0.7 + f * 0.5).toFixed(2)})`);
          s.el.setAttribute('fill-opacity', (1 - f * 0.7).toFixed(2));
        });
      },
    };
  }

  // رسم بياني خطي نظيف للمنحنيات العلمية (الحرارة / CO₂ / الاستضاءة / إنتاج النفط)
  function graphBox(parent, x, y, w = 360, h = 230, opts = {}) {
    const g = G(parent, { x, y });
    const col = opts.color || C.gas;
    mk('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 18, fill: '#121d26', stroke: C.edge, 'stroke-width': 2.5 }, g);
    const ox = -w / 2 + 44, oy = h / 2 - 44, gw = w - 74, gh = h - 88;
    mk('line', { x1: ox, y1: oy, x2: ox + gw, y2: oy, stroke: C.dim, 'stroke-width': 2.5 }, g);
    mk('line', { x1: ox, y1: oy, x2: ox, y2: oy - gh, stroke: C.dim, 'stroke-width': 2.5 }, g);
    if (opts.title) T(g, opts.title, { x: 0, y: -h / 2 + 28, size: 22, fill: C.chalk, weight: 700, anchor: 'middle' });
    if (opts.xLabel) T(g, opts.xLabel, { x: ox + gw / 2, y: h / 2 - 14, size: 17, fill: C.dim, anchor: 'middle' });
    const pts = (opts.points || [[0, 0], [0.5, 1], [1, 0.2]]).map(([u, v]) => [ox + u * gw, oy - v * (gh - 12)]);
    const dStr = 'M ' + pts.map(p => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L ');
    const curve = mk('path', { d: dStr, fill: 'none', stroke: col, 'stroke-width': 4.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
    const len = curve.getTotalLength ? curve.getTotalLength() : 320;
    curve.setAttribute('stroke-dasharray', String(len));
    curve.setAttribute('stroke-dashoffset', String(len));
    function update(frac = 1) {
      const f = Math.max(0, Math.min(1, frac));
      curve.setAttribute('stroke-dashoffset', (len * (1 - f)).toFixed(1));
    }
    update(opts.initFrac ?? 1);
    return { el: g, update };
  }

  // أنبوبة اختبار مخبرية (الوحدة 2 - الكواشف والرواسب والغازات)
  function testTube(parent, x, y, opts = {}) {
    const w = opts.w || 66, h = opts.h || 190;
    const g = G(parent, { x, y, o: opts.o ?? 1 });
    const frac = opts.liquidFrac ?? 0.56;
    const lh = (h - 24) * frac;
    const ly = h / 2 - 6 - lh;
    const liq = mk('path', {
      d: `M ${-w / 2 + 5} ${ly} L ${w / 2 - 5} ${ly} L ${w / 2 - 5} ${h / 2 - w / 2} A ${w / 2 - 5} ${w / 2 - 5} 0 0 1 ${-w / 2 + 5} ${h / 2 - w / 2} Z`,
      fill: opts.liquidColor || C.liquid, 'fill-opacity': opts.liquidOpacity ?? 0.65,
    }, g);
    const precip = mk('path', {
      d: `M ${-w / 2 + 6} ${h / 2 - 28} L ${w / 2 - 6} ${h / 2 - 28} L ${w / 2 - 6} ${h / 2 - w / 2} A ${w / 2 - 6} ${w / 2 - 6} 0 0 1 ${-w / 2 + 6} ${h / 2 - w / 2} Z`,
      fill: opts.precipColor || '#f5f5f5', 'fill-opacity': opts.precipColor ? 0.92 : 0,
    }, g);
    const bubbles = [];
    if (opts.bubbles) {
      for (let i = 0; i < 6; i++) {
        bubbles.push({ el: mk('circle', { r: 3.5 + (i % 2) * 1.5, fill: '#e8faff', 'fill-opacity': 0.8 }, g), bx: -14 + (i % 3) * 14, ph: i * 0.21 });
      }
    }
    // الإطار الزجاجي والحافة
    mk('path', {
      d: `M ${-w / 2} ${-h / 2} L ${-w / 2} ${h / 2 - w / 2} A ${w / 2} ${w / 2} 0 0 0 ${w / 2} ${h / 2 - w / 2} L ${w / 2} ${-h / 2}`,
      fill: 'rgba(180,224,248,0.1)', stroke: C.glassStroke, 'stroke-width': 3.5, 'stroke-linecap': 'round',
    }, g);
    mk('rect', { x: -w / 2 - 7, y: -h / 2 - 4, width: w + 14, height: 10, rx: 5, fill: '#9bc4db' }, g);
    mk('line', { x1: -w / 2 + 10, y1: -h / 2 + 20, x2: -w / 2 + 10, y2: h / 2 - 40, stroke: '#fff', 'stroke-width': 3, 'stroke-opacity': 0.2, 'stroke-linecap': 'round' }, g);
    if (opts.label) T(g, opts.label, { x: 0, y: h / 2 + 34, size: 22, fill: opts.labelColor || C.chalk, weight: 700, anchor: 'middle' });
    return {
      el: g,
      setLiquid(hex, alpha = 0.65) { liq.setAttribute('fill', hex); liq.setAttribute('fill-opacity', String(alpha)); },
      setPrecip(hex, alpha = 0.92) { precip.setAttribute('fill', hex); precip.setAttribute('fill-opacity', String(alpha)); },
      update(t) {
        bubbles.forEach(b => {
          const f = (t * 0.75 + b.ph) % 1;
          b.el.setAttribute('cx', (b.bx + Math.sin(t * 5 + b.ph * 8) * 4).toFixed(1));
          b.el.setAttribute('cy', (h / 2 - 24 - f * (lh + 30)).toFixed(1));
          b.el.setAttribute('fill-opacity', (0.85 * (1 - f * 0.7)).toFixed(2));
        });
      },
    };
  }

  // مشهد تفاعل جزيئي بالكرات والروابط (الوحدة 2 - كسر وتكوين الروابط)
  function moleculeScene(parent, x, y, mode = 'methane') {
    const g = G(parent, { x, y });
    mk('rect', { x: -390, y: -135, width: 780, height: 270, rx: 24, fill: '#111c24', stroke: C.edge, 'stroke-width': 2.5 }, g);
    // حالة 'methane': CH4 + 2O2 -> CO2 + 2H2O
    // حالة 'ammonia': N2 + 3H2 -> 2NH3
    const atoms = mode === 'ammonia' ? [
      { r: 22, col: '#4db6e5', lbl: 'N', x0: -180, y0: -10, x1: -110, y1: -55, x2: 140, y2: -10 },
      { r: 22, col: '#4db6e5', lbl: 'N', x0: -134, y0: -10, x1: 10, y1: 50, x2: 280, y2: -10 },
      { r: 13, col: '#f3f1ea', lbl: 'H', x0: -10, y0: -50, x1: -45, y1: -65, x2: 112, y2: -46 },
      { r: 13, col: '#f3f1ea', lbl: 'H', x0: 18, y0: -50, x1: 45, y1: -10, x2: 168, y2: -46 },
      { r: 13, col: '#f3f1ea', lbl: 'H', x0: -10, y0: 0, x1: -50, y1: 60, x2: 140, y2: 32 },
      { r: 13, col: '#f3f1ea', lbl: 'H', x0: 18, y0: 0, x1: 50, y1: 40, x2: 252, y2: -46 },
      { r: 13, col: '#f3f1ea', lbl: 'H', x0: -10, y0: 50, x1: -5, y1: -10, x2: 308, y2: -46 },
      { r: 13, col: '#f3f1ea', lbl: 'H', x0: 18, y0: 50, x1: 60, y1: -50, x2: 280, y2: 32 },
    ] : [
      { r: 24, col: '#8d99ae', lbl: 'C', x0: -175, y0: 0, x1: -40, y1: -10, x2: 155, y2: 0 },
      { r: 13, col: '#f3f1ea', lbl: 'H', x0: -175, y0: -44, x1: -80, y1: -75, x2: 245, y2: -48 },
      { r: 13, col: '#f3f1ea', lbl: 'H', x0: -175, y0: 44, x1: -80, y1: 70, x2: 292, y2: -48 },
      { r: 13, col: '#f3f1ea', lbl: 'H', x0: -219, y0: 0, x1: 20, y1: -75, x2: 245, y2: 46 },
      { r: 13, col: '#f3f1ea', lbl: 'H', x0: -131, y0: 0, x1: 20, y1: 70, x2: 292, y2: 46 },
      { r: 19, col: '#ff6b6b', lbl: 'O', x0: -20, y0: -42, x1: -20, y1: -42, x2: 112, y2: 0 },
      { r: 19, col: '#ff6b6b', lbl: 'O', x0: 18, y0: -42, x1: 58, y1: -20, x2: 198, y2: 0 },
      { r: 19, col: '#ff6b6b', lbl: 'O', x0: -20, y0: 42, x1: -25, y1: 42, x2: 268, y2: -62 },
      { r: 19, col: '#ff6b6b', lbl: 'O', x0: 18, y0: 42, x1: 58, y1: 36, x2: 268, y2: 32 },
    ];
    const els = atoms.map(a => {
      const ag = G(g, { x: a.x0, y: a.y0 });
      mk('circle', { r: a.r, fill: a.col, stroke: '#141e26', 'stroke-width': 2 }, ag);
      T(ag, a.lbl, { x: 0, y: 6, size: a.r > 18 ? 19 : 14, fill: '#141e26', weight: 800, anchor: 'middle' });
      return { ...a, ag };
    });
    const stLbl = T(g, 'متفاعلات (روابط قديمة)', { x: 0, y: -102, size: 22, fill: C.solid, weight: 700, anchor: 'middle' });
    function lerp(a, b, f) { return a + (b - a) * f; }
    function update(prog) {
      const p = Math.max(0, Math.min(1, prog));
      els.forEach(a => {
        let cx, cy;
        if (p < 0.5) {
          const f = p * 2;
          cx = lerp(a.x0, a.x1, f); cy = lerp(a.y0, a.y1, f);
        } else {
          const f = (p - 0.5) * 2;
          cx = lerp(a.x1, a.x2, f); cy = lerp(a.y1, a.y2, f);
        }
        a.ag.setAttribute('transform', `translate(${cx.toFixed(1)}, ${cy.toFixed(1)})`);
      });
      stLbl.textContent = p < 0.3 ? 'متفاعلات (قبل التفاعل)' : p < 0.72 ? 'كسر الروابط وإعادة ترتيب الذرات' : 'نواتج (روابط جديدة)';
      stLbl.setAttribute('fill', p < 0.3 ? C.solid : p < 0.72 ? C.energy : C.gas);
    }
    update(0);
    return { el: g, update };
  }

  // ميزان رقمي حساس مع دورق مغلق (الوحدة 2 - قانون بقاء الكتلة)
  function scaleBalance(parent, x, y, massText = '131 g') {
    const g = G(parent, { x, y });
    // جسم الميزان الرقمي
    mk('rect', { x: -140, y: 56, width: 280, height: 74, rx: 16, fill: '#23323e', stroke: '#567185', 'stroke-width': 3 }, g);
    mk('rect', { x: -106, y: 44, width: 212, height: 14, rx: 6, fill: '#8ea8ba' }, g);
    mk('rect', { x: -72, y: 74, width: 144, height: 40, rx: 8, fill: '#0b1913', stroke: '#52d197', 'stroke-width': 2 }, g);
    T(g, massText, { x: 0, y: 103, size: 28, fill: '#52d197', weight: 800, anchor: 'middle' });
    // الدورق المغلق بسدادة
    const liq = mk('path', { d: 'M -64 -26 L 64 -26 L 86 38 Q 88 44 80 44 L -80 44 Q -88 44 -86 38 Z', fill: C.liquid, 'fill-opacity': 0.55 }, g);
    const precip = mk('rect', { x: -72, y: 28, width: 144, height: 14, rx: 6, fill: '#f3f1ea', 'fill-opacity': 0 }, g);
    mk('path', { d: 'M -24 -116 L -24 -68 L -86 36 Q -90 44 -80 44 L 80 44 Q 90 44 86 36 L 24 -68 L 24 -116 Z', fill: 'rgba(180,224,248,0.1)', stroke: C.glassStroke, 'stroke-width': 4, 'stroke-linejoin': 'round' }, g);
    mk('rect', { x: -28, y: -138, width: 56, height: 24, rx: 6, fill: '#ff6b6b', stroke: '#ffb3b3', 'stroke-width': 2 }, g);
    return {
      el: g,
      update(mixed = 0) {
        const m = Math.max(0, Math.min(1, mixed));
        precip.setAttribute('fill-opacity', (m * 0.92).toFixed(2));
        liq.setAttribute('fill', m > 0.5 ? '#c8dbe6' : C.liquid);
      },
    };
  }

  // ميزان حرارة عمودي متحرك (الوحدة 1 - تغير الحالة والطاقة الداخلية)
  function thermometer(parent, x, y, opts = {}) {
    const g = G(parent, { x, y, o: opts.o ?? 1 });
    const h = opts.h || 210;
    const col = opts.color || C.energy;
    mk('rect', { x: -16, y: -h / 2, width: 32, height: h - 22, rx: 16, fill: '#15222b', stroke: C.glassStroke, 'stroke-width': 3 }, g);
    mk('circle', { cx: 0, cy: h / 2 - 12, r: 28, fill: col, stroke: C.glassStroke, 'stroke-width': 3 }, g);
    const bar = mk('rect', { x: -8, y: 0, width: 16, height: 60, rx: 8, fill: col }, g);
    for (let i = 0; i < 6; i++) {
      const ty = -h / 2 + 24 + i * ((h - 74) / 5);
      mk('line', { x1: 18, y1: ty, x2: 30, y2: ty, stroke: C.dim, 'stroke-width': 2 }, g);
    }
    const val = T(g, opts.val || '20°C', { x: 0, y: -h / 2 - 18, size: 24, fill: col, weight: 700, anchor: 'middle' });
    if (opts.label) T(g, opts.label, { x: 0, y: h / 2 + 44, size: 24, fill: C.chalk, weight: 700, anchor: 'middle' });
    function update(frac = 0.3, text = null) {
      const f = Math.max(0.08, Math.min(1, frac));
      const bh = (h - 54) * f;
      bar.setAttribute('y', (h / 2 - 28 - bh).toFixed(1));
      bar.setAttribute('height', (bh + 14).toFixed(1));
      if (text !== null) val.textContent = text;
    }
    update(opts.initFrac ?? 0.3);
    return { el: g, update };
  }

  // طرق انتقال الحرارة الثلاث المتحركة (الوحدة 1 - الدرس الرابع)
  function heatModes(parent, x, y, w = 780, h = 290, mode = 'conduction') {
    const g = G(parent, { x, y });
    mk('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 24, fill: '#111b23', stroke: C.edge, 'stroke-width': 2.5 }, g);
    if (mode === 'conduction') {
      mk('rect', { x: -300, y: -26, width: 560, height: 52, rx: 14, fill: '#2c3d4d', stroke: '#7fa1ba', 'stroke-width': 2.5 }, g);
      const fl = mk('path', { d: 'M 290 66 Q 262 28 290 -18 Q 318 28 290 66 Z', fill: '#ff7043', stroke: '#ffe066', 'stroke-width': 2 }, g);
      const atoms = Array.from({ length: 9 }, (_, i) => {
        const bx = 220 - i * 60;
        const el = mk('circle', { cx: bx, cy: 0, r: 16, fill: '#4db6e5', stroke: '#fff', 'stroke-width': 1.5 }, g);
        const pin = i < 4 ? mk('line', { x1: bx, y1: 26, x2: bx, y2: 64, stroke: '#ffe066', 'stroke-width': 4, 'stroke-linecap': 'round' }, g) : null;
        return { el, bx, idx: i, pin };
      });
      return {
        el: g,
        update(t) {
          const wave = Math.min(1, t / 8);
          fl.setAttribute('transform', `scale(1, ${(0.92 + Math.sin(t * 10) * 0.08).toFixed(2)})`);
          atoms.forEach(a => {
            const heat = Math.max(0, Math.min(1, wave * 1.4 - a.idx * 0.12));
            const amp = 1.5 + heat * 6.5;
            a.el.setAttribute('cx', (a.bx + Math.sin(t * 14 + a.idx) * amp).toFixed(1));
            a.el.setAttribute('cy', (Math.cos(t * 12 + a.idx * 1.4) * amp * 0.6).toFixed(1));
            a.el.setAttribute('fill', heat > 0.65 ? '#ff6b6b' : heat > 0.3 ? '#f2a65a' : '#4db6e5');
            if (a.pin) {
              const drop = Math.max(0, Math.min(1, (heat - 0.55) * 3.5));
              a.pin.setAttribute('transform', `translate(0, ${(drop * 56).toFixed(1)})`);
              a.pin.setAttribute('stroke-opacity', (1 - drop * 0.7).toFixed(2));
            }
          });
        },
      };
    }

    if (mode === 'convection') {
      mk('rect', { x: -w / 2 + 12, y: 74, width: w / 2 - 12, height: 58, rx: 8, fill: '#1f6e9c' }, g);
      mk('rect', { x: 0, y: 74, width: w / 2 - 12, height: 58, rx: 8, fill: '#7d6244' }, g);
      T(g, 'البحر (أبرد)', { x: -w / 4, y: 112, size: 22, fill: '#d8f4ff', weight: 700, anchor: 'middle' });
      T(g, 'اليابس (أسخن)', { x: w / 4, y: 112, size: 22, fill: '#ffe7c7', weight: 700, anchor: 'middle' });
      mk('path', { d: 'M -180 -65 L 180 -65 Q 230 -65 230 -15 L 230 22 Q 230 48 180 48 L -180 48 Q -230 48 -230 15 L -230 -25 Q -230 -65 -180 -65 Z', fill: 'none', stroke: C.dim, 'stroke-width': 2.5, 'stroke-dasharray': '10 8', 'stroke-opacity': 0.5 }, g);
      const dots = Array.from({ length: 8 }, (_, i) => ({
        el: mk('circle', { r: 9, fill: i < 4 ? C.energy : C.liquid }, g),
        ph: i / 8,
      }));
      return {
        el: g,
        update(t) {
          dots.forEach(d => {
            const u = (t * 0.18 + d.ph) % 1;
            let px, py, col;
            if (u < 0.25) { const f = u / 0.25; px = 210; py = 46 - f * 110; col = C.energy; }
            else if (u < 0.5) { const f = (u - 0.25) / 0.25; px = 210 - f * 420; py = -64; col = C.solid; }
            else if (u < 0.75) { const f = (u - 0.5) / 0.25; px = -210; py = -64 + f * 110; col = C.liquid; }
            else { const f = (u - 0.75) / 0.25; px = -210 + f * 420; py = 46; col = '#6ad4f5'; }
            d.el.setAttribute('cx', px.toFixed(1));
            d.el.setAttribute('cy', py.toFixed(1));
            d.el.setAttribute('fill', col);
          });
        },
      };
    }

    mk('circle', { cx: 250, cy: 0, r: 58, fill: '#ffbe3b', stroke: '#ffe899', 'stroke-width': 4 }, g);
    mk('circle', { cx: -250, cy: 0, r: 52, fill: '#2c6e91', stroke: '#8fd8ff', 'stroke-width': 3 }, g);
    T(g, 'الشمس', { x: 250, y: 92, size: 22, fill: '#ffe066', weight: 700, anchor: 'middle' });
    T(g, 'الأرض', { x: -250, y: 92, size: 22, fill: '#8fd8ff', weight: 700, anchor: 'middle' });
    T(g, 'فراغ (300000 km/s)', { x: 0, y: 92, size: 22, fill: C.dim, weight: 600, anchor: 'middle' });
    const waves = [-32, 0, 32].map(wy => mk('path', { fill: 'none', stroke: wy === 0 ? '#ff6b6b' : '#f2a65a', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, g));
    return {
      el: g,
      update(t) {
        waves.forEach((wp, wi) => {
          const wy = (wi - 1) * 32;
          let d = '';
          for (let x = -175; x <= 175; x += 14) {
            const y = wy + Math.sin(x * 0.085 + t * 7 + wi) * 11;
            d += (x === -175 ? 'M ' : 'L ') + `${x} ${y.toFixed(1)} `;
          }
          wp.setAttribute('d', d);
        });
      },
    };
  }

  return { C, badge, sciArrow, beaker, iceDish, pouringLiquid, balloon, syringe, plasticBottle, particleBox, brownianBox, plasmaChamber, chloroplast, mitochondria, tectonicScene, crystalLattice, graphBox, testTube, moleculeScene, scaleBalance, thermometer, heatModes };
})();
