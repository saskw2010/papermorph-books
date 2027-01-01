// Vector unit headers for Linear Algebra and Geometry (viewBox 0 0 600 180)
'use strict';
(() => {
  let k = 0;
  const P = (d, cls = '', extra = '') => `<path class="d ${cls}" pathLength="1" style="--k:${k++}" d="${d}" ${extra}/>`;
  const C = (cx, cy, r, cls = '') => `<circle class="d ${cls}" pathLength="1" style="--k:${k++}" cx="${cx}" cy="${cy}" r="${r}"/>`;
  const F = (cx, cy, r, cls = '') => `<circle class="t ${cls}" style="--k:${k++}" cx="${cx}" cy="${cy}" r="${r}" fill="currentColor" stroke="none"/>`;
  const reset = s => { k = 0; return s; };
  const arrow = (x, y, a, b) => {
    const L = Math.hypot(a - x, b - y), u = (a - x) / L, v = (b - y) / L;
    return `M${x} ${y}L${a} ${b}M${(a - u * 12 - v * 7).toFixed(1)} ${(b - v * 12 + u * 7).toFixed(1)}L${a} ${b}L${(a - u * 12 + v * 7).toFixed(1)} ${(b - v * 12 - u * 7).toFixed(1)}`;
  };
  // the parentheses of a matrix, and dots for its entries
  const paren = (x, y, w, h) => P(`M${x + 12} ${y}q-16 ${h / 2} 0 ${h}M${x + w - 12} ${y}q16 ${h / 2} 0 ${h}`, 'a');
  window.UNIT_ART = [
    // 1 Linear systems: two lines that meet, and the staircase of pivots
    reset(
      P('M232 148H372M244 160V30', 'faint') + P('M250 44L360 156', 'a') + P('M238 128L370 66') + F(308, 96, 6, 'orbit') +
      paren(420, 34, 150, 116) + P('M436 38V72H474V106H512V142H552') + F(455, 56, 4) + F(493, 89, 4) + F(531, 124, 4)
    ),
    // 2 Vectors: two arrows, their sum and the lattice they span
    reset(
      P('M258 150L398 122M282 102L422 74M306 54L446 26M258 150L306 54M328 136L376 40M398 122L446 26', 'faint') +
      P(arrow(258, 150, 328, 136), 'a') + P(arrow(258, 150, 282, 102)) + P(arrow(258, 150, 444, 29), 'a') + F(258, 150, 5, 'orbit')
    ),
    // 3 Linear transformations: a square grid becomes a slanted one
    reset(
      P('M232 54h96v96h-96zM264 54v96M296 54v96M232 86h96M232 118h96', 'faint') + P(arrow(232, 150, 264, 150), 'a') + P(arrow(232, 150, 232, 118)) +
      P('M350 102c18 -18 38 -18 56 0m-4 -14l4 14l-14 2') +
      P('M424 150L520 130L560 46L464 66ZM456 143L496 59M488 137L528 53M437 122L533 102M451 94L547 74', 'faint') + P(arrow(424, 150, 456, 143), 'a') + P(arrow(424, 150, 437, 122))
    ),
    // 4 Determinants: the parallelogram whose area is |det A|
    reset(
      paren(232, 44, 110, 94) + F(266, 70, 4) + F(310, 70, 4) + F(266, 112, 4) + F(310, 112, 4) + P('M262 66L314 116', 'faint') + P('M314 66L262 116', 'faint') +
      P('M392 148L508 128L556 50L440 70Z', 'a') + P(arrow(392, 148, 506, 128)) + P(arrow(392, 148, 438, 73)) + P('M420 140L466 66M450 135L496 61M480 131L526 55', 'faint')
    ),
    // 5 Abstract spaces: the complex plane with a number and its conjugate
    reset(
      P('M244 92H388M312 164V18', 'faint') + C(312, 92, 56, 'faint') + P(arrow(312, 92, 352, 52), 'a') + P(arrow(312, 92, 352, 132)) + F(352, 52, 5, 'orbit') +
      P('M432 46h120v92h-120z', 'faint') + P('M444 120c20 -76 44 -76 56 -30s28 30 40 -30', 'a') + P('M444 74c30 50 64 50 96 14')
    ),
    // 6 Spectral theory: the circle becomes an ellipse along its eigenvectors
    reset(
      C(286, 92, 40, 'faint') + P(arrow(286, 92, 314, 64), 'a') + P(arrow(286, 92, 258, 64)) + P('M346 92h34m-10 -8l10 8l-10 8') +
P('M530.6 35.4a80 30 -45 1 1 -113.2 113.2a80 30 -45 1 1 113.2 -113.2', 'faint') + P(arrow(474, 92, 529, 37), 'a') + P(arrow(474, 92, 454, 72)) + F(474, 92, 5, 'orbit')
    ),
  ];
})();
