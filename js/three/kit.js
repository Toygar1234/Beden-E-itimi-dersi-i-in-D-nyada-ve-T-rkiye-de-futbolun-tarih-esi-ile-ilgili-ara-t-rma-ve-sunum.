/* 3B ortak araçlar: WebGL denetimi, renderer, stüdyo ortam ışığı, yörünge kontrolü, döngü */
(function (F) {
  'use strict';
  const U = F.U;
  const K = {};
  /* Malzeme renkleri sRGB olarak yorumlansın (doğru renk yönetimi) */
  if (window.THREE && THREE.ColorManagement) THREE.ColorManagement.legacyMode = false;

  K.supported = (function () {
    try { const c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))) && !!window.THREE; } catch (e) { return false; }
  })();

  K.renderer = function (canvas, opts) {
    opts = opts || {};
    const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: !!opts.alpha, powerPreference: 'high-performance', preserveDrawingBuffer: false });
    r.setPixelRatio(U.dpr(F.quality === 'low' ? 1 : (opts.maxDpr || 2)));
    r.outputEncoding = THREE.sRGBEncoding;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = opts.exposure || 1;
    r.physicallyCorrectLights = false;
    if (opts.shadows) { r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; }
    return r;
  };

  /* Stüdyo ortamı: sıcak tavan ışıkları ve lacivert duvarlı bir oda (yansımalar için) */
  let envCache = null;
  K.env = function (renderer) {
    if (envCache) return envCache;
    const scene = new THREE.Scene();
    const room = new THREE.Mesh(new THREE.BoxGeometry(10, 6, 10), new THREE.MeshBasicMaterial({ color: 0x6a6258, side: THREE.BackSide }));
    room.position.y = 2; scene.add(room);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), new THREE.MeshBasicMaterial({ color: 0x2a221c }));
    floor.rotation.x = -Math.PI / 2; floor.position.y = -0.99; scene.add(floor);
    const panel = (w, h, x, y, z, c, ry, rx) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: c })); m.position.set(x, y, z); m.rotation.y = ry || 0; m.rotation.x = rx || 0; scene.add(m); };
    panel(4, 2, 0, 4.9, 0, new THREE.Color(7, 6.3, 5.4), 0, Math.PI / 2);
    panel(3, 2.2, 0, 2.2, 4.9, new THREE.Color(2.4, 2.2, 1.9), Math.PI);
    panel(1.6, 3, -4.9, 2, 0, new THREE.Color(2.2, 2.0, 1.8), Math.PI / 2);
    panel(1.2, 2.4, 4.9, 2.5, 1.5, new THREE.Color(1.2, 1.4, 2.0), -Math.PI / 2);
    panel(2.5, 1, 0, 2.2, -4.9, new THREE.Color(2.6, 2.1, 1.4), 0);
    const pm = new THREE.PMREMGenerator(renderer);
    envCache = pm.fromScene(scene, 0.03).texture;
    pm.dispose();
    return envCache;
  };

  /* Yörünge kontrolü (fare, dokunmatik, tekerlek, iki parmak) — sönümlemeli */
  K.Orbit = function (camera, dom, o) {
    o = Object.assign({ target: new THREE.Vector3(), dist: 3, min: 1, max: 10, theta: 0.6, phi: 1.2, minPhi: 0.15, maxPhi: 1.5, pan: false, rotateSpeed: 0.006, auto: 0, onTap: null, drag: 'rotate' }, o);
    const st = { theta: o.theta, phi: o.phi, dist: o.dist, target: o.target.clone() };
    const go = { theta: st.theta, phi: st.phi, dist: st.dist, target: st.target.clone() };
    const pointers = new Map(); let lastPinch = 0, moved = 0, downT = 0, rightBtn = false;
    const self = { state: st, goal: go, opts: o, enabled: true, autoRotate: o.auto, interacting: false };
    function onDown(e) {
      if (!self.enabled) return;
      dom.setPointerCapture && dom.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      moved = 0; downT = performance.now(); rightBtn = e.button === 2 || e.shiftKey; self.interacting = true;
    }
    function onMove(e) {
      if (!pointers.has(e.pointerId)) return;
      const p = pointers.get(e.pointerId); const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
      moved += Math.abs(dx) + Math.abs(dy);
      if (pointers.size === 2) {
        const [a, b] = [...pointers.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (lastPinch) go.dist = U.clamp(go.dist * (lastPinch / d), o.min, o.max);
        lastPinch = d;
        if (o.pan) panBy(dx * 0.5, dy * 0.5);
        return;
      }
      const mode = (o.drag === 'pan') !== rightBtn ? 'pan' : 'rotate';
      if (mode === 'pan' && o.pan) panBy(dx, dy);
      else { go.theta -= dx * o.rotateSpeed; go.phi = U.clamp(go.phi - dy * o.rotateSpeed, o.minPhi, o.maxPhi); }
    }
    function panBy(dx, dy) {
      const s = go.dist * 0.0016;
      const fx = Math.sin(st.theta), fz = Math.cos(st.theta);
      go.target.x -= (dx * fz + dy * fx * 1.2) * s; go.target.z -= (-dx * fx + dy * fz * 1.2) * s;
      if (o.bounds) { go.target.x = U.clamp(go.target.x, o.bounds[0], o.bounds[2]); go.target.z = U.clamp(go.target.z, o.bounds[1], o.bounds[3]); }
    }
    function onUp(e) {
      if (!pointers.has(e.pointerId)) return;
      pointers.delete(e.pointerId); if (pointers.size < 2) lastPinch = 0;
      if (pointers.size === 0) { self.interacting = false; if (moved < 8 && performance.now() - downT < 500 && o.onTap) o.onTap(e); }
    }
    function onWheel(e) { if (!self.enabled) return; e.preventDefault(); go.dist = U.clamp(go.dist * Math.pow(1.0012, e.deltaY), o.min, o.max); }
    dom.addEventListener('pointerdown', onDown); dom.addEventListener('pointermove', onMove);
    dom.addEventListener('pointerup', onUp); dom.addEventListener('pointercancel', onUp); dom.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') onUp(e); });
    dom.addEventListener('wheel', onWheel, { passive: false });
    dom.addEventListener('contextmenu', (e) => e.preventDefault());
    dom.style.touchAction = 'none';
    self.update = function (dt) {
      if (self.autoRotate && !self.interacting) go.theta += self.autoRotate * dt;
      const k = 1 - Math.pow(0.0015, dt);
      st.theta = U.lerp(st.theta, go.theta, k); st.phi = U.lerp(st.phi, go.phi, k); st.dist = U.lerp(st.dist, go.dist, k);
      st.target.lerp(go.target, k);
      const sp = Math.sin(st.phi);
      camera.position.set(st.target.x + st.dist * sp * Math.sin(st.theta), st.target.y + st.dist * Math.cos(st.phi), st.target.z + st.dist * sp * Math.cos(st.theta));
      camera.lookAt(st.target);
    };
    self.set = function (p, instant) {
      if (p.theta != null) go.theta = p.theta; if (p.phi != null) go.phi = p.phi; if (p.dist != null) go.dist = p.dist; if (p.target) go.target.copy(p.target);
      if (instant) { st.theta = go.theta; st.phi = go.phi; st.dist = go.dist; st.target.copy(go.target); }
    };
    self.zoom = (f) => { go.dist = U.clamp(go.dist * f, o.min, o.max); };
    return self;
  };

  /* Döngü: yalnızca görünür ve etkin sahneleri çizer */
  K.loop = function (fn) {
    let raf = 0, last = 0, running = false;
    function tick(t) { raf = requestAnimationFrame(tick); const dt = Math.min(0.05, (t - (last || t)) / 1000); last = t; if (document.hidden) return; fn(dt, t / 1000); }
    return {
      start() { if (running) return; running = true; last = 0; raf = requestAnimationFrame(tick); },
      stop() { running = false; cancelAnimationFrame(raf); },
      get running() { return running; }
    };
  };

  /* Boyut uydurma */
  K.fit = function (renderer, camera, el) {
    const w = el.clientWidth || 1, h = el.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  };

  /* Nesneyi ortalayıp boyutunu döndür */
  K.bounds = function (obj) { const b = new THREE.Box3().setFromObject(obj); const s = b.getSize(new THREE.Vector3()); const c = b.getCenter(new THREE.Vector3()); return { box: b, size: s, center: c, radius: s.length() / 2 }; };

  /* Kanvastan metin dokusu (müze etiketleri vb.) */
  K.textTexture = function (lines, o) {
    o = Object.assign({ w: 512, h: 256, bg: '#efe6d2', fg: '#15213b', font: 'Cormorant Garamond', size: 64, sub: 30, border: '#c39a43' }, o);
    const c = document.createElement('canvas'); c.width = o.w; c.height = o.h; const x = c.getContext('2d');
    if (o.bg) { x.fillStyle = o.bg; x.fillRect(0, 0, o.w, o.h); }
    if (o.border) { x.strokeStyle = o.border; x.lineWidth = 8; x.strokeRect(10, 10, o.w - 20, o.h - 20); }
    x.fillStyle = o.fg; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `600 ${o.size}px "${o.font}", serif`; x.fillText(lines[0], o.w / 2, o.h * (lines[1] ? 0.4 : 0.5), o.w - 40);
    if (lines[1]) { x.font = `500 ${o.sub}px Inter, sans-serif`; x.globalAlpha = 0.75; x.fillText(lines[1], o.w / 2, o.h * 0.72, o.w - 40); }
    const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 4; return t;
  };

  F.K = K;
})(window.FTT);
