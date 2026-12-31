// Vector unit headers for Antibiotics — CPS Summary (PEBC Part I) (viewBox 0 0 600 180)
'use strict';
(() => {
  let k = 0;
  const P = (d, cls = '', extra = '') => `<path class="d ${cls}" pathLength="1" style="--k:${k++}" d="${d}" ${extra}/>`;
  const C = (cx, cy, r, cls = '') => `<circle class="d ${cls}" pathLength="1" style="--k:${k++}" cx="${cx}" cy="${cy}" r="${r}"/>`;
  const F = (cx, cy, r, cls = '', extra = '') => `<circle class="t ${cls}" style="--k:${k++}" cx="${cx}" cy="${cy}" r="${r}" fill="currentColor" stroke="none" ${extra}/>`;
  const reset = s => { k = 0; return s; };

  window.UNIT_ART = [
    // Unit 1: Principles & Beta-Lactams — Beta-lactam ring, shield, IV drip capsule
    reset(
      P('M258 64h64v64h-64z', 'a') +
      P('M272 64V44M308 64V44', 'faint') +
      P('M322 64l36-20 34 20v40l-34 24-36-24z') +
      P('M290 128v20h68v-20', 'faint') +
      P('M430 40l46-16 46 16v42c0 32-19 52-46 64-27-12-46-32-46-64z', 'a') +
      P('M458 84l14 14 26-28') +
      F(476, 36, 4, 'orbit')
    ),
    // Unit 2: Ribosomal & DNA Inhibitors — 30S/50S subunits + DNA double helix
    reset(
      P('M244 86c0-26 30-42 64-42s64 16 64 42c0 16-18 26-64 26s-64-10-64-26z', 'a') +
      P('M256 118c0 18 24 30 52 30s52-12 52-30') +
      P('M232 104h152', 'faint') +
      P('M422 36c28 18 52 34 52 54s-24 36-52 54', 'a') +
      P('M474 36c-28 18-52 34-52 54s24 36 52 54') +
      P('M430 54h36M432 90h32M430 126h36', 'faint') +
      F(308, 72, 5, 'orbit')
    ),
    // Unit 3: Resistant Gram-Positive, UTI/Anaerobe & Master Matrix — capsule + spectrum radar
    reset(
      P('M234 114l48-48a24 24 0 0 1 34 34l-48 48a24 24 0 0 1-34-34z', 'a') +
      P('M258 90l34 34') +
      C(422, 92, 52, 'faint') +
      C(422, 92, 32, 'faint') +
      P('M422 40v104M370 92h104', 'faint') +
      P('M422 54l32 22-12 42h-40l-14-40z', 'a') +
      F(422, 54, 4, 'orbit') + F(454, 76, 4) + F(442, 118, 4) + F(402, 118, 4) + F(388, 78, 4)
    ),
  ];
})();
