/* ==========================================================================
   ANA 3B SAHNE — Sinematik giriş salonu
   Kamera, altın çerçeveli dev tablonun yakın planından başlar ve yavaşça
   geri çekilerek müze salonunu, tabloyu izleyen ziyaretçileri ve vitrindeki
   deri topu ortaya çıkarır. Tablo birkaç saniyede bir başka döneme geçer.
   ========================================================================== */
(function (F) {
  'use strict';
  const U = F.U;
  const H = {};
  const PAINTINGS = ['glasgow1872', 'cuju', 'kadikoy1901', 'montevideo1930', 'taksim1923', 'stadiumNight'];

  function gilded(w, h, t, depth) {
    const outer = new THREE.Shape(); outer.moveTo(-w / 2, -h / 2); outer.lineTo(w / 2, -h / 2); outer.lineTo(w / 2, h / 2); outer.lineTo(-w / 2, h / 2); outer.closePath();
    const hole = new THREE.Path(); const iw = w - 2 * t, ih = h - 2 * t; hole.moveTo(-iw / 2, -ih / 2); hole.lineTo(-iw / 2, ih / 2); hole.lineTo(iw / 2, ih / 2); hole.lineTo(iw / 2, -ih / 2); hole.closePath();
    outer.holes.push(hole);
    return new THREE.ExtrudeGeometry(outer, { depth: depth, bevelEnabled: true, bevelThickness: depth * 0.6, bevelSize: t * 0.35, bevelSegments: 4, curveSegments: 2 });
  }
  function frameGroup(w, h, gold, darkGold) {
    const g = new THREE.Group();
    const a = new THREE.Mesh(gilded(w + 0.7, h + 0.7, 0.42, 0.08), gold); a.castShadow = true; g.add(a);
    const b = new THREE.Mesh(gilded(w + 0.24, h + 0.24, 0.14, 0.12), darkGold); b.position.z = 0.06; g.add(b);
    const c = new THREE.Mesh(gilded(w + 0.06, h + 0.06, 0.05, 0.04), gold); c.position.z = 0.14; g.add(c);
    const corner = new THREE.SphereGeometry(0.16, 24, 16);
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sy]) => { const m = new THREE.Mesh(corner, gold); m.scale.z = 0.5; m.position.set(sx * (w / 2 + 0.3), sy * (h / 2 + 0.3), 0.14); g.add(m); });
    return g;
  }
  function person(mat, o) {
    const g = new THREE.Group(); const hgt = o.h || 1.75;
    const leg = new THREE.CapsuleGeometry(0.075, hgt * 0.42, 4, 10);
    for (const s of [-1, 1]) { const l = new THREE.Mesh(leg, mat); l.position.set(s * 0.09, hgt * 0.26, 0); l.castShadow = true; g.add(l); }
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, hgt * 0.22, 6, 14), mat); torso.scale.set(1, 1, 0.62); torso.position.y = hgt * 0.62; torso.castShadow = true; g.add(torso);
    if (o.coat) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.3, hgt * 0.42, 20), mat); c.scale.z = 0.7; c.position.y = hgt * 0.45; c.castShadow = true; g.add(c); }
    const arm = new THREE.CapsuleGeometry(0.055, hgt * 0.3, 4, 8);
    for (const s of [-1, 1]) { const a = new THREE.Mesh(arm, mat); a.position.set(s * 0.24, hgt * 0.6, 0); a.rotation.z = s * 0.08; a.castShadow = true; g.add(a); }
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.105, 20, 16), mat); head.position.y = hgt * 0.9; head.castShadow = true; g.add(head);
    if (o.hat) { const hb = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.015, 24), mat); hb.position.y = hgt * 0.96; g.add(hb); const ht = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.1, 20), mat); ht.position.y = hgt * 1.0; g.add(ht); }
    return g;
  }
  function dustTexture() {
    const c = F.T.canvas(64, 64), x = c.getContext('2d'); const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,236,200,1)'); g.addColorStop(1, 'rgba(255,236,200,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }
  function beamMaterial() {
    return new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: { uColor: { value: new THREE.Color(0xffe2b0) }, uStrength: { value: 0.11 } },
      vertexShader: 'varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = uv.y; vec4 mv = modelViewMatrix*vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }',
      fragmentShader: 'uniform vec3 uColor; uniform float uStrength; varying float vY; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(abs(dot(vN, vV)), 1.6); float a = uStrength * f * smoothstep(0.0, 0.9, vY); gl_FragColor = vec4(uColor * a, a); }'
    });
  }

  H.mount = function (container, opts) {
    opts = opts || {};
    const canvas = document.createElement('canvas'); canvas.className = 'stage-canvas'; container.prepend(canvas);
    const r = F.K.renderer(canvas, { shadows: true, exposure: 1.05 });
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x15110e);
    scene.fog = new THREE.Fog(0x1a1410, 14, 46);
    scene.environment = F.K.env(r);
    const cam = new THREE.PerspectiveCamera(40, 1, 0.1, 120);

    // --- Malzemeler
    const gold = new THREE.MeshStandardMaterial({ color: 0xd6a646, metalness: 1, roughness: 0.32 });
    const darkGold = new THREE.MeshStandardMaterial({ color: 0x8c6424, metalness: 1, roughness: 0.45 });
    const pl = F.T.plaster('#9c8466');
    const wallMat = new THREE.MeshStandardMaterial({ map: pl.map, bumpMap: pl.bump, bumpScale: 0.02, roughness: 0.92 });
    pl.map.repeat.set(6, 2); pl.bump.repeat.set(6, 2);
    const mt = F.T.marble('#cdbb9a', '#7a6a52');
    const floorMat = new THREE.MeshStandardMaterial({ map: mt.map, roughnessMap: mt.rough, roughness: 1, metalness: 0.05, envMapIntensity: 0.9 });
    mt.map.repeat.set(8, 10); mt.rough.repeat.set(8, 10);
    const trim = new THREE.MeshStandardMaterial({ color: 0x6d5a44, roughness: 0.7 });
    const visitorMat = new THREE.MeshStandardMaterial({ color: 0x0f1220, roughness: 0.92 });

    // --- Salon
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(26, 34), floorMat); floor.rotation.x = -Math.PI / 2; floor.position.z = 2; floor.receiveShadow = true; scene.add(floor);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(26, 10), wallMat); back.position.set(0, 5, -10); back.receiveShadow = true; scene.add(back);
    for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(34, 10), wallMat); w.position.set(s * 10, 5, 2); w.rotation.y = -s * Math.PI / 2; w.receiveShadow = true; scene.add(w); }
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(26, 34), new THREE.MeshStandardMaterial({ color: 0x2a221c, roughness: 1 })); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, 9.2, 2); scene.add(ceil);
    const skirting = new THREE.Mesh(new THREE.BoxGeometry(26, 0.35, 0.12), trim); skirting.position.set(0, 0.17, -9.95); scene.add(skirting);
    const cornice = new THREE.Mesh(new THREE.BoxGeometry(26, 0.4, 0.3), gold); cornice.position.set(0, 8.4, -9.9); scene.add(cornice);
    // Sütunlar (yivli)
    const fl = F.T.canvas(256, 8), fx = fl.getContext('2d'); for (let i = 0; i < 256; i++) { const v = 128 + Math.sin((i / 256) * Math.PI * 2 * 20) * 120; fx.fillStyle = `rgb(${v},${v},${v})`; fx.fillRect(i, 0, 1, 8); }
    const fluteTex = F.T.tex(fl, { srgb: false });
    const colMat = new THREE.MeshStandardMaterial({ color: 0xcdbb98, roughness: 0.6, bumpMap: fluteTex, bumpScale: 0.06 });
    const colGeo = new THREE.CylinderGeometry(0.42, 0.48, 8, 40); const capGeo = new THREE.BoxGeometry(1.2, 0.35, 1.2);
    [[-6.3, -8.8], [6.3, -8.8], [-9.2, -3], [9.2, -3], [-9.2, 4], [9.2, 4]].forEach(([x, z]) => {
      const c = new THREE.Mesh(colGeo, colMat); c.position.set(x, 4, z); c.castShadow = true; c.receiveShadow = true; scene.add(c);
      for (const y of [0.17, 8.1]) { const cp = new THREE.Mesh(capGeo, y > 1 ? gold : trim); cp.position.set(x, y, z); scene.add(cp); }
    });

    // --- Ana tablo
    const PW = 6.4, PH = 3.6;
    const paintTex = (name) => { const t = new THREE.CanvasTexture(F.Painter.paint(name, 1600, 900)); t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; return t; };
    const paintA = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), new THREE.MeshStandardMaterial({ map: paintTex(PAINTINGS[0]), roughness: 0.82, metalness: 0 }));
    const paintB = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), new THREE.MeshStandardMaterial({ map: null, roughness: 0.82, transparent: true, opacity: 0 }));
    paintA.position.set(0, 3.5, -9.84); paintB.position.set(0, 3.5, -9.835); paintA.receiveShadow = true; scene.add(paintA, paintB);
    const frame = frameGroup(PW, PH, gold, darkGold); frame.position.set(0, 3.5, -9.98); scene.add(frame);
    const plaque = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.34), new THREE.MeshStandardMaterial({ map: F.K.textTexture(['Futbolun Zaman Yolculuğu', 'Temsili canlandırma'], { w: 640, h: 168, size: 54, sub: 24, bg: '#2a2016', fg: '#e6c77e', border: '#a8823a' }), roughness: 0.5, metalness: 0.3 }));
    plaque.position.set(0, 1.15, -9.86); scene.add(plaque);

    // Yan tablolar
    [['cuju', -1, -3.2], ['kadikoy1901', -1, 3.6], ['montevideo1930', 1, -3.2], ['taksim1923', 1, 3.6]].forEach(([n, s, z]) => {
      const g = new THREE.Group();
      const p = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.46), new THREE.MeshStandardMaterial({ map: (() => { const t = new THREE.CanvasTexture(F.Painter.paint(n, 800, 450)); t.encoding = THREE.sRGBEncoding; return t; })(), roughness: 0.85 }));
      p.position.z = 0.16; g.add(p); g.add(frameGroup(2.6, 1.46, gold, darkGold));
      g.position.set(s * 9.9, 3.4, z); g.rotation.y = -s * Math.PI / 2; g.scale.setScalar(0.85); scene.add(g);
    });

    // Bank
    const bench = new THREE.Group();
    const seat = new THREE.Mesh(F.Models.rbox(3.2, 0.16, 0.7, 0.05, 3), F.Models.MAT.leather('#3c1f18', 0.2, 6)); seat.position.y = 0.5; seat.castShadow = true; bench.add(seat);
    for (const x of [-1.4, 1.4]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.42, 0.5), F.Models.MAT.wood('#3a2416', 2)); l.position.set(x, 0.21, 0); l.castShadow = true; bench.add(l); }
    bench.position.set(0, 0, -1.2); scene.add(bench);

    // Ziyaretçiler (siluet)
    const visitors = [person(visitorMat, { h: 1.78, coat: true }), person(visitorMat, { h: 1.68 }), person(visitorMat, { h: 1.74, hat: true })];
    visitors[0].position.set(-1.2, 0, -5.4); visitors[1].position.set(0.15, 0, -5.9); visitors[2].position.set(1.35, 0, -5.2);
    visitors.forEach((v, i) => { v.rotation.y = Math.PI + (i - 1) * 0.12; scene.add(v); });

    // Vitrin ve top
    const vit = new THREE.Group();
    const plinth = new THREE.Mesh(F.Models.rbox(0.8, 1.05, 0.8, 0.03, 3), new THREE.MeshStandardMaterial({ color: 0x1f2433, roughness: 0.55 })); plinth.position.y = 0.525; plinth.castShadow = plinth.receiveShadow = true; vit.add(plinth);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.62, 0.74), new THREE.MeshStandardMaterial({ color: 0xe8f0ff, transparent: true, opacity: 0.1, roughness: 0.02, metalness: 0, envMapIntensity: 1.6, depthWrite: false }));
    glass.position.y = 1.36; vit.add(glass);
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(glass.geometry), new THREE.LineBasicMaterial({ color: 0xd6a646, transparent: true, opacity: 0.7 })); edges.position.copy(glass.position); vit.add(edges);
    const ball = F.Models.build('ball1930'); ball.scale.setScalar(1.6); ball.position.y = 1.07; vit.add(ball);
    vit.position.set(3.1, 0, -2.6); scene.add(vit);

    // --- Işıklar
    scene.add(new THREE.HemisphereLight(0xffe7c4, 0x1a120c, 0.28));
    const spots = [];
    [-2.6, 2.6].forEach((x) => {
      const s = new THREE.SpotLight(0xffdcae, 2.4, 24, 0.42, 0.7, 1.2); s.position.set(x, 8.6, -3.2); s.target.position.set(x * 0.25, 3.4, -9.9);
      s.castShadow = true; s.shadow.mapSize.set(1024, 1024); s.shadow.bias = -0.0004; scene.add(s, s.target); spots.push(s);
    });
    const vs = new THREE.SpotLight(0xfff0d8, 2.2, 14, 0.3, 0.6, 1.2); vs.position.set(3.1, 8, -1.2); vs.target.position.set(3.1, 1.1, -2.6); vs.castShadow = true; vs.shadow.mapSize.set(512, 512); scene.add(vs, vs.target);
    const fill = new THREE.PointLight(0xffc98a, 0.6, 30, 2); fill.position.set(0, 4, 6); scene.add(fill);
    // Işık huzmeleri
    const beamGeo = new THREE.CylinderGeometry(0.15, 2.0, 7.2, 32, 1, true); beamGeo.translate(0, -3.6, 0);
    [-2.6, 2.6].forEach((x) => { const b = new THREE.Mesh(beamGeo, beamMaterial()); b.position.set(x, 8.6, -3.2); b.lookAt(x * 0.25, 3.4, -9.9); b.rotateX(-Math.PI / 2); scene.add(b); });
    // Toz parçacıkları
    const N = 420, dp = new Float32Array(N * 3); const rr = U.rng(9);
    for (let i = 0; i < N; i++) { dp[i * 3] = (rr() - 0.5) * 9; dp[i * 3 + 1] = rr() * 8; dp[i * 3 + 2] = -9 + rr() * 9; }
    const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(dp, 3));
    const dust = new THREE.Points(dg, new THREE.PointsMaterial({ size: 0.05, map: dustTexture(), transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xffe2b8 }));
    scene.add(dust);

    // --- Kamera koreografisi
    const camStart = { p: new THREE.Vector3(0, 3.5, -7.2), l: new THREE.Vector3(0, 3.5, -10) };
    const camEnd = { p: new THREE.Vector3(0.4, 2.15, 6.8), l: new THREE.Vector3(0.2, 2.75, -10) };
    let introT = F.motionOff ? 1 : 0, introStart = performance.now(); const INTRO = 8.5;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    container.addEventListener('pointermove', (e) => { const b = container.getBoundingClientRect(); mouse.tx = ((e.clientX - b.left) / b.width - 0.5) * 2; mouse.ty = ((e.clientY - b.top) / b.height - 0.5) * 2; });

    // Tablo döngüsü
    let pIdx = 0, fade = 0, fading = false, hold = 0;
    const texCache = {}; texCache[PAINTINGS[0]] = paintA.material.map;
    const getTex = (n) => texCache[n] || (texCache[n] = paintTex(n));
    let preIdx = 1; const later = window.requestIdleCallback ? (f) => requestIdleCallback(f, { timeout: 1500 }) : (f) => setTimeout(f, 400); const preload = () => { if (preIdx < PAINTINGS.length) { getTex(PAINTINGS[preIdx++]); later(preload); } };
    setTimeout(preload, 1500);
    function nextPainting(i) {
      if (fading) return; const n = i == null ? (pIdx + 1) % PAINTINGS.length : i; if (n === pIdx) return;
      paintB.material.map = getTex(PAINTINGS[n]); paintB.material.needsUpdate = true; paintB.material.opacity = 0; fading = true; fade = 0; pIdx = n;
      opts.onPainting && opts.onPainting(PAINTINGS[n], n);
    }

    // Tıklama: vitrindeki topa dokununca müzeye git
    const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
    canvas.addEventListener('click', (e) => {
      const b = canvas.getBoundingClientRect(); ndc.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1);
      ray.setFromCamera(ndc, cam);
      if (ray.intersectObject(vit, true).length) { opts.onVitrine && opts.onVitrine(); return; }
      if (ray.intersectObject(paintA).length) nextPainting();
    });
    canvas.addEventListener('pointermove', (e) => {
      const b = canvas.getBoundingClientRect(); ndc.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1);
      ray.setFromCamera(ndc, cam); canvas.style.cursor = ray.intersectObject(vit, true).length || ray.intersectObject(paintA).length ? 'pointer' : 'default';
    });

    const tmpP = new THREE.Vector3(), tmpL = new THREE.Vector3();
    const loop = F.K.loop((dt, t) => {
      if (introT < 1) introT = Math.min(1, (performance.now() - introStart) / (INTRO * 1000));
      const e = U.ease.inOut(introT);
      mouse.x = U.lerp(mouse.x, mouse.tx, 0.04); mouse.y = U.lerp(mouse.y, mouse.ty, 0.04);
      const idle = F.motionOff ? 0 : 1;
      tmpP.lerpVectors(camStart.p, camEnd.p, e); tmpL.lerpVectors(camStart.l, camEnd.l, e);
      tmpP.x += (Math.sin(t * 0.13) * 0.45 + mouse.x * 0.6) * e * idle; tmpP.y += (Math.sin(t * 0.21) * 0.08 - mouse.y * 0.25) * e * idle;
      cam.position.copy(tmpP); cam.lookAt(tmpL);
      if (!F.motionOff) {
        ball.rotation.y += dt * 0.35;
        const a = dg.attributes.position.array; for (let i = 0; i < N; i++) { a[i * 3 + 1] += dt * 0.05; a[i * 3] += Math.sin(t * 0.3 + i) * dt * 0.02; if (a[i * 3 + 1] > 8) a[i * 3 + 1] = 0; } dg.attributes.position.needsUpdate = true;
      }
      if (fading) { fade = Math.min(1, fade + dt / 1.8); paintB.material.opacity = U.smooth(fade); if (fade >= 1) { paintA.material.map = paintB.material.map; paintA.material.needsUpdate = true; paintB.material.opacity = 0; fading = false; hold = 0; } }
      else if (introT >= 1 && !F.motionOff && !H.paused) { hold += dt; if (hold > 9) nextPainting(); }
      r.render(scene, cam);
    });
    const resize = () => F.K.fit(r, cam, container);
    window.addEventListener('resize', resize); resize();

    return {
      start() { resize(); loop.start(); },
      stop() { loop.stop(); },
      next: () => nextPainting(),
      show: (i) => nextPainting(i),
      skipIntro() { introT = 1; introStart = -1e9; },
      restartIntro() { introT = F.motionOff ? 1 : 0; introStart = performance.now(); },
      paintings: PAINTINGS
    };
  };
  F.Hero = H;
})(window.FTT);
