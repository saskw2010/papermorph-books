'use strict';
// أفاتار معلّم ثلاثي الأبعاد متحرك (معطف معمل + نظارة + رمش طبيعي + تزامن شفاه Lip-Sync + عصا إشارة)
window.createTeacherAvatar = function (THREE) {
  const root = new THREE.Group();

  const skinMat = new THREE.MeshStandardMaterial({ color: 0xf1c29b, roughness: 0.65, metalness: 0.05 });
  const coatMat = new THREE.MeshStandardMaterial({ color: 0xf4f7fb, roughness: 0.55, metalness: 0.05 });
  const shirtMat = new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.6 });
  const tieMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.45, metalness: 0.15 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x1e1918, roughness: 0.85 });
  const pantMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.75 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.2, metalness: 0.65 });
  const eyeWhiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 });
  const pupilMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.15 });
  const mouthMat = new THREE.MeshStandardMaterial({ color: 0x7f1d1d, roughness: 0.4 });
  const wandMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 0.6, roughness: 0.3 });

  // قاعدة دائرية أنيقة تحت المعلّم
  const basePed = new THREE.Mesh(
    new THREE.CylinderGeometry(0.62, 0.72, 0.08, 32),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.5 })
  );
  basePed.position.y = 0.04;
  basePed.receiveShadow = true;
  root.add(basePed);
  const ringGlow = new THREE.Mesh(
    new THREE.TorusGeometry(0.66, 0.025, 12, 48),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 0.65 })
  );
  ringGlow.rotation.x = Math.PI / 2;
  ringGlow.position.y = 0.085;
  root.add(ringGlow);

  // الساقان والحذاءان
  [-0.17, 0.17].forEach(lx => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.095, 0.88, 16), pantMat);
    leg.position.set(lx, 0.52, 0);
    leg.castShadow = true;
    root.add(leg);
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.1, 0.32), shoeMat);
    shoe.position.set(lx, 0.11, 0.06);
    shoe.castShadow = true;
    root.add(shoe);
  });

  // الجذع + المعطف الأبيض
  const torso = new THREE.Group();
  torso.position.y = 0.96;
  root.add(torso);

  const coat = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.44, 1.02, 24), coatMat);
  coat.position.y = 0.46;
  coat.castShadow = true;
  torso.add(coat);

  // الياقة والقميص وربطة العنق الكهرمانية
  const shirt = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.46, 0.32), shirtMat);
  shirt.position.set(0, 0.72, 0.16);
  torso.add(shirt);
  const tie = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.36, 0.04), tieMat);
  tie.position.set(0, 0.67, 0.33);
  torso.add(tie);

  // شارة السلامة والعلوم على جيب المعطف
  const badge = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.09, 0.03), tieMat);
  badge.position.set(-0.19, 0.69, 0.33);
  torso.add(badge);

  // الرقبة + الرأس
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.11, 0.2, 16), skinMat);
  neck.position.y = 1.02;
  torso.add(neck);

  const headPivot = new THREE.Group();
  headPivot.position.y = 1.12;
  torso.add(headPivot);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.31, 28, 24), skinMat);
  head.position.y = 0.26;
  head.scale.set(0.96, 1.06, 0.94);
  head.castShadow = true;
  headPivot.add(head);

  // الشعر
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.325, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.56), hairMat);
  hair.position.set(0, 0.29, -0.02);
  hair.scale.set(0.97, 1.06, 0.98);
  headPivot.add(hair);

  // العينان + الجفون/الرمش + الحاجبان
  const eyes = [];
  const brows = [];
  [-0.105, 0.105].forEach(ex => {
    const eyeG = new THREE.Group();
    eyeG.position.set(ex, 0.285, 0.265);
    const white = new THREE.Mesh(new THREE.SphereGeometry(0.052, 14, 12), eyeWhiteMat);
    white.scale.set(1, 0.9, 0.55);
    eyeG.add(white);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.026, 12, 10), pupilMat);
    pupil.position.z = 0.024;
    eyeG.add(pupil);
    headPivot.add(eyeG);
    eyes.push(eyeG);

    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.022, 0.025), hairMat);
    brow.position.set(ex, 0.365, 0.275);
    headPivot.add(brow);
    brows.push(brow);

    // إطار النظارة
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.072, 0.011, 8, 24), glassMat);
    rim.position.set(ex, 0.285, 0.29);
    headPivot.add(rim);
  });
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.014, 0.014), glassMat);
  bridge.position.set(0, 0.288, 0.29);
  headPivot.add(bridge);

  // الأنف
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.09, 12), skinMat);
  nose.rotation.x = Math.PI * 0.42;
  nose.position.set(0, 0.23, 0.305);
  headPivot.add(nose);

  // الفم (يتحرك مع Lip-Sync)
  const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.026, 0.03), mouthMat);
  mouth.position.set(0, 0.145, 0.272);
  headPivot.add(mouth);

  // الذراع اليمنى (تحمل عصا الإشارة نحو التجربة)
  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.41, 0.85, 0);
  torso.add(rightArmPivot);

  const rUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.075, 0.62, 16), coatMat);
  rUpper.position.y = -0.28;
  rUpper.castShadow = true;
  rightArmPivot.add(rUpper);

  const rHand = new THREE.Mesh(new THREE.SphereGeometry(0.082, 14, 12), skinMat);
  rHand.position.y = -0.61;
  rightArmPivot.add(rHand);

  // عصا/مؤشر مضيء بيد المعلّم
  const wand = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.02, 0.82, 12), wandMat);
  wand.position.set(0.0, -0.64, 0.38);
  wand.rotation.x = Math.PI * 0.46;
  rightArmPivot.add(wand);

  // الذراع اليسرى (إيماءات طبيعية)
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.41, 0.85, 0);
  torso.add(leftArmPivot);

  const lUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.075, 0.62, 16), coatMat);
  lUpper.position.y = -0.28;
  lUpper.castShadow = true;
  leftArmPivot.add(lUpper);

  const lHand = new THREE.Mesh(new THREE.SphereGeometry(0.082, 14, 12), skinMat);
  lHand.position.y = -0.61;
  leftArmPivot.add(lHand);

  // حالة الرمش والحركة
  let nextBlink = 2.6;
  let blinkPhase = 0;

  function update(dt, elapsed, opts) {
    const o = opts || {};
    const speaking = !!o.speaking;
    const amp = speaking ? Math.min(1, Math.max(0, o.speakAmp || 0)) : 0;

    // تنفّس لطيف
    torso.position.y = 0.96 + Math.sin(elapsed * 2.1) * 0.016;

    // التفات الرأس بين المشاهد والتجربة
    const lookYaw = speaking ? 0.24 + Math.sin(elapsed * 1.4) * 0.14 : 0.08 + Math.sin(elapsed * 0.7) * 0.08;
    const lookPitch = speaking ? Math.sin(elapsed * 3.1) * 0.06 - 0.02 : Math.sin(elapsed * 0.9) * 0.03;
    headPivot.rotation.y += (lookYaw - headPivot.rotation.y) * Math.min(1, dt * 6);
    headPivot.rotation.x += (lookPitch - headPivot.rotation.x) * Math.min(1, dt * 6);

    // حركة الفم (Lip-Sync حقيقي)
    const targetMouthY = speaking ? (0.8 + amp * 3.1) : 0.72;
    const targetMouthX = speaking ? (0.86 + amp * 0.35) : 1.0;
    mouth.scale.y += (targetMouthY - mouth.scale.y) * Math.min(1, dt * 22);
    mouth.scale.x += (targetMouthX - mouth.scale.x) * Math.min(1, dt * 16);

    // رفع الحاجبين عند التشديد في الكلام
    const browY = 0.365 + (speaking ? amp * 0.026 : 0);
    brows.forEach(b => { b.position.y += (browY - b.position.y) * Math.min(1, dt * 10); });

    // رمش العينين كل 3–5 ثوانٍ
    nextBlink -= dt;
    if (nextBlink <= 0 && blinkPhase <= 0) {
      blinkPhase = 0.16;
      nextBlink = 2.8 + Math.random() * 2.4;
    }
    let eyeSy = 1;
    if (blinkPhase > 0) {
      blinkPhase -= dt;
      eyeSy = Math.max(0.08, Math.abs(blinkPhase - 0.08) / 0.08);
    }
    eyes.forEach(eg => { eg.scale.y = eyeSy; });

    // حركة الذراع اليمنى لتشير نحو التجربة أثناء الشرح
    const targetRZ = speaking ? 0.62 + Math.sin(elapsed * 2.4) * 0.12 : 0.18 + Math.sin(elapsed * 1.1) * 0.04;
    const targetRX = speaking ? -0.98 + Math.cos(elapsed * 1.9) * 0.1 : -0.22;
    rightArmPivot.rotation.z += (targetRZ - rightArmPivot.rotation.z) * Math.min(1, dt * 6);
    rightArmPivot.rotation.x += (targetRX - rightArmPivot.rotation.x) * Math.min(1, dt * 6);

    // حركة الذراع اليسرى التفاعلية
    const targetLZ = speaking ? -0.28 - Math.sin(elapsed * 2.6) * 0.08 : -0.14;
    const targetLX = speaking ? -0.45 + Math.sin(elapsed * 2.2) * 0.18 : -0.1;
    leftArmPivot.rotation.z += (targetLZ - leftArmPivot.rotation.z) * Math.min(1, dt * 6);
    leftArmPivot.rotation.x += (targetLX - leftArmPivot.rotation.x) * Math.min(1, dt * 6);

    // توهج حلقة القاعدة أثناء الكلام
    ringGlow.material.emissiveIntensity = speaking ? (0.85 + amp * 1.2) : 0.45;
  }

  return { group: root, update };
};
