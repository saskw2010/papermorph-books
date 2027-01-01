// Drawing kit for "Linear Algebra and Geometry": matrices whose rows really move, systems of equations,
// a coordinate plane, a 3-D view, and matrices inside question cards. Load it right after engine.js.
// Everything is exposed on one object, LA, so no chapter name can clash with it.
'use strict';

window.LA = (() => {
  // One meaning per colour, in every chapter.
  const C = {
    a: '#60a5fa',      // first vector, first equation, first column
    b: '#fb923c',      // second vector, second equation, second column
    c: '#34d399',      // third vector, third equation; also "correct"
    rhs: '#f472b6',    // constant terms, target vector
    pivot: '#fbbf24',  // pivots and the step being done now
    free: '#c084fc',   // free variables and parameters
    bad: '#fb7185',    // mistakes, inconsistent rows
    card: '#1c1938',
    line: '#37316a',
  };

  /* ---------- text ---------- */
  const canvas = document.createElement('canvas').getContext('2d');
  const width = (str, size, { font = UI, weight = 600 } = {}) => {
    canvas.font = `${weight} ${size}px ${font}`;
    return canvas.measureText(str).width;
  };
  const tx = (p, str, x, y, t0, { size = 28, fill = COL.chalk, anchor = 'middle', weight = 600, font = UI, dur = .45 } = {}) => {
    const e = T(p, str, { x, y, size, fill, anchor, weight, font, o: t0 === null ? 1 : 0 });
    if (t0 !== null) show(e, t0, dur);
    return e;
  };
  // mathematics: single letters turn italic (the engine's M)
  const mx = (p, parts, x, y, t0, { size = 38, fill = COL.chalk, anchor = 'middle', dur = .45 } = {}) => {
    const e = M(p, [].concat(parts), { x, y, size, fill, anchor, o: t0 === null ? 1 : 0 });
    if (t0 !== null) show(e, t0, dur);
    return e;
  };
  const wrapText = (str, w, size, opt) => {
    const out = [];
    let cur = '';
    for (const word of String(str).split(' ')) {
      const next = cur ? cur + ' ' + word : word;
      if (cur && width(next, size, opt) > w) { out.push(cur); cur = word; } else cur = next;
    }
    if (cur) out.push(cur);
    return out;
  };
  // a paragraph that wraps inside w; returns the group, with _h its height
  const para = (p, str, x, y, t0, { w = 600, size = 24, fill = COL.dim, anchor = 'start', weight = 500, lead = 1.38 } = {}) => {
    const g = G(p, { x, y, o: t0 === null ? 1 : 0 });
    const lines = wrapText(str, w, size, { weight });
    lines.forEach((ln, i) => T(g, ln, { x: 0, y: i * size * lead, size, fill, anchor, weight }));
    g._h = lines.length * size * lead;
    if (t0 !== null) show(g, t0, .45);
    return g;
  };
  const title = (p, str, t0 = .1, fill = COL.chalk) => tx(p, str, 800, 96, t0, { size: 40, weight: 700, fill });

  /* ---------- boxes ---------- */
  const card = (p, x, y, w, h, col, t0, { fill = C.card, rx = 18, sw = 2.4 } = {}) => {
    const g = G(p, { x, y, o: t0 === null ? 1 : 0 });
    mk('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx, fill, stroke: col, 'stroke-width': sw }, g);
    if (t0 !== null) show(g, t0, .45);
    return g;
  };
  const pill = (p, label, x, y, col, t0, { size = 22, math = false } = {}) => {
    const g = G(p, { x, y, o: t0 === null ? 1 : 0 });
    const rect = mk('rect', { rx: size * .95, fill: col, 'fill-opacity': .17, stroke: col, 'stroke-width': 2 }, g);
    const w = math
      ? M(g, [].concat(label), { y: size * .34, size, fill: col })._w
      : (T(g, label, { y: size * .34, size, fill: col, weight: 700, anchor: 'middle' }), width(label, size, { weight: 700 }));
    const W = w + size * 1.7, H = size * 1.9;
    for (const [k, v] of Object.entries({ x: -W / 2, y: -H / 2, width: W, height: H })) rect.setAttribute(k, v);
    g._w = W;
    if (t0 !== null) show(g, t0, .4);
    return g;
  };

  /* ---------- matrices on the stage ---------- */
  // rows: numbers or strings ('1/2' is set as a fraction). bar: index of the column the vertical line stands before.
  // colors: a column -> colour function or array. Every move takes its start time first.
  const SUB = '₀₁₂₃₄₅₆₇₈₉';
  const sub = n => String(n).replace(/\d/g, d => SUB[d]);
  const str = v => typeof v === 'number' ? String(v).replace('-', '−') : String(v).replace(/^-/, '−');
  function matrix(p, rows, { x = 800, y = 400, size = 42, cw = size * 1.85, rh = size * 1.5, bar = null, colors = null, name = null, o = 0, det = false } = {}) {   // det: straight bars, for a determinant
    const m = rows.length, n = rows[0].length, gap = bar === null ? 0 : size * .7;
    const W = n * cw + gap, H = m * rh, g = G(p, { x, y, o });
    const cx = j => -W / 2 + cw * (j + .5) + (bar !== null && j >= bar ? gap : 0);
    const ry = i => -H / 2 + rh * (i + .5);
    const colour = (j, i) => !colors ? COL.chalk : typeof colors === 'function' ? colors(j, i) : colors[j] || COL.chalk;
    const paren = s => path(g, det ? `M${s * (W / 2 + size * .05)} ${-H / 2 - 2}V${H / 2 + 2}` : `M${s * (W / 2 + size * .05)} ${-H / 2 - 4}Q${s * (W / 2 + size * .62)} 0 ${s * (W / 2 + size * .05)} ${H / 2 + 4}`, { stroke: COL.chalk, 'stroke-width': Math.max(2.5, size * .075) });
    const parens = [paren(-1), paren(1)];
    const barLine = bar === null ? null
      : path(g, `M${cx(bar) - cw / 2 - gap / 2} ${-H / 2}V${H / 2}`, { stroke: COL.dim, 'stroke-width': 2.5 });
    if (name) M(g, [].concat(name), { x: -W / 2 - size * .75, y: size * .32, size, anchor: 'end' });
    const glyph = (cell, v, fill, o = 1) => {
      const s = str(v), e = G(cell, { o }), k = s.match(/^(−?)(\d+)\/(\d+)$/);
      if (k) M(e, [k[1], F(k[2], k[3])], { y: size * .3, size, fill });
      else M(e, [s], { y: size * .33, size, fill });
      return e;
    };
    const line = [], cell = [], cur = [];
    rows.forEach((r, i) => {
      line[i] = G(g, { x: 0, y: ry(i) });
      cell[i] = r.map((_, j) => G(line[i], { x: cx(j), y: 0 }));
      cur[i] = r.map((v, j) => ({ v, e: glyph(cell[i][j], v, colour(j, i)) }));
    });
    const A = {
      g, W, H, size, cell, line, parens, barLine, cx, ry,
      get values() { return cur.map(r => r.map(c => c.v)); },
      show(t0, dur = .5) { show(g, t0, dur); return A; },
      // one entry becomes another where it stands
      set(i, j, v, t0, fill) {
        const old = cur[i][j].e, e = glyph(cell[i][j], v, fill?.col || fill || colour(j, i), 0);
        put(e, { s: .5 });
        tw(old, { o: 0, s: .5 }, t0, .22);
        tw(e, { o: 1, s: 1 }, t0 + .12, .32, back);
        cur[i][j] = { v, e };
      },
      setRow(i, vals, t0, fill) { vals.forEach((v, j) => { if (str(v) !== str(cur[i][j].v)) A.set(i, j, v, t0 + j * .05, typeof fill === 'function' ? fill(j) : fill); }); return A; },
      // Ri <-> Rk: the two rows change places
      swap(i, k, t0, dur = .9) {
        const a = line[i], b = line[k], ya = ry(i), yb = ry(k), d = size * .55;
        tw(a, { y: yb, x: d }, t0, dur * .5, io); tw(a, { x: 0 }, t0 + dur * .5, dur * .5, io);
        tw(b, { y: ya, x: -d }, t0, dur * .5, io); tw(b, { x: 0 }, t0 + dur * .5, dur * .5, io);
        [line[i], line[k]] = [line[k], line[i]]; [cell[i], cell[k]] = [cell[k], cell[i]]; [cur[i], cur[k]] = [cur[k], cur[i]];
        return A;
      },
      // Ri -> Ri + k Rs: row s, already multiplied by k, is written small in the gap beside row i, so both numbers of each
      // sum can be read together; at t0 + dur it drops into row i, which becomes vals
      add(i, s, scaled, vals, t0, { dur = 2.4, col = C.pivot } = {}) {
        const way = i > s ? 1 : -1, from = ry(s) + way * (rh * .5 + size * .06), to = ry(i) - way * (rh * .5 - size * .06);
        const ghost = G(g, { x: 0, y: from, o: 0 });
        mk('rect', { x: -W / 2 + 4, y: -size * .27, width: W - 8, height: size * .54, rx: size * .2, fill: col, 'fill-opacity': .16, stroke: 'none' }, ghost);
        scaled.forEach((v, j) => { const c = glyph(G(ghost, { x: cx(j), s: .5 }), typeof v === 'number' && v > 0 ? '+' + v : v, col); return c; });
        tw(ghost, { o: 1 }, t0, .3);
        if (Math.abs(to - from) > 2) { tw(ghost, { y: to }, t0 + .45, .7, io); tw(ghost, { o: .25 }, t0 + .45, .3); tw(ghost, { o: 1 }, t0 + .85, .3); }
        tw(ghost, { y: ry(i), o: 0 }, t0 + dur, .35, io);
        A.setRow(i, vals, t0 + dur + .12, v => vals[v] === 0 ? C.c : undefined);
        return t0 + dur + .8;
      },
      // the operation, written beside the row it changes
      op(i, label, t0, { until = null, side = 1, col = C.pivot, size: sz = size * .62 } = {}) {
        const e = pill(g, label, 0, 0, col, t0, { size: sz, math: true });
        put(e, { x: side * (W / 2 + size * 1 + e._w / 2), y: ry(i) });
        if (until !== null) hide(e, until, .3);
        return e;
      },
      ring(i, j, t0, { col = C.pivot, r = size * .6 } = {}) {
        const e = mk('circle', { r, fill: col, 'fill-opacity': .14, stroke: col, 'stroke-width': 3 }, null);
        cell[i][j].prepend(e);
        put(e, { o: 0, s: .4 });
        tw(e, { o: 1, s: 1 }, t0, .4, back);
        return e;
      },
      tint(cells, col, t0, dur = .35) {
        for (const [i, j] of cells) for (const t of cur[i][j].e.querySelectorAll('text')) tw(put(t, { c_fill: t.getAttribute('fill') }), { c_fill: col }, t0, dur);
        return A;
      },
      // the staircase under the pivots; cols[i] is the pivot column of row i
      stair(cols, t0, { col = C.pivot, dur = 1 } = {}) {
        const left = j => cx(j) - cw / 2;
        let d = `M${left(cols[0])} ${-H / 2}V${-H / 2 + rh}`;
        cols.forEach((c, i) => { d += `H${i + 1 < cols.length ? left(cols[i + 1]) : W / 2 - 4}`; if (i + 1 < cols.length) d += `V${-H / 2 + rh * (i + 2)}`; });
        const e = path(g, d, { stroke: col, 'stroke-width': 3.5 }, { d: 0 });
        draw(e, t0, dur);
        return e;
      },
      colBox(j0, j1, col, t0, label) {
        const x0 = cx(j0) - cw / 2 + 4, x1 = cx(j1) + cw / 2 - 4, e = G(g, { o: 0 });
        mk('rect', { x: x0, y: -H / 2 - 6, width: x1 - x0, height: H + 12, rx: 12, fill: col, 'fill-opacity': .1, stroke: col, 'stroke-width': 2, 'stroke-dasharray': '7 6' }, e);
        if (label) T(e, label, { x: (x0 + x1) / 2, y: H / 2 + size * .95, size: size * .56, fill: col, weight: 700, anchor: 'middle' });
        show(e, t0, .4);
        return e;
      },
    };
    return A;
  }

  /* ---------- systems of equations ---------- */
  // rows: one array of math strings per equation, one per column: ['2x', '+ y', '= 8']
  function system(p, rows, { x = 800, y = 400, size = 44, cw = size * 2, rh = size * 1.55, colors = null, brace = true, o = 0 } = {}) {
    const m = rows.length, n = rows[0].length, widths = Array.isArray(cw) ? cw : Array(n).fill(cw);
    const W = widths.reduce((a, b) => a + b, 0), H = m * rh, g = G(p, { x, y, o });
    const cx = j => -W / 2 + widths.slice(0, j).reduce((a, b) => a + b, 0) + widths[j];
    const ry = i => -H / 2 + rh * (i + .5);
    if (brace) path(g, `M${-W / 2 - 6} ${-H / 2}q-16 0 -16 20V-16q0 16 -14 16q14 0 14 16V${H / 2 - 20}q0 20 16 20`, { stroke: COL.dim, 'stroke-width': 3 });
    const line = [], cell = [];
    rows.forEach((r, i) => {
      line[i] = G(g, { x: 0, y: ry(i) });
      cell[i] = r.map((s, j) => s === '' ? G(line[i]) : M(line[i], [str(s).replace(/-/g, '−')], { x: cx(j), y: size * .33, size, anchor: 'end', fill: colors ? (typeof colors === 'function' ? colors(i, j) : colors[i]) : COL.chalk }));
    });
    return { g, W, H, line, cell, cx, ry, show(t0, dur = .5) { show(g, t0, dur); return this; } };
  }

  /* ---------- a coordinate plane ---------- */
  function plane(p, { cx = 800, cy = 450, u = 50, x0 = -5, x1 = 5, y0 = -4, y1 = 4, t0 = .1, labels = true, names = ['x', 'y'], every = 1 } = {}) {
    const X = v => cx + v * u, Y = v => cy - v * u, g = G(p, { o: 0 });
    let d = '';
    for (let v = Math.ceil(x0); v <= x1; v++) d += `M${X(v)} ${Y(y0)}V${Y(y1)}`;
    for (let v = Math.ceil(y0); v <= y1; v++) d += `M${X(x0)} ${Y(v)}H${X(x1)}`;
    path(g, d, { stroke: COL.faint, 'stroke-width': 1, 'stroke-opacity': .4 });
    const ax = { stroke: COL.dim, 'stroke-width': 2.6 };
    path(g, `M${X(x0) - 8} ${Y(0)}H${X(x1) + 22}m-11 -7l11 7l-11 7`, ax);
    path(g, `M${X(0)} ${Y(y0) + 8}V${Y(y1) - 22}m-7 11l7 -11l7 11`, ax);
    M(g, [names[0]], { x: X(x1) + 40, y: Y(0) + 8, size: 28, fill: COL.dim });
    M(g, [names[1]], { x: X(0), y: Y(y1) - 34, size: 28, fill: COL.dim });
    if (labels) {
      for (let v = Math.ceil(x0); v <= x1; v++) if (v && v % every === 0) T(g, str(v), { x: X(v), y: Y(0) + 27, size: 21, fill: COL.dim, font: MATH, anchor: 'middle' });
      for (let v = Math.ceil(y0); v <= y1; v++) if (v && v % every === 0) T(g, str(v), { x: X(0) - 13, y: Y(v) + 7, size: 21, fill: COL.dim, font: MATH, anchor: 'end' });
    }
    if (t0 === null) put(g, { o: 1 }); else show(g, t0, .5);
    const layer = G(p);
    // the part of ax + by = c inside the frame, as a path
    const cut = (a, b, c) => {
      const pts = [], eps = 1e-9, add = (x, y) => { if (x >= x0 - eps && x <= x1 + eps && y >= y0 - eps && y <= y1 + eps && !pts.some(q => Math.hypot(q[0] - x, q[1] - y) < 1e-6)) pts.push([x, y]); };
      if (Math.abs(b) > eps) { add(x0, (c - a * x0) / b); add(x1, (c - a * x1) / b); }
      if (Math.abs(a) > eps) { add((c - b * y0) / a, y0); add((c - b * y1) / a, y1); }
      return pts.length < 2 ? '' : `M${X(pts[0][0])} ${Y(pts[0][1])}L${X(pts[1][0])} ${Y(pts[1][1])}`;
    };
    const arrowPath = (xa, ya, xb, yb, h = 15) => {
      const ax = X(xa), ay = Y(ya), bx = X(xb), by = Y(yb), L = Math.hypot(bx - ax, by - ay);
      if (L < 1) return '';
      const ux = (bx - ax) / L, uy = (by - ay) / L, k = Math.min(h, L * .5);
      return `M${ax} ${ay}L${bx} ${by}M${bx - ux * k - uy * k * .55} ${by - uy * k + ux * k * .55}L${bx} ${by}L${bx - ux * k + uy * k * .55} ${by - uy * k - ux * k * .55}`;
    };
    const P2 = {
      g, layer, X, Y, u, cut, arrowPath, x0, x1, y0, y1,
      line(a, b, c, { col = C.a, t0 = 0, w = 4, dur = .8, dash } = {}) {
        const e = path(layer, cut(a, b, c), { stroke: col, 'stroke-width': w, ...(dash ? { 'stroke-dasharray': dash } : {}) }, dash ? { o: 0 } : { d: 0 });
        if (dash) show(e, t0, dur); else draw(e, t0, dur);
        e._abc = [a, b, c];
        return e;
      },
      // the line turns (or slides) to another equation; the drawing follows the algebra, not an angle
      turn(e, to, t0, dur = 1.6, ease = io) {
        const from = e._abc;
        prog(q => e.setAttribute('d', cut(...from.map((v, i) => v + (to[i] - v) * q))), t0, dur, ease);
        e._abc = to;
      },
      vec(x, y, { col = C.a, t0 = 0, from = [0, 0], w = 5, dur = .6, label, lx = 0, ly = 0, size = 32 } = {}) {
        const e = path(layer, '', { stroke: col, 'stroke-width': w }, { o: 0 });
        tw(e, { o: 1 }, t0, .08);
        prog(q => e.setAttribute('d', arrowPath(from[0], from[1], from[0] + x * q, from[1] + y * q)), t0, dur, out);
        if (label) { const L = Math.hypot(x, y) || 1; e._label = mx(layer, label, X(from[0] + x) + x / L * 26 + lx, Y(from[1] + y) - y / L * 26 + 9 + ly, t0 + dur * .7, { size, fill: col }); }
        return e;
      },
      pt(x, y, { col = C.pivot, t0 = 0, r = 9, label, lx = 0, ly = -20, size = 26 } = {}) {
        const e = G(layer, { x: X(x), y: Y(y), s: 0, o: 0 });
        mk('circle', { r, fill: col, stroke: COL.board, 'stroke-width': 2.5 }, e);
        if (label) M(e, [].concat(label), { x: lx, y: ly, size, fill: col });
        tw(e, { s: 1, o: 1 }, t0, .4, back);
        return e;
      },
      seg(xa, ya, xb, yb, { col = COL.dim, t0 = 0, w = 2.5, dash = '7 7' } = {}) {
        const e = path(layer, `M${X(xa)} ${Y(ya)}L${X(xb)} ${Y(yb)}`, { stroke: col, 'stroke-width': w, 'stroke-dasharray': dash }, { o: 0 });
        show(e, t0, .4);
        return e;
      },
      poly(pts, { col = C.a, t0 = 0, op = .2 } = {}) {
        const e = path(layer, 'M' + pts.map(q => `${X(q[0])} ${Y(q[1])}`).join('L') + 'Z', { stroke: 'none', fill: col, 'fill-opacity': op }, { o: 0 });
        show(e, t0, .5);
        return e;
      },
    };
    return P2;
  }

  /* ---------- a 3-D view ---------- */
  // x comes towards the reader, y goes right, z goes up (the usual textbook view); yaw and pitch in degrees.
  function space(p, { cx = 800, cy = 460, u = 50, yaw = 28, pitch = 20, len = 4, t0 = .1, names = ['x', 'y', 'z'], o = 0 } = {}) {
    const g = G(p, { o: t0 === null ? 1 : o });
    const V = { yaw, pitch };
    const at = (x, y, z) => {
      const a = V.yaw * Math.PI / 180, b = V.pitch * Math.PI / 180;
      const sx = y * Math.cos(a) - x * Math.sin(a), depth = x * Math.cos(a) + y * Math.sin(a);
      return [cx + sx * u, cy - z * u * Math.cos(b) + depth * u * Math.sin(b)];
    };
    const items = [];
    const redraw = () => items.forEach(f => f());
    const add = f => { items.push(f); f(); };
    const pts = list => 'M' + list.map(q => at(...q).map(v => v.toFixed(1)).join(' ')).join('L');
    const arrow = (a, b, h = 14) => {
      const [ax, ay] = at(...a), [bx, by] = at(...b), L = Math.hypot(bx - ax, by - ay);
      if (L < 1) return '';
      const ux = (bx - ax) / L, uy = (by - ay) / L, k = Math.min(h, L * .5);
      return `M${ax} ${ay}L${bx} ${by}M${bx - ux * k - uy * k * .5} ${by - uy * k + ux * k * .5}L${bx} ${by}L${bx - ux * k + uy * k * .5} ${by - uy * k - ux * k * .5}`;
    };
    [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((e, i) => {
      const l = path(g, '', { stroke: COL.dim, 'stroke-width': 2.4 }), s = G(g);
      M(s, [names[i]], { size: 26, fill: COL.dim });
      add(() => {
        l.setAttribute('d', arrow(e.map(v => -v * .6), e.map(v => v * len), 11));
        const [x, y] = at(...e.map(v => v * (len + .45)));
        put(s, { x, y: y + 8 });
      });
    });
    if (t0 !== null) show(g, t0, .5);
    return {
      g, at, redraw, view: V, pathOf: pts,
      vec(x, y, z, { col = C.a, t0 = 0, w = 5, label, dur = .6, size = 30, from = [0, 0, 0] } = {}) {
        const e = path(g, '', { stroke: col, 'stroke-width': w }, { o: t0 === null ? 1 : 0 });
        let q = t0 === null ? 1 : 0;
        const tip = () => [from[0] + x * q, from[1] + y * q, from[2] + z * q];
        add(() => e.setAttribute('d', arrow(from, tip())));
        if (t0 !== null) { tw(e, { o: 1 }, t0, .08); prog(k => { q = k; e.setAttribute('d', arrow(from, tip())); }, t0, dur, out); }
        if (label) { const s = mx(g, label, 0, 0, t0 === null ? null : t0 + dur * .7, { size, fill: col }); add(() => { const [X, Y] = at(from[0] + x * 1.12, from[1] + y * 1.12, from[2] + z * 1.12); put(s, { x: X, y: Y }); }); }
        return e;
      },
      seg(a, b, { col = COL.dim, t0 = 0, w = 3.5, dash, dur = .9 } = {}) {
        const e = path(g, '', { stroke: col, 'stroke-width': w, ...(dash ? { 'stroke-dasharray': dash } : {}) }, t0 === null ? {} : dash ? { o: 0 } : { d: 0 });
        add(() => e.setAttribute('d', pts([a, b])));
        if (t0 !== null) { if (dash) show(e, t0, .4); else draw(e, t0, dur); }
        return e;
      },
      poly(list, { col = C.a, t0 = 0, op = .2, edge = true } = {}) {
        const e = path(g, '', { fill: col, 'fill-opacity': op, stroke: edge ? col : 'none', 'stroke-width': 1.8 }, { o: t0 === null ? 1 : 0 });
        add(() => e.setAttribute('d', pts(list) + 'Z'));
        if (t0 !== null) show(e, t0, .6);
        return e;
      },
      // the piece of a plane o + s u + t v, for s and t in the two ranges
      sheet(o, u, v, { s = [-1, 1], t = [-1, 1], ...opt } = {}) {
        const c = (a, b) => o.map((q, i) => q + a * u[i] + b * v[i]);
        return this.poly([c(s[0], t[0]), c(s[1], t[0]), c(s[1], t[1]), c(s[0], t[1])], opt);
      },
      turn(yaw, t0, dur = 3) { const from = V.yaw0 ?? V.yaw; V.yaw0 = yaw; prog(k => { V.yaw = from + (yaw - from) * k; redraw(); }, t0, dur, io); },
      // a point that may move: where(t) gives its coordinates
      pt(pos, { col = C.pivot, t0 = 0, r = 9 } = {}) {
        const e = mk('circle', { r, fill: col, stroke: COL.board, 'stroke-width': 2.5 }, g);
        put(e, { o: t0 === null ? 1 : 0 });
        e._at = pos;
        add(() => { const [x, y] = at(...e._at); e.setAttribute('cx', x.toFixed(1)); e.setAttribute('cy', y.toFixed(1)); });
        e.move = q => { e._at = q; const [x, y] = at(...q); e.setAttribute('cx', x.toFixed(1)); e.setAttribute('cy', y.toFixed(1)); };
        if (t0 !== null) show(e, t0, .3);
        return e;
      },
    };
  }

  /* ---------- a linear map of the plane, seen on the grid ---------- */
  // P: a plane. The grid, a figure, the two unit arrows and any vector follow the matrix [[a, b], [c, d]].
  // .to(M, t0, dur, { turn: degrees }) moves to the matrix M (with turn: by a rotation); t0 null sets it at once.
  const FLAG = [[0, 0], [0, 3], [2, 3], [2, 2.4], [.6, 2.4], [.6, 1.8], [1.6, 1.8], [1.6, 1.2], [.6, 1.2], [.6, 0]];
  let clips = 0;
  function warp(P, { n = 8, fig = FLAG, col = C.free, grid = true, basis = true, ghost = true, t0 = 0, from = [[1, 0], [0, 1]], op = .3 } = {}) {
    const id = 'la-clip' + ++clips, outer = mk('g', {}, P.layer), cp = mk('clipPath', { id }, outer), g = G(outer, { o: t0 === null ? 1 : 0 });
    mk('rect', { x: P.X(P.x0), y: P.Y(P.y1), width: (P.x1 - P.x0) * P.u, height: (P.y1 - P.y0) * P.u }, cp);
    const inner = mk('g', { 'clip-path': `url(#${id})` }, g);
    const line = pts => 'M' + pts.map(q => `${P.X(q[0]).toFixed(1)} ${P.Y(q[1]).toFixed(1)}`).join('L');
    if (ghost && fig) path(inner, line(fig) + 'Z', { stroke: COL.faint, 'stroke-width': 2, 'stroke-dasharray': '6 6', fill: 'none' });
    const lines = grid ? path(inner, '', { stroke: col, 'stroke-width': 1.6, 'stroke-opacity': .45 }) : null;
    const shape = fig ? path(inner, '', { stroke: col, 'stroke-width': 3, fill: col, 'fill-opacity': op }) : null;
    const arrows = [], W = { g, M: from, now: from };
    const at = (M, [x, y]) => [M[0][0] * x + M[0][1] * y, M[1][0] * x + M[1][1] * y];
    W.set = M => {
      W.now = M;
      if (lines) { let d = ''; for (let v = -n; v <= n; v++) d += line([at(M, [v, -n]), at(M, [v, n])]) + line([at(M, [-n, v]), at(M, [n, v])]); lines.setAttribute('d', d); }
      if (shape) shape.setAttribute('d', line(fig.map(q => at(M, q))) + 'Z');
      for (const a of arrows) { const [x, y] = at(M, a.v); a.e.setAttribute('d', P.arrowPath(0, 0, x, y)); if (a.label) { const L = Math.hypot(x, y) || 1; put(a.label, { x: P.X(x) + x / L * 26 + a.lx, y: P.Y(y) - y / L * 26 + 9 + a.ly }); } }
    };
    W.vec = (v, { col: c = C.pivot, label, t0: t = null, lx = 0, ly = 0, w = 6, size = 32 } = {}) => {
      const a = { v, lx, ly, e: path(g, '', { stroke: c, 'stroke-width': w }, { o: t === null ? 1 : 0 }), label: label ? mx(g, label, 0, 0, t, { size, fill: c }) : null };
      if (t !== null) show(a.e, t, .4);
      arrows.push(a); W.set(W.now); return a;
    };
    if (basis) { W.vec([1, 0], { col: C.a }); W.vec([0, 1], { col: C.b }); }
    W.to = (M, t, dur = 1.8, { turn = null } = {}) => {
      const F = W.M; W.M = M;
      if (t === null) { W.set(M); return W; }
      prog(q => {
        if (turn !== null && q < 1) { const a = turn * q * Math.PI / 180, c = Math.cos(a), z = Math.sin(a); W.set([[c * F[0][0] - z * F[1][0], c * F[0][1] - z * F[1][1]], [z * F[0][0] + c * F[1][0], z * F[0][1] + c * F[1][1]]]); }
        else W.set(F.map((r, i) => r.map((v, j) => v + (M[i][j] - v) * q)));
      }, t, dur);
      return W;
    };
    W.set(from);
    if (t0 !== null) show(g, t0, .5);
    return W;
  }

  /* ---------- two sets and arrows between them ---------- */
  // left, right: number of points; arrows: [[i, j], ...]; colours of single points through mark: { right: { 2: colour } }
  function sets(p, { x = 800, y = 400, w = 420, h = 250, left = 3, right = 3, arrows = [], t0 = 0, col = C.pivot, names = ['ℝⁿ', 'ℝᵐ'], mark = {} } = {}) {
    const g = G(p, { x, y, o: 0 }), rx = w * .19, X = w * .31, py = (i, n) => (i - (n - 1) / 2) * h * .8 / Math.max(n, 2);
    mk('ellipse', { cx: -X, cy: 0, rx, ry: h / 2, fill: C.a, 'fill-opacity': .1, stroke: C.a, 'stroke-width': 2.4 }, g);
    mk('ellipse', { cx: X, cy: 0, rx, ry: h / 2, fill: C.b, 'fill-opacity': .1, stroke: C.b, 'stroke-width': 2.4 }, g);
    names.forEach((s, i) => M(g, [s], { x: i ? X : -X, y: h / 2 + 36, size: 29, fill: i ? C.b : C.a }));
    for (let i = 0; i < left; i++) mk('circle', { cx: -X, cy: py(i, left), r: 8, fill: mark.left?.[i] || COL.chalk }, g);
    for (let j = 0; j < right; j++) mk('circle', { cx: X, cy: py(j, right), r: 8, fill: mark.right?.[j] || COL.chalk }, g);
    arrows.forEach(([i, j], k) => {
      const a = py(i, left), b = py(j, right), e = path(g, `M${-X + 14} ${a}C${-X * .3} ${a - 22} ${X * .3} ${b - 22} ${X - 15} ${b - 2}m-15 -6l15 6l-11 11`, { stroke: col, 'stroke-width': 3 }, { d: 0 });
      draw(e, t0 + .4 + k * .25, .6);
    });
    show(g, t0, .5);
    return g;
  }

  /* ---------- a line of mathematics with matrices and column vectors in it ---------- */
  // parts: 'x' or { s, col, t } for text, { m: rows, col, bar, t } for a matrix. t: when it appears; without one, t0 (null: at once).
  // Returns { g, W, items: [{ e, A, x, w }] }, A being the matrix of a matrix part.
  function expr(p, parts, { x = 800, y = 400, size = 44, gap = null, t0 = null, align = 'middle' } = {}) {
    const g = G(p, { x, y }), sp = gap ?? size * .3;
    const items = parts.map(a => {
      const q = typeof a === 'string' ? { s: a } : a, e = G(g), z = q.size || size;
      if (q.m) {
        const A = matrix(e, q.m, { x: 0, y: 0, size: z * .88, cw: q.cw || z * (q.m[0].length === 1 ? 1.25 : 1.5), rh: q.rh || z * 1.2, bar: q.bar ?? null, det: q.det, colors: q.colors || (q.col ? () => q.col : null), o: 1 });
        return { q, e, A, w: A.W + z * .62 };
      }
      const s = M(e, [].concat(q.s), { x: 0, y: z * .32 + (q.dy || 0), size: z, fill: q.col || COL.chalk, anchor: 'middle' });
      return { q, e, A: null, w: s._w };
    });
    const W = items.reduce((s, i) => s + i.w, 0) + sp * (items.length - 1);
    let at = align === 'middle' ? -W / 2 : 0;
    for (const i of items) {
      i.x = at + i.w / 2; at += i.w + sp;
      const t = i.q.t ?? t0;
      put(i.e, { x: i.x, o: t === null ? 1 : 0 });
      if (t !== null) show(i.e, t, .45);
    }
    return { g, W, items };
  }

  /* ---------- scenes every chapter shares ---------- */
  // the title card: unit line, title, one line of purpose at [[sub]]
  const intro = (p, m, { unit, title: t, sub: s, art }) => {
    const back = G(p, { o: 0 });
    art?.(back);
    tw(back, { o: .55 }, .05, .8);
    const size = Math.min(76, 76 * 1240 / Math.max(1240, width(t, 76, { weight: 700 })));
    pill(p, unit, 800, 268, C.a, .1, { size: 23 });
    tx(p, t, 800, 410, .2, { size, weight: 700 });
    para(p, s, 800, 500, m('sub'), { w: 1050, size: 31, anchor: 'middle' });
  };
  // four exam cards: [[t1]] ... [[t4]]; items are [tag, question, answer]
  const exam = (p, m, items) => items.forEach(([tag, q, a], i) => {
    const col = [C.pivot, C.a, C.c, C.free][i], g = card(p, i % 2 ? 1172 : 428, i < 2 ? 282 : 548, 712, 236, col, m('t' + (i + 1)));
    T(g, tag.toUpperCase(), { x: -326, y: -78, size: 19, fill: col, weight: 800 });
    const head = para(g, q, -326, -40, null, { w: 650, size: 27, fill: COL.chalk, weight: 700, lead: 1.25 });
    para(g, a, -326, -40 + head._h + 10, null, { w: 650, size: 23, lead: 1.34 });
  });
  // numbered takeaways: [[w1]] ... ; items are strings, or arrays [text, math parts]
  const wrap = (p, m, items) => items.forEach((it, i) => {
    const [text, math] = [].concat(it).length > 1 ? it : [it, null], col = [C.pivot, C.a, C.c, C.free][i % 4];
    const g = card(p, 800, 222 + i * 128, 1290, 108, col, m('w' + (i + 1)));
    mk('circle', { cx: -588, cy: 0, r: 27, fill: col, 'fill-opacity': .2, stroke: col, 'stroke-width': 2.2 }, g);
    T(g, String(i + 1), { x: -588, y: 10, size: 28, fill: col, font: MATH, weight: 700, anchor: 'middle' });
    const mw = math ? M(g, [].concat(math), { x: 612, y: 12, size: 34, fill: col, anchor: 'end' })._w + 40 : 0;
    const lines = wrapText(text, 1130 - mw, 27, { weight: 600 });
    lines.forEach((ln, k) => T(g, ln, { x: -534, y: 9 + (k - (lines.length - 1) / 2) * 35, size: 27, weight: 600 }));
  });

  /* ---------- mathematics inside cards (HTML) ---------- */
  const mat = (rows, { bar = null } = {}) => {
    const cols = rows[0].length, el = h('span', 'la-mat');
    el.style.gridTemplateColumns = `repeat(${cols}, auto)`;
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', 'matrix with rows ' + rows.map(r => r.join(', ')).join('; '));
    rows.forEach(r => r.forEach((v, j) => { const c = h('span', bar !== null && j === bar ? 'la-bar' : ''); c.textContent = str(v); el.append(c); }));
    return el;
  };
  // a column vector in a card
  const colv = (...v) => mat(v.map(x => [x]));
  // a formula in a card, in the book's math face; single letters are italic
  const f = s => { const e = h('span', 'la-f'); for (const part of String(s).replace(/-/g, '−').replace(/([A-Zdfiklb])(?=[ᵀᵏⁿᵈ²³⁴⁵⁶⁷⁸⁹⁻])/g, '$1\u200a').split(/([A-Za-z]+\u0304?)/)) { if (/^[A-Za-z]\u0304?$/.test(part)) { const i = h('i'); i.textContent = part; e.append(i); } else e.append(part); } return e; };

  return { C, tx, mx, para, title, card, pill, matrix, system, plane, space, expr, warp, sets, FLAG, intro, exam, wrap, mat, colv, f, sub, str, width, wrapText };
})();
