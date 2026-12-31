'use strict';
// محرّك عرض المختبر ثلاثي الأبعاد: WebGL + Orbit/Touch + كاميرا سينمائية + Lip-Sync مع الصوتين (سلمى/حامد)
(function () {
  const canvas = document.getElementById('glCanvas');
  const controlsMount = document.getElementById('controlsMount');
  const subtitleBox = document.getElementById('subtitleBox');
  const btnNarrate = document.getElementById('btnNarrate');
  const btnVoice = document.getElementById('btnVoice');
  const btnSnap = document.getElementById('btnSnap');
  const avatarBadge = document.getElementById('avatarBadge');
  const avatarStateTxt = document.getElementById('avatarStateTxt');
  const fallback = document.getElementById('webglFallback');

  if (!window.THREE) {
    fallback.hidden = false;
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  } catch (e) {
    fallback.hidden = false;
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b1522);
  scene.fog = new THREE.FogExp2(0x0b1522, 0.045);

  const camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 60);

  // إضاءة استوديو احترافية
  scene.add(new THREE.HemisphereLight(0xdbeafe, 0x0f172a, 0.72));
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.05);
  keyLight.position.set(4.5, 7.5, 5.5);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.45);
  rimLight.position.set(-5, 4, -4);
  scene.add(rimLight);
  const warmLight = new THREE.PointLight(0xf59e0b, 0.45, 16);
  warmLight.position.set(1.5, 3.8, 2.5);
  scene.add(warmLight);

  // أرضية الاستوديو الشبكية
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(14, 64),
    new THREE.MeshStandardMaterial({ color: 0x0f1c2b, roughness: 0.78, metalness: 0.15 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);
  const floorGrid = new THREE.GridHelper(18, 24, 0x1e3a5f, 0x132234);
  floorGrid.position.y = 0.005;
  scene.add(floorGrid);

  // أفاتار المعلّم المتحرك بجانب منصة التجربة
  const avatar = window.createTeacherAvatar(THREE);
  avatar.group.position.set(-2.25, 0, -0.15);
  avatar.group.rotation.y = 0.45;
  scene.add(avatar.group);

  // بناء التجارب الأربع (واحدة فقط ظاهرة في كل وقت)
  const expMap = {};
  const expRoot = new THREE.Group();
  expRoot.position.set(0.65, 0, 0);
  scene.add(expRoot);

  ['chem', 'math', 'matter', 'textile'].forEach(key => {
    const exp = window.LAB_EXPERIMENTS[key](THREE);
    exp.group.visible = false;
    expRoot.add(exp.group);
    expMap[key] = exp;
  });

  // كاميرا مدارية ناعمة باللمس والماوس
  const camState = {
    yaw: 0.12,
    pitch: 0.28,
    dist: 8.6,
    target: new THREE.Vector3(-0.35, 1.35, 0),
    goalYaw: 0.12,
    goalPitch: 0.28,
    goalDist: 8.6,
    goalTarget: new THREE.Vector3(-0.35, 1.35, 0),
  };

  function setCamPreset(preset) {
    document.querySelectorAll('.cam-btn').forEach(b => b.classList.toggle('active', b.dataset.cam === preset));
    if (preset === 'experiment') {
      camState.goalTarget.set(0.65, 1.32, 0);
      camState.goalDist = 5.4;
      camState.goalYaw = 0.25;
      camState.goalPitch = 0.28;
    } else if (preset === 'avatar') {
      camState.goalTarget.set(-2.15, 1.65, -0.1);
      camState.goalDist = 4.2;
      camState.goalYaw = 0.28;
      camState.goalPitch = 0.12;
    } else {
      camState.goalTarget.set(-0.35, 1.38, 0);
      camState.goalDist = 8.6;
      camState.goalYaw = 0.1;
      camState.goalPitch = 0.26;
    }
  }

  let dragging = false, lastX = 0, lastY = 0;
  canvas.addEventListener('pointerdown', e => { dragging = true; lastX = e.clientX; lastY = e.clientY; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => {
    if (!dragging) return;
    const dx = e.clientX - lastX, dy = e.clientY - lastY;
    lastX = e.clientX; lastY = e.clientY;
    camState.goalYaw -= dx * 0.008;
    camState.goalPitch = Math.max(-0.08, Math.min(1.15, camState.goalPitch + dy * 0.007));
  });
  canvas.addEventListener('pointerup', () => { dragging = false; });
  canvas.addEventListener('pointercancel', () => { dragging = false; });
  canvas.addEventListener('wheel', e => {
    e.preventDefault();
    camState.goalDist = Math.max(3.2, Math.min(14, camState.goalDist + e.deltaY * 0.006));
  }, { passive: false });

  document.querySelectorAll('.cam-btn').forEach(b => b.addEventListener('click', () => setCamPreset(b.dataset.cam)));

  // نظام الصوت وتزامن الشفاه الحقيقي (Web Audio AnalyserNode مع fallback آمن على file://)
  let currentVoice = localStorage.getItem('lab-3d:voice') === 'ar-m' ? 'ar-m' : 'ar';
  let currentExp = 'chem';
  let audioEl = null;
  let audioCtx = null;
  let analyser = null;
  let dataArr = null;
  let isSpeaking = false;

  function updateVoiceBtn() {
    btnVoice.textContent = currentVoice === 'ar-m' ? '🎙️ حامد' : '🎙️ سلمى';
    btnVoice.classList.toggle('voice-m', currentVoice === 'ar-m');
  }
  updateVoiceBtn();

  function stopNarration() {
    if (audioEl) {
      audioEl.pause();
      audioEl.currentTime = 0;
    }
    isSpeaking = false;
    btnNarrate.classList.remove('playing');
    btnNarrate.textContent = '▶ اشرح التجربة بصوت المعلّم';
    avatarBadge.classList.remove('speaking');
    avatarStateTxt.textContent = 'المعلّم جاهز للشرح';
  }

  function startNarration() {
    stopNarration();
    const meta = (window.LAB_SCRIPTS && window.LAB_SCRIPTS[currentExp]) || null;
    if (meta) subtitleBox.textContent = meta.display;
    audioEl = new Audio(`audio/${currentVoice}/${currentExp}.mp3`);
    audioEl.crossOrigin = 'anonymous';
    isSpeaking = true;
    btnNarrate.classList.add('playing');
    btnNarrate.textContent = '⏹ إيقاف شرح المعلّم';
    avatarBadge.classList.add('speaking');
    avatarStateTxt.textContent = currentVoice === 'ar-m' ? 'الأستاذ حامد يشرح الآن...' : 'الأستاذة سلمى تشرح الآن...';

    try {
      if (location.protocol !== 'file:') {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) {
          if (!audioCtx) audioCtx = new AC();
          if (audioCtx.state === 'suspended') audioCtx.resume();
          const src = audioCtx.createMediaElementSource(audioEl);
          analyser = audioCtx.createAnalyser();
          analyser.fftSize = 256;
          dataArr = new Uint8Array(analyser.frequencyBinCount);
          src.connect(analyser);
          analyser.connect(audioCtx.destination);
        }
      }
    } catch {}

    audioEl.onended = stopNarration;
    audioEl.onerror = stopNarration;
    audioEl.play().catch(() => {
      // المتصفح قد يمنع التشغيل التلقائي — نكتفي بحالة الشرح البصري عند اللزوم
      stopNarration();
    });
  }

  btnNarrate.addEventListener('click', () => {
    if (isSpeaking) stopNarration();
    else startNarration();
  });

  btnVoice.addEventListener('click', () => {
    currentVoice = currentVoice === 'ar' ? 'ar-m' : 'ar';
    try { localStorage.setItem('lab-3d:voice', currentVoice); } catch {}
    updateVoiceBtn();
    if (isSpeaking) startNarration();
  });

  btnSnap.addEventListener('click', () => {
    try {
      renderer.render(scene, camera);
      const a = document.createElement('a');
      a.download = `lab3d-${currentExp}.png`;
      a.href = canvas.toDataURL('image/png');
      a.click();
    } catch {}
  });

  function switchExp(key) {
    if (!expMap[key]) key = 'chem';
    stopNarration();
    currentExp = key;
    document.querySelectorAll('.exp-tab').forEach(t => t.classList.toggle('active', t.dataset.exp === key));
    Object.entries(expMap).forEach(([k, ex]) => { ex.group.visible = (k === key); });
    expMap[key].renderControls(controlsMount);
    const meta = window.LAB_SCRIPTS && window.LAB_SCRIPTS[key];
    if (meta) subtitleBox.textContent = meta.display;
    setCamPreset('overview');
    if (location.hash !== '#' + key) history.replaceState(null, '', '#' + key);
  }

  document.querySelectorAll('.exp-tab').forEach(t => t.addEventListener('click', () => switchExp(t.dataset.exp)));

  // ضبط الحجم تلقائياً
  function resize() {
    const wrap = canvas.parentElement;
    const w = Math.max(100, wrap.clientWidth);
    const h = Math.max(100, wrap.clientHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(canvas.parentElement);
  resize();

  const initHash = (location.hash || '').replace('#', '').toLowerCase();
  switchExp(expMap[initHash] ? initHash : 'chem');

  // حلقة التصيير الرئيسية
  let prev = performance.now();
  let elapsed = 0;
  function tick(now) {
    requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - prev) / 1000);
    prev = now;
    elapsed += dt;

    // حساب شدة الصوت لـ Lip-Sync
    let amp = 0;
    if (isSpeaking) {
      if (analyser && dataArr) {
        analyser.getByteFrequencyData(dataArr);
        let sum = 0;
        for (let i = 1; i < 24; i++) sum += dataArr[i];
        amp = Math.min(1, (sum / 23) / 140);
      } else {
        amp = 0.25 + 0.65 * Math.abs(Math.sin(elapsed * 9.5) * Math.cos(elapsed * 3.7));
      }
      // تحديث الترجمة السفلية بحسب تقدّم الصوت
      const meta = window.LAB_SCRIPTS && window.LAB_SCRIPTS[currentExp];
      if (meta && meta.cueTexts && meta.cueTexts.length && audioEl && audioEl.duration > 0) {
        const idx = Math.min(meta.cueTexts.length - 1, Math.floor((audioEl.currentTime / audioEl.duration) * meta.cueTexts.length));
        if (subtitleBox.textContent !== meta.cueTexts[idx]) subtitleBox.textContent = meta.cueTexts[idx];
      }
    }

    // تحديث حركة الكاميرا بسلاسة
    const k = Math.min(1, dt * 6);
    camState.yaw += (camState.goalYaw - camState.yaw) * k;
    camState.pitch += (camState.goalPitch - camState.pitch) * k;
    camState.dist += (camState.goalDist - camState.dist) * k;
    camState.target.lerp(camState.goalTarget, k);

    camera.position.set(
      camState.target.x + Math.sin(camState.yaw) * Math.cos(camState.pitch) * camState.dist,
      camState.target.y + Math.sin(camState.pitch) * camState.dist,
      camState.target.z + Math.cos(camState.yaw) * Math.cos(camState.pitch) * camState.dist
    );
    camera.lookAt(camState.target);

    avatar.update(dt, elapsed, { speaking: isSpeaking, speakAmp: amp });
    expMap[currentExp].update(dt, elapsed);
    renderer.render(scene, camera);
  }
  requestAnimationFrame(tick);

  // واجهة صغيرة للاختبار والفحص
  window.__LAB3D = { switchExp, setCamPreset, getExp: () => currentExp, getStats: () => ({ currentExp, isSpeaking, currentVoice }) };
})();
