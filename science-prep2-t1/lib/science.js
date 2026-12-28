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

  // مختبر الجسيمات والضغط والحرارة التفاعلي (ch01 - lab)
  function particleLab(parent, x, y, w = 1040, h = 440) {
    const g = G(parent, { x, y });
    mk('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 24, fill: '#101a22', stroke: C.edge, 'stroke-width': 3 }, g);

    // الأسطوانة الزجاجية على اليمين (58% عرض)
    const cx = 190, cy = 22, cw = 500, ch = 310;
    const topLim = cy - ch / 2, botLim = cy + ch / 2;

    mk('rect', { x: cx - cw / 2 - 12, y: topLim - 12, width: cw + 24, height: ch + 24, rx: 20, fill: '#0b141c', stroke: C.glassStroke, 'stroke-width': 3.5 }, g);
    const fillZone = mk('rect', { x: cx - cw / 2 + 4, y: topLim + 50, width: cw - 8, height: ch - 54, rx: 10, fill: C.solid, 'fill-opacity': 0.14 }, g);
    const piston = G(g, {});
    const pHead = mk('rect', { x: cx - cw / 2 + 4, y: topLim + 26, width: cw - 8, height: 22, rx: 6, fill: '#3f586b', stroke: '#9cc2d9', 'stroke-width': 2 }, piston);
    mk('rect', { x: cx - 12, y: topLim - 46, width: 24, height: 72, rx: 4, fill: '#b8cedb' }, piston);
    mk('rect', { x: cx - 72, y: topLim - 58, width: 144, height: 18, rx: 8, fill: '#e6f0f5', stroke: '#88a4b8', 'stroke-width': 1.5 }, piston);
    void pHead;

    const pLayer = G(g, {});
    const r = rng(707);
    const parts = Array.from({ length: 18 }, (_, i) => {
      const ig = G(pLayer, {});
      const circle = mk('circle', { r: 12, fill: C.solid, stroke: '#fff', 'stroke-width': 1.5 }, ig);
      const sign = T(ig, '+', { x: 0, y: 6, size: 18, fill: '#101a22', weight: 800, anchor: 'middle', o: 0 });
      const elDot = mk('circle', { r: 5.5, fill: C.liquid, stroke: '#e8faff', 'stroke-width': 1.2, o: 0 }, pLayer);
      return {
        ig, circle, sign, elDot,
        ix: i % 6, iy: Math.floor(i / 6),
        u: r() * 2 - 1, v: r(),
        vx: (r() > 0.5 ? 1 : -1) * (80 + r() * 85),
        vy: (r() > 0.5 ? 1 : -1) * (70 + r() * 75),
        evx: (r() > 0.5 ? 1 : -1) * (170 + r() * 110),
        evy: (r() > 0.5 ? 1 : -1) * (140 + r() * 95),
        ph: r() * 6.28,
      };
    });

    // لوحة القراءات الحية على اليسار
    const info = G(g, { x: -300, y: 0 });
    mk('rect', { x: -185, y: -176, width: 370, height: 352, rx: 20, fill: '#15222d', stroke: C.edge, 'stroke-width': 2.5 }, info);
    const stTitle = T(info, 'الحالة الصلبة', { x: 0, y: -124, size: 30, fill: C.solid, weight: 800, anchor: 'middle' });
    const stAttr = T(info, 'شكل ثابت · حجم ثابت', { x: 0, y: -82, size: 21, fill: C.dim, weight: 600, anchor: 'middle' });

    const volLbl = T(info, 'الحجم: 100%', { x: 155, y: -22, size: 23, fill: C.chalk, weight: 700, anchor: 'end' });
    const compLbl = T(info, 'غير قابل للانضغاط', { x: 155, y: 18, size: 21, fill: C.solid, weight: 700, anchor: 'end' });
    T(info, 'متوسط سرعة الجسيمات:', { x: 155, y: 68, size: 20, fill: C.dim, weight: 600, anchor: 'end' });
    mk('rect', { x: -155, y: 86, width: 310, height: 22, rx: 11, fill: '#0c151c' }, info);
    const spdBar = mk('rect', { x: 155, y: 86, width: 0, height: 22, rx: 11, fill: C.gas }, info);
    const noteLbl = T(info, 'تهتز في مكانها · تجاذب قوي جداً', { x: 0, y: 144, size: 19, fill: C.chalk, weight: 600, anchor: 'middle' });
    void volLbl;

    let st = { mode: 'solid', temp: 20, press: 0 };

    function tri(val, lim) {
      const span = lim * 2;
      const p = ((val + lim) % (span * 2) + span * 2) % (span * 2);
      return p <= span ? p - lim : span - (p - span) - lim;
    }

    function applyMeta() {
      const isGas = st.mode === 'gas' || st.mode === 'plasma';
      const effPress = isGas ? Math.max(0, Math.min(0.6, st.press / 100)) : 0;
      const col = st.mode === 'solid' ? C.solid : st.mode === 'liquid' ? C.liquid : st.mode === 'gas' ? C.gas : C.plasma;
      const meta = {
        solid: ['الحالة الصلبة (Solid)', 'شكل ثابت · حجم ثابت', 'تهتز في موضعها · تجاذب قوي جداً'],
        liquid: ['الحالة السائلة (Liquid)', 'شكل الإناء · حجم ثابت', 'تنزلق بحرية · متماسكة نسبياً'],
        gas: ['الحالة الغازية (Gas)', 'شكل وحجم الإناء (مائع)', 'حركة عشوائية سريعة · مسافات كبيرة'],
        plasma: ['حالة البلازما (Plasma)', 'أيونات (+) وإلكترونات حرة', 'توصيل كهربائي فائق · غاز متأين'],
      }[st.mode];

      stTitle.textContent = meta[0];
      stTitle.setAttribute('fill', col);
      stAttr.textContent = meta[1];
      noteLbl.textContent = meta[2];
      fillZone.setAttribute('fill', col);
      fillZone.setAttribute('fill-opacity', (isGas ? 0.12 + effPress * 0.25 : 0.22).toFixed(2));
      volLbl.textContent = `الحجم داخل الأسطوانة: ${Math.round((1 - effPress) * 100)}%`;
      if (isGas) {
        compLbl.textContent = st.press > 5 ? `انضغطت بنسبة ${Math.round(effPress * 100)}% ✓` : 'قابلة للانضغاط (ارفع الضغط)';
        compLbl.setAttribute('fill', C.gas);
      } else {
        compLbl.textContent = st.press > 5 ? 'لا ينضغط تقريباً (حجم ثابت)!' : 'غير قابلة للانضغاط تقريباً';
        compLbl.setAttribute('fill', st.press > 5 ? C.energy : C.solid);
      }

      const spdBase = st.mode === 'solid' ? 0.18 : st.mode === 'liquid' ? 0.42 : st.mode === 'gas' ? 0.72 : 0.92;
      const spd = Math.min(1, spdBase * (0.65 + (st.temp / 100) * 0.75));
      const bw = 310 * spd;
      spdBar.setAttribute('x', (155 - bw).toFixed(1));
      spdBar.setAttribute('width', bw.toFixed(1));
      spdBar.setAttribute('fill', col);

      const pistonDy = effPress * (ch - 115);
      piston.setAttribute('transform', `translate(0, ${pistonDy.toFixed(1)})`);
      fillZone.setAttribute('y', (topLim + 50 + pistonDy).toFixed(1));
      fillZone.setAttribute('height', Math.max(60, ch - 54 - pistonDy).toFixed(1));
    }

    function setState(next) {
      st = Object.assign({}, st, next || {});
      applyMeta();
    }

    function update(t) {
      const isGas = st.mode === 'gas' || st.mode === 'plasma';
      const effPress = isGas ? Math.max(0, Math.min(0.6, st.press / 100)) : 0;
      const pistonDy = effPress * (ch - 115);
      const yMin = topLim + 66 + pistonDy;
      const yMax = botLim - 20;
      const xMin = cx - cw / 2 + 24;
      const xMax = cx + cw / 2 - 24;
      const tempFactor = 0.5 + (st.temp / 100) * 1.45;
      const col = st.mode === 'solid' ? C.solid : st.mode === 'liquid' ? C.liquid : st.mode === 'gas' ? C.gas : C.plasma;

      parts.forEach(p => {
        p.circle.setAttribute('fill', st.mode === 'plasma' ? C.solid : col);
        p.sign.setAttribute('opacity', st.mode === 'plasma' ? '1' : '0');
        p.elDot.setAttribute('opacity', st.mode === 'plasma' ? '1' : '0');

        let px, py;
        if (st.mode === 'solid') {
          const sx = cx - 140 + p.ix * 56;
          const sy = botLim - 42 - p.iy * 56;
          const amp = 1.8 + (st.temp / 100) * 6.5;
          px = sx + Math.sin(t * 10 * tempFactor + p.ph) * amp;
          py = sy + Math.cos(t * 11 * tempFactor + p.ph * 1.3) * amp;
        } else if (st.mode === 'liquid') {
          const sx = cx - 190 + p.ix * 76 + (p.iy % 2 ? 18 : -10);
          const sy = botLim - 34 - p.iy * 44;
          px = Math.max(xMin, Math.min(xMax, sx + Math.sin(t * 1.7 * tempFactor + p.ph) * 34));
          py = Math.max(botLim - 150, Math.min(yMax, sy + Math.cos(t * 1.5 * tempFactor + p.ph * 1.2) * 16));
        } else {
          const hx = (xMax - xMin) / 2;
          const hy = Math.max(24, (yMax - yMin) / 2);
          const midY = (yMin + yMax) / 2;
          const spd = tempFactor * (st.mode === 'plasma' ? 1.2 : 1.0);
          px = cx + tri(p.u * hx + p.vx * t * spd, hx);
          py = midY + tri((p.v * 2 - 1) * hy + p.vy * t * spd, hy);
          if (st.mode === 'plasma') {
            const ex = cx + tri(p.u * hx + p.evx * t * spd, hx);
            const ey = midY + tri((p.v * 2 - 1) * hy + p.evy * t * spd, hy);
            p.elDot.setAttribute('cx', ex.toFixed(1));
            p.elDot.setAttribute('cy', ey.toFixed(1));
          }
        }
        p.ig.setAttribute('transform', `translate(${px.toFixed(1)}, ${py.toFixed(1)})`);
      });
    }

    applyMeta();
    update(0);
    return { el: g, setState, update, get state() { return st; } };
  }

  // مختبر منحنى تسخين الماء والضغط والنقاء (ch02 - lab)
  function heatingLab(parent, x, y, w = 1160, h = 460) {
    const g = G(parent, { x, y });
    mk('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 24, fill: '#101a22', stroke: C.edge, 'stroke-width': 3 }, g);

    // 1) المنحنى على اليسار
    const gx = -260, gy = 10, gw = 540, gh = 330;
    mk('rect', { x: gx - gw / 2, y: gy - gh / 2, width: gw, height: gh, rx: 18, fill: '#0d161d', stroke: C.edge, 'stroke-width': 2 }, g);
    const ox = gx - gw / 2 + 64, oy = gy + gh / 2 - 48, pw = gw - 96, ph = gh - 92;
    mk('line', { x1: ox, y1: oy, x2: ox + pw, y2: oy, stroke: C.dim, 'stroke-width': 2.5 }, g);
    mk('line', { x1: ox, y1: oy, x2: ox, y2: oy - ph, stroke: C.dim, 'stroke-width': 2.5 }, g);
    T(g, 'منحنى تسخين الماء (درجة الحرارة °C × الطاقة)', { x: gx, y: gy - gh / 2 + 28, size: 21, fill: C.chalk, weight: 700, anchor: 'middle' });
    T(g, 'الطاقة الحرارية المضافة', { x: ox + pw / 2, y: gy + gh / 2 - 14, size: 17, fill: C.dim, anchor: 'middle' });

    const curvePath = mk('path', { fill: 'none', stroke: C.energy, 'stroke-width': 4.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
    const refPath = mk('path', { fill: 'none', stroke: C.dim, 'stroke-width': 2, 'stroke-dasharray': '6 6', 'stroke-opacity': 0.45 }, g);
    const dot = mk('circle', { r: 9.5, fill: '#ffe066', stroke: '#101a22', 'stroke-width': 3 }, g);
    const lblMelt = T(g, '0°C', { x: ox - 10, y: oy - 60, size: 17, fill: C.liquid, weight: 700, anchor: 'end' });
    const lblBoil = T(g, '100°C', { x: ox - 10, y: oy - 160, size: 17, fill: C.solid, weight: 700, anchor: 'end' });

    // 2) الكأس المتحرك في المنتصف
    const bx = 220, by = 18;
    const bk = beaker(g, bx, by, 210, 250, { liquidFrac: 0.65, liquidColor: C.liquid, liquidOpacity: 0.38 });
    const iceGroup = G(g, { x: bx, y: by + 62 });
    const ice1 = mk('polygon', { points: '-52,0 -24,-22 4,0 -24,18', fill: '#a8e6ff', stroke: '#eaf8ff', 'stroke-width': 2 }, iceGroup);
    const ice2 = mk('polygon', { points: '-6,4 22,-18 50,4 22,22', fill: '#7fd0f5', stroke: '#eaf8ff', 'stroke-width': 2 }, iceGroup);
    const ice3 = mk('polygon', { points: '-26,-16 4,-38 30,-16 4,4', fill: '#c8f1ff', stroke: '#eaf8ff', 'stroke-width': 2 }, iceGroup);
    const flame = mk('path', { d: `M ${bx} ${by + 165} Q ${bx - 24} ${by + 145} ${bx} ${by + 128} Q ${bx + 24} ${by + 145} ${bx} ${by + 165} Z`, fill: '#ff7043', stroke: '#ffe066', 'stroke-width': 2 }, g);
    const bubbles = Array.from({ length: 12 }, (_, i) => ({
      el: mk('circle', { r: 4 + (i % 3) * 1.8, fill: '#dff7ff', stroke: '#ffffff', 'stroke-width': 1, 'fill-opacity': 0 }, g),
      bx: bx - 64 + (i % 5) * 32, ph: i * 0.19,
    }));
    const steam = Array.from({ length: 5 }, (_, i) => ({
      el: mk('path', { fill: 'none', stroke: '#cdeeff', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-opacity': 0 }, g),
      sx: bx - 56 + i * 28, ph: i * 0.25,
    }));
    const phaseBadge = badge(g, 'ماء سائل', bx, -155, C.liquid, { w: 280, h: 52, size: 23 });
    const phaseTx = phaseBadge.querySelector('text');

    // 3) الترمومتر على اليمين
    const th = thermometer(g, 455, 16, { h: 265, color: C.energy, val: '20°C', label: 'درجة الحرارة' });

    let st = { heat: 42, atm: 'sea', glucose: false };

    function thresholds(s) {
      let mp = 0, bp = 100;
      if (s.atm === 'mtn') { mp = 0; bp = 90; }
      else if (s.atm === 'cooker') { mp = -0.5; bp = 112; }
      if (s.glucose) { mp -= 1.86; bp += 0.5; }
      return { mp: +mp.toFixed(2), bp: +bp.toFixed(1) };
    }

    function tempAt(heat, mp, bp) {
      if (heat <= 16) return -30 + (heat / 16) * (mp - (-30));
      if (heat <= 36) return mp;
      if (heat <= 64) return mp + ((heat - 36) / 28) * (bp - mp);
      if (heat <= 84) return bp;
      return bp + ((heat - 84) / 16) * (138 - bp);
    }

    function phaseAt(heat) {
      if (heat < 16) return ['solid', 'صلب (جليد)', C.liquid];
      if (heat <= 36) return ['melt', 'انصهار (صلب + سائل)', '#7ec8eb'];
      if (heat < 64) return ['liquid', 'سائل (ماء يسخن)', C.liquid];
      if (heat <= 84) return ['boil', 'غليان (سائل + بخار)', C.energy];
      return ['gas', 'غاز (بخار ماء ساخن)', C.gas];
    }

    function ptXY(u, temp) {
      const clampedT = Math.max(-40, Math.min(145, temp));
      return [ox + (u / 100) * pw, oy - ((clampedT - (-40)) / 185) * ph];
    }

    function rebuild() {
      const { mp, bp } = thresholds(st);
      const pts = [[0, -30], [16, mp], [36, mp], [64, bp], [84, bp], [100, 138]];
      curvePath.setAttribute('d', 'M ' + pts.map(([u, t]) => ptXY(u, t).map(n => n.toFixed(1)).join(' ')).join(' L '));

      const rPts = [[0, -30], [16, 0], [36, 0], [64, 100], [84, 100], [100, 138]];
      refPath.setAttribute('d', 'M ' + rPts.map(([u, t]) => ptXY(u, t).map(n => n.toFixed(1)).join(' ')).join(' L '));

      const [, yMp] = ptXY(0, mp);
      const [, yBp] = ptXY(0, bp);
      lblMelt.textContent = `${mp}°C`;
      lblMelt.setAttribute('y', (yMp + 6).toFixed(1));
      lblBoil.textContent = `${bp}°C`;
      lblBoil.setAttribute('y', (yBp + 6).toFixed(1));

      const curT = tempAt(st.heat, mp, bp);
      const [dx, dy] = ptXY(st.heat, curT);
      dot.setAttribute('cx', dx.toFixed(1));
      dot.setAttribute('cy', dy.toFixed(1));

      const [phKey, phLabel, phCol] = phaseAt(st.heat);
      if (phaseTx) phaseTx.textContent = phLabel;
      const rect = phaseBadge.querySelector('rect');
      if (rect) rect.setAttribute('stroke', phCol);

      th.update((curT + 40) / 180, `${curT.toFixed(1).replace(/\.0$/, '')}°C`);

      // مستوى السائل والجليد داخل الكأس
      const liqShow = phKey === 'solid' ? 0.05 : phKey === 'melt' ? 0.35 + ((st.heat - 16) / 20) * 0.32 : phKey === 'liquid' ? 0.67 : phKey === 'boil' ? 0.67 - ((st.heat - 64) / 20) * 0.35 : 0.1;
      const fullH = 226 * liqShow;
      bk.liqRect.setAttribute('y', (bk.bottomY - fullH).toFixed(1));
      bk.liqRect.setAttribute('height', Math.max(4, fullH).toFixed(1));
      bk.meniscus.setAttribute('cy', (bk.bottomY - fullH + 3).toFixed(1));
      bk.liqRect.setAttribute('fill-opacity', phKey === 'solid' ? '0.08' : phKey === 'gas' ? '0.16' : '0.45');
      const iceScale = phKey === 'solid' ? 1 : phKey === 'melt' ? Math.max(0.25, 1 - (st.heat - 16) / 24) : 0;
      iceGroup.setAttribute('opacity', iceScale > 0 ? '1' : '0');
      iceGroup.setAttribute('transform', `translate(${bx}, ${by + 62}) scale(${iceScale.toFixed(2)})`);
      void ice1; void ice2; void ice3;
    }

    function setState(next) {
      st = Object.assign({}, st, next || {});
      rebuild();
    }

    function update(t) {
      const [phKey] = phaseAt(st.heat);
      const boilOn = phKey === 'boil' ? 1 : phKey === 'gas' ? 0.4 : 0;
      const steamOn = phKey === 'boil' ? 0.85 : phKey === 'gas' ? 0.95 : phKey === 'liquid' && st.heat > 50 ? 0.35 : 0;
      const fs = 0.85 + (st.heat / 100) * 0.35 + Math.sin(t * 11) * 0.08;
      flame.setAttribute('transform', `translate(${bx}, ${by + 160}) scale(${fs.toFixed(2)}) translate(${-bx}, ${-(by + 160)})`);
      flame.setAttribute('opacity', st.heat > 3 ? '0.95' : '0.25');

      bubbles.forEach(b => {
        const f = (t * 0.9 + b.ph) % 1;
        b.el.setAttribute('cx', (b.bx + Math.sin(t * 5 + b.ph * 8) * 6).toFixed(1));
        b.el.setAttribute('cy', (by + 98 - f * 135).toFixed(1));
        b.el.setAttribute('fill-opacity', (boilOn * 0.85 * (1 - f * 0.5)).toFixed(2));
      });
      steam.forEach(s => {
        const f = (t * 0.55 + s.ph) % 1;
        const y0 = by - 90 - f * 70;
        const d = `M ${s.sx} ${y0.toFixed(1)} Q ${s.sx - 10} ${(y0 - 18).toFixed(1)} ${s.sx} ${(y0 - 34).toFixed(1)}`;
        s.el.setAttribute('d', d);
        s.el.setAttribute('stroke-opacity', (steamOn * (1 - f) * 0.78).toFixed(2));
      });
    }

    rebuild();
    update(0);
    return { el: g, setState, update, thresholds, tempAt, phaseAt };
  }

  // أربع بطاقات مقارنة متحركة لعوامل معدل التبخر (ch02 - evap_boil)
  function evapCompare(parent, x, y) {
    const g = G(parent, { x, y });
    const items = [
      { title: '1) درجة الحرارة', fast: 'شمس ساخنة ↑', slow: 'ظل بارد ↓', col: C.energy, cx: 480 },
      { title: '2) مساحة السطح', fast: 'طبق واسع ↑', slow: 'كوب ضيق ↓', col: C.solid, cx: 160 },
      { title: '3) سرعة الرياح', fast: 'هواء متحرك ↑', slow: 'هواء ساكن ↓', col: C.liquid, cx: -160 },
      { title: '4) الرطوبة', fast: 'هواء جاف ↑', slow: 'ناقوس رطب ↓', col: C.plasma, cx: -480 },
    ];
    const arrows = [];
    items.forEach(it => {
      const cg = G(g, { x: it.cx, y: 0 });
      mk('rect', { x: -145, y: -96, width: 290, height: 192, rx: 20, fill: '#16232e', stroke: it.col, 'stroke-width': 2.5 }, cg);
      T(cg, it.title, { x: 0, y: -62, size: 22, fill: it.col, weight: 700, anchor: 'middle' });
      // سطحان: يمين سريع، يسار بطيء
      mk('rect', { x: 24, y: 20, width: 88, height: 18, rx: 6, fill: C.liquid, 'fill-opacity': 0.7 }, cg);
      mk('rect', { x: -112, y: 20, width: 88, height: 18, rx: 6, fill: C.liquid, 'fill-opacity': 0.45 }, cg);
      if (it.title.includes('الرطوبة')) {
        mk('path', { d: 'M -116 38 A 48 56 0 0 1 -20 38', fill: 'rgba(199,125,255,0.12)', stroke: C.plasma, 'stroke-width': 2.5 }, cg);
      }
      for (let k = 0; k < 3; k++) {
        arrows.push({ el: mk('path', { fill: 'none', stroke: it.col, 'stroke-width': 3.5, 'stroke-linecap': 'round' }, cg), x: 46 + k * 22, fast: true, ph: k * 0.33 });
      }
      arrows.push({ el: mk('path', { fill: 'none', stroke: C.dim, 'stroke-width': 2.5, 'stroke-linecap': 'round' }, cg), x: -68, fast: false, ph: 0.2 });
      T(cg, it.fast, { x: 68, y: 66, size: 17, fill: C.gas, weight: 700, anchor: 'middle' });
      T(cg, it.slow, { x: -68, y: 66, size: 17, fill: C.dim, weight: 600, anchor: 'middle' });
    });
    return {
      el: g,
      update(t) {
        arrows.forEach(a => {
          const sp = a.fast ? 0.85 : 0.28;
          const f = (t * sp + a.ph) % 1;
          const y0 = 14 - f * 48;
          a.el.setAttribute('d', `M ${a.x} ${y0.toFixed(1)} Q ${a.x + 5} ${(y0 - 9).toFixed(1)} ${a.x} ${(y0 - 18).toFixed(1)}`);
          a.el.setAttribute('stroke-opacity', (0.9 * (1 - f)).toFixed(2));
        });
      },
    };
  }

  // مختبر الحرارة النوعية (ch03 - lab)
  function specificHeatLab(parent, x, y, w = 1120, h = 450) {
    const g = G(parent, { x, y });
    mk('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 24, fill: '#101a22', stroke: C.edge, 'stroke-width': 3 }, g);

    const MATS = {
      water: { c: 4180, name: 'الماء', col: C.liquid, kind: 'liq' },
      ice: { c: 2090, name: 'الثلج', col: '#7ec8eb', kind: 'sol' },
      oil: { c: 2000, name: 'زيت الذرة', col: C.solid, kind: 'liq' },
      al: { c: 900, name: 'الألومنيوم', col: C.gas, kind: 'sol' },
      iron: { c: 450, name: 'الحديد', col: '#9aa8b8', kind: 'sol' },
      copper: { c: 385, name: 'النحاس', col: '#e08e5a', kind: 'sol' },
      hg: { c: 140, name: 'الزئبق', col: C.energy, kind: 'liq' },
    };

    // العينة المسخّنة على اليمين
    const sx = 240, sy = 10;
    const sampleBox = mk('rect', { x: sx - 90, y: sy - 70, width: 180, height: 150, rx: 18, fill: C.liquid, 'fill-opacity': 0.35, stroke: C.liquid, 'stroke-width': 4 }, g);
    const sampleLbl = T(g, 'الماء', { x: sx, y: sy - 92, size: 28, fill: C.liquid, weight: 800, anchor: 'middle' });
    const sampleC = T(g, 'c = 4180 J/(kg·°C)', { x: sx, y: sy + 168, size: 21, fill: C.dim, weight: 600, anchor: 'middle' });
    const flame = mk('path', { d: `M ${sx} ${sy + 132} Q ${sx - 28} ${sy + 110} ${sx} ${sy + 86} Q ${sx + 28} ${sy + 110} ${sx} ${sy + 132} Z`, fill: '#ff7043', stroke: '#ffe066', 'stroke-width': 2 }, g);

    const r = rng(909);
    const atoms = Array.from({ length: 12 }, (_, i) => ({
      el: mk('circle', { r: 8, fill: C.chalk, 'fill-opacity': 0.78 }, g),
      bx: sx - 56 + (i % 4) * 38, by: sy - 36 + Math.floor(i / 4) * 38, ph: r() * 6.28,
    }));

    const th = thermometer(g, 430, 8, { h: 260, color: C.energy, val: '24.8°C', label: 'الحرارة النهائية' });

    // لوحة المقارنة المرجعية مع الماء على اليسار
    const lx = -210;
    mk('rect', { x: lx - 280, y: -165, width: 560, height: 330, rx: 20, fill: '#15222d', stroke: C.edge, 'stroke-width': 2.5 }, g);
    T(g, 'مقارنة ارتفاع الحرارة (ΔT) بنفس الطاقة والكتلة', { x: lx, y: -120, size: 21, fill: C.chalk, weight: 700, anchor: 'middle' });

    const matRowLbl = T(g, 'الماء: ΔT = +4.8°C', { x: lx + 240, y: -52, size: 22, fill: C.liquid, weight: 700, anchor: 'end' });
    mk('rect', { x: lx - 240, y: -36, width: 480, height: 34, rx: 12, fill: '#0c151c' }, g);
    const matBar = mk('rect', { x: lx + 240, y: -36, width: 20, height: 34, rx: 12, fill: C.liquid }, g);

    const wRowLbl = T(g, 'المرجع (الماء): ΔT = +4.8°C', { x: lx + 240, y: 42, size: 22, fill: '#7ec8eb', weight: 700, anchor: 'end' });
    mk('rect', { x: lx - 240, y: 58, width: 480, height: 34, rx: 12, fill: '#0c151c' }, g);
    const wBar = mk('rect', { x: lx + 240, y: 58, width: 20, height: 34, rx: 12, fill: '#4db6e5', 'fill-opacity': 0.7 }, g);

    const lawTx = T(g, 'ΔT = Q ÷ (m × c)', { x: lx, y: 132, size: 23, fill: C.gas, weight: 800, anchor: 'middle' });
    void lawTx;

    let st = { mat: 'water', mass: 1.0, energyKJ: 20 };

    function compute(s) {
      const m = MATS[s.mat] || MATS.water;
      const dT = (s.energyKJ * 1000) / (s.mass * m.c);
      const tf = 20 + dT;
      const dTWater = (s.energyKJ * 1000) / (s.mass * 4180);
      return { mat: m, dT, tf, dTWater };
    }

    function apply() {
      const { mat, dT, tf, dTWater } = compute(st);
      sampleBox.setAttribute('fill', mat.col);
      sampleBox.setAttribute('stroke', mat.col);
      sampleBox.setAttribute('fill-opacity', mat.kind === 'sol' ? '0.6' : '0.36');
      sampleLbl.textContent = mat.name;
      sampleLbl.setAttribute('fill', mat.col);
      sampleC.textContent = `c = ${mat.c} J/(kg·°C)`;

      const scale = Math.max(40, Math.min(200, Math.max(dT, dTWater) * 1.15));
      const mw = Math.min(480, (dT / scale) * 480);
      const ww = Math.min(480, (dTWater / scale) * 480);
      matBar.setAttribute('x', (lx + 240 - mw).toFixed(1));
      matBar.setAttribute('width', Math.max(4, mw).toFixed(1));
      matBar.setAttribute('fill', mat.col);
      wBar.setAttribute('x', (lx + 240 - ww).toFixed(1));
      wBar.setAttribute('width', Math.max(4, ww).toFixed(1));
      matRowLbl.textContent = `${mat.name}: ΔT = +${dT.toFixed(1)}°C (Tf = ${tf.toFixed(1)}°C)`;
      matRowLbl.setAttribute('fill', mat.col);
      wRowLbl.textContent = `الماء المرجعي: ΔT = +${dTWater.toFixed(1)}°C`;

      th.update(Math.min(1, Math.max(0.08, tf / 220)), `${tf.toFixed(1)}°C`);
      atoms.forEach(a => a.el.setAttribute('fill', dT > 45 ? '#ffe066' : C.chalk));
    }

    function setState(next) {
      st = Object.assign({}, st, next || {});
      apply();
    }

    function update(t) {
      const { dT } = compute(st);
      const vib = 1.6 + Math.min(10, dT * 0.12);
      const sp = 5 + Math.min(12, dT * 0.15);
      atoms.forEach(a => {
        a.el.setAttribute('cx', (a.bx + Math.sin(t * sp + a.ph) * vib).toFixed(1));
        a.el.setAttribute('cy', (a.by + Math.cos(t * sp * 0.9 + a.ph * 1.3) * vib).toFixed(1));
      });
      const fs = st.energyKJ <= 0 ? 0.2 : 0.72 + (st.energyKJ / 80) * 0.55 + Math.sin(t * 10) * 0.08;
      flame.setAttribute('transform', `translate(${sx}, ${sy + 128}) scale(${fs.toFixed(2)}) translate(${-sx}, ${-(sy + 128)})`);
    }

    apply();
    update(0);
    return { el: g, setState, update, compute, MATS };
  }

  // مختبر الاتزان الحراري وسباق التوصيل (ch04 - lab)
  function heatTransferLab(parent, x, y, w = 1120, h = 445) {
    const g = G(parent, { x, y });
    mk('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 24, fill: '#101a22', stroke: C.edge, 'stroke-width': 3 }, g);

    // وضع 1: الاتزان الحراري
    const eqG = G(g, {});
    const bHot = beaker(eqG, 355, 22, 165, 210, { liquidFrac: 0.72, liquidColor: C.energy, liquidOpacity: 0.55 });
    const bCold = beaker(eqG, 125, 22, 165, 210, { liquidFrac: 0.72, liquidColor: C.liquid, liquidOpacity: 0.55 });
    const tHotLbl = T(eqG, '80°C', { x: 355, y: -108, size: 30, fill: C.energy, weight: 800, anchor: 'middle' });
    const tColdLbl = T(eqG, '30°C', { x: 125, y: -108, size: 30, fill: C.liquid, weight: 800, anchor: 'middle' });
    T(eqG, 'كتلة A (ساخن)', { x: 355, y: 158, size: 22, fill: C.chalk, weight: 700, anchor: 'middle' });
    T(eqG, 'كتلة B (بارد)', { x: 125, y: 158, size: 22, fill: C.chalk, weight: 700, anchor: 'middle' });
    const arrowHeat = sciArrow(eqG, 290, 22, 190, 22, C.solid, 'حرارة', { ly: -20, size: 20 });
    void bHot; void bCold;

    // منحنى التقارب للاتزان الحراري
    const gx = -265, gy = 10, gw = 490, gh = 300;
    mk('rect', { x: gx - gw / 2, y: gy - gh / 2, width: gw, height: gh, rx: 18, fill: '#0d161d', stroke: C.edge, 'stroke-width': 2 }, eqG);
    const ox = gx - gw / 2 + 54, oy = gy + gh / 2 - 42, pw = gw - 82, ph = gh - 84;
    mk('line', { x1: ox, y1: oy, x2: ox + pw, y2: oy, stroke: C.dim, 'stroke-width': 2.5 }, eqG);
    mk('line', { x1: ox, y1: oy, x2: ox, y2: oy - ph, stroke: C.dim, 'stroke-width': 2.5 }, eqG);
    T(eqG, 'الوصول إلى الاتزان الحراري', { x: gx, y: gy - gh / 2 + 28, size: 21, fill: C.chalk, weight: 700, anchor: 'middle' });
    const eqLine = mk('line', { x1: ox, x2: ox + pw, stroke: C.gas, 'stroke-width': 2, 'stroke-dasharray': '7 6' }, eqG);
    const pHot = mk('path', { fill: 'none', stroke: C.energy, 'stroke-width': 4.5, 'stroke-linecap': 'round' }, eqG);
    const pCold = mk('path', { fill: 'none', stroke: C.liquid, 'stroke-width': 4.5, 'stroke-linecap': 'round' }, eqG);
    const eqBadge = T(eqG, 'T_eq = 55°C', { x: gx, y: gy + gh / 2 - 12, size: 20, fill: C.gas, weight: 700, anchor: 'middle' });

    // وضع 2: سباق التوصيل الحراري
    const RODS = {
      diamond: { k: 1.0, name: 'الماس', col: '#a8e6ff', note: 'أعلى عنصر طبيعي توصيلاً للحرارة' },
      silver: { k: 0.78, name: 'الفضة', col: '#d8e4ec', note: 'ممتازة لتبريد الإلكترونيات الدقيقة' },
      copper: { k: 0.65, name: 'النحاس', col: '#e08e5a', note: 'موصل جيد وشائع في أواني الطهي' },
      iron: { k: 0.28, name: 'الحديد', col: '#9aa8b8', note: 'توصيلية متوسطة مقارنة بالنحاس' },
      glass: { k: 0.06, name: 'الزجاج', col: '#80c4d9', note: 'ضعيف التوصيل للحرارة' },
      wood: { k: 0.02, name: 'الخشب', col: '#a67b5b', note: 'عازل حراري ممتاز للمقابض' },
    };
    const rodG = G(g, { o: 0 });
    const rodBar = mk('rect', { x: -380, y: -28, width: 680, height: 56, rx: 14, fill: '#e08e5a', stroke: '#fff', 'stroke-width': 2.5 }, rodG);
    const rodTitle = T(rodG, 'ساق النحاس', { x: -40, y: -112, size: 30, fill: '#e08e5a', weight: 800, anchor: 'middle' });
    const rodNote = T(rodG, 'موصل جيد وشائع في أواني الطهي', { x: -40, y: -74, size: 21, fill: C.dim, weight: 600, anchor: 'middle' });
    const flame = mk('path', { d: 'M 332 76 Q 302 28 332 -28 Q 362 28 332 76 Z', fill: '#ff7043', stroke: '#ffe066', 'stroke-width': 2.5 }, rodG);
    const pins = Array.from({ length: 4 }, (_, i) => {
      const px = 210 - i * 165;
      const el = mk('line', { x1: px, y1: 28, x2: px, y2: 78, stroke: '#ffe066', 'stroke-width': 7, 'stroke-linecap': 'round' }, rodG);
      const wax = mk('circle', { cx: px, cy: 28, r: 8, fill: '#f3f1ea' }, rodG);
      T(rodG, String(i + 1), { x: px, y: -42, size: 20, fill: C.chalk, weight: 700, anchor: 'middle' });
      return { el, wax, px, idx: i };
    });
    const pinStat = T(rodG, 'الدبابيس الساقطة: 0 / 4', { x: -40, y: 158, size: 24, fill: C.gas, weight: 700, anchor: 'middle' });

    let st = { mode: 'eq', tHot: 80, tCold: 30, mix: 0, mat: 'copper', heatTime: 35 };

    function yT(temp) { return oy - (Math.max(0, Math.min(100, temp)) / 100) * ph; }

    function apply() {
      eqG.setAttribute('opacity', st.mode === 'eq' ? '1' : '0');
      rodG.setAttribute('opacity', st.mode === 'rod' ? '1' : '0');

      if (st.mode === 'eq') {
        const teq = (st.tHot + st.tCold) / 2;
        const f = Math.max(0, Math.min(1, st.mix / 100));
        const curH = st.tHot + (teq - st.tHot) * f;
        const curC = st.tCold + (teq - st.tCold) * f;
        tHotLbl.textContent = `${curH.toFixed(1).replace(/\.0$/, '')}°C`;
        tColdLbl.textContent = `${curC.toFixed(1).replace(/\.0$/, '')}°C`;
        eqBadge.textContent = `درجة الاتزان الحراري (T_eq) = ${teq.toFixed(1).replace(/\.0$/, '')}°C`;
        arrowHeat.setAttribute('opacity', f >= 0.99 ? '0.15' : '1');

        const ye = yT(teq);
        eqLine.setAttribute('y1', ye.toFixed(1));
        eqLine.setAttribute('y2', ye.toFixed(1));
        let dH = '', dC = '';
        for (let i = 0; i <= 20; i++) {
          const u = (i / 20) * f;
          const ease = 1 - Math.pow(1 - u, 2.2);
          const x0 = ox + u * pw;
          const th = st.tHot + (teq - st.tHot) * ease;
          const tc = st.tCold + (teq - st.tCold) * ease;
          dH += (i === 0 ? 'M ' : 'L ') + `${x0.toFixed(1)} ${yT(th).toFixed(1)} `;
          dC += (i === 0 ? 'M ' : 'L ') + `${x0.toFixed(1)} ${yT(tc).toFixed(1)} `;
        }
        pHot.setAttribute('d', dH);
        pCold.setAttribute('d', dC);
      } else {
        const rod = RODS[st.mat] || RODS.copper;
        rodBar.setAttribute('fill', rod.col);
        rodTitle.textContent = `ساق ${rod.name}`;
        rodTitle.setAttribute('fill', rod.col);
        rodNote.textContent = rod.note;
        const reach = (st.heatTime / 100) * rod.k * 1.45;
        let dropped = 0;
        pins.forEach(p => {
          const thresh = (p.idx + 1) * 0.24;
          const isDrop = reach >= thresh;
          if (isDrop) dropped++;
          const dy = isDrop ? 68 : 0;
          p.el.setAttribute('transform', `translate(0, ${dy})`);
          p.el.setAttribute('stroke-opacity', isDrop ? '0.45' : '1');
          p.wax.setAttribute('fill-opacity', isDrop ? '0.2' : '0.95');
        });
        pinStat.textContent = `الدبابيس الساقطة: ${dropped} / 4` + (dropped === 0 && rod.k < 0.1 ? ' (عازل للحرارة!)' : '');
      }
    }

    function setState(next) {
      st = Object.assign({}, st, next || {});
      apply();
    }

    function update(t) {
      if (st.mode === 'rod') {
        const fs = 0.92 + Math.sin(t * 10) * 0.08;
        flame.setAttribute('transform', `translate(332, 70) scale(1, ${fs.toFixed(2)}) translate(-332, -70)`);
      }
    }

    apply();
    update(0);
    return { el: g, setState, update, RODS };
  }

  // شكل (23) إناء يغلي على لهب يجمع الطرق الثلاث (ch04 - q2 pickEls)
  function potAllModes(parent, x, y) {
    const g = G(parent, { x, y });
    // اللهب بالأسفل
    const fl1 = mk('path', { d: 'M -80 155 Q -55 110 -30 155 Q 0 92 30 155 Q 55 110 80 155 Z', fill: '#ff7043', stroke: '#ffe066', 'stroke-width': 2 }, g);
    // المنطقة 0: الإشعاع الحراري أسفل الإناء
    const zRad = G(g, {});
    const waves = [-65, 0, 65].map(wx => mk('path', { fill: 'none', stroke: '#ffb74d', 'stroke-width': 4, 'stroke-linecap': 'round' }, zRad));
    T(zRad, 'المنطقة (أ)', { x: -165, y: 122, size: 22, fill: C.solid, weight: 700, anchor: 'middle' });

    // جسم الإناء والماء بداخله
    mk('rect', { x: -130, y: -62, width: 260, height: 146, rx: 14, fill: '#2c3d4d', stroke: '#8fb0c7', 'stroke-width': 4 }, g);
    mk('rect', { x: -120, y: -38, width: 240, height: 112, rx: 8, fill: '#1b6d9e', 'fill-opacity': 0.72 }, g);

    // المنطقة 1: تيارات الحمل داخل الماء
    const zConv = G(g, {});
    mk('path', { d: 'M -52 54 C -52 -18, 52 -18, 52 54', fill: 'none', stroke: '#ff8a65', 'stroke-width': 5, 'stroke-dasharray': '10 7', 'stroke-linecap': 'round' }, zConv);
    const cdots = Array.from({ length: 6 }, (_, i) => ({
      el: mk('circle', { r: 7.5, fill: i % 2 ? '#ff6b6b' : '#4db6e5' }, zConv), ph: i / 6,
    }));
    T(zConv, 'المنطقة (ب)', { x: 0, y: -88, size: 22, fill: C.liquid, weight: 700, anchor: 'middle' });

    // المنطقة 2: مقبض معدني جانبي (توصيل)
    const zCond = G(g, {});
    mk('rect', { x: 130, y: -42, width: 175, height: 28, rx: 10, fill: '#d97e4a', stroke: '#ffe0b2', 'stroke-width': 2.5 }, zCond);
    T(zCond, 'المنطقة (ج)', { x: 220, y: -64, size: 22, fill: C.energy, weight: 700, anchor: 'middle' });

    return {
      el: g,
      zones: [
        { el: zRad, box: [x - 115, y + 86, 230, 82], label: 'المنطقة (أ) أسفل الإناء فوق اللهب' },
        { el: zConv, box: [x - 118, y - 48, 236, 128], label: 'المنطقة (ب) داخل الماء في الإناء' },
        { el: zCond, box: [x + 126, y - 54, 188, 56], label: 'المنطقة (ج) المقبض المعدني الجانبي' },
      ],
      update(t) {
        waves.forEach((wp, i) => {
          const wx = (i - 1) * 65;
          const shift = Math.sin(t * 7 + i) * 6;
          wp.setAttribute('d', `M ${wx + shift} 118 Q ${wx - shift} 104 ${wx + shift} 90`);
        });
        fl1.setAttribute('transform', `scale(1, ${(0.95 + Math.sin(t * 10) * 0.05).toFixed(2)})`);
        cdots.forEach(d => {
          const u = (t * 0.35 + d.ph) % 1;
          const ang = u * Math.PI * 2;
          d.el.setAttribute('cx', (Math.cos(ang) * 72).toFixed(1));
          d.el.setAttribute('cy', (18 + Math.sin(ang) * 34).toFixed(1));
          d.el.setAttribute('fill', Math.sin(ang) < 0 ? '#ff6b6b' : '#4db6e5');
        });
      },
    };
  }

  // مختبر دلائل التفاعل الكيميائي (ch05 - lab)
  function reactionLab(parent, x, y, w = 1120, h = 445) {
    const g = G(parent, { x, y });
    mk('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 24, fill: '#101a22', stroke: C.edge, 'stroke-width': 3 }, g);

    const RXNS = {
      precip: {
        title: 'تكوّن راسب (نشاط 2)',
        eq: 'NaCl(aq) + AgNO₃(aq) → AgCl(s)↓ + NaNO₃(aq)',
        evidence: 'راسب أبيض من AgCl يتحول بنفسجياً في ضوء الشمس',
        col: C.chalk,
      },
      color: {
        title: 'تغيّر اللون (نشاط 3)',
        eq: 'Zn(s) + CuSO₄(aq) → ZnSO₄(aq) + Cu(s)',
        evidence: 'يزول اللون الأزرق ويترسّب النحاس بلون بني محمر',
        col: C.liquid,
      },
      gas: {
        title: 'تصاعد غاز (نشاط 4)',
        eq: 'Mg(s) + 2HCl(dil) → MgCl₂(aq) + H₂(g)↑',
        evidence: 'فقاعات سريعة من غاز الهيدروجين H₂',
        col: C.gas,
      },
      light: {
        title: 'انبعاث ضوء وحرارة (نشاط 5)',
        eq: '2Mg(s) + O₂(g) —Δ→ 2MgO(s)',
        evidence: 'ضوء أبيض مبهر ومسحوق أبيض من أكسيد الماغنسيوم',
        col: C.solid,
      },
    };

    // أنبوبة / وعاء التفاعل على اليمين
    const tx = 270, ty = 16;
    const tube = testTube(g, tx, ty, { w: 120, h: 280, liquidFrac: 0.62, liquidColor: C.liquid, liquidOpacity: 0.55, bubbles: true });
    const strip = mk('rect', { x: tx - 16, y: ty - 50, width: 32, height: 155, rx: 6, fill: '#a8b7c4', stroke: '#fff', 'stroke-width': 1.5, opacity: 0 }, g);
    const glow = mk('circle', { cx: tx, cy: ty - 10, r: 95, fill: '#ffffff', 'fill-opacity': 0 }, g);
    const glowCore = mk('circle', { cx: tx, cy: ty - 10, r: 42, fill: '#fff8c4', 'fill-opacity': 0 }, g);
    const sunBadge = badge(g, '☀ ضوء الشمس مفعّل', tx, ty - 178, '#ffe066', { w: 230, h: 42, size: 18, o: 0 });
    const bubbles = Array.from({ length: 10 }, (_, i) => ({
      el: mk('circle', { r: 4 + (i % 3) * 1.8, fill: '#e8fff5', 'fill-opacity': 0 }, g),
      bx: tx - 36 + (i % 5) * 18, ph: i * 0.21,
    }));

    // لوحة البيانات على اليسار
    const lx = -195;
    mk('rect', { x: lx - 315, y: -170, width: 630, height: 340, rx: 22, fill: '#15222d', stroke: C.edge, 'stroke-width': 2.5 }, g);
    const rTitle = T(g, '', { x: lx, y: -116, size: 30, fill: C.solid, weight: 800, anchor: 'middle' });
    const eqBox = mk('rect', { x: lx - 280, y: -80, width: 560, height: 64, rx: 14, fill: '#0c151c', stroke: C.liquid, 'stroke-width': 2 }, g);
    const rEq = T(g, '', { x: lx, y: -40, size: 22, fill: C.chalk, weight: 700, anchor: 'middle' });
    rEq.setAttribute('direction', 'ltr');
    const rEv = T(g, '', { x: lx, y: 34, size: 21, fill: C.gas, weight: 700, anchor: 'middle' });
    const rStage = T(g, '', { x: lx, y: 92, size: 22, fill: C.solid, weight: 700, anchor: 'middle' });
    mk('rect', { x: lx - 240, y: 118, width: 480, height: 22, rx: 11, fill: '#0c151c' }, g);
    const progBar = mk('rect', { x: lx + 240, y: 118, width: 0, height: 22, rx: 11, fill: C.gas }, g);
    void eqBox;

    let st = { rxn: 'precip', prog: 70, sun: false };

    function apply() {
      const info = RXNS[st.rxn] || RXNS.precip;
      const f = Math.max(0, Math.min(1, st.prog / 100));
      rTitle.textContent = info.title;
      rTitle.setAttribute('fill', info.col);
      rEq.textContent = info.eq;
      rEv.textContent = info.evidence;
      rStage.textContent = f < 0.2 ? 'بداية خلط المتفاعلات' : f < 0.75 ? 'كسر الروابط وتكوين روابط جديدة...' : 'اكتمل التفاعل وظهرت النواتج ✓';
      const bw = 480 * f;
      progBar.setAttribute('x', (lx + 240 - bw).toFixed(1));
      progBar.setAttribute('width', bw.toFixed(1));
      progBar.setAttribute('fill', info.col);

      sunBadge.setAttribute('opacity', st.rxn === 'precip' && st.sun ? '1' : '0');
      strip.setAttribute('opacity', st.rxn === 'color' || st.rxn === 'gas' ? '1' : '0');
      tube.el.setAttribute('opacity', st.rxn === 'light' ? '0.2' : '1');
      glow.setAttribute('fill-opacity', '0');
      glowCore.setAttribute('fill-opacity', '0');

      if (st.rxn === 'precip') {
        tube.setLiquid('#7fc7e8', 0.35);
        const pCol = st.sun && f > 0.3 ? '#b57cff' : '#f3f1ea';
        tube.setPrecip(pCol, f * 0.96);
      } else if (st.rxn === 'color') {
        tube.setLiquid(f < 0.35 ? '#2095f2' : f < 0.7 ? '#75b9de' : '#d2e6f0', f < 0.7 ? 0.68 : 0.25);
        tube.setPrecip('#b85c38', f * 0.92);
        strip.setAttribute('fill', f > 0.45 ? '#b85c38' : '#a8b7c4');
      } else if (st.rxn === 'gas') {
        tube.setLiquid('#a8e6cf', 0.36);
        tube.setPrecip('#ffffff', 0);
        strip.setAttribute('fill', '#d0dbe3');
      } else {
        tube.setLiquid('#ffffff', 0);
        tube.setPrecip('#f3f1ea', f > 0.75 ? 0.95 : 0);
      }
    }

    function setState(next) {
      st = Object.assign({}, st, next || {});
      apply();
    }

    function update(t) {
      const f = Math.max(0, Math.min(1, st.prog / 100));
      bubbles.forEach(b => {
        if (st.rxn === 'gas' && f > 0.1) {
          const u = (t * (0.6 + f * 0.7) + b.ph) % 1;
          b.el.setAttribute('cx', (b.bx + Math.sin(t * 6 + b.ph * 8) * 6).toFixed(1));
          b.el.setAttribute('cy', (ty + 115 - u * 210).toFixed(1));
          b.el.setAttribute('fill-opacity', (f * 0.88 * (1 - u * 0.65)).toFixed(2));
        } else {
          b.el.setAttribute('fill-opacity', '0');
        }
      });
      if (st.rxn === 'light' && f > 0.15) {
        const pulse = 0.85 + 0.15 * Math.sin(t * 14);
        glow.setAttribute('fill-opacity', (f * 0.42 * pulse).toFixed(2));
        glow.setAttribute('r', (70 + f * 58 * pulse).toFixed(1));
        glowCore.setAttribute('fill-opacity', (f * 0.95 * pulse).toFixed(2));
        glowCore.setAttribute('r', (24 + f * 26 * pulse).toFixed(1));
      } else {
        glow.setAttribute('fill-opacity', '0');
        glowCore.setAttribute('fill-opacity', '0');
      }
    }

    apply();
    update(0);
    return { el: g, setState, update, RXNS };
  }

  // مختبر وزن المعادلة الكيميائية (ch06 - lab)
  function balanceLab(parent, x, y, w = 1140, h = 445) {
    const g = G(parent, { x, y });
    mk('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 24, fill: '#101a22', stroke: C.edge, 'stroke-width': 3 }, g);

    const EQS = {
      ammonia: {
        title: 'تكوين غاز النشادر (الأمونيا)',
        syms: ['N₂(g)', 'H₂(g)', 'NH₃(g)'],
        elems: [
          { sym: 'N', col: C.liquid, L: (a) => 2 * a, R: (a, b, c) => c },
          { sym: 'H', col: C.chalk, L: (a, b) => 2 * b, R: (a, b, c) => 3 * c },
        ],
        target: [1, 3, 2],
      },
      magnesium: {
        title: 'احتراق شريط الماغنسيوم',
        syms: ['Mg(s)', 'O₂(g)', 'MgO(s)'],
        elems: [
          { sym: 'Mg', col: C.solid, L: (a) => a, R: (a, b, c) => c },
          { sym: 'O', col: C.energy, L: (a, b) => 2 * b, R: (a, b, c) => c },
        ],
        target: [2, 1, 2],
      },
      water: {
        title: 'تفاعل تكوين الماء',
        syms: ['H₂(g)', 'O₂(g)', 'H₂O(l)'],
        elems: [
          { sym: 'H', col: C.chalk, L: (a) => 2 * a, R: (a, b, c) => 2 * c },
          { sym: 'O', col: C.energy, L: (a, b) => 2 * b, R: (a, b, c) => c },
        ],
        target: [2, 1, 2],
      },
    };

    const titleTx = T(g, '', { x: 0, y: -172, size: 28, fill: C.solid, weight: 800, anchor: 'middle' });
    mk('rect', { x: -460, y: -140, width: 920, height: 100, rx: 18, fill: '#0b141c', stroke: C.liquid, 'stroke-width': 2.5 }, g);
    const eqTx = T(g, '', { x: 0, y: -76, size: 42, fill: C.chalk, weight: 800, anchor: 'middle' });
    eqTx.setAttribute('direction', 'ltr');

    const rows = [0, 1].map(i => {
      const y0 = 10 + i * 74;
      mk('rect', { x: -440, y: y0 - 26, width: 880, height: 54, rx: 14, fill: '#16232e', stroke: C.edge, 'stroke-width': 2 }, g);
      const lbl = T(g, '', { x: 0, y: y0 + 8, size: 24, fill: C.chalk, weight: 800, anchor: 'middle' });
      const lTx = T(g, '', { x: -245, y: y0 + 8, size: 22, fill: C.liquid, weight: 700, anchor: 'middle' });
      const rTx = T(g, '', { x: 245, y: y0 + 8, size: 22, fill: C.solid, weight: 700, anchor: 'middle' });
      const stDot = T(g, '', { x: 395, y: y0 + 9, size: 26, fill: C.gas, weight: 800, anchor: 'middle' });
      return { lbl, lTx, rTx, stDot };
    });

    const statusBadge = badge(g, '', 0, 162, C.gas, { w: 720, h: 58, size: 24 });
    const statusTx = statusBadge.querySelector('text');
    const statusRect = statusBadge.querySelector('rect');

    let st = { eq: 'ammonia', c1: 1, c2: 1, c3: 1 };

    function isBalanced(s) {
      const e = EQS[s.eq] || EQS.ammonia;
      return e.elems.every(el => el.L(s.c1, s.c2, s.c3) === el.R(s.c1, s.c2, s.c3));
    }

    function apply() {
      const e = EQS[st.eq] || EQS.ammonia;
      const fmtC = n => n === 1 ? '' : String(n);
      titleTx.textContent = e.title;
      eqTx.textContent = `${fmtC(st.c1)}${e.syms[0]}  +  ${fmtC(st.c2)}${e.syms[1]}   →   ${fmtC(st.c3)}${e.syms[2]}`;
      let allOk = true;
      e.elems.forEach((el, i) => {
        const lv = el.L(st.c1, st.c2, st.c3);
        const rv = el.R(st.c1, st.c2, st.c3);
        const ok = lv === rv;
        if (!ok) allOk = false;
        rows[i].lbl.textContent = `ذرات العنصر (${el.sym})`;
        rows[i].lbl.setAttribute('fill', el.col);
        rows[i].lTx.textContent = `المتفاعلات (يسار): ${lv}`;
        rows[i].rTx.textContent = `النواتج (يمين): ${rv}`;
        rows[i].stDot.textContent = ok ? '✓' : '≠';
        rows[i].stDot.setAttribute('fill', ok ? C.gas : C.energy);
      });
      if (statusTx) statusTx.textContent = allOk ? '✓ المعادلة موزونة (تحقّق قانون بقاء الكتلة!)' : '✕ غير موزونة — عدّل المعاملات حتى تتساوى الذرات';
      if (statusRect) statusRect.setAttribute('stroke', allOk ? C.gas : C.energy);
    }

    function setState(next) {
      st = Object.assign({}, st, next || {});
      apply();
    }

    apply();
    return { el: g, setState, update() {}, isBalanced, EQS };
  }

  // مختبر الكشف عن المغذيات (ch07 - lab)
  function nutritionLab(parent, x, y, w = 1120, h = 445) {
    const g = G(parent, { x, y });
    mk('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 24, fill: '#101a22', stroke: C.edge, 'stroke-width': 3 }, g);

    const FOODS = {
      glucose: { name: 'محلول الجلوكوز (سكر أحادي)', match: 'benedict', posColor: '#e55934', posLabel: 'أحمر برتقالي (تركيز مرتفع ✓)', note: 'بندكت الأزرق يتحول أخضر → برتقالي → أحمر مع التسخين' },
      starch: { name: 'نصف ثمرة بطاطس (نشا)', match: 'iodine', posColor: '#1b2b6b', posLabel: 'أزرق قاتم ✓', note: 'محلول اليود البني المصفر يتحول أزرق قاتم مع النشا' },
      fat: { name: 'صفار البيض (دهون)', match: 'sudan', posColor: '#d62828', posLabel: 'طبقة حمراء على السطح ✓', note: 'سودان 4 يكون طبقة حمراء مع الدهون والزيوت' },
      protein: { name: 'زلال البيض (بروتين)', match: 'biuret', posColor: '#8338ec', posLabel: 'بنفسجي ✓', note: 'بيوريت الأزرق يتحول إلى بنفسجي مع البروتينات' },
    };
    const REAGS = {
      benedict: { name: 'بندكت الأزرق + حمام مائي', baseCol: '#2196f3' },
      iodine: { name: 'محلول اليود البني المصفر', baseCol: '#d49a2a' },
      sudan: { name: 'محلول سودان 4', baseCol: '#a63a3a' },
      biuret: { name: 'محلول بيوريت الأزرق', baseCol: '#3d7be8' },
    };

    const tube = testTube(g, 285, 22, { w: 120, h: 270, liquidFrac: 0.62, liquidColor: '#2196f3', liquidOpacity: 0.78 });
    const ringTop = mk('rect', { x: 230, y: -42, width: 110, height: 22, rx: 6, fill: '#d62828', opacity: 0 }, g);
    T(g, 'أنبوبة الاختبار', { x: 285, y: 184, size: 22, fill: C.dim, weight: 700, anchor: 'middle' });

    const lx = -190;
    mk('rect', { x: lx - 315, y: -165, width: 630, height: 330, rx: 22, fill: '#15222d', stroke: C.edge, 'stroke-width': 2.5 }, g);
    const fLbl = T(g, '', { x: lx, y: -108, size: 27, fill: C.solid, weight: 800, anchor: 'middle' });
    const rLbl = T(g, '', { x: lx, y: -56, size: 23, fill: C.liquid, weight: 700, anchor: 'middle' });
    const resBadge = badge(g, '', lx, 32, C.gas, { w: 550, h: 74, size: 24 });
    const resTx = resBadge.querySelector('text');
    const resRect = resBadge.querySelector('rect');
    const noteTx = T(g, '', { x: lx, y: 118, size: 20, fill: C.dim, weight: 600, anchor: 'middle' });

    let st = { food: 'glucose', reagent: 'benedict' };

    function result(s) {
      const f = FOODS[s.food] || FOODS.glucose;
      const r = REAGS[s.reagent] || REAGS.benedict;
      const hit = f.match === s.reagent;
      return { f, r, hit, label: hit ? `نتيجة إيجابية: ${f.posLabel}` : 'نتيجة سلبية: لا يتغير لون الكاشف!' };
    }

    function apply() {
      const { f, r, hit, label } = result(st);
      fLbl.textContent = `العينة: ${f.name}`;
      rLbl.textContent = `الكاشف: ${r.name}`;
      if (resTx) resTx.textContent = label;
      if (resRect) resRect.setAttribute('stroke', hit ? C.gas : C.energy);
      noteTx.textContent = hit ? f.note : 'جرّب الكاشف المناسب لهذه المادة الغذائية!';
      if (hit && st.food === 'fat') {
        tube.setLiquid('#e9ecef', 0.35);
        ringTop.setAttribute('opacity', '0.95');
      } else {
        ringTop.setAttribute('opacity', '0');
        tube.setLiquid(hit ? f.posColor : r.baseCol, hit ? 0.88 : 0.65);
      }
    }

    function setState(next) {
      st = Object.assign({}, st, next || {});
      apply();
    }

    apply();
    return { el: g, setState, update() {}, result };
  }

  // مختبر العوامل المؤثرة في معدل البناء الضوئي (ch08 - lab)
  function photoLab(parent, x, y, w = 1140, h = 445) {
    const g = G(parent, { x, y });
    mk('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 24, fill: '#101a22', stroke: C.edge, 'stroke-width': 3 }, g);

    const cp = chloroplast(g, 240, -10, 440, 240);
    const beam = mk('polygon', { points: '90,-195 390,-195 330,-80 150,-80', fill: '#ffe066', 'fill-opacity': 0.14 }, g);
    const cpLbl = T(g, 'البلاستيدة الخضراء (الجرانا + الستروما)', { x: 240, y: 158, size: 22, fill: C.gas, weight: 700, anchor: 'middle' });
    void cpLbl;

    const lx = -245;
    mk('rect', { x: lx - 265, y: -165, width: 530, height: 330, rx: 22, fill: '#15222d', stroke: C.edge, 'stroke-width': 2.5 }, g);
    T(g, 'معدل عملية البناء الضوئي', { x: lx, y: -116, size: 26, fill: C.chalk, weight: 800, anchor: 'middle' });
    const rateVal = T(g, '75%', { x: lx, y: -48, size: 54, fill: C.gas, weight: 800, anchor: 'middle' });
    mk('rect', { x: lx - 220, y: -12, width: 440, height: 32, rx: 16, fill: '#0b141c' }, g);
    const rateBar = mk('rect', { x: lx + 220, y: -12, width: 330, height: 32, rx: 16, fill: C.gas }, g);
    const note1 = T(g, '', { x: lx, y: 66, size: 20, fill: C.solid, weight: 700, anchor: 'middle' });
    const note2 = T(g, '', { x: lx, y: 108, size: 19, fill: C.dim, weight: 600, anchor: 'middle' });

    let st = { temp: 20, co2: 10, light: 80, color: 'white' };

    function calcRate(s) {
      const tScore = s.temp <= 20
        ? Math.max(0.1, s.temp / 20)
        : s.temp <= 30 ? 1 - (s.temp - 20) * 0.025
        : Math.max(0.05, 0.75 - (s.temp - 30) * 0.05);
      const cScore = Math.min(1, s.co2 / 10);
      const lScore = Math.min(1, s.light / 75);
      const colFactor = s.color === 'green' ? 0.12 : s.color === 'red' ? 0.92 : s.color === 'blue' ? 0.95 : 1.0;
      return Math.round(Math.max(0, Math.min(100, tScore * cScore * lScore * colFactor * 100)));
    }

    function apply() {
      const rate = calcRate(st);
      const beamCols = { white: '#fff8d6', red: '#ff5c5c', blue: '#4db6e5', green: '#52d197' };
      beam.setAttribute('fill', beamCols[st.color] || '#fff8d6');
      beam.setAttribute('fill-opacity', (0.04 + (st.light / 100) * 0.2).toFixed(2));
      rateVal.textContent = `${rate}%`;
      const col = rate >= 70 ? C.gas : rate >= 35 ? C.solid : C.energy;
      rateVal.setAttribute('fill', col);
      const bw = 440 * (rate / 100);
      rateBar.setAttribute('x', (lx + 220 - bw).toFixed(1));
      rateBar.setAttribute('width', bw.toFixed(1));
      rateBar.setAttribute('fill', col);

      note1.textContent = st.color === 'green'
        ? 'الكلوروفيل يعكس الأخضر ولا يمتصه ← يتوقف البناء الضوئي!'
        : st.temp > 35 ? 'حرارة مرتفعة جداً تقلل كفاءة الإنزيمات!'
        : st.co2 >= 10 ? 'تركيز CO₂ وصل للتشبع الأمثل (0.10%)'
        : `الدرجة المثلى: 20°C · CO₂ الأمثل: 0.10%`;
      note2.textContent = '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂';
    }

    function setState(next) {
      st = Object.assign({}, st, next || {});
      apply();
    }

    function update(t) {
      cp.update(t, calcRate(st) / 100);
    }

    apply();
    update(0);
    return { el: g, setState, update, calcRate };
  }

  // مختبر التبادل الغازي والتنفس الخلوي (ch09 - lab)
  function respLab(parent, x, y, w = 1120, h = 445) {
    const g = G(parent, { x, y });
    mk('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 24, fill: '#101a22', stroke: C.edge, 'stroke-width': 3 }, g);

    // ناقوس زجاجي مع نبات + كاشف على اليمين
    const bx = 285;
    const sky = mk('rect', { x: bx - 210, y: -175, width: 420, height: 350, rx: 20, fill: '#1b3042', stroke: C.edge, 'stroke-width': 2 }, g);
    const orb = mk('circle', { cx: bx + 148, cy: -118, r: 28, fill: '#ffe066' }, g);
    mk('path', { d: `M ${bx - 155} 125 A 155 220 0 0 1 ${bx + 155} 125 Z`, fill: 'rgba(180,224,248,0.1)', stroke: C.glassStroke, 'stroke-width': 4 }, g);
    // نبات بسيط داخل الناقوس
    mk('rect', { x: bx - 95, y: 78, width: 70, height: 46, rx: 8, fill: '#a6653e' }, g);
    mk('line', { x1: bx - 60, y1: 78, x2: bx - 60, y2: -10, stroke: '#52d197', 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
    mk('ellipse', { cx: bx - 88, cy: 26, rx: 28, ry: 14, fill: '#3ca370', transform: `rotate(-25 ${bx - 88} 26)` }, g);
    mk('ellipse', { cx: bx - 32, cy: 12, rx: 28, ry: 14, fill: '#52d197', transform: `rotate(25 ${bx - 32} 12)` }, g);
    mk('ellipse', { cx: bx - 60, cy: -22, rx: 18, ry: 26, fill: '#52d197' }, g);

    // كأس الكاشف بجانب النبات
    const bk = beaker(g, bx + 65, 76, 86, 94, { liquidFrac: 0.65, liquidColor: '#d0efff', liquidOpacity: 0.55 });
    const gasTxt = T(g, 'O₂ ↑  |  CO₂ ↓', { x: bx - 44, y: -135, size: 21, fill: C.gas, weight: 800, anchor: 'middle' });

    const lx = -255;
    mk('rect', { x: lx - 265, y: -165, width: 530, height: 330, rx: 22, fill: '#15222d', stroke: C.edge, 'stroke-width': 2.5 }, g);
    const rTime = T(g, '', { x: lx, y: -105, size: 26, fill: C.solid, weight: 800, anchor: 'middle' });
    const rReag = T(g, '', { x: lx, y: -55, size: 22, fill: C.liquid, weight: 700, anchor: 'middle' });
    const resB = badge(g, '', lx, 34, C.gas, { w: 475, h: 78, size: 21 });
    const resTx = resB.querySelector('text');
    const resRect = resB.querySelector('rect');
    const noteTx = T(g, '', { x: lx, y: 120, size: 19, fill: C.dim, weight: 600, anchor: 'middle' });

    let st = { time: 'night', reagent: 'lime' };

    function describe(s) {
      if (s.reagent === 'soda') {
        return {
          title: 'الجير الصودي يمتص كل CO₂!',
          note: s.time === 'day' ? 'يتوقف البناء الضوئي رغم وجود الضوء لغياب CO₂' : 'يتنفس النبات ليلاً وينطلق CO₂ لكنه يُمتص فوراً',
          col: '#f2e8cf', bg: C.solid,
        };
      }
      if (s.reagent === 'lime') {
        return s.time === 'night'
          ? { title: 'يتعكر ماء الجير الرائق (لون أبيض)!', note: 'التنفس الخلوي مستمر ليلاً ← ينطلق CO₂', col: '#e8eaed', bg: C.chalk }
          : { title: 'يبقى ماء الجير رائقاً وشفافاً', note: 'النبات يستهلك CO₂ في البناء الضوئي نهاراً', col: '#7ec8eb', bg: C.gas };
      }
      return s.time === 'night'
        ? { title: 'يزول لون أزرق الميثيلين (عديم اللون)', note: 'لأن النبات يستهلك O₂ في التنفس ولا ينتجه ليلاً', col: '#dbe4ea', bg: C.energy }
        : { title: 'يبقى أزرق الميثيلين بلونه الأزرق!', note: 'لأن البناء الضوئي ينتج O₂ نهاراً', col: '#1e88e5', bg: C.liquid };
    }

    function apply() {
      const d = describe(st);
      sky.setAttribute('fill', st.time === 'day' ? '#244b66' : '#0b1420');
      orb.setAttribute('fill', st.time === 'day' ? '#ffe066' : '#dce6f2');
      gasTxt.textContent = st.time === 'day' ? 'نهاراً: يأخذ CO₂ ويُطلق O₂' : 'ليلاً: يأخذ O₂ ويُطلق CO₂';
      gasTxt.setAttribute('fill', st.time === 'day' ? C.gas : C.solid);
      bk.setColor(d.col, st.reagent === 'lime' && st.time === 'night' ? 0.92 : 0.72);
      rTime.textContent = st.time === 'day' ? 'الحالة: نهاراً (ضوء الشمس موجود)' : 'الحالة: ليلاً (ظلام تام)';
      rReag.textContent = `الكاشف: ${{ lime: 'ماء الجير الرائق', mb: 'أزرق الميثيلين', soda: 'الجير الصودي' }[st.reagent]}`;
      if (resTx) resTx.textContent = d.title;
      if (resRect) resRect.setAttribute('stroke', d.bg);
      noteTx.textContent = d.note;
    }

    function setState(next) {
      st = Object.assign({}, st, next || {});
      apply();
    }

    apply();
    return { el: g, setState, update() {}, describe };
  }

  // مختبر حركة الصفائح التكتونية (ch10 - lab)
  function plateLab(parent, x, y, w = 1120, h = 445) {
    const g = G(parent, { x, y });
    mk('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 24, fill: '#101a22', stroke: C.edge, 'stroke-width': 3 }, g);
    // طبقة الوشاح/الأسينوسفير
    mk('rect', { x: -w / 2 + 24, y: 26, width: w - 48, height: 170, rx: 16, fill: '#5c221b' }, g);
    mk('rect', { x: -w / 2 + 24, y: 80, width: w - 48, height: 116, rx: 12, fill: '#8c2d1d', 'fill-opacity': 0.7 }, g);
    T(g, 'الأسينوسفير (صهارة منصهرة وتيارات حمل)', { x: 0, y: 170, size: 22, fill: '#ffb380', weight: 700, anchor: 'middle' });

    const pL = G(g, {});
    const pR = G(g, {});
    const extra = G(g, {});
    const title = T(g, '', { x: 0, y: -172, size: 30, fill: C.solid, weight: 800, anchor: 'middle' });
    const desc = T(g, '', { x: 0, y: -132, size: 22, fill: C.chalk, weight: 600, anchor: 'middle' });

    const rectL = mk('rect', { x: -460, y: -32, width: 420, height: 64, rx: 10, fill: '#6c7d6e', stroke: '#b8c9ba', 'stroke-width': 3 }, pL);
    const rectR = mk('rect', { x: 40, y: -32, width: 420, height: 64, rx: 10, fill: '#7f6e5b', stroke: '#d6c2ab', 'stroke-width': 3 }, pR);
    const sea = mk('rect', { x: -40, y: -18, width: 80, height: 50, rx: 6, fill: C.liquid, 'fill-opacity': 0.75 }, extra);
    const magma = mk('polygon', { points: '-26,160 26,160 44,24 -44,24', fill: '#ff6b4a', 'fill-opacity': 0.85 }, extra);
    const mountain = mk('polygon', { points: '-140,-32 -40,-108 35,-64 110,-118 190,-32', fill: '#8c7e6d', stroke: '#e8dccb', 'stroke-width': 2.5, opacity: 0 }, extra);
    const faultLine = mk('line', { x1: 0, y1: -90, x2: 0, y2: 110, stroke: C.energy, 'stroke-width': 6, 'stroke-dasharray': '12 8', opacity: 0 }, extra);

    let st = { kind: 'div', timeMyr: 45 };

    function apply() {
      const f = Math.max(0, Math.min(1, st.timeMyr / 100));
      pL.setAttribute('transform', 'translate(0,0)');
      pR.setAttribute('transform', 'translate(0,0)');
      sea.setAttribute('opacity', '0');
      magma.setAttribute('opacity', '0');
      mountain.setAttribute('opacity', '0');
      faultLine.setAttribute('opacity', '0');

      if (st.kind === 'div') {
        title.textContent = 'حركة تباعدية (مثل نشأة البحر الأحمر)';
        title.setAttribute('fill', C.gas);
        desc.textContent = 'تبتعد الصفيحتان بتيارات حمل صاعدة ← تتكون قشرة محيطية جديدة';
        const d = f * 105;
        pL.setAttribute('transform', `translate(${(-d).toFixed(1)}, 0)`);
        pR.setAttribute('transform', `translate(${d.toFixed(1)}, 0)`);
        sea.setAttribute('opacity', '1');
        sea.setAttribute('x', (-40 - d).toFixed(1));
        sea.setAttribute('width', (80 + d * 2).toFixed(1));
        magma.setAttribute('opacity', '0.9');
        rectL.setAttribute('fill', '#6c7d6e');
        rectR.setAttribute('fill', '#6c7d6e');
      } else if (st.kind === 'conv_cc') {
        title.textContent = 'حركة تقاربية قارية-قارية (جبال الهيمالايا)';
        title.setAttribute('fill', C.solid);
        desc.textContent = 'تصطدم صفيحتان قاريتان فترتفع الصخور لتكوّن أعلى سلاسل جبلية';
        const d = f * 55;
        pL.setAttribute('transform', `translate(${d.toFixed(1)}, 0)`);
        pR.setAttribute('transform', `translate(${(-d).toFixed(1)}, 0)`);
        mountain.setAttribute('opacity', String(Math.min(1, 0.25 + f * 0.85)));
        mountain.setAttribute('transform', `translate(0, ${((1 - f) * 48).toFixed(1)}) scale(1, ${(0.45 + f * 0.7).toFixed(2)})`);
        rectL.setAttribute('fill', '#7f6e5b');
        rectR.setAttribute('fill', '#7f6e5b');
      } else if (st.kind === 'conv_oc') {
        title.textContent = 'تقارب محيطي-قاري (جبال الأنديز + براكين)';
        title.setAttribute('fill', C.energy);
        desc.textContent = 'تغوص الصفيحة المحيطية الأعلى كثافة أسفل القارية فتنصهر وتنشأ براكين';
        const d = f * 65;
        pL.setAttribute('transform', `translate(${d.toFixed(1)}, ${(d * 0.9).toFixed(1)}) rotate(${(f * 14).toFixed(1)} 0 0)`);
        rectL.setAttribute('fill', '#355c78');
        rectR.setAttribute('fill', '#7f6e5b');
        mountain.setAttribute('opacity', String(Math.min(1, 0.3 + f * 0.75)));
        magma.setAttribute('opacity', String(0.35 + f * 0.6));
      } else {
        title.textContent = 'حركة تطاحنية / انزلاقية (صدع سان أندرياس)';
        title.setAttribute('fill', C.plasma);
        desc.textContent = 'تتحرك الصفيحتان جنباً إلى جنب مسببةً صدوعاً طويلة وزلازل عنيفة';
        const d = (f - 0.5) * 90;
        pL.setAttribute('transform', `translate(0, ${(-d * 0.45).toFixed(1)})`);
        pR.setAttribute('transform', `translate(0, ${(d * 0.45).toFixed(1)})`);
        faultLine.setAttribute('opacity', '1');
        rectL.setAttribute('fill', '#6c7d6e');
        rectR.setAttribute('fill', '#7f6e5b');
      }
    }

    function setState(next) {
      st = Object.assign({}, st, next || {});
      apply();
    }

    apply();
    return { el: g, setState, update() {} };
  }

  // مختبر خواص المعادن وأنواع التربة (ch11 - lab)
  function mineralLab(parent, x, y, w = 1120, h = 445) {
    const g = G(parent, { x, y });
    mk('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 24, fill: '#101a22', stroke: C.edge, 'stroke-width': 3 }, g);

    const MINS = {
      quartz: { name: 'الكوارتز (Quartz)', trans: 1, col: '#c77dff', cls: 'معدن ✓ (متبلر)', kind: 'سيليكات · شفاف · ألوانه حسب الشوائب' },
      mica: { name: 'الميكا (Mica)', trans: 0.45, col: '#d4b895', cls: 'معدن ✓ (متبلر)', kind: 'سيليكات · نصف شفاف · صفائحي' },
      talc: { name: 'التلك (Talc)', trans: 0.06, col: '#d8e2dc', cls: 'معدن ✓ (متبلر)', kind: 'غير شفاف (معتم) · ملمس صابوني' },
      halite: { name: 'الهاليت (ملح الطعام)', trans: 0.8, col: '#e8f7ff', cls: 'معدن ✓ (شبكة مكعبة)', kind: 'يتكوّن من Na⁺ و Cl⁻ بنظام بلوري' },
      opal: { name: 'الأوبال (Opal)', trans: 0.35, col: '#7ec8eb', cls: 'شبه معدن ✕ (غير متبلر!)', kind: 'له تركيب محدد لكنه يفتقد النظام البلوري' },
      galena: { name: 'الجالينا (Galena)', trans: 0.05, col: '#9aa8b8', cls: 'معدن ✓ (بريق فلزي)', kind: 'استخدمه المصريون القدماء في كحل العين' },
    };

    const mG = G(g, {});
    const beamIn = mk('rect', { x: 40, y: -22, width: 170, height: 44, rx: 8, fill: '#ffe066', 'fill-opacity': 0.45 }, mG);
    const beamOut = mk('rect', { x: 310, y: -22, width: 170, height: 44, rx: 8, fill: '#ffe066', 'fill-opacity': 0.45 }, mG);
    T(mG, 'مصدر ضوء', { x: 80, y: -42, size: 19, fill: '#ffe066', weight: 700, anchor: 'middle' });
    const stone = mk('polygon', { points: '260,-78 320,-42 320,56 260,82 200,56 200,-42', fill: '#c77dff', 'fill-opacity': 0.6, stroke: '#fff', 'stroke-width': 3 }, mG);
    const trLbl = T(mG, 'الشفافية: شفاف', { x: 260, y: 128, size: 22, fill: C.chalk, weight: 700, anchor: 'middle' });
    void beamIn;

    const lx = -240;
    mk('rect', { x: lx - 260, y: -155, width: 520, height: 310, rx: 22, fill: '#15222d', stroke: C.edge, 'stroke-width': 2.5 }, mG);
    const mName = T(mG, '', { x: lx, y: -92, size: 30, fill: C.solid, weight: 800, anchor: 'middle' });
    const mBadge = badge(mG, '', lx, -10, C.gas, { w: 430, h: 66, size: 24 });
    const mBTx = mBadge.querySelector('text');
    const mBRect = mBadge.querySelector('rect');
    const mNote = T(mG, '', { x: lx, y: 88, size: 21, fill: C.dim, weight: 600, anchor: 'middle' });

    const sG = G(g, { o: 0 });
    const topSoil = mk('rect', { x: -420, y: -120, width: 840, height: 110, rx: 14, fill: '#6f4e37', stroke: '#c7a485', 'stroke-width': 3 }, sG);
    const bedRock = mk('rect', { x: -420, y: 10, width: 840, height: 115, rx: 14, fill: '#4a5568', stroke: '#9aa8b8', 'stroke-width': 3 }, sG);
    const sTopTx = T(sG, '', { x: 0, y: -56, size: 28, fill: C.chalk, weight: 800, anchor: 'middle' });
    const sBedTx = T(sG, '', { x: 0, y: 76, size: 26, fill: C.chalk, weight: 700, anchor: 'middle' });
    const sCmp = T(sG, '', { x: 0, y: 162, size: 26, fill: C.gas, weight: 800, anchor: 'middle' });

    let st = { mode: 'mineral', mineral: 'quartz', soil: 'delta' };

    function apply() {
      mG.setAttribute('opacity', st.mode === 'mineral' ? '1' : '0');
      sG.setAttribute('opacity', st.mode === 'soil' ? '1' : '0');
      if (st.mode === 'mineral') {
        const info = MINS[st.mineral] || MINS.quartz;
        mName.textContent = info.name;
        mName.setAttribute('fill', info.col);
        if (mBTx) mBTx.textContent = info.cls;
        if (mBRect) mBRect.setAttribute('stroke', info.cls.includes('شبه') ? C.energy : C.gas);
        mNote.textContent = info.kind;
        stone.setAttribute('fill', info.col);
        stone.setAttribute('fill-opacity', info.trans > 0.7 ? '0.45' : info.trans > 0.2 ? '0.72' : '0.96');
        beamOut.setAttribute('fill-opacity', (info.trans * 0.5).toFixed(2));
        trLbl.textContent = info.trans >= 0.7 ? 'يمر معظم الضوء (شفاف)' : info.trans >= 0.25 ? 'يمر جزء من الضوء (نصف شفاف)' : 'لا يمر الضوء (معتم)';
      } else {
        const isDelta = st.soil === 'delta';
        topSoil.setAttribute('fill', isDelta ? '#5c4033' : '#b89f78');
        bedRock.setAttribute('fill', isDelta ? '#4a5568' : '#a88d65');
        sTopTx.textContent = isDelta ? 'تربة دلتا النيل (منقولة من هضبة الحبشة)' : 'تربة مريوط والواحات (محلية / متبقية)';
        sBedTx.textContent = isDelta ? 'الصخر الأصلي أسفلها (مختلف كيميائياً)' : 'الصخر الرملي / الجيري الأصلي (نفس التركيب)';
        sCmp.textContent = isDelta ? 'تختلف كيميائياً عن الصخر الذي تعلوه ≠' : 'تشبه كيميائياً الصخر الأصلي أسفلها =';
        sCmp.setAttribute('fill', isDelta ? C.solid : C.gas);
      }
    }

    function setState(next) {
      st = Object.assign({}, st, next || {});
      apply();
    }

    apply();
    return { el: g, setState, update() {}, MINS };
  }

  return { C, badge, sciArrow, beaker, iceDish, pouringLiquid, balloon, syringe, plasticBottle, particleBox, brownianBox, plasmaChamber, chloroplast, mitochondria, tectonicScene, crystalLattice, graphBox, testTube, moleculeScene, scaleBalance, thermometer, heatModes, particleLab, heatingLab, evapCompare, specificHeatLab, heatTransferLab, potAllModes, reactionLab, balanceLab, nutritionLab, photoLab, respLab, plateLab, mineralLab };
})();
