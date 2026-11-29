/* ==========================================================================
   3B DÜNYA KÜRESİ — eski harita estetiğinde dünya; ülkelere dokununca futbol
   bilgisi; "Başlat" ile futbolun Londra'dan dünyaya yayılışı (oklarla).
   ========================================================================== */
(function (F) {
  'use strict';
  const U = F.U;
  const G = {};
  const D2R = Math.PI / 180;

  G.toXYZ = (lat, lon, r) => { const phi = (lon + 180) * D2R, th = (90 - lat) * D2R; r = r || 1; return new THREE.Vector3(-Math.cos(phi) * Math.sin(th) * r, Math.cos(th) * r, Math.sin(phi) * Math.sin(th) * r); };
  G.toLatLon = (v) => { const n = v.clone().normalize(); const lat = Math.asin(n.y) / D2R; let phi = Math.atan2(n.z, -n.x); if (phi < 0) phi += Math.PI * 2; return { lat, lon: phi / D2R - 180 }; };

  /* Halka boylamlarını süreklileştir (antimeridyen) */
  function unwrap(ring) { const out = []; let off = 0, prev = null; for (let i = 0; i < ring.length; i += 2) { let x = ring[i]; if (prev != null) { const d = x + off - prev; if (d > 180) off -= 360; else if (d < -180) off += 360; } x += off; out.push(x, ring[i + 1]); prev = x; } return out; }
  function drawRings(ctx, W, H, rings) {
    rings.forEach((ring0) => {
      const ring = unwrap(ring0); let minX = 1e9, maxX = -1e9; for (let i = 0; i < ring.length; i += 2) { minX = Math.min(minX, ring[i]); maxX = Math.max(maxX, ring[i]); }
      const shifts = [0]; if (minX < -180) shifts.push(360); if (maxX > 180) shifts.push(-360);
      shifts.forEach((sh) => { ctx.beginPath(); for (let i = 0; i < ring.length; i += 2) { const x = ((ring[i] + sh + 180) / 360) * W, y = ((90 - ring[i + 1]) / 180) * H; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.closePath(); ctx.fill(); ctx.stroke(); });
    });
  }
  function paintGlobe(W, H) {
    const c = F.T.canvas(W, H), x = c.getContext('2d');
    const og = x.createLinearGradient(0, 0, 0, H); og.addColorStop(0, '#1a2b4a'); og.addColorStop(0.5, '#28426b'); og.addColorStop(1, '#1a2b4a');
    x.fillStyle = og; x.fillRect(0, 0, W, H);
    x.strokeStyle = 'rgba(200,215,240,0.07)'; x.lineWidth = 1;
    for (let y = 0; y < H; y += 9) { x.beginPath(); for (let i = 0; i <= W; i += 12) { const yy = y + Math.sin(i * 0.03 + y) * 2; i ? x.lineTo(i, yy) : x.moveTo(i, yy); } x.stroke(); }
    x.strokeStyle = 'rgba(224,194,122,0.22)'; x.lineWidth = 1.2;
    for (let lon = -180; lon <= 180; lon += 15) { const px = ((lon + 180) / 360) * W; x.beginPath(); x.moveTo(px, 0); x.lineTo(px, H); x.stroke(); }
    for (let lat = -75; lat <= 75; lat += 15) { const py = ((90 - lat) / 180) * H; x.beginPath(); x.moveTo(0, py); x.lineTo(W, py); x.stroke(); }
    x.strokeStyle = 'rgba(224,194,122,0.5)'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, H / 2); x.lineTo(W, H / 2); x.stroke();
    const known = F.PLACES.countries;
    F.GEO.world.forEach((ct) => {
      const k = known[ct.n]; const isTr = ct.n === 'Turkey';
      x.fillStyle = isTr ? '#e8b27c' : k ? '#ecd8a8' : '#d9c9a2'; x.strokeStyle = '#7a5a30'; x.lineWidth = 1.4; x.lineJoin = 'round';
      drawRings(x, W, H, ct.r);
    });
    // Mürekkep dokusu
    const r = U.rng(5); for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(90,60,30,${r() * 0.06})`; x.fillRect(r() * W, r() * H, 2, 2); }
    return c;
  }
  function landMask(W, H) {
    const c = F.T.canvas(W, H), x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, W, H); x.fillStyle = '#fff'; x.strokeStyle = '#fff'; x.lineWidth = 1;
    F.GEO.world.forEach((ct) => drawRings(x, W, H, ct.r)); return c;
  }
  function pip(lat, lon, rings) {
    let inside = false;
    for (const ring0 of rings) {
      const ring = unwrap(ring0); let L = lon; let minX = 1e9, maxX = -1e9; for (let i = 0; i < ring.length; i += 2) { minX = Math.min(minX, ring[i]); maxX = Math.max(maxX, ring[i]); }
      if (L < minX) L += 360; else if (L > maxX) L -= 360;
      let c = false; for (let i = 0, j = ring.length - 2; i < ring.length; j = i, i += 2) { const xi = ring[i], yi = ring[i + 1], xj = ring[j], yj = ring[j + 1]; if (((yi > lat) !== (yj > lat)) && (L < ((xj - xi) * (lat - yi)) / (yj - yi) + xi)) c = !c; }
      if (c) inside = !inside;
    }
    return inside;
  }
  G.countryAt = function (lat, lon) { for (const ct of F.GEO.world) if (pip(lat, lon, ct.r)) return ct; return null; };

  G.mount = function (container, opts) {
    opts = opts || {};
    const canvas = document.createElement('canvas'); canvas.className = 'stage-canvas'; container.prepend(canvas);
    const r = F.K.renderer(canvas, { exposure: 1.05 });
    const scene = new THREE.Scene(); scene.background = new THREE.Color(0x0b1328);
    const cam = new THREE.PerspectiveCamera(36, 1, 0.05, 200);
    const hi = F.quality !== 'low';
    const TW = hi ? 4096 : 2048, TH = TW / 2;
    const map = new THREE.CanvasTexture(paintGlobe(TW, TH)); map.encoding = THREE.sRGBEncoding; map.anisotropy = 8;
    const mask = new THREE.CanvasTexture(landMask(2048, 1024));
    const globeMat = new THREE.MeshStandardMaterial({ map, bumpMap: mask, bumpScale: 0.012, roughness: 0.78, metalness: 0.02 });
    const globe = new THREE.Mesh(new THREE.SphereGeometry(1, 160, 120), globeMat); scene.add(globe);
    // Atmosfer
    const atm = new THREE.Mesh(new THREE.SphereGeometry(1.08, 96, 64), new THREE.ShaderMaterial({
      transparent: true, side: THREE.BackSide, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { c: { value: new THREE.Color(0xf0c97a) } },
      vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }',
      fragmentShader: 'uniform vec3 c; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - abs(dot(vN, vV)), 2.2); gl_FragColor = vec4(c*f*0.9, f*0.9); }'
    })); scene.add(atm);
    // Yıldızlar
    const sp = new Float32Array(2400 * 3); const rr = U.rng(2);
    for (let i = 0; i < 2400; i++) { const v = new THREE.Vector3(rr() - 0.5, rr() - 0.5, rr() - 0.5).normalize().multiplyScalar(40 + rr() * 20); sp.set([v.x, v.y, v.z], i * 3); }
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
    scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ size: 0.12, color: 0xf3e6c8, transparent: true, opacity: 0.75 })));
    scene.add(new THREE.HemisphereLight(0xfff1dc, 0x1a2444, 0.7));
    const sun = new THREE.DirectionalLight(0xffeccc, 1.6); scene.add(sun);

    // Kamera
    const lon0 = 20, lat0 = 30; const d0 = G.toXYZ(lat0, lon0);
    const orbit = F.K.Orbit(cam, canvas, { target: new THREE.Vector3(), dist: 3.3, min: 1.45, max: 6, theta: Math.atan2(d0.x, d0.z), phi: Math.acos(d0.y), minPhi: 0.12, maxPhi: Math.PI - 0.12, rotateSpeed: 0.005, auto: 0.035, onTap: tap });
    function lookAt(lat, lon, dist) {
      const d = G.toXYZ(lat, lon); let th = Math.atan2(d.x, d.z); const cur = orbit.goal.theta;
      while (th - cur > Math.PI) th -= Math.PI * 2; while (th - cur < -Math.PI) th += Math.PI * 2;
      orbit.set({ theta: th, phi: U.clamp(Math.acos(d.y), 0.2, Math.PI - 0.2), dist: dist || orbit.goal.dist });
    }

    // Seçili ülke çizgisi
    let outline = null;
    function showOutline(ct) {
      if (outline) { scene.remove(outline); outline.geometry.dispose(); outline = null; }
      if (!ct) return;
      const pts = [];
      ct.r.forEach((ring) => { for (let i = 0; i < ring.length; i += 2) { const j = (i + 2) % ring.length; pts.push(G.toXYZ(ring[i + 1], ring[i], 1.004), G.toXYZ(ring[j + 1], ring[j], 1.004)); } });
      outline = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0xffd98a })); scene.add(outline);
    }

    // Tarihî yer işaretleri
    const pinGroup = new THREE.Group(); scene.add(pinGroup);
    const eraColor = { antik: 0x8a3b22, '1800': 0xc0531d, '1900': 0xc39a43, '1950': 0x6f8fc0, '2000': 0xf3ead6 };
    const pins = F.PLACES.world.map((pl) => {
      const g = new THREE.Group(); const p = G.toXYZ(pl.lat, pl.lon, 1);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.0025, 0.0025, 0.06, 6), new THREE.MeshStandardMaterial({ color: 0x2a2018 })); stem.position.y = 0.03; g.add(stem);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.014, 16, 12), new THREE.MeshStandardMaterial({ color: eraColor[pl.era], emissive: eraColor[pl.era], emissiveIntensity: 0.35, roughness: 0.4 })); head.position.y = 0.062; g.add(head);
      g.position.copy(p); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p.clone().normalize());
      g.userData.place = pl; pinGroup.add(g); return g;
    });
    function setEra(era) { pins.forEach((p) => { p.visible = !era || p.userData.place.era === era; }); }

    // Yayılış animasyonu
    const spreadGroup = new THREE.Group(); scene.add(spreadGroup);
    const arcMat = new THREE.MeshBasicMaterial({ color: 0xe8b24c });
    const tipMat = new THREE.MeshBasicMaterial({ color: 0xffe1a0 });
    const dotMat = new THREE.MeshBasicMaterial({ color: 0xc0531d });
    const ringTex = (() => { const c = F.T.canvas(128, 128), x = c.getContext('2d'); x.strokeStyle = '#ffd98a'; x.lineWidth = 8; x.beginPath(); x.arc(64, 64, 52, 0, Math.PI * 2); x.stroke(); return new THREE.CanvasTexture(c); })();
    const S = { on: false, paused: false, i: 0, t: 0, speed: 1, arcs: [] };
    const STEP = 2.4;
    function arcFor(a, b) {
      const va = G.toXYZ(a.lat, a.lon), vb = G.toXYZ(b.lat, b.lon); const ang = va.angleTo(vb); const h = 0.04 + ang * 0.22;
      const pts = []; for (let i = 0; i <= 64; i++) { const t = i / 64; const v = new THREE.Vector3().copy(va).lerp(vb, t).normalize(); const q = va.clone().applyAxisAngle(new THREE.Vector3().crossVectors(va, vb).normalize(), ang * t); v.copy(q.lengthSq() > 0 ? q : v); pts.push(v.multiplyScalar(1 + h * Math.sin(Math.PI * t))); }
      const curve = new THREE.CatmullRomCurve3(pts); const geo = new THREE.TubeGeometry(curve, 96, 0.0055, 8, false);
      const m = new THREE.Mesh(geo, arcMat); m.geometry.setDrawRange(0, 0); spreadGroup.add(m);
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.05, 12), tipMat); spreadGroup.add(tip);
      return { mesh: m, tip, curve, total: geo.index.count };
    }
    function marker(p, big) {
      const dot = new THREE.Mesh(new THREE.SphereGeometry(big ? 0.022 : 0.014, 16, 12), big ? arcMat : dotMat); dot.position.copy(G.toXYZ(p.lat, p.lon, 1.006)); spreadGroup.add(dot);
      const ring = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.2), new THREE.MeshBasicMaterial({ map: ringTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
      ring.position.copy(G.toXYZ(p.lat, p.lon, 1.008)); ring.lookAt(ring.position.clone().multiplyScalar(2)); ring.userData.born = S.clock; spreadGroup.add(ring);
      S.rings.push(ring); return dot;
    }
    function resetSpread() { spreadGroup.clear(); S.on = false; S.paused = false; S.i = 0; S.t = 0; S.arcs = []; S.rings = []; S.clock = 0; }
    resetSpread();
    function startSpread() {
      resetSpread(); S.on = true; orbit.autoRotate = 0; setEra('__none');
      const steps = F.PLACES.spread; const o = steps[0]; marker(o, true); lookAt(o.lat, o.lon, 3.1);
      opts.onSpread && opts.onSpread(0, steps[0]);
      S.i = 1; S.t = 0; S.cur = arcFor(o, steps[1]); lookAt((o.lat + steps[1].lat) / 2, (o.lon + steps[1].lon) / 2);
      opts.onSpread && opts.onSpread(1, steps[1]);
    }

    function tap(e) {
      const b = canvas.getBoundingClientRect(); const ndc = new THREE.Vector2(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1);
      const ray = new THREE.Raycaster(); ray.setFromCamera(ndc, cam);
      const ph = ray.intersectObjects(pins.filter((p) => p.visible), true);
      if (ph.length) { let o = ph[0].object; while (o && !o.userData.place) o = o.parent; if (o) { opts.onPlace && opts.onPlace(o.userData.place); lookAt(o.userData.place.lat, o.userData.place.lon); return; } }
      const hit = ray.intersectObject(globe)[0]; if (!hit) { showOutline(null); opts.onCountry && opts.onCountry(null); return; }
      const ll = G.toLatLon(hit.point); const ct = G.countryAt(ll.lat, ll.lon);
      showOutline(ct); orbit.autoRotate = 0;
      opts.onCountry && opts.onCountry(ct ? ct.n : null, ct ? F.PLACES.countries[ct.n] : null, ll);
    }
    // Üzerine gelince ülke adı
    canvas.addEventListener('pointermove', (e) => {
      if (orbit.interacting || !opts.onHover) return;
      const b = canvas.getBoundingClientRect(); const ndc = new THREE.Vector2(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1);
      const ray = new THREE.Raycaster(); ray.setFromCamera(ndc, cam);
      const ph = ray.intersectObjects(pins.filter((p) => p.visible), true);
      if (ph.length) { let o = ph[0].object; while (o && !o.userData.place) o = o.parent; opts.onHover(o ? o.userData.place.name : null, e); canvas.style.cursor = 'pointer'; return; }
      const hit = ray.intersectObject(globe)[0]; if (!hit) { opts.onHover(null); canvas.style.cursor = 'grab'; return; }
      const ll = G.toLatLon(hit.point); const ct = G.countryAt(ll.lat, ll.lon); const k = ct && F.PLACES.countries[ct.n];
      opts.onHover(ct ? (k ? k.tr : ct.n) : null, e); canvas.style.cursor = ct ? 'pointer' : 'grab';
    });
    canvas.addEventListener('pointerleave', () => opts.onHover && opts.onHover(null));

    const up = new THREE.Vector3(0, 1, 0);
    const loop = F.K.loop((dt, t) => {
      orbit.update(dt);
      sun.position.copy(cam.position).applyAxisAngle(up, 0.6).add(new THREE.Vector3(0, 1.5, 0));
      const steps = F.PLACES.spread;
      if (S.on && !S.paused) {
        S.clock += dt; S.t += dt * S.speed;
        const k = U.clamp(S.t / (STEP * 0.55), 0, 1), e = U.ease.inOut(k);
        if (S.cur) {
          S.cur.mesh.geometry.setDrawRange(0, Math.floor(S.cur.total * e / 6) * 6);
          const p = S.cur.curve.getPointAt(Math.max(0.001, e)), tg = S.cur.curve.getTangentAt(Math.max(0.001, e));
          S.cur.tip.position.copy(p); S.cur.tip.quaternion.setFromUnitVectors(up, tg); S.cur.tip.visible = k < 1;
          if (k >= 1 && !S.cur.done) { S.cur.done = true; marker(steps[S.i], !!steps[S.i].star); }
        }
        if (S.t >= STEP) {
          S.i++; S.t = 0;
          if (S.i >= steps.length) { S.on = false; S.cur = null; opts.onSpreadEnd && opts.onSpreadEnd(); orbit.autoRotate = 0.035; }
          else { const a = steps[0], b = steps[S.i]; S.cur = arcFor(a, b); lookAt((a.lat + b.lat) / 2, (a.lon + b.lon) / 2, 3.2); opts.onSpread && opts.onSpread(S.i, b); }
        }
      }
      if (S.rings) S.rings.forEach((rg) => { const age = (S.clock - rg.userData.born); const s = 0.4 + (age % 2) * 0.9; rg.scale.setScalar(s); rg.material.opacity = Math.max(0, 1 - (age % 2) / 2) * 0.9; });
      r.render(scene, cam);
    });
    const resize = () => F.K.fit(r, cam, container);
    window.addEventListener('resize', resize); resize();
    return {
      start() { resize(); loop.start(); }, stop() { loop.stop(); },
      startSpread, pause(p) { S.paused = p == null ? !S.paused : p; return S.paused; },
      setSpeed(s) { S.speed = s; }, reset() { resetSpread(); setEra(null); orbit.autoRotate = 0.035; opts.onSpread && opts.onSpread(-1); },
      setEra, lookAt, zoom: (f) => orbit.zoom(f), get spreading() { return S.on; }, get paused() { return S.paused; },
      selectCountry(name) { const ct = F.GEO.world.find((c) => c.n === name); if (!ct) return; showOutline(ct); let la = 0, lo = 0, n = 0; ct.r[0].forEach((v, i) => { if (i % 2) la += v; else lo += v; n += 0.5; }); lookAt(la / n, lo / n, 2.6); }
    };
  };
  F.Globe = G;
})(window.FTT);
