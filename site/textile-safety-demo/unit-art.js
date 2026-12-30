'use strict';
// رسومات تفاعلية مبسّطة لـ «مادة تجريبية: النسيج» (تروس ودرافيل صناعية + خوذة ودرع سلامة)
(function () {
  const ns = 'http://www.w3.org/2000/svg';
  function el(tag, attrs) {
    const n = document.createElementNS(ns, tag);
    if (attrs) Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, String(v)));
    return n;
  }

  function drawHero(svg, small) {
    if (!svg) return;
    svg.setAttribute('viewBox', '0 0 210 147');
    svg.innerHTML = '';

    // خلفية إطار لوحة السلامة
    svg.append(el('rect', { x: 8, y: 8, width: 194, height: 131, rx: 18, fill: '#121c27', stroke: '#f59e0b', 'stroke-width': small ? 4 : 3 }));

    // تروس ودرافيل متعاشقة
    const g1 = el('g', {});
    g1.append(el('circle', { cx: 74, cy: 74, r: 34, fill: '#192635', stroke: '#38bdf8', 'stroke-width': 6, 'stroke-dasharray': '12 7' }));
    g1.append(el('circle', { cx: 74, cy: 74, r: 16, fill: '#0b1118', stroke: '#f59e0b', 'stroke-width': 4 }));

    const g2 = el('g', {});
    g2.append(el('circle', { cx: 136, cy: 74, r: 34, fill: '#192635', stroke: '#34d399', 'stroke-width': 6, 'stroke-dasharray': '12 7' }));
    g2.append(el('circle', { cx: 136, cy: 74, r: 16, fill: '#0b1118', stroke: '#f59e0b', 'stroke-width': 4 }));

    // نقطة الانحشار الوسطى
    const nip = el('circle', { cx: 105, cy: 74, r: 9, fill: '#f87171', opacity: '0.92' });
    const nipRing = el('circle', { cx: 105, cy: 74, r: 16, fill: 'none', stroke: '#f87171', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' });

    // درع/قفل السلامة فوق النقطة
    const guard = el('path', { d: 'M62 30h86v12H62z', rx: 4, fill: '#34d399', opacity: '0.88' });
    const stripe = el('path', { d: 'M30 120h150', stroke: '#f59e0b', 'stroke-width': 5, 'stroke-dasharray': '12 8' });

    svg.append(g1, g2, nipRing, nip, guard, stripe);
  }

  function init() {
    drawHero(document.getElementById('guide'), false);
    drawHero(document.getElementById('guideSmall'), true);
    document.querySelectorAll('.unit .art').forEach(box => {
      box.innerHTML = `<svg viewBox="0 0 280 90" width="240" height="78" aria-hidden="true">
        <rect x="6" y="8" width="268" height="74" rx="14" fill="#121c27" stroke="#2e445c" stroke-width="2"/>
        <circle cx="88" cy="45" r="24" fill="#192635" stroke="#38bdf8" stroke-width="4" stroke-dasharray="9 6"/>
        <circle cx="136" cy="45" r="24" fill="#192635" stroke="#34d399" stroke-width="4" stroke-dasharray="9 6"/>
        <circle cx="112" cy="45" r="6" fill="#f87171"/>
        <rect x="180" y="25" width="70" height="40" rx="10" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="2"/>
        <text x="215" y="50" text-anchor="middle" fill="#fde68a" font-size="14" font-weight="800">LOTO</text>
      </svg>`;
    });
  }

  window.UnitArt = { init };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
