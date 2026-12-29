// رسوم تخطيطية لوحدات كتاب الرياضيات (viewBox 0 0 600 180)
'use strict';
(() => {
  let k = 0;
  const P = (d, cls = '', extra = '') => `<path class="d ${cls}" pathLength="1" style="--k:${k++}" d="${d}" ${extra}/>`;
  const C = (cx, cy, r, cls = '') => `<circle class="d ${cls}" pathLength="1" style="--k:${k++}" cx="${cx}" cy="${cy}" r="${r}"/>`;
  const F = (cx, cy, r, cls = '', extra = '') => `<circle class="t ${cls}" style="--k:${k++}" cx="${cx}" cy="${cy}" r="${r}" fill="currentColor" stroke="none" ${extra}/>`;
  const reset = s => { k = 0; return s; };

  window.UNIT_ART = [
    // الوحدة الأولى: خط الأعداد ومجموعات الأعداد المتداخلة
    reset(
      P('M210 128h310') +
      P('M510 121l10 7-10 7', 'a') +
      P('M250 120v16M310 120v16M370 120v16M430 120v16M490 120v16', 'faint') +
      P('M310 128h120', 'a', 'stroke-width="4"') +
      C(310, 128, 7, 'a') +
      F(430, 128, 7, 'orbit') +
      `<ellipse class="d faint" pathLength="1" style="--k:${k++}" cx="365" cy="64" rx="76" ry="34"/>` +
      `<ellipse class="d a" pathLength="1" style="--k:${k++}" cx="348" cy="64" rx="46" ry="22"/>` +
      C(338, 64, 11) +
      F(418, 64, 4.5, 'a')
    ),
    // الوحدة الثانية: بلاطات الجبر والتحليل الهندسي
    reset(
      P('M270 38h104v104H270z') +
      P('M270 102h104M334 38v104', 'a') +
      P('M406 54h46v46h-46z', 'faint') +
      P('M466 54h22v46h-22z', 'a') +
      P('M406 112h46v22h-46z', 'a') +
      F(477, 123, 5, 'orbit') +
      P('M390 144c26-22 60-22 86 0', 'faint')
    ),
    // الوحدة الثالثة: مثلث قائم مع مربعات فيثاغورس وتوازي
    reset(
      P('M280 132h90v-66z') +
      P('M356 132v-14h14', 'a') +
      P('M280 132v28h90v-28', 'faint') +
      P('M370 66h28v66h-28', 'a') +
      P('M445 64h100M445 112h100', 'faint') +
      P('M465 138l58-100', 'a') +
      C(480, 112, 6, 'a') +
      C(508, 64, 6)
    ),
    // الوحدة الرابعة: محاور وأعمدة تكرارية ومنحنى متجمع صاعد
    reset(
      P('M250 142h270M250 142V36') +
      P('M282 142v-36h26v36M324 142v-58h26v58M366 142v-46h26v46M408 142v-74h26v74M450 142v-28h26v28', 'faint') +
      P('M272 134q58-8 106-44t116-50', 'a') +
      F(272, 134, 4.5, 'a') + F(378, 90, 4.5, 'a') + F(494, 40, 5.5, 'orbit')
    ),
  ];
})();
