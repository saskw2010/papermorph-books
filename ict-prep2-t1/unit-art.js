// Vector unit headers for ICT Grade 8 Term 1 (viewBox 0 0 600 180)
'use strict';
(() => {
  let k = 0;
  const P = (d, cls = '', extra = '') => `<path class="d ${cls}" pathLength="1" style="--k:${k++}" d="${d}" ${extra}/>`;
  const C = (cx, cy, r, cls = '') => `<circle class="d ${cls}" pathLength="1" style="--k:${k++}" cx="${cx}" cy="${cy}" r="${r}"/>`;
  const F = (cx, cy, r, cls = '', extra = '') => `<circle class="t ${cls}" style="--k:${k++}" cx="${cx}" cy="${cy}" r="${r}" fill="currentColor" stroke="none" ${extra}/>`;
  const reset = s => { k = 0; return s; };

  window.UNIT_ART = [
    // Unit 1: AI chip, IoT nodes, cyber shield, and big data streams
    reset(
      P('M240 50h80v80h-80z') +
      P('M260 70h40v40h-40z', 'a') +
      P('M255 50V32M280 50V32M305 50V32M255 130v18M280 130v18M305 130v18', 'faint') +
      P('M240 68h-18M240 90h-18M240 112h-18M320 68h18M320 90h18M320 112h18', 'faint') +
      P('M370 90h50', 'a') +
      P('M430 56l44-16 44 16v36c0 28-18 46-44 56-26-10-44-28-44-56z', 'a') +
      P('M456 92l12 12 26-26') +
      F(280, 90, 6, 'orbit') +
      C(402, 56, 7) + C(402, 124, 7)
    ),
    // Unit 2: Responsive browser window, CSS layout grid, and AI prompt spark
    reset(
      P('M230 34h250v116H230z') +
      P('M230 62h250', 'a') +
      F(250, 48, 4, 'a') + F(268, 48, 4) + F(286, 48, 4, 'faint') +
      P('M250 80h74v52h-74z', 'faint') +
      P('M340 80h120v20H340z', 'a') +
      P('M340 112h54v20h-54z') +
      P('M406 112h54v20h-54z', 'faint') +
      P('M526 52l6 18 18 6-18 6-6 18-6-18-18-6 18-6z', 'a') +
      F(526, 76, 4.5, 'orbit')
    ),
  ];
})();
