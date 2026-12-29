// Vector unit headers for English Grade 8 Term 1 (viewBox 0 0 600 180)
'use strict';
(() => {
  let k = 0;
  const P = (d, cls = '', extra = '') => `<path class="d ${cls}" pathLength="1" style="--k:${k++}" d="${d}" ${extra}/>`;
  const C = (cx, cy, r, cls = '') => `<circle class="d ${cls}" pathLength="1" style="--k:${k++}" cx="${cx}" cy="${cy}" r="${r}"/>`;
  const F = (cx, cy, r, cls = '', extra = '') => `<circle class="t ${cls}" style="--k:${k++}" cx="${cx}" cy="${cy}" r="${r}" fill="currentColor" stroke="none" ${extra}/>`;
  const reset = s => { k = 0; return s; };

  window.UNIT_ART = [
    // Unit 1: Gen Alpha — smartphone, speech bubble, sound waves
    reset(
      P('M250 32h76v116h-76z', 'a') +
      P('M260 48h56v78h-56z', 'faint') +
      F(288, 137, 4, 'a') +
      P('M356 44h110c10 0 18 8 18 18v34c0 10-8 18-18 18h-58l-28 22v-22h-24c-10 0-18-8-18-18V62c0-10 8-18 18-18z') +
      P('M378 72h68M378 90h46', 'a') +
      C(520, 82, 22, 'faint') + F(520, 82, 5, 'orbit')
    ),
    // Unit 2: My Digital Footprint — shield, padlock, fingerprint arcs
    reset(
      P('M272 38l54-18 54 18v44c0 34-22 56-54 68-32-12-54-34-54-68z', 'a') +
      P('M308 88h36v30h-36z') +
      P('M316 88v-10a10 10 0 0 1 20 0v10') +
      P('M434 90a32 32 0 0 1 64 0', 'faint') +
      P('M444 90a22 22 0 0 1 44 0', 'a') +
      P('M454 90a12 12 0 0 1 24 0') +
      F(466, 94, 4, 'orbit')
    ),
    // Unit 3: Facing Challenges — mountain peaks, climbing path, summit flag
    reset(
      P('M220 144l72-92 52 62 56-76 92 106z') +
      P('M400 38V14', 'a') +
      P('M400 14l28 9-28 9', 'a') +
      P('M264 144c22-24 44-10 66-38 22-28 46-32 70-68', 'a') +
      F(400, 38, 5, 'orbit') +
      C(260, 56, 12, 'faint')
    ),
    // Unit 4: Art and Expression — palette, brush, framed canvas
    reset(
      P('M268 46c38 0 68 20 68 48 0 20-16 32-34 32h-16c-6 0-10 4-10 10 0 8-6 14-14 14-34 0-58-24-58-56 0-30 28-48 64-48z', 'a') +
      F(252, 82, 6, 'a') + F(278, 68, 6) + F(304, 78, 6, 'faint') +
      P('M388 38h118v98H388z') +
      P('M402 118l30-34 26 24 22-30 16 40', 'a') +
      C(474, 62, 7, 'a')
    ),
    // Unit 5: Around the World — globe, pyramid silhouette, compass
    reset(
      C(286, 90, 48, 'a') +
      P('M238 90h96M286 42v96', 'faint') +
      P('M250 66c22 10 50 10 72 0M250 114c22-10 50-10 72 0', 'faint') +
      P('M378 138l54-78 54 78z') +
      P('M432 60l18 78', 'a') +
      C(522, 66, 20, 'faint') +
      P('M522 48l6 18-6 18-6-18z', 'a')
    ),
    // Unit 6: Young Innovators — lightbulb, gears, sparkling star
    reset(
      P('M286 38a34 34 0 0 0-20 62v18h40v-18a34 34 0 0 0-20-62z', 'a') +
      P('M270 128h32M274 138h24') +
      P('M286 18v10M242 36l7 7M330 36l-7 7M230 78h10M332 78h10', 'faint') +
      C(430, 96, 30) + C(430, 96, 12, 'a') +
      P('M430 56v10M430 126v10M390 96h10M460 96h10', 'faint') +
      P('M514 48l5 15 15 5-15 5-5 15-5-15-15-5 15-5z', 'a') +
      F(514, 68, 4, 'orbit')
    ),
  ];
})();
