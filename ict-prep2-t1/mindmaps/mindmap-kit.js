/* Noor Edu Studio — Interactive Curriculum & Unit Mind Maps Engine (v1.3.0) */
(function () {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';

  var I18N = {
    ar: {
      curriculumTab: 'خريطة المنهج الكاملة',
      unitPrefix: 'الوحدة',
      searchPlaceholder: 'ابحث في المفاهيم والقوانين والفخاخ...',
      expandAll: 'توسيع الكل',
      collapseAll: 'طيّ الكل',
      recallOn: '🎯 إيقاف التسميع',
      recallOff: '🎯 وضع التسميع',
      mapView: '🗺️ خريطة',
      treeView: '📋 شجرة',
      print: '🖨️ طباعة',
      dlSvg: '⬇️ SVG',
      dlPng: '🖼️ PNG',
      fit: 'ملاءمة',
      zoomIn: 'تكبير',
      zoomOut: 'تصغير',
      openLesson: '📖 افتح الدرس ←',
      clickReveal: '••• اضغط للكشف',
      hintClick: 'اضغط على أي عقدة لعرض الشرح الكامل أو افتح الدرس مباشرة. اسحب للتحريك واستخدم العجلة للتكبير.',
      matches: 'مطابق',
      terms: 'المصطلحات والمفاهيم',
      laws: 'القوانين والقواعد',
      why: 'علّل والمقارنات',
      traps: '⚠️ فخاخ الامتحان',
      rootBadge: 'منهج',
      unitBadge: 'وحدة',
      lessonBadge: 'درس',
      catBadge: 'قسم',
      leafBadge: 'نقطة',
      unitCount: 'وحدات',
      lessonCount: 'دروس',
      itemCount: 'معلومة',
      exportedSvg: 'تم تنزيل الخريطة بصيغة SVG ✓',
      exportedPng: 'تم تنزيل الخريطة بصيغة PNG ✓',
      exportFail: 'تعذّر تصدير الصورة؛ يمكنك استخدام زر الطباعة.'
    },
    en: {
      curriculumTab: 'Full Curriculum Map',
      unitPrefix: 'Unit',
      searchPlaceholder: 'Search terms, rules, traps...',
      expandAll: 'Expand All',
      collapseAll: 'Collapse All',
      recallOn: '🎯 Exit Recall',
      recallOff: '🎯 Recall Mode',
      mapView: '🗺️ Map',
      treeView: '📋 Tree',
      print: '🖨️ Print',
      dlSvg: '⬇️ SVG',
      dlPng: '🖼️ PNG',
      fit: 'Fit',
      zoomIn: 'Zoom In',
      zoomOut: 'Zoom Out',
      openLesson: 'Open Lesson →',
      clickReveal: '••• Click to reveal',
      hintClick: 'Click any node to inspect details or jump directly to the lesson. Drag to pan, scroll to zoom.',
      matches: 'matches',
      terms: 'Key Terms',
      laws: 'Rules & Formulas',
      why: 'Why & Comparisons',
      traps: '⚠️ Exam Traps',
      rootBadge: 'Curriculum',
      unitBadge: 'Unit',
      lessonBadge: 'Lesson',
      catBadge: 'Group',
      leafBadge: 'Point',
      unitCount: 'units',
      lessonCount: 'lessons',
      itemCount: 'items',
      exportedSvg: 'Mind map SVG downloaded ✓',
      exportedPng: 'Mind map PNG downloaded ✓',
      exportFail: 'Could not export image; please use Print.'
    }
  };

  var CAT_COLORS = {
    terms: '#38bdf8',
    laws: '#f59e0b',
    why: '#34d399',
    traps: '#fb7185'
  };

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (attrs[k] !== null && attrs[k] !== undefined) node.setAttribute(k, attrs[k]);
      });
    }
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function svgEl(tag, attrs, text) {
    var node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (attrs[k] !== null && attrs[k] !== undefined) node.setAttribute(k, attrs[k]);
      });
    }
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[\u064B-\u0652\u0640\u2066-\u2069\u200E\u200F]/g, '')
      .replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function shortText(s, maxLen) {
    var t = String(s || '').replace(/\s+/g, ' ').trim();
    if (t.length <= maxLen) return t;
    var cut = t.slice(0, maxLen);
    var sp = cut.lastIndexOf(' ');
    if (sp > maxLen * 0.55) cut = cut.slice(0, sp);
    return cut + '…';
  }

  function wrapLines(text, maxChars, maxLines) {
    var clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return [''];
    var words = clean.split(' ');
    var lines = [];
    var current = '';
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      var candidate = current ? (current + ' ' + w) : w;
      if (candidate.length <= maxChars || !current) {
        current = candidate;
      } else {
        lines.push(current);
        current = w;
        if (lines.length >= maxLines - 1) {
          var rest = [w].concat(words.slice(i + 1)).join(' ');
          lines.push(shortText(rest, maxChars + 2));
          return lines;
        }
      }
    }
    if (current) lines.push(shortText(current, maxChars + 4));
    return lines;
  }

  function countDescendants(node) {
    if (!node.children || !node.children.length) return 0;
    var total = node.children.length;
    for (var i = 0; i < node.children.length; i++) {
      total += countDescendants(node.children[i]);
    }
    return total;
  }

  function collectLeaves(node, out) {
    if (!node.children || !node.children.length) {
      if (node.kind === 'leaf') out.push(node);
      return out;
    }
    for (var i = 0; i < node.children.length; i++) {
      collectLeaves(node.children[i], out);
    }
    return out;
  }

  function buildCurriculumTree(data, L) {
    var root = {
      id: 'root',
      kind: 'root',
      label: data.bookTitle,
      fullTitle: data.bookTitle,
      sub: data.units.length + ' ' + L.unitCount + ' · ' + data.chapters.length + ' ' + L.lessonCount + ' · ' + data.totalItems + ' ' + L.itemCount,
      desc: '',
      color: '#38bdf8',
      children: []
    };
    for (var u = 0; u < data.units.length; u++) {
      var unit = data.units[u];
      var uNode = {
        id: 'u-' + unit.unit,
        kind: 'unit',
        unitNum: unit.unit,
        label: unit.title,
        fullTitle: unit.title,
        sub: unit.chapters.length + ' ' + L.lessonCount,
        desc: '',
        color: unit.color || '#38bdf8',
        children: []
      };
      for (var c = 0; c < unit.chapters.length; c++) {
        var ch = unit.chapters[c];
        var chNode = {
          id: 'c-' + ch.chapterId,
          kind: 'lesson',
          chapterId: ch.chapterId,
          label: ch.chapter + '. ' + ch.title,
          fullTitle: ch.chapter + '. ' + ch.title,
          sub: (ch.laws.length ? ch.laws.length + ' ' + (data.lang === 'en' ? 'rules' : 'قواعد') : '') +
               (ch.laws.length && ch.traps.length ? ' · ' : '') +
               (ch.traps.length ? ch.traps.length + ' ' + (data.lang === 'en' ? 'traps' : 'فخاخ') : ''),
          desc: ch.subtitle || '',
          color: unit.color || '#38bdf8',
          children: []
        };
        var picks = [];
        for (var l = 0; l < Math.min(2, ch.laws.length); l++) {
          picks.push({ kind: 'laws', item: ch.laws[l] });
        }
        for (var t = 0; t < Math.min(2, ch.terms.length); t++) {
          picks.push({ kind: 'terms', item: ch.terms[t] });
        }
        if (ch.traps.length) {
          picks.push({ kind: 'traps', item: ch.traps[0] });
        }
        for (var p = 0; p < picks.length; p++) {
          var pk = picks[p];
          chNode.children.push({
            id: ch.chapterId + '-s-' + p,
            kind: 'leaf',
            cat: pk.kind,
            chapterId: ch.chapterId,
            label: pk.item.title,
            fullTitle: pk.item.title,
            sub: pk.item.sub || '',
            desc: pk.item.detail || '',
            color: CAT_COLORS[pk.kind] || unit.color,
            children: []
          });
        }
        uNode.children.push(chNode);
      }
      root.children.push(uNode);
    }
    return root;
  }

  function buildUnitTree(data, unit, L) {
    var root = {
      id: 'unit-root-' + unit.unit,
      kind: 'root',
      label: unit.title,
      fullTitle: unit.title,
      sub: unit.chapters.length + ' ' + L.lessonCount,
      desc: data.bookTitle,
      color: unit.color || '#38bdf8',
      children: []
    };
    var catDefs = [
      { key: 'terms', title: L.terms, color: CAT_COLORS.terms },
      { key: 'laws', title: L.laws, color: CAT_COLORS.laws },
      { key: 'why', title: L.why, color: CAT_COLORS.why },
      { key: 'traps', title: L.traps, color: CAT_COLORS.traps }
    ];
    for (var c = 0; c < unit.chapters.length; c++) {
      var ch = unit.chapters[c];
      var chNode = {
        id: 'uc-' + ch.chapterId,
        kind: 'lesson',
        chapterId: ch.chapterId,
        label: ch.chapter + '. ' + ch.title,
        fullTitle: ch.chapter + '. ' + ch.title,
        sub: ch.subtitle || '',
        desc: '',
        color: unit.color || '#38bdf8',
        children: []
      };
      for (var k = 0; k < catDefs.length; k++) {
        var cd = catDefs[k];
        var arr = ch[cd.key] || [];
        if (!arr.length) continue;
        var catNode = {
          id: ch.chapterId + '-cat-' + cd.key,
          kind: 'cat',
          cat: cd.key,
          chapterId: ch.chapterId,
          label: cd.title + ' (' + arr.length + ')',
          fullTitle: cd.title,
          sub: ch.title,
          desc: '',
          color: cd.color,
          children: []
        };
        for (var j = 0; j < arr.length; j++) {
          var item = arr[j];
          catNode.children.push({
            id: ch.chapterId + '-' + cd.key + '-' + j,
            kind: 'leaf',
            cat: cd.key,
            chapterId: ch.chapterId,
            label: item.title,
            fullTitle: item.title,
            sub: item.sub || '',
            desc: item.detail || '',
            color: cd.color,
            children: []
          });
        }
        chNode.children.push(catNode);
      }
      root.children.push(chNode);
    }
    return root;
  }

  function layoutTree(root, opts) {
    var isAr = opts.lang !== 'en';
    var charW = isAr ? 7.6 : 7.0;
    var gapX = 48;
    var gapY = 12;
    var nodeMap = {};

    function measure(node, isCollapsed) {
      var maxChars = node.kind === 'root' ? 28 : node.kind === 'unit' ? 26 : node.kind === 'lesson' ? 26 : node.kind === 'cat' ? 24 : 28;
      var fontSize = node.kind === 'root' ? 16 : node.kind === 'unit' ? 14 : node.kind === 'lesson' ? 13 : 12.2;
      var display = (opts.recall && node.kind === 'leaf' && !opts.revealed[node.id]) ? opts.clickReveal : node.label;
      var lines = wrapLines(display, maxChars, 2);
      var maxLineLen = 0;
      for (var i = 0; i < lines.length; i++) {
        if (lines[i].length > maxLineLen) maxLineLen = lines[i].length;
      }
      var scale = fontSize / 12.5;
      var w = Math.max(node.kind === 'root' ? 190 : 126, Math.min(280, Math.round(maxLineLen * charW * scale + 30)));
      var lineH = Math.round(fontSize * 1.48);
      var h = Math.max(node.kind === 'root' ? 54 : 36, lines.length * lineH + 16);
      return { lines: lines, w: w, h: h, fontSize: fontSize, lineH: lineH, hiddenCount: isCollapsed ? countDescendants(node) : 0 };
    }

    function compute(node, side) {
      var isCol = !!opts.collapsed[node.id];
      var m = measure(node, isCol);
      var kids = (!isCol && node.children) ? node.children : [];
      var childLayouts = [];
      var kidsTotalH = 0;
      for (var i = 0; i < kids.length; i++) {
        var cl = compute(kids[i], side);
        childLayouts.push(cl);
        kidsTotalH += cl.subH + (i > 0 ? gapY : 0);
      }
      var subH = Math.max(m.h, kidsTotalH);
      return {
        node: node,
        side: side,
        w: m.w,
        h: m.h,
        lines: m.lines,
        fontSize: m.fontSize,
        lineH: m.lineH,
        hiddenCount: m.hiddenCount,
        isCollapsed: isCol,
        kids: childLayouts,
        kidsTotalH: kidsTotalH,
        subH: subH,
        x: 0,
        y: 0
      };
    }

    var rootM = measure(root, false);
    var rootL = {
      node: root,
      side: 0,
      w: rootM.w,
      h: rootM.h,
      lines: rootM.lines,
      fontSize: rootM.fontSize,
      lineH: rootM.lineH,
      hiddenCount: 0,
      isCollapsed: false,
      kids: [],
      subH: rootM.h,
      x: 0,
      y: 0
    };

    var rightKids = [];
    var leftKids = [];
    var topChildren = root.children || [];
    if (topChildren.length === 1) {
      if (isAr) leftKids.push(topChildren[0]);
      else rightKids.push(topChildren[0]);
    } else {
      var half = Math.ceil(topChildren.length / 2);
      for (var i = 0; i < topChildren.length; i++) {
        if (i < half) {
          if (isAr) leftKids.push(topChildren[i]);
          else rightKids.push(topChildren[i]);
        } else {
          if (isAr) rightKids.push(topChildren[i]);
          else leftKids.push(topChildren[i]);
        }
      }
    }

    var rightLayouts = [];
    var leftLayouts = [];
    var rightH = 0;
    var leftH = 0;
    for (var r = 0; r < rightKids.length; r++) {
      var rl = compute(rightKids[r], 1);
      rightLayouts.push(rl);
      rightH += rl.subH + (r > 0 ? gapY * 1.8 : 0);
    }
    for (var l = 0; l < leftKids.length; l++) {
      var ll = compute(leftKids[l], -1);
      leftLayouts.push(ll);
      leftH += ll.subH + (l > 0 ? gapY * 1.8 : 0);
    }

    var allNodes = [];
    var allLinks = [];

    function place(item, xEdge, topY) {
      item.y = topY + item.subH / 2;
      if (item.side === 1) {
        item.x = xEdge + item.w / 2;
      } else {
        item.x = xEdge - item.w / 2;
      }
      allNodes.push(item);
      nodeMap[item.node.id] = item;

      var curY = topY + (item.subH - item.kidsTotalH) / 2;
      for (var i = 0; i < item.kids.length; i++) {
        var kid = item.kids[i];
        var nextEdge = item.side === 1 ? (xEdge + item.w + gapX) : (xEdge - item.w - gapX);
        place(kid, nextEdge, curY);
        allLinks.push({ from: item, to: kid, color: kid.node.color || item.node.color || '#38bdf8' });
        curY += kid.subH + gapY;
      }
    }

    allNodes.push(rootL);
    nodeMap[root.id] = rootL;

    var curR = -rightH / 2;
    for (var ri = 0; ri < rightLayouts.length; ri++) {
      var rItem = rightLayouts[ri];
      place(rItem, rootL.w / 2 + gapX + 12, curR);
      allLinks.push({ from: rootL, to: rItem, color: rItem.node.color || '#38bdf8' });
      curR += rItem.subH + gapY * 1.8;
    }

    var curL = -leftH / 2;
    for (var li = 0; li < leftLayouts.length; li++) {
      var lItem = leftLayouts[li];
      place(lItem, -rootL.w / 2 - gapX - 12, curL);
      allLinks.push({ from: rootL, to: lItem, color: lItem.node.color || '#38bdf8' });
      curL += lItem.subH + gapY * 1.8;
    }

    var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (var n = 0; n < allNodes.length; n++) {
      var nd = allNodes[n];
      if (nd.x - nd.w / 2 < minX) minX = nd.x - nd.w / 2;
      if (nd.x + nd.w / 2 > maxX) maxX = nd.x + nd.w / 2;
      if (nd.y - nd.h / 2 < minY) minY = nd.y - nd.h / 2;
      if (nd.y + nd.h / 2 > maxY) maxY = nd.y + nd.h / 2;
    }
    var pad = 42;
    return {
      nodes: allNodes,
      links: allLinks,
      bounds: { x: minX - pad, y: minY - pad, w: (maxX - minX) + pad * 2, h: (maxY - minY) + pad * 2 }
    };
  }

  function mount(data, rootEl) {
    if (!data || !rootEl) return;
    var lang = data.lang === 'en' ? 'en' : 'ar';
    var L = I18N[lang];
    var state = {
      tab: 'curriculum',
      view: (window.innerWidth && window.innerWidth <= 640) ? 'tree' : 'map',
      search: '',
      recall: false,
      revealed: {},
      collapsed: {},
      selectedId: '',
      panX: 0,
      panY: 0,
      scale: 1,
      lastBounds: { x: -400, y: -300, w: 800, h: 600 },
      lastMatchCount: 0,
      toastTimer: 0
    };

    function seedDefaultCollapse() {
      state.collapsed = {};
      if (state.tab === 'curriculum') {
        for (var i = 0; i < data.chapters.length; i++) {
          state.collapsed['c-' + data.chapters[i].chapterId] = true;
        }
      }
    }
    seedDefaultCollapse();

    function currentTree() {
      if (state.tab === 'curriculum') return buildCurriculumTree(data, L);
      var num = parseInt(state.tab.replace('unit-', ''), 10);
      for (var i = 0; i < data.units.length; i++) {
        if (data.units[i].unit === num) return buildUnitTree(data, data.units[i], L);
      }
      return buildCurriculumTree(data, L);
    }

    function applySearchExpand(root, query) {
      var matches = {};
      var q = norm(query);
      if (!q) return { matches: matches, count: 0 };
      var count = 0;
      function walk(node, ancestors) {
        var hay = norm(node.fullTitle + ' ' + (node.sub || '') + ' ' + (node.desc || ''));
        var hit = hay.indexOf(q) >= 0;
        if (hit) {
          matches[node.id] = true;
          count++;
          for (var a = 0; a < ancestors.length; a++) {
            delete state.collapsed[ancestors[a]];
          }
        }
        var kids = node.children || [];
        var nextAnc = ancestors.concat([node.id]);
        for (var i = 0; i < kids.length; i++) {
          walk(kids[i], nextAnc);
        }
      }
      walk(root, []);
      return { matches: matches, count: count };
    }

    // ---- Build UI Shell ----
    var app = el('div', { class: 'mm-app' });

    var header = el('header', { class: 'mm-header' });
    var brand = el('div', { class: 'mm-brand' });
    brand.appendChild(el('h1', null, '🧠 ' + (lang === 'en' ? 'Mind Maps — ' : 'الخرائط الذهنية — ') + data.bookTitle));
    brand.appendChild(el('small', null, data.units.length + ' ' + L.unitCount + ' · ' + data.chapters.length + ' ' + L.lessonCount + ' · ' + data.totalItems + ' ' + L.itemCount));
    header.appendChild(brand);

    var nav = el('nav', { class: 'mm-nav', 'aria-label': lang === 'en' ? 'Book navigation' : 'التنقل في الكتاب' });
    nav.appendChild(el('a', { class: 'mm-nav-link is-primary', href: '../' }, lang === 'en' ? '← Back to Book' : 'العودة للكتاب ←'));
    if (data.hasAssessments) {
      nav.appendChild(el('a', { class: 'mm-nav-link', href: '../assessments/' }, lang === 'en' ? '📋 Assessments' : '📋 التقييمات'));
    }
    if (data.hasStickers) {
      nav.appendChild(el('a', { class: 'mm-nav-link', href: '../stickers/' }, lang === 'en' ? '✨ Stickers' : '✨ الاستيكرات'));
    }
    nav.appendChild(el('a', { class: 'mm-nav-link', href: '../../' }, lang === 'en' ? '📚 Bookshelf' : '📚 المكتبة'));
    header.appendChild(nav);
    app.appendChild(header);

    var controlsWrap = el('div', { class: 'mm-controls-wrap' });
    var tabsEl = el('div', { class: 'mm-tabs', role: 'tablist' });
    var tabButtons = [];

    function addTab(id, label, color) {
      var btn = el('button', {
        type: 'button',
        class: 'mm-tab',
        role: 'tab',
        'data-tab': id,
        'aria-selected': String(state.tab === id),
        style: '--unit-color:' + color
      });
      btn.appendChild(el('span', { class: 'mm-tab-dot' }));
      btn.appendChild(el('span', null, label));
      btn.addEventListener('click', function () {
        state.tab = id;
        state.selectedId = '';
        state.revealed = {};
        seedDefaultCollapse();
        render(true);
      });
      tabsEl.appendChild(btn);
      tabButtons.push(btn);
    }

    addTab('curriculum', L.curriculumTab, '#38bdf8');
    for (var u = 0; u < data.units.length; u++) {
      var uu = data.units[u];
      var shortUnitTitle = uu.title.indexOf(':') >= 0 ? uu.title.split(':')[0] + ': ' + shortText(uu.title.split(':')[1], 24) : shortText(uu.title, 28);
      addTab('unit-' + uu.unit, shortUnitTitle, uu.color || '#38bdf8');
    }
    controlsWrap.appendChild(tabsEl);

    var toolbar = el('div', { class: 'mm-toolbar' });
    var searchWrap = el('div', { class: 'mm-search-wrap' });
    var searchInput = el('input', {
      id: 'mmSearch',
      type: 'search',
      class: 'mm-search',
      placeholder: L.searchPlaceholder,
      'aria-label': L.searchPlaceholder,
      autocomplete: 'off'
    });
    var matchCountEl = el('span', { class: 'mm-match-count' });
    var searchClear = el('button', { type: 'button', class: 'mm-search-clear', 'aria-label': 'Clear' }, '×');
    searchClear.style.display = 'none';
    searchWrap.appendChild(searchInput);
    searchWrap.appendChild(matchCountEl);
    searchWrap.appendChild(searchClear);
    toolbar.appendChild(searchWrap);

    var actionsGroup = el('div', { class: 'mm-tool-group' });
    var btnExpand = el('button', { type: 'button', class: 'mm-btn' }, L.expandAll);
    var btnCollapse = el('button', { type: 'button', class: 'mm-btn' }, L.collapseAll);
    var btnRecall = el('button', { type: 'button', class: 'mm-btn', id: 'mmRecallBtn' }, L.recallOff);
    var recallBadge = el('span', { class: 'mm-recall-badge', id: 'mmRecallBadge', style: 'display:none' }, '0 / 0');

    var viewSeg = el('div', { class: 'mm-seg', role: 'group' });
    var btnMap = el('button', { type: 'button', class: 'mm-btn is-view', 'data-view': 'map', 'aria-pressed': 'true' }, L.mapView);
    var btnTree = el('button', { type: 'button', class: 'mm-btn is-view', 'data-view': 'tree', 'aria-pressed': 'false' }, L.treeView);
    viewSeg.appendChild(btnMap);
    viewSeg.appendChild(btnTree);

    var btnPrint = el('button', { type: 'button', class: 'mm-btn' }, L.print);
    var btnSvg = el('button', { type: 'button', class: 'mm-btn' }, L.dlSvg);
    var btnPng = el('button', { type: 'button', class: 'mm-btn' }, L.dlPng);

    actionsGroup.appendChild(btnExpand);
    actionsGroup.appendChild(btnCollapse);
    actionsGroup.appendChild(btnRecall);
    actionsGroup.appendChild(recallBadge);
    actionsGroup.appendChild(viewSeg);
    actionsGroup.appendChild(btnPrint);
    actionsGroup.appendChild(btnSvg);
    actionsGroup.appendChild(btnPng);
    toolbar.appendChild(actionsGroup);
    controlsWrap.appendChild(toolbar);
    app.appendChild(controlsWrap);

    // ---- Stage & Outline ----
    var mainEl = el('main', { class: 'mm-main' });
    var stage = el('div', { class: 'mm-stage', id: 'mmStage' });
    var svg = svgEl('svg', { class: 'mm-svg', id: 'mmSvg', xmlns: SVG_NS });
    var viewport = svgEl('g', { id: 'mmViewport' });
    svg.appendChild(viewport);
    stage.appendChild(svg);

    var zoomControls = el('div', { class: 'mm-zoom-controls' });
    var zIn = el('button', { type: 'button', class: 'mm-zoom-btn', title: L.zoomIn, 'aria-label': L.zoomIn }, '+');
    var zOut = el('button', { type: 'button', class: 'mm-zoom-btn', title: L.zoomOut, 'aria-label': L.zoomOut }, '−');
    var zFit = el('button', { type: 'button', class: 'mm-zoom-btn', title: L.fit, 'aria-label': L.fit }, '⊡');
    zoomControls.appendChild(zIn);
    zoomControls.appendChild(zOut);
    zoomControls.appendChild(zFit);
    stage.appendChild(zoomControls);

    var legend = el('div', { class: 'mm-legend' });
    [
      { color: CAT_COLORS.terms, text: L.terms },
      { color: CAT_COLORS.laws, text: L.laws },
      { color: CAT_COLORS.why, text: L.why },
      { color: CAT_COLORS.traps, text: L.traps }
    ].forEach(function (item) {
      var li = el('span', { class: 'mm-legend-item' });
      li.appendChild(el('span', { class: 'mm-legend-dot', style: 'background:' + item.color }));
      li.appendChild(document.createTextNode(item.text));
      legend.appendChild(li);
    });
    stage.appendChild(legend);

    var outlineEl = el('div', { class: 'mm-outline', id: 'mmOutline', style: 'display:none' });

    mainEl.appendChild(stage);
    mainEl.appendChild(outlineEl);
    app.appendChild(mainEl);

    // ---- Detail Bar ----
    var detailBar = el('aside', { class: 'mm-detail', id: 'mmDetail' });
    var detailBody = el('div', { class: 'mm-detail-body' });
    var detailActions = el('div', { class: 'mm-detail-actions' });
    detailBar.appendChild(detailBody);
    detailBar.appendChild(detailActions);
    app.appendChild(detailBar);

    var toastEl = el('div', { class: 'mm-toast', style: 'display:none', role: 'status' });
    app.appendChild(toastEl);

    rootEl.innerHTML = '';
    rootEl.appendChild(app);

    function showToast(msg) {
      toastEl.textContent = msg;
      toastEl.style.display = 'block';
      if (state.toastTimer) clearTimeout(state.toastTimer);
      state.toastTimer = setTimeout(function () { toastEl.style.display = 'none'; }, 2400);
    }

    function badgeFor(node) {
      if (node.kind === 'root') return L.rootBadge;
      if (node.kind === 'unit') return L.unitBadge;
      if (node.kind === 'lesson') return L.lessonBadge;
      if (node.kind === 'cat') return L.catBadge;
      if (node.cat === 'traps') return L.traps;
      if (node.cat === 'laws') return L.laws;
      if (node.cat === 'terms') return L.terms;
      if (node.cat === 'why') return L.why;
      return L.leafBadge;
    }

    function renderDetail(node) {
      detailBody.innerHTML = '';
      detailActions.innerHTML = '';
      if (!node) {
        detailBody.appendChild(el('p', { class: 'mm-detail-desc' }, L.hintClick));
        return;
      }
      var masked = state.recall && node.kind === 'leaf' && !state.revealed[node.id];
      var head = el('div', { class: 'mm-detail-head' });
      head.appendChild(el('span', { class: 'mm-detail-badge' }, badgeFor(node)));
      head.appendChild(el('span', { class: 'mm-detail-title' }, masked ? L.clickReveal : node.fullTitle));
      detailBody.appendChild(head);
      if (!masked) {
        if (node.sub) detailBody.appendChild(el('div', { class: 'mm-detail-sub' }, node.sub));
        if (node.desc) detailBody.appendChild(el('p', { class: 'mm-detail-desc' }, node.desc));
      } else {
        var revealBtn = el('button', { type: 'button', class: 'mm-btn is-active' }, L.clickReveal);
        revealBtn.addEventListener('click', function () {
          state.revealed[node.id] = true;
          render(false);
          renderDetail(node);
        });
        detailActions.appendChild(revealBtn);
      }
      if (node.chapterId) {
        detailActions.appendChild(el('a', { class: 'mm-open-lesson', href: '../' + node.chapterId + '/' }, L.openLesson));
      }
    }

    function applyTransform() {
      viewport.setAttribute('transform', 'translate(' + state.panX.toFixed(1) + ' ' + state.panY.toFixed(1) + ') scale(' + state.scale.toFixed(3) + ')');
    }

    function fitToStage() {
      var rect = stage.getBoundingClientRect();
      var sw = rect.width || 1000;
      var sh = rect.height || 560;
      var b = state.lastBounds;
      if (!b || b.w <= 0 || b.h <= 0) return;
      var scale = Math.min(sw / b.w, sh / b.h) * 0.94;
      scale = Math.max(0.28, Math.min(1.18, scale));
      state.scale = scale;
      state.panX = sw / 2 - (b.x + b.w / 2) * scale;
      state.panY = sh / 2 - (b.y + b.h / 2) * scale;
      applyTransform();
    }

    function updateRecallBadge(root) {
      var leaves = collectLeaves(root, []);
      var done = 0;
      for (var i = 0; i < leaves.length; i++) {
        if (state.revealed[leaves[i].id]) done++;
      }
      recallBadge.textContent = done + ' / ' + leaves.length;
      recallBadge.style.display = state.recall ? 'inline-flex' : 'none';
      btnRecall.textContent = state.recall ? L.recallOn : L.recallOff;
      btnRecall.classList.toggle('is-active', state.recall);
    }

    function renderOutline(root, matchInfo) {
      outlineEl.innerHTML = '';
      var units = state.tab === 'curriculum' ? (root.children || []) : [root];
      for (var u = 0; u < units.length; u++) {
        var unitNode = units[u];
        var unitCard = el('section', { class: 'mm-out-unit', style: '--unit-color:' + (unitNode.color || '#38bdf8') });
        var uHead = el('button', { type: 'button', class: 'mm-out-unit-head' });
        uHead.appendChild(el('span', null, unitNode.fullTitle));
        uHead.appendChild(el('span', { style: 'font-size:13px;color:var(--mm-dim)' }, unitNode.sub || ''));
        unitCard.appendChild(uHead);

        var body = el('div', { class: 'mm-out-unit-body' });
        var lessons = unitNode.children || [];
        for (var l = 0; l < lessons.length; l++) {
          var les = lessons[l];
          var lesCard = el('div', { class: 'mm-out-lesson' });
          var lesHead = el('div', { class: 'mm-out-lesson-head' });
          lesHead.appendChild(el('b', null, les.fullTitle));
          if (les.chapterId) {
            lesHead.appendChild(el('a', { class: 'mm-out-lesson-link', href: '../' + les.chapterId + '/' }, lang === 'en' ? 'Open →' : 'افتح ←'));
          }
          lesCard.appendChild(lesHead);

          var kids = les.children || [];
          var hasCats = kids.length && kids[0].kind === 'cat';
          if (hasCats) {
            for (var c = 0; c < kids.length; c++) {
              var cat = kids[c];
              var catBox = el('div', { class: 'mm-out-cat', style: '--cat-color:' + (cat.color || '#38bdf8') });
              catBox.appendChild(el('div', { class: 'mm-out-cat-title' }, cat.fullTitle));
              for (var lf = 0; lf < cat.children.length; lf++) {
                catBox.appendChild(makeOutlineLeaf(cat.children[lf], matchInfo));
              }
              lesCard.appendChild(catBox);
            }
          } else {
            for (var s = 0; s < kids.length; s++) {
              lesCard.appendChild(makeOutlineLeaf(kids[s], matchInfo));
            }
          }
          body.appendChild(lesCard);
        }
        unitCard.appendChild(body);
        outlineEl.appendChild(unitCard);
      }
    }

    function makeOutlineLeaf(leaf, matchInfo) {
      var masked = state.recall && !state.revealed[leaf.id];
      var cls = 'mm-out-leaf';
      if (matchInfo.matches[leaf.id]) cls += ' is-match';
      if (masked) cls += ' is-blurred';
      else if (state.recall && state.revealed[leaf.id]) cls += ' is-revealed';
      var btn = el('button', { type: 'button', class: cls, style: '--cat-color:' + (leaf.color || '#38bdf8') });
      btn.appendChild(el('span', null, masked ? L.clickReveal : (leaf.fullTitle + (leaf.sub ? ' — ' + leaf.sub : ''))));
      if (!masked && leaf.desc) btn.appendChild(el('small', null, leaf.desc));
      btn.addEventListener('click', function () {
        state.selectedId = leaf.id;
        if (state.recall && !state.revealed[leaf.id]) state.revealed[leaf.id] = true;
        render(false);
        renderDetail(leaf);
      });
      return btn;
    }

    function findNodeById(node, id) {
      if (node.id === id) return node;
      var kids = node.children || [];
      for (var i = 0; i < kids.length; i++) {
        var found = findNodeById(kids[i], id);
        if (found) return found;
      }
      return null;
    }

    function render(shouldFit) {
      for (var tb = 0; tb < tabButtons.length; tb++) {
        tabButtons[tb].setAttribute('aria-selected', String(tabButtons[tb].getAttribute('data-tab') === state.tab));
      }
      btnMap.setAttribute('aria-pressed', String(state.view === 'map'));
      btnTree.setAttribute('aria-pressed', String(state.view === 'tree'));
      stage.style.display = state.view === 'map' ? 'block' : 'none';
      outlineEl.style.display = state.view === 'tree' ? 'flex' : 'none';

      var root = currentTree();
      var matchInfo = applySearchExpand(root, state.search);
      state.lastMatchCount = matchInfo.count;
      searchClear.style.display = state.search ? 'inline-block' : 'none';
      matchCountEl.textContent = state.search ? (matchInfo.count + ' ' + L.matches) : '';
      updateRecallBadge(root);

      if (state.view === 'tree') {
        renderOutline(root, matchInfo);
        renderDetail(state.selectedId ? findNodeById(root, state.selectedId) : null);
        return;
      }

      var layout = layoutTree(root, {
        lang: lang,
        recall: state.recall,
        revealed: state.revealed,
        collapsed: state.collapsed,
        clickReveal: L.clickReveal
      });
      state.lastBounds = layout.bounds;
      viewport.innerHTML = '';

      // Connectors
      var linksG = svgEl('g', { class: 'mm-links' });
      for (var i = 0; i < layout.links.length; i++) {
        var lk = layout.links[i];
        var f = lk.from;
        var t = lk.to;
        var x1 = t.side === 1 ? (f.x + f.w / 2) : (f.x - f.w / 2);
        var x2 = t.side === 1 ? (t.x - t.w / 2) : (t.x + t.w / 2);
        var mx = (x1 + x2) / 2;
        var d = 'M ' + x1 + ' ' + f.y + ' C ' + mx + ' ' + f.y + ', ' + mx + ' ' + t.y + ', ' + x2 + ' ' + t.y;
        linksG.appendChild(svgEl('path', {
          class: 'mm-link',
          d: d,
          stroke: lk.color,
          'stroke-width': f.node.kind === 'root' ? '3.2' : '2.1'
        }));
      }
      viewport.appendChild(linksG);

      // Nodes
      var nodesG = svgEl('g', { class: 'mm-nodes' });
      var hasQuery = !!norm(state.search);
      for (var n = 0; n < layout.nodes.length; n++) {
        (function (item) {
          var nd = item.node;
          var cls = 'mm-node is-' + nd.kind;
          var isMatch = !!matchInfo.matches[nd.id];
          var isMasked = state.recall && nd.kind === 'leaf' && !state.revealed[nd.id];
          if (state.selectedId === nd.id) cls += ' is-selected';
          if (isMatch) cls += ' is-match';
          else if (hasQuery && nd.kind === 'leaf') cls += ' is-dimmed';
          if (isMasked) cls += ' is-blurred';
          else if (state.recall && nd.kind === 'leaf' && state.revealed[nd.id]) cls += ' is-revealed';

          var g = svgEl('g', { class: cls, tabindex: '0', 'data-id': nd.id, 'data-kind': nd.kind });
          var fill = '#151f33';
          var stroke = nd.color || '#38bdf8';
          var sw = 1.8;
          if (nd.kind === 'root') { fill = '#0f2744'; sw = 3; }
          else if (nd.kind === 'unit') { fill = '#16233a'; sw = 2.4; }
          else if (nd.kind === 'lesson') { fill = '#142033'; sw = 1.9; }
          else if (nd.kind === 'cat') { fill = '#1b263b'; sw = 1.6; }

          g.appendChild(svgEl('rect', {
            class: 'mm-box',
            x: item.x - item.w / 2,
            y: item.y - item.h / 2,
            width: item.w,
            height: item.h,
            rx: nd.kind === 'root' ? 16 : 11,
            fill: fill,
            stroke: stroke,
            'stroke-width': sw
          }));

          var totalTextH = item.lines.length * item.lineH;
          var startY = item.y - totalTextH / 2 + item.lineH / 2;
          for (var li = 0; li < item.lines.length; li++) {
            var txt = svgEl('text', {
              class: 'mm-node-text',
              x: item.x,
              y: startY + li * item.lineH,
              'text-anchor': 'middle',
              'font-size': item.fontSize,
              'font-weight': (nd.kind === 'root' || nd.kind === 'unit' || nd.kind === 'lesson') ? '700' : '600',
              fill: isMasked ? '#fde68a' : '#f4f6fb',
              'unicode-bidi': 'plaintext'
            }, item.lines[li]);
            g.appendChild(txt);
          }

          g.addEventListener('click', function (ev) {
            ev.stopPropagation();
            if (isMasked) {
              state.revealed[nd.id] = true;
            }
            state.selectedId = nd.id;
            render(false);
            renderDetail(nd);
          });
          g.addEventListener('keydown', function (ev) {
            if (ev.key === 'Enter' || ev.key === ' ') {
              ev.preventDefault();
              if (isMasked) state.revealed[nd.id] = true;
              state.selectedId = nd.id;
              render(false);
              renderDetail(nd);
            }
          });

          // Collapse/Expand pill on parent nodes (except root)
          if (nd.kind !== 'root' && nd.children && nd.children.length > 0) {
            var tx = item.side === 1 ? (item.x + item.w / 2 + 1) : (item.x - item.w / 2 - 1);
            var tg = svgEl('g', { class: 'mm-toggle' });
            tg.appendChild(svgEl('circle', {
              cx: tx,
              cy: item.y,
              r: 11,
              fill: item.isCollapsed ? stroke : '#101726',
              stroke: stroke,
              'stroke-width': 1.8
            }));
            tg.appendChild(svgEl('text', {
              x: tx,
              y: item.y + 0.5,
              'text-anchor': 'middle',
              'dominant-baseline': 'middle',
              'direction': 'ltr',
              'font-size': item.isCollapsed && item.hiddenCount > 9 ? '9.5' : '11.5',
              'font-weight': '800',
              fill: item.isCollapsed ? '#07121e' : '#f4f6fb',
              'pointer-events': 'none'
            }, item.isCollapsed ? ('+' + item.hiddenCount) : '−'));
            tg.addEventListener('click', function (ev) {
              ev.stopPropagation();
              if (state.collapsed[nd.id]) delete state.collapsed[nd.id];
              else state.collapsed[nd.id] = true;
              render(false);
            });
            g.appendChild(tg);
          }

          nodesG.appendChild(g);
        })(layout.nodes[n]);
      }
      viewport.appendChild(nodesG);

      if (shouldFit) fitToStage();
      else applyTransform();
      renderDetail(state.selectedId ? findNodeById(root, state.selectedId) : null);
    }

    // ---- Events ----
    searchInput.addEventListener('input', function () {
      state.search = searchInput.value;
      render(false);
    });
    searchClear.addEventListener('click', function () {
      state.search = '';
      searchInput.value = '';
      render(false);
      searchInput.focus();
    });

    btnExpand.addEventListener('click', function () {
      state.collapsed = {};
      render(true);
    });
    btnCollapse.addEventListener('click', function () {
      var root = currentTree();
      state.collapsed = {};
      function walk(node) {
        if (node.kind === 'lesson' || node.kind === 'cat') state.collapsed[node.id] = true;
        var kids = node.children || [];
        for (var i = 0; i < kids.length; i++) walk(kids[i]);
      }
      walk(root);
      render(true);
    });
    btnRecall.addEventListener('click', function () {
      state.recall = !state.recall;
      if (state.recall) state.revealed = {};
      render(false);
    });
    btnMap.addEventListener('click', function () {
      state.view = 'map';
      render(true);
    });
    btnTree.addEventListener('click', function () {
      state.view = 'tree';
      render(false);
    });
    btnPrint.addEventListener('click', function () {
      window.print();
    });

    function buildStandaloneSvgString() {
      var b = state.lastBounds;
      var clone = svg.cloneNode(true);
      clone.setAttribute('xmlns', SVG_NS);
      clone.setAttribute('width', Math.ceil(b.w));
      clone.setAttribute('height', Math.ceil(b.h));
      clone.setAttribute('viewBox', b.x + ' ' + b.y + ' ' + b.w + ' ' + b.h);
      var vp = clone.querySelector('#mmViewport');
      if (vp) vp.setAttribute('transform', '');
      var bgRect = svgEl('rect', { x: b.x, y: b.y, width: b.w, height: b.h, fill: '#0b111d' });
      clone.insertBefore(bgRect, clone.firstChild);
      var styleEl = svgEl('style', null,
        '.mm-link{fill:none;stroke-linecap:round;opacity:.82;}' +
        '.mm-node-text{font-family:"Segoe UI","Tahoma","Cairo",sans-serif;dominant-baseline:middle;}'
      );
      clone.insertBefore(styleEl, clone.firstChild);
      return new XMLSerializer().serializeToString(clone);
    }

    function triggerDownload(url, filename) {
      var a = el('a', { href: url, download: filename });
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }

    btnSvg.addEventListener('click', function () {
      try {
        var svgStr = buildStandaloneSvgString();
        var blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
        var url = URL.createObjectURL(blob);
        triggerDownload(url, data.bookSlug + '-' + state.tab + '-mindmap.svg');
        setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
        showToast(L.exportedSvg);
      } catch (err) {
        showToast(L.exportFail);
      }
    });

    btnPng.addEventListener('click', function () {
      try {
        var svgStr = buildStandaloneSvgString();
        var b = state.lastBounds;
        var maxSide = 2600;
        var scale = Math.min(2, maxSide / Math.max(b.w, b.h, 1));
        var canvas = document.createElement('canvas');
        canvas.width = Math.ceil(b.w * scale);
        canvas.height = Math.ceil(b.h * scale);
        var ctx = canvas.getContext('2d');
        var img = new Image();
        var blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
        var url = URL.createObjectURL(blob);
        img.onload = function () {
          ctx.fillStyle = '#0b111d';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          URL.revokeObjectURL(url);
          triggerDownload(canvas.toDataURL('image/png'), data.bookSlug + '-' + state.tab + '-mindmap.png');
          showToast(L.exportedPng);
        };
        img.onerror = function () {
          URL.revokeObjectURL(url);
          showToast(L.exportFail);
        };
        img.src = url;
      } catch (err) {
        showToast(L.exportFail);
      }
    });

    // Pan & Zoom
    var dragging = false;
    var lastX = 0;
    var lastY = 0;

    stage.addEventListener('pointerdown', function (ev) {
      if (ev.target.closest && (ev.target.closest('.mm-zoom-controls') || ev.target.closest('.mm-node'))) return;
      dragging = true;
      lastX = ev.clientX;
      lastY = ev.clientY;
      stage.classList.add('is-dragging');
      if (stage.setPointerCapture) stage.setPointerCapture(ev.pointerId);
    });
    stage.addEventListener('pointermove', function (ev) {
      if (!dragging) return;
      state.panX += ev.clientX - lastX;
      state.panY += ev.clientY - lastY;
      lastX = ev.clientX;
      lastY = ev.clientY;
      applyTransform();
    });
    function stopDrag() {
      dragging = false;
      stage.classList.remove('is-dragging');
    }
    stage.addEventListener('pointerup', stopDrag);
    stage.addEventListener('pointercancel', stopDrag);

    stage.addEventListener('wheel', function (ev) {
      ev.preventDefault();
      var rect = stage.getBoundingClientRect();
      var mx = ev.clientX - rect.left;
      var my = ev.clientY - rect.top;
      var factor = ev.deltaY < 0 ? 1.12 : 0.89;
      var nextScale = Math.max(0.22, Math.min(2.4, state.scale * factor));
      state.panX = mx - (mx - state.panX) * (nextScale / state.scale);
      state.panY = my - (my - state.panY) * (nextScale / state.scale);
      state.scale = nextScale;
      applyTransform();
    }, { passive: false });

    function zoomAtCenter(factor) {
      var rect = stage.getBoundingClientRect();
      var mx = rect.width / 2;
      var my = rect.height / 2;
      var nextScale = Math.max(0.22, Math.min(2.4, state.scale * factor));
      state.panX = mx - (mx - state.panX) * (nextScale / state.scale);
      state.panY = my - (my - state.panY) * (nextScale / state.scale);
      state.scale = nextScale;
      applyTransform();
    }

    zIn.addEventListener('click', function () { zoomAtCenter(1.22); });
    zOut.addEventListener('click', function () { zoomAtCenter(0.82); });
    zFit.addEventListener('click', fitToStage);

    window.addEventListener('resize', function () {
      if (state.view === 'map') fitToStage();
    });

    render(true);
  }

  window.NOOR_MINDMAP = { mount: mount };
})();
