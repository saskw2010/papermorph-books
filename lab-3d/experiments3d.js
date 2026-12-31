'use strict';
// مكتبة التجارب التفاعلية ثلاثية الأبعاد: كيمياء + رياضيات + علوم + النسيج والسلامة المهنية
window.LAB_EXPERIMENTS = (function () {
  function lerpColor(THREE, stops, t) {
    const clamped = Math.max(0, Math.min(1, t));
    const scaled = clamped * (stops.length - 1);
    const i = Math.min(stops.length - 2, Math.floor(scaled));
    const f = scaled - i;
    return new THREE.Color(stops[i]).lerp(new THREE.Color(stops[i + 1]), f);
  }

  // ===================== 1. الكيمياء: تفاعل التعادل (حمض + قاعدة) =====================
  function buildChem(THREE) {
    const group = new THREE.Group();
    const state = { acid: 50, base: 50, pourAnim: 0 };

    // طاولة معمل كيميائي
    const bench = new THREE.Mesh(
      new THREE.BoxGeometry(3.6, 0.16, 2.0),
      new THREE.MeshStandardMaterial({ color: 0x1c2836, roughness: 0.45, metalness: 0.25 })
    );
    bench.position.y = 0.72;
    bench.receiveShadow = true;
    bench.castShadow = true;
    group.add(bench);
    [[-1.6, -0.8], [1.6, -0.8], [-1.6, 0.8], [1.6, 0.8]].forEach(([x, z]) => {
      const leg = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 0.72, 0.12),
        new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4, metalness: 0.7 })
      );
      leg.position.set(x, 0.36, z);
      group.add(leg);
    });

    // الدورق المخروطي المركزي (Erlenmeyer)
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xdbeafe, transparent: true, opacity: 0.28, roughness: 0.08, metalness: 0.05, side: THREE.DoubleSide, depthWrite: false,
    });
    const flaskBody = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.68, 1.05, 32, 1, true), glassMat);
    flaskBody.position.y = 1.32;
    group.add(flaskBody);
    const flaskNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.42, 24, 1, true), glassMat);
    flaskNeck.position.y = 2.05;
    group.add(flaskNeck);
    const flaskLip = new THREE.Mesh(
      new THREE.TorusGeometry(0.23, 0.025, 10, 28),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.2, metalness: 0.5 })
    );
    flaskLip.rotation.x = Math.PI / 2;
    flaskLip.position.y = 2.26;
    group.add(flaskLip);

    // السائل التفاعلي داخل الدورق (يتغيّر لونه حسب pH)
    const liquidMat = new THREE.MeshStandardMaterial({
      color: 0x34d399, emissive: 0x10b981, emissiveIntensity: 0.28, transparent: true, opacity: 0.88, roughness: 0.15,
    });
    const liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.39, 0.64, 0.62, 32), liquidMat);
    liquid.position.y = 1.12;
    group.add(liquid);

    // كأس الحمض (يسار) + كأس القاعدة (يمين)
    const acidPivot = new THREE.Group();
    acidPivot.position.set(-1.18, 1.25, 0.12);
    const aBeaker = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.28, 0.72, 24, 1, true), glassMat);
    const aLiq = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.25, 0.44, 24), new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xb91c1c, emissiveIntensity: 0.25, transparent: true, opacity: 0.82 }));
    aLiq.position.y = -0.1;
    acidPivot.add(aBeaker, aLiq);
    group.add(acidPivot);

    const basePivot = new THREE.Group();
    basePivot.position.set(1.18, 1.25, 0.12);
    const bBeaker = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.28, 0.72, 24, 1, true), glassMat);
    const bLiq = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.25, 0.44, 24), new THREE.MeshStandardMaterial({ color: 0x6366f1, emissive: 0x4338ca, emissiveIntensity: 0.25, transparent: true, opacity: 0.82 }));
    bLiq.position.y = -0.1;
    basePivot.add(bBeaker, bLiq);
    group.add(basePivot);

    // تيارات الصب التفاعلية
    const aStream = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.9, 10), new THREE.MeshBasicMaterial({ color: 0xf87171, transparent: true, opacity: 0 }));
    aStream.position.set(-0.56, 1.9, 0.06);
    aStream.rotation.z = -0.62;
    group.add(aStream);
    const bStream = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.9, 10), new THREE.MeshBasicMaterial({ color: 0x818cf8, transparent: true, opacity: 0 }));
    bStream.position.set(0.56, 1.9, 0.06);
    bStream.rotation.z = 0.62;
    group.add(bStream);

    // مقياس حرارة ثلاثي الأبعاد
    const thStem = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.5, 14), glassMat);
    thStem.position.set(0.55, 1.75, -0.35);
    group.add(thStem);
    const thBulb = new THREE.Mesh(new THREE.SphereGeometry(0.095, 16, 14), new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xe11d48, emissiveIntensity: 0.45 }));
    thBulb.position.set(0.55, 1.0, -0.35);
    group.add(thBulb);
    const mercury = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 1, 10), new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xe11d48, emissiveIntensity: 0.5 }));
    mercury.position.set(0.55, 1.05, -0.35);
    group.add(mercury);

    // 28 فقاعة ثلاثية الأبعاد + بخار حراري
    const bubbles = [];
    const bubMat = new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.68, roughness: 0.1 });
    for (let i = 0; i < 28; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.028 + Math.random() * 0.035, 10, 8), bubMat);
      m.userData = {
        ang: Math.random() * Math.PI * 2,
        rad: 0.05 + Math.random() * 0.34,
        speed: 0.45 + Math.random() * 0.9,
        yOff: Math.random(),
      };
      group.add(m);
      bubbles.push(m);
    }

    function compute() {
      const diff = (state.base - state.acid) / 100; // -1..+1
      const pH = Math.max(1, Math.min(14, 7 + diff * 6));
      const reactIntensity = Math.min(state.acid, state.base) / 100; // 0..1
      const tempC = 22 + reactIntensity * 32;
      const vol = Math.max(0.2, (state.acid + state.base) / 200);
      return { pH, reactIntensity, tempC, vol };
    }

    function syncVisuals() {
      const { pH, reactIntensity, tempC, vol } = compute();
      const t = (pH - 1) / 13;
      const col = lerpColor(THREE, [0xef4444, 0xf59e0b, 0x34d399, 0x38bdf8, 0x8b5cf6], t);
      liquidMat.color.copy(col);
      liquidMat.emissive.copy(col);
      liquid.scale.y = 0.45 + vol * 0.85;
      liquid.position.y = 0.8 + (0.62 * liquid.scale.y) / 2;

      const mercH = 0.25 + ((tempC - 20) / 40) * 1.1;
      mercury.scale.y = mercH;
      mercury.position.y = 1.02 + mercH / 2;

      const elPh = document.getElementById('chemPh');
      const elTemp = document.getElementById('chemTemp');
      const elStatus = document.getElementById('chemStatus');
      if (elPh) elPh.textContent = pH.toFixed(1);
      if (elTemp) elTemp.textContent = tempC.toFixed(1) + ' °C';
      if (elStatus) {
        if (Math.abs(pH - 7) < 0.6) {
          elStatus.className = 'status-banner safe';
          elStatus.textContent = '✓ محلول متعادل (pH ≈ 7) — تكوّن الملح والماء + حرارة';
        } else if (pH < 7) {
          elStatus.className = 'status-banner danger';
          elStatus.textContent = 'محلول حمضي (HCl زائد) — يميل اللون للأحمر/البرتقالي';
        } else {
          elStatus.className = 'status-banner warn';
          elStatus.textContent = 'محلول قاعدي (NaOH زائد) — يميل اللون للأزرق/البنفسجي';
        }
      }
      return reactIntensity;
    }

    function update(dt, elapsed) {
      const react = syncVisuals();
      // حركة الصب
      if (state.pourAnim > 0) {
        state.pourAnim = Math.max(0, state.pourAnim - dt * 0.7);
        const s = Math.sin(state.pourAnim * Math.PI);
        acidPivot.rotation.z = -s * 0.55;
        acidPivot.position.y = 1.25 + s * 0.8;
        basePivot.rotation.z = s * 0.55;
        basePivot.position.y = 1.25 + s * 0.8;
        aStream.material.opacity = s * (state.acid > 0 ? 0.78 : 0);
        bStream.material.opacity = s * (state.base > 0 ? 0.78 : 0);
      } else {
        acidPivot.rotation.z = 0; acidPivot.position.y = 1.25;
        basePivot.rotation.z = 0; basePivot.position.y = 1.25;
        aStream.material.opacity = 0; bStream.material.opacity = 0;
      }

      // تصاعد الفقاعات بسرعة متناسبة مع شدة التفاعل
      const vis = react > 0.05;
      bubbles.forEach(b => {
        b.visible = vis;
        if (!vis) return;
        const u = (b.userData.yOff + elapsed * b.userData.speed * (0.4 + react * 1.4)) % 1;
        b.position.set(
          Math.cos(b.userData.ang + elapsed * 0.8) * b.userData.rad * (1 - u * 0.45),
          0.92 + u * (1.2 + react * 0.75),
          Math.sin(b.userData.ang + elapsed * 0.8) * b.userData.rad * (1 - u * 0.45)
        );
        b.scale.setScalar(0.65 + u * 0.65);
      });
    }

    function renderControls(mount) {
      mount.innerHTML = `
        <div class="ctrl-card">
          <h2>🧪 بناء تفاعل التعادل الكيميائي</h2>
          <p class="ctrl-desc">عدّل تركيز الحمض والقاعدة أو اضغط «صبّ وتفاعل!» لملاحظة تغيّر لون الكاشف، الرقم الهيدروجيني، والحرارة المنطلقة.</p>
          <div class="slider-row">
            <div class="slider-head"><span>تركيز الحمض (⁦HCl⁩)</span><span class="slider-val" id="chemAcidVal">${state.acid}%</span></div>
            <input type="range" id="chemAcid" min="0" max="100" value="${state.acid}">
          </div>
          <div class="slider-row">
            <div class="slider-head"><span>تركيز القاعدة (⁦NaOH⁩)</span><span class="slider-val" id="chemBaseVal">${state.base}%</span></div>
            <input type="range" id="chemBase" min="0" max="100" value="${state.base}">
          </div>
          <div class="btn-row">
            <button type="button" class="chip-btn danger" id="chemPreAcid">حمضي (⁦90/15⁩)</button>
            <button type="button" class="chip-btn good active" id="chemPreNeut">تعادل (⁦pH=7⁩)</button>
            <button type="button" class="chip-btn amber" id="chemPreBase">قاعدي (⁦15/90⁩)</button>
          </div>
          <button type="button" class="chip-btn active" id="chemPourBtn" style="padding:10px;">🫗 صبّ وتفاعل الآن!</button>
          <div class="formula-box">HCl + NaOH → NaCl + H₂O + Heat</div>
          <div class="metrics-grid">
            <div class="metric"><div class="m-lbl">الرقم الهيدروجيني ⁦pH⁩</div><div class="m-val" id="chemPh">7.0</div></div>
            <div class="metric"><div class="m-lbl">درجة الحرارة</div><div class="m-val" id="chemTemp">38.0 °C</div></div>
          </div>
          <div class="status-banner safe" id="chemStatus"></div>
        </div>`;
      const sA = mount.querySelector('#chemAcid');
      const sB = mount.querySelector('#chemBase');
      const upd = () => {
        state.acid = Number(sA.value);
        state.base = Number(sB.value);
        mount.querySelector('#chemAcidVal').textContent = state.acid + '%';
        mount.querySelector('#chemBaseVal').textContent = state.base + '%';
        syncVisuals();
      };
      sA.oninput = upd; sB.oninput = upd;
      mount.querySelector('#chemPreAcid').onclick = () => { sA.value = 90; sB.value = 15; state.pourAnim = 1; upd(); };
      mount.querySelector('#chemPreNeut').onclick = () => { sA.value = 60; sB.value = 60; state.pourAnim = 1; upd(); };
      mount.querySelector('#chemPreBase').onclick = () => { sA.value = 15; sB.value = 90; state.pourAnim = 1; upd(); };
      mount.querySelector('#chemPourBtn').onclick = () => { state.pourAnim = 1; };
      syncVisuals();
    }

    return { group, update, renderControls, camTarget: [0.3, 1.45, 0] };
  }

  // ===================== 2. الرياضيات: المجسمات وتفكيك الشبكة (Net Unfold) =====================
  function buildMath(THREE) {
    const group = new THREE.Group();
    const state = { shape: 'cube', size: 1.35, height: 1.55, unfold: 28, wire: false };

    const grid = new THREE.GridHelper(3.8, 12, 0x38bdf8, 0x1e3a5f);
    grid.position.y = 0.02;
    group.add(grid);
    const axes = new THREE.AxesHelper(2.2);
    axes.position.y = 0.04;
    group.add(axes);

    const holder = new THREE.Group();
    holder.position.y = 0.48;
    group.add(holder);

    const faceColors = [0x38bdf8, 0x818cf8, 0x34d399, 0xf59e0b, 0xfb7185, 0xa78bfa];
    let animParts = {};

    function mkFace(w, h, color) {
      const g = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({
        color, emissive: color, emissiveIntensity: 0.16,
        transparent: true, opacity: state.wire ? 0.24 : 0.88,
        side: THREE.DoubleSide, roughness: 0.3, metalness: 0.12,
      });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.PlaneGeometry(w, h)),
        new THREE.LineBasicMaterial({ color: 0xf8fafc })
      );
      g.add(m, edges);
      return g;
    }

    function rebuildShape() {
      holder.clear();
      animParts = {};
      const s = state.size;
      const h = state.height;

      if (state.shape === 'cube') {
        const root = new THREE.Group();
        const base = mkFace(s, s, faceColors[0]);
        base.rotation.x = -Math.PI / 2;
        root.add(base);

        // 4 وجوه جانبية مفصلية حول القاعدة
        const makePivot = (px, pz, rotY, col) => {
          const pv = new THREE.Group();
          pv.rotation.order = 'YXZ';
          pv.position.set(px, 0, pz);
          pv.rotation.y = rotY;
          const f = mkFace(s, s, col);
          f.position.set(0, 0, s / 2);
          f.rotation.x = -Math.PI / 2;
          pv.add(f);
          return pv;
        };
        const front = makePivot(0, s / 2, 0, faceColors[1]);
        const back = makePivot(0, -s / 2, Math.PI, faceColors[2]);
        const left = makePivot(-s / 2, 0, -Math.PI / 2, faceColors[3]);
        const right = makePivot(s / 2, 0, Math.PI / 2, faceColors[4]);

        // الغطاء العلوي مفصلي على حافة الوجه الخلفي
        const topPv = new THREE.Group();
        topPv.position.set(0, 0, s);
        const topF = mkFace(s, s, faceColors[5]);
        topF.position.set(0, 0, s / 2);
        topF.rotation.x = -Math.PI / 2;
        topPv.add(topF);
        back.add(topPv);

        root.add(front, back, left, right);
        holder.add(root);
        animParts = { type: 'cube', pivots: [front, back, left, right], topPv };
      } else if (state.shape === 'pyramid') {
        const root = new THREE.Group();
        const base = mkFace(s, s, faceColors[0]);
        base.rotation.x = -Math.PI / 2;
        root.add(base);

        const slant = Math.hypot(h, s / 2);
        const triShape = new THREE.Shape();
        triShape.moveTo(-s / 2, 0);
        triShape.lineTo(s / 2, 0);
        triShape.lineTo(0, slant);
        triShape.closePath();
        const triGeo = new THREE.ShapeGeometry(triShape);

        const pivots = [];
        const defs = [
          [0, s / 2, 0, faceColors[1]],
          [0, -s / 2, Math.PI, faceColors[2]],
          [-s / 2, 0, -Math.PI / 2, faceColors[3]],
          [s / 2, 0, Math.PI / 2, faceColors[4]],
        ];
        defs.forEach(([px, pz, ry, col]) => {
          const pv = new THREE.Group();
          pv.rotation.order = 'YXZ';
          pv.position.set(px, 0, pz);
          pv.rotation.y = ry;
          const m = new THREE.Mesh(triGeo, new THREE.MeshStandardMaterial({
            color: col, transparent: true, opacity: state.wire ? 0.2 : 0.85, side: THREE.DoubleSide, roughness: 0.35,
          }));
          m.rotation.x = Math.PI / 2;
          const ed = new THREE.LineSegments(new THREE.EdgesGeometry(triGeo), new THREE.LineBasicMaterial({ color: 0xf8fafc }));
          ed.rotation.x = Math.PI / 2;
          pv.add(m, ed);
          root.add(pv);
          pivots.push(pv);
        });
        holder.add(root);
        animParts = { type: 'pyramid', pivots, foldAngle: Math.PI - Math.acos((s / 2) / slant) };
      } else {
        // أسطوانة مع غطاءين مفصليين
        const r = s * 0.55;
        const root = new THREE.Group();
        const body = new THREE.Mesh(
          new THREE.CylinderGeometry(r, r, h, 36, 1, true),
          new THREE.MeshStandardMaterial({
            color: 0x38bdf8, transparent: true, opacity: state.wire ? 0.18 : 0.72, side: THREE.DoubleSide, roughness: 0.3,
          })
        );
        body.position.y = h / 2;
        const wireL = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.CylinderGeometry(r, r, h, 24, 1, true)), new THREE.LineBasicMaterial({ color: 0xe2e8f0 }));
        wireL.position.y = h / 2;
        root.add(body, wireL);

        const capGeo = new THREE.CircleGeometry(r, 32);
        const topPv = new THREE.Group();
        topPv.position.set(0, h, -r);
        const topCap = new THREE.Mesh(capGeo, new THREE.MeshStandardMaterial({ color: 0x34d399, transparent: true, opacity: 0.85, side: THREE.DoubleSide }));
        topCap.rotation.x = -Math.PI / 2;
        topCap.position.set(0, 0, r);
        topPv.add(topCap);

        const botPv = new THREE.Group();
        botPv.position.set(0, 0, r);
        const botCap = new THREE.Mesh(capGeo, new THREE.MeshStandardMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.85, side: THREE.DoubleSide }));
        botCap.rotation.x = -Math.PI / 2;
        botCap.position.set(0, 0, -r);
        botPv.add(botCap);

        root.add(topPv, botPv);
        holder.add(root);
        animParts = { type: 'cylinder', topPv, botPv, body };
      }
      applyUnfold();
      updateReadout();
    }

    function applyUnfold() {
      const u = state.unfold / 100; // 0 = closed 3D, 1 = flat net
      if (animParts.type === 'cube') {
        const ang = -(1 - u) * (Math.PI / 2);
        animParts.pivots.forEach(p => { p.rotation.x = ang; });
        animParts.topPv.rotation.x = ang;
      } else if (animParts.type === 'pyramid') {
        const closedAng = -animParts.foldAngle;
        animParts.pivots.forEach(p => { p.rotation.x = (1 - u) * closedAng; });
      } else if (animParts.type === 'cylinder') {
        animParts.topPv.rotation.x = -u * Math.PI * 0.95;
        animParts.botPv.rotation.x = u * Math.PI * 0.55;
      }
    }

    function updateReadout() {
      const s = state.size, h = state.height;
      let V = 0, SA = 0, formula = '';
      if (state.shape === 'cube') {
        V = s * s * s; SA = 6 * s * s; formula = 'V = a³  |  SA = 6a²';
      } else if (state.shape === 'pyramid') {
        const slant = Math.hypot(h, s / 2);
        V = (1 / 3) * s * s * h; SA = s * s + 2 * s * slant; formula = 'V = ⅓a²h  |  SA = a² + 2al';
      } else {
        const r = s * 0.55;
        V = Math.PI * r * r * h; SA = 2 * Math.PI * r * (r + h); formula = 'V = πr²h  |  SA = 2πr(r + h)';
      }
      const elV = document.getElementById('mathVol');
      const elSA = document.getElementById('mathSa');
      const elF = document.getElementById('mathFormula');
      if (elV) elV.textContent = V.toFixed(2);
      if (elSA) elSA.textContent = SA.toFixed(2);
      if (elF) elF.textContent = formula;
    }

    function update(dt) {
      holder.rotation.y += dt * 0.22;
    }

    function renderControls(mount) {
      mount.innerHTML = `
        <div class="ctrl-card">
          <h2>📐 المجسمات وتفكيك الشبكة 3D</h2>
          <p class="ctrl-desc">اختر المجسم واسحب شريط «تفكيك الشبكة» لترى كيف يتحول الشكل ثلاثي الأبعاد إلى شبكة مسطّحة.</p>
          <div class="btn-row">
            <button type="button" class="chip-btn ${state.shape==='cube'?'active':''}" data-sh="cube">مكعب</button>
            <button type="button" class="chip-btn ${state.shape==='pyramid'?'active':''}" data-sh="pyramid">هرم رباعي</button>
            <button type="button" class="chip-btn ${state.shape==='cylinder'?'active':''}" data-sh="cylinder">أسطوانة</button>
          </div>
          <div class="slider-row">
            <div class="slider-head"><span>تفكيك الشبكة (⁦Unfold⁩)</span><span class="slider-val" id="mathUnfVal">${state.unfold}%</span></div>
            <input type="range" id="mathUnf" min="0" max="100" value="${state.unfold}">
          </div>
          <div class="slider-row">
            <div class="slider-head"><span>طول الضلع / القطر</span><span class="slider-val" id="mathSzVal">${state.size.toFixed(1)}</span></div>
            <input type="range" id="mathSz" min="0.8" max="2.0" step="0.1" value="${state.size}">
          </div>
          <div class="slider-row">
            <div class="slider-head"><span>الارتفاع (⁦h⁩)</span><span class="slider-val" id="mathHVal">${state.height.toFixed(1)}</span></div>
            <input type="range" id="mathH" min="0.8" max="2.4" step="0.1" value="${state.height}">
          </div>
          <button type="button" class="chip-btn ${state.wire?'amber active':''}" id="mathWireBtn">🔲 وضع الشفافية السلكية</button>
          <div class="formula-box" id="mathFormula">V = a³  |  SA = 6a²</div>
          <div class="metrics-grid">
            <div class="metric"><div class="m-lbl">الحجم (⁦V⁩)</div><div class="m-val" id="mathVol">0</div></div>
            <div class="metric"><div class="m-lbl">المساحة الكلية (⁦SA⁩)</div><div class="m-val" id="mathSa">0</div></div>
          </div>
        </div>`;
      mount.querySelectorAll('[data-sh]').forEach(btn => {
        btn.onclick = () => {
          state.shape = btn.dataset.sh;
          mount.querySelectorAll('[data-sh]').forEach(b => b.classList.toggle('active', b === btn));
          rebuildShape();
        };
      });
      mount.querySelector('#mathUnf').oninput = e => {
        state.unfold = Number(e.target.value);
        mount.querySelector('#mathUnfVal').textContent = state.unfold + '%';
        applyUnfold();
      };
      mount.querySelector('#mathSz').oninput = e => {
        state.size = Number(e.target.value);
        mount.querySelector('#mathSzVal').textContent = state.size.toFixed(1);
        rebuildShape();
      };
      mount.querySelector('#mathH').oninput = e => {
        state.height = Number(e.target.value);
        mount.querySelector('#mathHVal').textContent = state.height.toFixed(1);
        rebuildShape();
      };
      mount.querySelector('#mathWireBtn').onclick = () => {
        state.wire = !state.wire;
        mount.querySelector('#mathWireBtn').classList.toggle('active', state.wire);
        mount.querySelector('#mathWireBtn').classList.toggle('amber', state.wire);
        rebuildShape();
      };
      rebuildShape();
    }

    rebuildShape();
    return { group, update, renderControls, camTarget: [0.3, 1.0, 0] };
  }

  // ===================== 3. العلوم: حالات المادة و64 جزيئاً 3D =====================
  function buildMatter(THREE) {
    const group = new THREE.Group();
    const state = { temp: 25 };

    // سخان حراري أسفل الغرفة الزجاجية
    const heaterBase = new THREE.Mesh(
      new THREE.BoxGeometry(2.3, 0.28, 2.3),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.65 })
    );
    heaterBase.position.y = 0.14;
    group.add(heaterBase);
    const coilMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.35 });
    const coil = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.06, 12, 36), coilMat);
    coil.rotation.x = Math.PI / 2;
    coil.position.y = 0.3;
    group.add(coil);

    // غرفة زجاجية مكعبة
    const boxSize = 2.1;
    const chamberGeo = new THREE.BoxGeometry(boxSize, boxSize, boxSize);
    const chamberEdges = new THREE.LineSegments(new THREE.EdgesGeometry(chamberGeo), new THREE.LineBasicMaterial({ color: 0x7dd3fc }));
    chamberEdges.position.y = 1.4;
    group.add(chamberEdges);
    const chamberGlass = new THREE.Mesh(
      chamberGeo,
      new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.09, side: THREE.DoubleSide, depthWrite: false })
    );
    chamberGlass.position.y = 1.4;
    group.add(chamberGlass);

    // 64 جزيئاً ثلاثي الأبعاد
    const particles = [];
    const pGeo = new THREE.SphereGeometry(0.09, 14, 12);
    const pMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.3, roughness: 0.25, metalness: 0.2 });
    const half = 0.85;
    for (let ix = 0; ix < 4; ix++) {
      for (let iy = 0; iy < 4; iy++) {
        for (let iz = 0; iz < 4; iz++) {
          const m = new THREE.Mesh(pGeo, pMat);
          const lx = -0.52 + ix * 0.35;
          const ly = 0.56 + iy * 0.32;
          const lz = -0.52 + iz * 0.35;
          m.position.set(lx, ly, lz);
          m.userData = {
            lx, ly, lz,
            vx: (Math.random() - 0.5) * 2.2,
            vy: (Math.random() - 0.5) * 2.2,
            vz: (Math.random() - 0.5) * 2.2,
            ph: Math.random() * Math.PI * 2,
          };
          group.add(m);
          particles.push(m);
        }
      }
    }

    function syncUI() {
      const T = state.temp;
      const elSt = document.getElementById('matState');
      const elKE = document.getElementById('matKe');
      const elT = document.getElementById('matTempOut');
      const ke = Math.max(5, Math.round(((T + 30) / 170) * 100));
      if (elT) elT.textContent = T + ' °C';
      if (elKE) elKE.textContent = ke + '%';
      if (elSt) {
        if (T < 0) {
          elSt.className = 'status-banner';
          elSt.style.cssText = 'background:rgba(56,189,248,0.18);border-color:#38bdf8;color:#bae6fd;';
          elSt.textContent = '❄️ حالة صلبة — شبكة بلورية منتظمة واهتزاز موضعي';
        } else if (T < 100) {
          elSt.className = 'status-banner safe';
          elSt.style.cssText = '';
          elSt.textContent = '💧 حالة سائلة — جزيئات متقاربة تنزلق بحرية';
        } else {
          elSt.className = 'status-banner danger';
          elSt.style.cssText = '';
          elSt.textContent = '💨 حالة غازية — طاقة حركية عالية وانتشار في كامل الفراغ';
        }
      }
    }

    function update(dt, elapsed) {
      const T = state.temp;
      const isSolid = T < 0;
      const isGas = T >= 100;

      // لون السخان والجزيئات حسب الحرارة
      const norm = Math.max(0, Math.min(1, (T + 20) / 160));
      const pCol = lerpColor(THREE, [0x60a5fa, 0x2dd4bf, 0xf59e0b, 0xef4444], norm);
      pMat.color.copy(pCol);
      pMat.emissive.copy(pCol);
      coilMat.color.copy(pCol);
      coilMat.emissive.copy(pCol);
      coilMat.emissiveIntensity = 0.25 + norm * 1.4;

      const speedMul = isGas ? (1.1 + (T - 100) * 0.025) : 0.48 + (T / 100) * 0.45;
      particles.forEach(m => {
        const u = m.userData;
        if (isSolid) {
          const vib = 0.022 + Math.max(0, (T + 20) / 20) * 0.018;
          m.position.x += ((u.lx + Math.sin(elapsed * 22 + u.ph) * vib) - m.position.x) * Math.min(1, dt * 10);
          m.position.y += ((u.ly + Math.cos(elapsed * 24 + u.ph * 1.3) * vib) - m.position.y) * Math.min(1, dt * 10);
          m.position.z += ((u.lz + Math.sin(elapsed * 20 + u.ph * 0.7) * vib) - m.position.z) * Math.min(1, dt * 10);
        } else {
          const maxY = isGas ? 2.3 : 1.32;
          m.position.x += u.vx * dt * speedMul;
          m.position.y += u.vy * dt * speedMul;
          m.position.z += u.vz * dt * speedMul;
          if (m.position.x < -half || m.position.x > half) { u.vx *= -1; m.position.x = Math.max(-half, Math.min(half, m.position.x)); }
          if (m.position.y < 0.48 || m.position.y > maxY) { u.vy *= -1; m.position.y = Math.max(0.48, Math.min(maxY, m.position.y)); }
          if (m.position.z < -half || m.position.z > half) { u.vz *= -1; m.position.z = Math.max(-half, Math.min(half, m.position.z)); }
        }
      });
    }

    function renderControls(mount) {
      mount.innerHTML = `
        <div class="ctrl-card">
          <h2>⚛️ محاكي حالات المادة (64 جزيئاً)</h2>
          <p class="ctrl-desc">ارفع أو اخفض درجة الحرارة لتشاهد تحوّل المادة بين الصلب والسائل والغاز وسرعة حركة الجزيئات.</p>
          <div class="slider-row">
            <div class="slider-head"><span>درجة الحرارة</span><span class="slider-val" id="matTempVal">${state.temp} °C</span></div>
            <input type="range" id="matTemp" min="-20" max="140" value="${state.temp}">
          </div>
          <div class="btn-row">
            <button type="button" class="chip-btn" id="matSolid">❄️ صلب (⁦-10°C⁩)</button>
            <button type="button" class="chip-btn good" id="matLiq">💧 سائل (⁦25°C⁩)</button>
            <button type="button" class="chip-btn danger" id="matGas">💨 غاز (⁦120°C⁩)</button>
          </div>
          <div class="metrics-grid">
            <div class="metric"><div class="m-lbl">الحرارة الحالية</div><div class="m-val" id="matTempOut">${state.temp} °C</div></div>
            <div class="metric"><div class="m-lbl">الطاقة الحركية</div><div class="m-val" id="matKe">32%</div></div>
          </div>
          <div class="status-banner safe" id="matState"></div>
        </div>`;
      const sl = mount.querySelector('#matTemp');
      const upd = () => {
        state.temp = Number(sl.value);
        mount.querySelector('#matTempVal').textContent = state.temp + ' °C';
        syncUI();
      };
      sl.oninput = upd;
      mount.querySelector('#matSolid').onclick = () => { sl.value = -10; upd(); };
      mount.querySelector('#matLiq').onclick = () => { sl.value = 25; upd(); };
      mount.querySelector('#matGas').onclick = () => { sl.value = 120; upd(); };
      syncUI();
    }

    return { group, update, renderControls, camTarget: [0.25, 1.35, 0] };
  }

  // ===================== 4. النسيج: ماكينة الغزل والسلامة المهنية 3D =====================
  function buildTextile(THREE) {
    const group = new THREE.Group();
    const state = { running: true, guardClosed: true, lotoLocked: false, speed: 60 };

    // هيكل الماكينة الفولاذي
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x1b2a3b, roughness: 0.45, metalness: 0.65 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.35, 2.0), frameMat);
    base.position.y = 0.175;
    base.receiveShadow = true;
    group.add(base);

    [-1.15, 0.55].forEach(px => {
      const side = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.65, 1.55), frameMat);
      side.position.set(px, 1.12, 0);
      side.castShadow = true;
      group.add(side);
    });

    // شريط تحذير كهرماني على القاعدة
    const stripe = new THREE.Mesh(
      new THREE.BoxGeometry(3.42, 0.08, 0.05),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35 })
    );
    stripe.position.set(0, 0.32, 1.01);
    group.add(stripe);

    // درفيلان متعاكسان معدنيان
    const rLeft = new THREE.Group();
    rLeft.position.set(-0.3, 1.25, -0.37);
    const cylL = new THREE.Mesh(
      new THREE.CylinderGeometry(0.34, 0.34, 1.52, 24),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.3, metalness: 0.72 })
    );
    cylL.rotation.z = Math.PI / 2;
    rLeft.add(cylL);
    for (let i = 0; i < 6; i++) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(1.54, 0.06, 0.08), new THREE.MeshStandardMaterial({ color: 0xf59e0b }));
      const a = (i / 6) * Math.PI * 2;
      rib.position.set(0, Math.cos(a) * 0.34, Math.sin(a) * 0.34);
      rib.rotation.x = -a;
      rLeft.add(rib);
    }
    group.add(rLeft);

    const rRight = new THREE.Group();
    rRight.position.set(-0.3, 1.25, 0.37);
    const cylR = new THREE.Mesh(
      new THREE.CylinderGeometry(0.34, 0.34, 1.52, 24),
      new THREE.MeshStandardMaterial({ color: 0x34d399, roughness: 0.3, metalness: 0.72 })
    );
    cylR.rotation.z = Math.PI / 2;
    rRight.add(cylR);
    for (let i = 0; i < 6; i++) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(1.54, 0.06, 0.08), new THREE.MeshStandardMaterial({ color: 0xfde68a }));
      const a = (i / 6) * Math.PI * 2;
      rib.position.set(0, Math.cos(a) * 0.34, Math.sin(a) * 0.34);
      rib.rotation.x = -a;
      rRight.add(rib);
    }
    group.add(rRight);

    // منطقة الانحشار الحمراء النابضة بين الدرفيلين (Nip Point)
    const nipMat = new THREE.MeshStandardMaterial({ color: 0xf87171, emissive: 0xef4444, emissiveIntensity: 0.9, transparent: true, opacity: 0.78 });
    const nip = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 1.62, 16), nipMat);
    nip.rotation.z = Math.PI / 2;
    nip.position.set(-0.3, 1.25, 0);
    group.add(nip);

    // الحاجز الواقي الأخضر المفصلي
    const guardPivot = new THREE.Group();
    guardPivot.position.set(-0.3, 1.72, -0.78);
    const guardHood = new THREE.Mesh(
      new THREE.BoxGeometry(1.56, 0.12, 1.56),
      new THREE.MeshPhysicalMaterial({ color: 0x34d399, emissive: 0x059669, emissiveIntensity: 0.18, transparent: true, opacity: 0.42, side: THREE.DoubleSide })
    );
    guardHood.position.set(0, 0, 0.78);
    const guardEdge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.56, 0.12, 1.56)), new THREE.LineBasicMaterial({ color: 0x6ee7b7 }));
    guardEdge.position.set(0, 0, 0.78);
    guardPivot.add(guardHood, guardEdge);
    group.add(guardPivot);

    // عمود لوحة التحكم وزر الإيقاف الطارئ E-Stop
    const ped = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.25, 0.52), frameMat);
    ped.position.set(1.25, 0.95, 0.25);
    group.add(ped);
    const eStopCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.06, 20), new THREE.MeshStandardMaterial({ color: 0xf59e0b }));
    eStopCollar.position.set(1.25, 1.6, 0.25);
    group.add(eStopCollar);
    const eStopBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.11, 0.12, 20), new THREE.MeshStandardMaterial({ color: 0xdc2626, emissive: 0x991b1b, emissiveIntensity: 0.4 }));
    eStopBtn.position.set(1.25, 1.68, 0.25);
    group.add(eStopBtn);

    // قفل عزل الطاقة LOTO الذهبي على الجانب
    const lotoG = new THREE.Group();
    lotoG.position.set(-1.38, 1.32, 0.25);
    const lockBody = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.3, 0.14), new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xb45309, emissiveIntensity: 0.35, metalness: 0.4 }));
    const shackle = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.025, 10, 20, Math.PI), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 }));
    shackle.position.y = 0.16;
    lotoG.add(lockBody, shackle);
    group.add(lotoG);

    function syncUI() {
      const elRun = document.getElementById('txRunBtn');
      const elG = document.getElementById('txGuardBtn');
      const elL = document.getElementById('txLotoBtn');
      const elSt = document.getElementById('txStatus');
      const actuallyRunning = state.running && !state.lotoLocked;
      if (elRun) {
        elRun.textContent = actuallyRunning ? '⚡ الماكينة تعمل (اضغط E-Stop)' : '▶ تشغيل الماكينة';
        elRun.className = 'chip-btn ' + (actuallyRunning ? 'danger active' : 'good');
      }
      if (elG) {
        elG.textContent = state.guardClosed ? '🛡️ الحاجز الواقي: مغلق ✓' : '⚠️ الحاجز الواقي: مفتوح!';
        elG.className = 'chip-btn ' + (state.guardClosed ? 'good active' : 'amber active');
      }
      if (elL) {
        elL.textContent = state.lotoLocked ? '🔒 قفل LOTO: مُثبَّت (معزولة)' : '🔓 تثبيت قفل LOTO';
        elL.className = 'chip-btn ' + (state.lotoLocked ? 'amber active' : '');
      }
      if (elSt) {
        if (state.lotoLocked) {
          elSt.className = 'status-banner safe';
          elSt.textContent = '✓ طاقة معزولة ومقفولة بقفل LOTO — آمن تماماً للصيانة';
        } else if (actuallyRunning && !state.guardClosed) {
          elSt.className = 'status-banner danger';
          elSt.textContent = '⛔ خطر قاتل! الحاجز الواقي مفتوح أثناء دوران الدرافيل!';
        } else if (!actuallyRunning) {
          elSt.className = 'status-banner warn';
          elSt.textContent = 'تم الإيقاف (E-Stop) — ثبّت قفل LOTO قبل بدء أي صيانة';
        } else {
          elSt.className = 'status-banner safe';
          elSt.textContent = '✓ تشغيل آمن — الحاجز الواقي مغلق، ارتدِ PPE كاملة';
        }
      }
    }

    function update(dt, elapsed) {
      const active = state.running && !state.lotoLocked;
      if (active) {
        const w = (state.speed / 30) * dt * 2.2;
        rLeft.rotation.x += w;
        rRight.rotation.x -= w;
      }
      const targetGuard = state.guardClosed ? 0 : -1.18;
      guardPivot.rotation.x += (targetGuard - guardPivot.rotation.x) * Math.min(1, dt * 8);
      eStopBtn.position.y = state.running ? 1.68 : 1.62;
      lotoG.visible = state.lotoLocked;
      lotoG.position.y = 1.32 + Math.sin(elapsed * 3) * 0.015;
      nipMat.emissiveIntensity = active ? (0.65 + 0.55 * (0.5 + 0.5 * Math.sin(elapsed * 7))) : 0.1;
      nipMat.opacity = active ? 0.85 : 0.25;
    }

    function renderControls(mount) {
      mount.innerHTML = `
        <div class="ctrl-card">
          <h2>🧵 ماكينة الغزل والنسيج (السلامة 3D)</h2>
          <p class="ctrl-desc">اختبر تفاعل الدرافيل المتقابلة ونقطة الانحشار مع الحاجز الواقي وزر ⁦E-Stop⁩ وقفل عزل الطاقة ⁦LOTO⁩.</p>
          <div class="slider-row">
            <div class="slider-head"><span>سرعة الدوران</span><span class="slider-val" id="txSpdVal">${state.speed}%</span></div>
            <input type="range" id="txSpd" min="10" max="100" value="${state.speed}">
          </div>
          <button type="button" class="chip-btn danger active" id="txRunBtn" style="padding:10px;">⚡ الماكينة تعمل</button>
          <button type="button" class="chip-btn good active" id="txGuardBtn" style="padding:10px;">🛡️ الحاجز الواقي: مغلق ✓</button>
          <button type="button" class="chip-btn" id="txLotoBtn" style="padding:10px;">🔓 تثبيت قفل LOTO</button>
          <div class="status-banner safe" id="txStatus"></div>
        </div>`;
      mount.querySelector('#txSpd').oninput = e => {
        state.speed = Number(e.target.value);
        mount.querySelector('#txSpdVal').textContent = state.speed + '%';
      };
      mount.querySelector('#txRunBtn').onclick = () => {
        if (state.lotoLocked) return; // LOTO prevents restarting!
        state.running = !state.running;
        syncUI();
      };
      mount.querySelector('#txGuardBtn').onclick = () => { state.guardClosed = !state.guardClosed; syncUI(); };
      mount.querySelector('#txLotoBtn').onclick = () => {
        state.lotoLocked = !state.lotoLocked;
        if (state.lotoLocked) state.running = false;
        syncUI();
      };
      syncUI();
    }

    return { group, update, renderControls, camTarget: [0.05, 1.25, 0] };
  }

  return { chem: buildChem, math: buildMath, matter: buildMatter, textile: buildTextile };
})();
