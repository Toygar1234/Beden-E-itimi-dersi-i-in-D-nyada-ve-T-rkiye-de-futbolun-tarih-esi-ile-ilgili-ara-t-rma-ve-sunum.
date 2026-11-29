/* ==========================================================================
   Prosedürel 3B modeller (metre cinsinden, gerçek ölçülere yakın).
   Her mesh'in userData.mat alanı malzeme türünü taşır (deri, metal, kumaş...)
   böylece müzede "Malzemeler" düğmesiyle ayrı ayrı vurgulanabilir.
   Hepsi TEMSİLİ modellerdir.
   ========================================================================== */
(function (F) {
  'use strict';
  const U = F.U;
  const M = {};
  const V2 = (x, y) => new THREE.Vector2(x, y), V3 = (x, y, z) => new THREE.Vector3(x, y, z);

  /* ---------- Malzeme fabrikası ---------- */
  const matCache = new Map();
  function mc(key, fn) { if (!matCache.has(key)) { const m = fn(); matCache.set(key, m); } return matCache.get(key); }
  const tag = (m, t) => { m.userData.tag = t; return m; };
  const MAT = {
    leather: (hex, worn, rep, bs) => mc('L' + hex + worn + rep, () => { const t = F.T.leather(hex, { worn: worn == null ? 0.3 : worn, rep: rep || 2 }); return tag(new THREE.MeshStandardMaterial({ map: t.map, bumpMap: t.bump, bumpScale: bs || 0.006, roughnessMap: t.rough, roughness: 1, metalness: 0, envMapIntensity: 0.7 }), 'deri'); }),
    rubber: (hex) => mc('R' + hex, () => tag(new THREE.MeshStandardMaterial({ color: hex, roughness: 0.86, metalness: 0 }), 'kaucuk')),
    metal: (hex, r) => mc('M' + hex + r, () => { const t = F.T.brushed(); return tag(new THREE.MeshStandardMaterial({ color: hex, metalness: 1, roughness: r == null ? 0.2 : r, roughnessMap: t.rough }), 'metal'); }),
    gold: (r) => mc('G' + r, () => tag(new THREE.MeshStandardMaterial({ color: 0xe8b850, metalness: 1, roughness: r == null ? 0.22 : r, envMapIntensity: 1.5 }), 'altin')),
    bronze: () => mc('BR', () => tag(new THREE.MeshStandardMaterial({ color: 0xb8814a, metalness: 1, roughness: 0.32 }), 'altin')),
    silver: (r) => mc('S' + r, () => tag(new THREE.MeshStandardMaterial({ color: 0xdfe2e6, metalness: 1, roughness: r == null ? 0.14 : r, envMapIntensity: 1.4 }), 'metal')),
    wood: (hex, rep) => mc('W' + hex + rep, () => { const t = F.T.wood(hex, { rep: rep || 1 }); return tag(new THREE.MeshStandardMaterial({ map: t.map, bumpMap: t.bump, bumpScale: 0.004, roughnessMap: t.rough, roughness: 1 }), 'ahsap'); }),
    fabric: (a, b, o, rep) => mc('F' + a + b + JSON.stringify(o || {}) + rep, () => { const t = F.T.fabric(a, b, o); t.map.repeat.set(rep || 8, rep || 8); t.bump.repeat.copy(t.map.repeat); t.rough.repeat.copy(t.map.repeat); return tag(new THREE.MeshStandardMaterial({ map: t.map, bumpMap: t.bump, bumpScale: 0.004, roughnessMap: t.rough, roughness: 1, side: THREE.DoubleSide }), (o && o.pattern === 'carbon') ? 'sentetik' : 'kumas'); }),
    plastic: (hex, r, cc) => mc('P' + hex + r + cc, () => tag(new THREE.MeshPhysicalMaterial({ color: hex, roughness: r == null ? 0.35 : r, metalness: 0, clearcoat: cc || 0.3, clearcoatRoughness: 0.3 }), 'sentetik')),
    stone: (kind) => mc('T' + kind, () => { const t = kind === 'lapis' ? F.T.lapis() : kind === 'malachite' ? F.T.malachite() : F.T.marble('#e2c66a', '#a8843a'); return tag(new THREE.MeshStandardMaterial({ map: t.map, roughnessMap: t.rough, roughness: 1, metalness: 0 }), 'tas'); }),
    dark: () => mc('D', () => tag(new THREE.MeshStandardMaterial({ color: 0x120d0a, roughness: 0.95 }), 'kumas'))
  };
  M.MAT = MAT;

  function mesh(geo, mat, t) { const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.receiveShadow = true; m.userData.mat = t || mat.userData.tag; return m; }
  function lathe(pts, seg) { return new THREE.LatheGeometry(pts.map((p) => V2(p[0], p[1])), seg || 64); }
  function tube(points, r, seg, closed) { return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => V3(p[0], p[1], p[2])), !!closed), seg || 64, r, 10, !!closed); }
  /* Şerit (kurdele, atkı) geometrisi: eğri boyunca genişliği olan yüzey */
  function ribbon(points, width, seg, thick) {
    const curve = new THREE.CatmullRomCurve3(points.map((p) => V3(p[0], p[1], p[2])));
    const n = seg || 80, pos = [], uv = [], idx = [];
    const side = V3(0, 0, 1);
    for (let i = 0; i <= n; i++) {
      const t = i / n, p = curve.getPointAt(t);
      for (let s = 0; s < 2; s++) { const q = p.clone().addScaledVector(side, (s - 0.5) * width); pos.push(q.x, q.y, q.z); uv.push(s, t * 6); }
      if (i < n) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    return g;
  }
  /* Yuvarlatılmış kutu */
  function rbox(w, h, d, r, seg) {
    const g = new THREE.BoxGeometry(w, h, d, seg || 6, seg || 6, seg || 6); const p = g.attributes.position; const v = new THREE.Vector3(), inner = new THREE.Vector3();
    const hw = w / 2 - r, hh = h / 2 - r, hd = d / 2 - r;
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); inner.set(U.clamp(v.x, -hw, hw), U.clamp(v.y, -hh, hh), U.clamp(v.z, -hd, hd)); v.sub(inner).normalize().multiplyScalar(r).add(inner); p.setXYZ(i, v.x, v.y, v.z); }
    g.computeVertexNormals(); return g;
  }
  M.ribbon = ribbon; M.rbox = rbox;

  /* ---------- TOPLAR ---------- */
  function ball(type, o) {
    o = Object.assign({ r: 0.11, sy: 1, noise: 0 }, o);
    const g = new THREE.Group(); const t = F.T.ball(type); const cfg = F.T.BALLS[type];
    const mat = mc('ball' + type, () => tag(cfg.synthetic
      ? new THREE.MeshPhysicalMaterial({ map: t.map, bumpMap: t.bump, bumpScale: 0.006, roughnessMap: t.rough, roughness: 1, clearcoat: 0.7, clearcoatRoughness: 0.22 })
      : new THREE.MeshStandardMaterial({ map: t.map, bumpMap: t.bump, bumpScale: type === 'meso' ? 0.01 : 0.014, roughnessMap: t.rough, roughness: 1, envMapIntensity: 0.6 }), cfg.synthetic ? 'sentetik' : (type === 'meso' ? 'kaucuk' : 'deri')));
    const geo = new THREE.SphereGeometry(o.r, 112, 72);
    if (o.noise || o.sy !== 1) {
      const p = geo.attributes.position, v = new THREE.Vector3();
      for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = 1 + U.noise(v.x * 30 + 2, v.y * 30 + v.z * 20) * o.noise; v.multiplyScalar(n); v.y *= o.sy; p.setXYZ(i, v.x, v.y, v.z); }
      geo.computeVertexNormals();
    }
    const m = mesh(geo, mat); m.position.y = o.r * o.sy; g.add(m);
    if (cfg.lace) {
      const lm = MAT.leather('#b98a58', 0.2, 1);
      for (let i = 0; i < 7; i++) {
        const y = -0.22 + i * 0.073; const z = Math.sqrt(1 - y * y);
        const lace = mesh(new THREE.CylinderGeometry(0.0022, 0.0022, 0.024, 8), lm);
        lace.position.set(0, o.r + y * o.r, z * o.r * 1.005); lace.rotation.z = Math.PI / 2 + (i % 2 ? 0.45 : -0.45); lace.rotation.x = -Math.asin(y) * 0.9;
        g.add(lace);
      }
    }
    return g;
  }
  M.mesoBall = () => ball('meso', { r: 0.1, noise: 0.025 });
  M.cujuBall = () => ball('cuju', { r: 0.11, noise: 0.012 });
  M.kemariBall = () => ball('kemari', { r: 0.11, sy: 0.86 });
  M.ball1870 = () => ball('ball1870', { noise: 0.01 });
  M.ball1930 = () => ball('ball1930');
  M.ball1923 = () => ball('ball1923', { noise: 0.008 });
  M.telstar = () => ball('telstar');
  M.rihla = () => ball('rihla');
  M.trionda = () => ball('trionda');
  M.bladderBall = function () {
    const g = new THREE.Group();
    const geo = new THREE.SphereGeometry(0.12, 64, 48); const p = geo.attributes.position, v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = 1 + U.noise(v.x * 14 + 1, v.y * 14 + v.z * 9) * 0.07; v.multiplyScalar(n); v.y *= 1.22; if (v.y > 0.1) { const k = 1 - (v.y - 0.1) * 3.2; v.x *= k; v.z *= k; } p.setXYZ(i, v.x, v.y, v.z); }
    geo.computeVertexNormals();
    const mat = mc('bladder', () => tag(new THREE.MeshPhysicalMaterial({ color: 0xdcc59a, roughness: 0.42, metalness: 0, transparent: true, opacity: 0.82, sheen: 1, sheenColor: new THREE.Color(0xf3d9a8), clearcoat: 0.5, clearcoatRoughness: 0.4 }), 'zar'));
    const b = mesh(geo, mat); b.position.y = 0.146; g.add(b);
    const neck = mesh(new THREE.CylinderGeometry(0.006, 0.016, 0.04, 16), mat); neck.position.y = 0.3; g.add(neck);
    const string = mesh(new THREE.TorusGeometry(0.01, 0.0025, 8, 20), MAT.fabric('#b49a6a', '#8a744a', { pattern: 'weave' }, 2)); string.rotation.x = Math.PI / 2; string.position.y = 0.295; g.add(string);
    return g;
  };

  /* ---------- KRAMPON ---------- */
  function boot(o) {
    const L = o.L || 0.29, Wd = o.W || 0.1, g = new THREE.Group();
    const N = 72;
    const outline = [];
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
      const x = Math.sign(ca) * Math.pow(Math.abs(ca), 0.85) * L / 2;
      const t = (x / L) + 0.5;
      const hw = Wd / 2 * (0.66 + 0.34 * Math.exp(-Math.pow((t - 0.68) / 0.28, 2)));
      outline.push([x, Math.sign(sa) * Math.pow(Math.abs(sa), 0.8) * hw * (sa > 0 ? 1 : 0.9)]);
    }
    const soleT = o.soleT || 0.012;
    const hAt = (t) => {
      const a = o.ankle, ins = o.instep, toe = o.toeH;
      if (t < 0.26) return a; if (t < 0.55) return U.lerp(a, ins, U.smooth((t - 0.26) / 0.29));
      return U.lerp(ins, toe, U.smooth(U.clamp((t - 0.55) / 0.4, 0, 1)));
    };
    // Üst yüzey: taban çizgisinden orta hatta kubbe
    const NV = 18, pos = [], uv = [], col = [], idx = [];
    for (let j = 0; j <= NV; j++) {
      const v = j / NV, e = 1 - Math.cos(v * Math.PI / 2), yv = Math.pow(Math.sin(v * Math.PI / 2), 0.7);
      for (let i = 0; i < N; i++) {
        const [x, z] = outline[i]; const t = x / L + 0.5;
        const cx = x * 0.93, cz = 0;
        const px = U.lerp(x, cx, e), pz = U.lerp(z, cz, e), py = soleT + hAt(t) * yv;
        pos.push(px, py, pz); uv.push(i / N * 3, v * 1.5);
        let k = 1; const c = o.tint ? o.tint(t, v, z) : null;
        if (o.toeCap && t > 0.8) k = 0.72; if (o.heelCap && t < 0.16) k = 0.82;
        if (c) col.push(c[0], c[1], c[2]); else col.push(k, k, k);
      }
    }
    for (let j = 0; j < NV; j++) for (let i = 0; i < N; i++) { const a = j * N + i, b = j * N + (i + 1) % N, c = a + N, d = b + N; idx.push(a, c, b, b, c, d); }
    const ug = new THREE.BufferGeometry(); ug.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); ug.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); ug.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); ug.setIndex(idx); ug.computeVertexNormals();
    const upMat = o.upper.clone(); upMat.vertexColors = true; upMat.userData.tag = o.upper.userData.tag;
    g.add(mesh(ug, upMat));
    // Taban
    const shape = new THREE.Shape(outline.map(([x, z]) => V2(x * 1.01, -z * 1.04)));
    const sg = new THREE.ExtrudeGeometry(shape, { depth: soleT, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.002, bevelSegments: 2, curveSegments: 4 });
    sg.rotateX(-Math.PI / 2); g.add(mesh(sg, o.sole));
    // Yaka (bilek açıklığı)
    const heelX = -L * 0.36, ah = soleT + o.ankle;
    const collar = mesh(new THREE.TorusGeometry(1, 0.1, 10, 40), o.collar || o.upper); collar.scale.set(L * 0.13, Wd * 0.33, 0.05); collar.rotation.x = Math.PI / 2; collar.position.set(heelX + L * 0.03, ah - 0.004, 0); g.add(collar);
    const hole = mesh(new THREE.CircleGeometry(1, 32), MAT.dark()); hole.scale.set(L * 0.125, Wd * 0.31, 1); hole.rotation.x = -Math.PI / 2; hole.position.set(heelX + L * 0.03, ah - 0.006, 0); g.add(hole);
    // Bağcıklar
    if (o.laces) {
      const lm = o.laceMat || MAT.fabric('#efe6d2', '#d9cfb8', { pattern: 'weave' }, 2);
      for (let i = 0; i < o.laces; i++) {
        const t = 0.4 + (i / (o.laces - 1)) * 0.3, x = (t - 0.5) * L * 0.93, y = soleT + hAt(t) + 0.002;
        const l = mesh(new THREE.CylinderGeometry(0.0018, 0.0018, Wd * 0.38, 6), lm); l.position.set(x, y, 0); l.rotation.x = Math.PI / 2; l.rotation.z = (i % 2 ? 0.3 : -0.3); g.add(l);
        if (o.eyelets) for (const s of [-1, 1]) { const e = mesh(new THREE.TorusGeometry(0.0035, 0.0012, 6, 12), MAT.metal(0xc9b37a, 0.3)); e.position.set(x, y - 0.002, s * Wd * 0.19); e.rotation.x = Math.PI / 2; g.add(e); }
      }
    }
    // Çiviler
    const studs = o.studs, sm = o.studMat;
    const place = (x, z, geo, rotY) => { const s = mesh(geo, sm); s.position.set(x, -0.006, z); if (rotY) s.rotation.y = rotY; g.add(s); return s; };
    if (studs === 'bars') {
      [0.32, 0.22, 0.12].forEach((f) => place(f * L, 0, new THREE.BoxGeometry(0.012, 0.012, Wd * 0.7)));
      place(-0.33 * L, 0, new THREE.BoxGeometry(0.05, 0.014, Wd * 0.55));
    } else if (studs === 'screw') {
      const sg2 = new THREE.CylinderGeometry(0.005, 0.0075, 0.014, 16);
      [[0.34, 0.025], [0.34, -0.025], [0.22, 0.03], [0.22, -0.028], [0.1, 0.025], [0.1, -0.025], [-0.3, 0.02], [-0.3, -0.02], [-0.4, 0.016], [-0.4, -0.016]].forEach(([fx, z]) => {
        place(fx * L, z, sg2);
        const tip = mesh(new THREE.CylinderGeometry(0.0035, 0.0035, 0.003, 12), MAT.metal(0xb8bcc2, 0.25)); tip.position.set(fx * L, -0.0145, z); g.add(tip);
      });
    } else if (studs === 'blades') {
      const bg = new THREE.BoxGeometry(0.018, 0.012, 0.004);
      [[0.36, 0.02, 0.4], [0.36, -0.02, -0.4], [0.24, 0.032, 0.2], [0.24, -0.03, -0.2], [0.12, 0.028, 0], [0.12, -0.028, 0], [-0.3, 0.018, 0.5], [-0.3, -0.018, -0.5], [-0.4, 0, 0]].forEach(([fx, z, r]) => place(fx * L, z, bg, r));
    }
    g.traverse((m) => { if (m.isMesh) m.position.y += 0.02; });
    return g;
  }
  M.boot1890 = () => boot({ ankle: 0.15, instep: 0.08, toeH: 0.05, upper: MAT.leather('#4a2c18', 0.45, 3), sole: MAT.leather('#2a1a10', 0.5, 2), studs: 'bars', studMat: MAT.leather('#3a2414', 0.6, 1), laces: 8, eyelets: true, toeCap: true, heelCap: true, laceMat: MAT.leather('#6a4a2a', 0.2, 1) });
  M.boot1954 = () => boot({ ankle: 0.085, instep: 0.068, toeH: 0.038, upper: MAT.leather('#141416', 0.25, 3), sole: MAT.rubber(0x2a2420), studs: 'screw', studMat: MAT.rubber(0x1d1a18), laces: 6, eyelets: false, toeCap: false, heelCap: true, laceMat: MAT.fabric('#f3ede0', '#e0d8c6', { pattern: 'weave' }, 2) });
  M.bootModern = () => boot({
    ankle: 0.095, instep: 0.06, toeH: 0.03, upper: MAT.fabric('#f3ede0', '#f3ede0', { pattern: 'knit' }, 30), sole: MAT.plastic(0x1b2a4a, 0.25, 0.8), studs: 'blades', studMat: MAT.plastic(0xc0531d, 0.3, 0.6), laces: 5, toeCap: false,
    tint: (t, v, z) => { const o = [0.75, 0.33, 0.11], n = [0.11, 0.17, 0.29]; const k = U.clamp(t * 1.3 - 0.15 + v * 0.2, 0, 1); const stripe = Math.abs(t - 0.5 - z * 2) < 0.03 && v < 0.6; return stripe ? [0.88, 0.76, 0.48] : [U.lerp(n[0], o[0], k), U.lerp(n[1], o[1], k), U.lerp(n[2], o[2], k)]; },
    collar: MAT.fabric('#1b2a4a', '#1b2a4a', { pattern: 'knit' }, 20), laceMat: MAT.fabric('#1b2a4a', '#1b2a4a', { pattern: 'weave' }, 2)
  });

  /* ---------- ELDİVEN ---------- */
  function glove(o) {
    const g = new THREE.Group();
    const palm = mesh(rbox(0.1, 0.11, 0.035, 0.014, 6), o.back); palm.position.y = 0.16; g.add(palm);
    const pad = mesh(rbox(0.096, 0.106, 0.012, 0.006, 4), o.palm); pad.position.set(0, 0.16, 0.014); g.add(pad);
    const fingers = [[-0.036, 0.07, 0.11], [-0.012, 0.08, 0.04], [0.012, 0.078, -0.03], [0.036, 0.065, -0.1]];
    fingers.forEach(([x, len, spread], i) => {
      const f = mesh(new THREE.CapsuleGeometry(0.012 + (o.puffy || 0), len, 6, 14), o.back); f.position.set(x + spread * 0.08, 0.215 + len / 2, 0); f.rotation.z = -spread * 0.5; f.rotation.x = -0.12 * i * 0.3; g.add(f);
      const fp = mesh(new THREE.CapsuleGeometry(0.0105 + (o.puffy || 0), len * 0.92, 6, 12), o.palm); fp.position.set(x + spread * 0.08, 0.215 + len / 2, 0.006); fp.rotation.copy(f.rotation); g.add(fp);
    });
    const th = mesh(new THREE.CapsuleGeometry(0.014 + (o.puffy || 0), 0.055, 6, 14), o.back); th.position.set(-0.062, 0.15, 0.006); th.rotation.z = 0.9; g.add(th);
    const cuff = mesh(new THREE.CylinderGeometry(0.048, 0.044, 0.07, 32, 1, true), o.cuff); cuff.scale.z = 0.55; cuff.position.y = 0.075; g.add(cuff);
    const cuffIn = mesh(new THREE.CircleGeometry(0.044, 24), MAT.dark()); cuffIn.rotation.x = Math.PI / 2; cuffIn.scale.y = 0.55; cuffIn.position.y = 0.041; g.add(cuffIn);
    if (o.strap) { const s = mesh(rbox(0.1, 0.03, 0.05, 0.008, 4), o.strap); s.position.set(0, 0.085, 0.004); g.add(s); }
    if (o.spines) for (let i = 0; i < 4; i++) { const sp = mesh(rbox(0.008, 0.05, 0.004, 0.002, 2), o.spines); sp.position.set(-0.036 + i * 0.024, 0.25, -0.016); g.add(sp); }
    return g;
  }
  M.glove1970 = () => glove({ back: MAT.fabric('#2f6b4a', '#2a5f42', { pattern: 'weave' }, 12), palm: MAT.fabric('#e9d9a6', '#e0cf98', { pattern: 'mesh' }, 18), cuff: MAT.fabric('#e9d9a6', '#2f6b4a', { pattern: 'knit', hoops: 6 }, 2) });
  M.gloveModern = () => glove({ back: MAT.fabric('#1b2a4a', '#1b2a4a', { pattern: 'weave' }, 14), palm: mc('latex', () => tag(new THREE.MeshStandardMaterial({ color: 0xd9d3c4, roughness: 0.95 }), 'kaucuk')), cuff: MAT.fabric('#1b2a4a', '#c0531d', { pattern: 'knit', hoops: 4 }, 3), strap: MAT.plastic(0xc0531d, 0.4, 0.4), spines: MAT.plastic(0xe0c27a, 0.3, 0.6), puffy: 0.002 });

  /* ---------- TEKMELİK ---------- */
  M.shin1874 = function () {
    const g = new THREE.Group();
    const shell = mesh(new THREE.CylinderGeometry(0.065, 0.07, 0.25, 32, 8, true, -1.2, 2.4), MAT.leather('#b8915c', 0.35, 2)); shell.position.y = 0.135; g.add(shell);
    for (let i = 0; i < 6; i++) { const a = -1.0 + i * 0.4; const rib = mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.22, 8), MAT.wood('#c9a86a', 1)); rib.position.set(Math.sin(a) * 0.072, 0.135, Math.cos(a) * 0.072); g.add(rib); }
    for (const y of [0.03, 0.24]) { const s = mesh(new THREE.TorusGeometry(0.07, 0.006, 8, 40, Math.PI * 1.2), MAT.fabric('#e8ddc4', '#d8ccb0', { pattern: 'weave' }, 4)); s.rotation.x = Math.PI / 2; s.rotation.z = Math.PI * 0.4 - 0.15; s.position.y = y; g.add(s); }
    return g;
  };
  M.shinModern = function () {
    const g = new THREE.Group();
    const shell = mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.18, 32, 8, true, -1.0, 2.0), MAT.fabric('#222', '#222', { pattern: 'carbon' }, 10)); shell.position.y = 0.1; g.add(shell);
    shell.material = shell.material.clone(); shell.material.userData.tag = 'sentetik';
    const foam = mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.17, 32, 4, true, -0.95, 1.9), MAT.plastic(0xc0531d, 0.8, 0)); foam.position.y = 0.1; foam.material.side = THREE.DoubleSide; g.add(foam);
    const band = mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.03, 32, 1, true, -1.0, 2.0), MAT.fabric('#1b2a4a', '#1b2a4a', { pattern: 'knit' }, 6)); band.position.y = 0.17; g.add(band);
    return g;
  };

  /* ---------- DÜDÜK ---------- */
  M.whistle = function () {
    const g = new THREE.Group(); const ch = MAT.metal(0xd8dbe0, 0.12);
    const body = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.03, 40), ch); body.rotation.x = Math.PI / 2; body.position.set(0, 0.014, 0); g.add(body);
    const mouth = mesh(rbox(0.032, 0.008, 0.014, 0.003, 3), ch); mouth.position.set(-0.026, 0.02, 0); g.add(mouth);
    const slot = mesh(new THREE.BoxGeometry(0.008, 0.004, 0.012), MAT.dark()); slot.position.set(-0.006, 0.0255, 0); g.add(slot);
    const ring = mesh(new THREE.TorusGeometry(0.006, 0.0016, 10, 24), ch); ring.position.set(0.016, 0.022, 0); ring.rotation.y = Math.PI / 2; g.add(ring);
    const cord = mesh(tube([[0.02, 0.022, 0], [0.05, 0.03, 0.01], [0.08, 0.012, 0.03], [0.07, 0.004, 0.06], [0.03, 0.004, 0.06], [0, 0.004, 0.04]], 0.0022, 60), MAT.fabric('#c0531d', '#a8441a', { pattern: 'weave' }, 3)); g.add(cord);
    return g;
  };

  /* ---------- AHŞAP KALE (1:20 maket) ---------- */
  M.goalFrame = function () {
    const g = new THREE.Group(); const w = 7.32 / 20, h = 2.44 / 20, d = 0.09; const wood = MAT.wood('#efe6d2', 1);
    const base = mesh(new THREE.BoxGeometry(w + 0.08, 0.012, d + 0.06), MAT.wood('#6a4526', 2)); base.position.y = 0.006; g.add(base);
    const turf = mesh(new THREE.BoxGeometry(w + 0.06, 0.003, d + 0.04), MAT.fabric('#4f7a3a', '#5d8a44', { pattern: 'weave', stripe: 6 }, 2)); turf.position.y = 0.0135; turf.material = turf.material.clone(); turf.material.userData.tag = 'cim'; turf.userData.mat = 'cim'; g.add(turf);
    const post = new THREE.BoxGeometry(0.006, h, 0.006);
    [[-w / 2, 0], [w / 2, 0]].forEach(([x]) => { const p = mesh(post, wood); p.position.set(x, 0.015 + h / 2, d / 2 - 0.02); g.add(p); });
    const bar = mesh(new THREE.BoxGeometry(w + 0.006, 0.006, 0.006), wood); bar.position.set(0, 0.015 + h, d / 2 - 0.02); g.add(bar);
    const pts = []; const z0 = d / 2 - 0.02, z1 = -d / 2 + 0.01;
    for (let i = 0; i <= 18; i++) { const x = -w / 2 + (w * i) / 18; pts.push(V3(x, 0.015 + h, z0), V3(x, 0.015, z1)); pts.push(V3(x, 0.015 + h, z0), V3(x, 0.015 + h * 0.6, z1)); }
    for (let j = 0; j <= 6; j++) { const y = 0.015 + (h * j) / 6; const zz = U.lerp(z1, z0, j / 6); pts.push(V3(-w / 2, y, zz), V3(w / 2, y, zz)); }
    const net = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0xe8e2d2, transparent: true, opacity: 0.55 })); net.userData.mat = 'kumas'; g.add(net);
    return g;
  };

  /* ---------- FORMA ---------- */
  function jerseyShape() {
    const s = new THREE.Shape();
    const P = [[-0.12, 0], [0.12, 0], [0.13, 0.36], [0.2, 0.31], [0.27, 0.4], [0.17, 0.52], [0.07, 0.56], [0.035, 0.53], [-0.035, 0.53], [-0.07, 0.56], [-0.17, 0.52], [-0.27, 0.4], [-0.2, 0.31], [-0.13, 0.36]];
    s.moveTo(P[0][0], P[0][1]); P.slice(1).forEach(([x, y]) => s.lineTo(x, y)); s.closePath();
    return s;
  }
  function jersey(mat, o) {
    o = o || {}; const g = new THREE.Group();
    const geo = new THREE.ExtrudeGeometry(jerseyShape(), { depth: 0.02, bevelEnabled: true, bevelThickness: 0.018, bevelSize: 0.014, bevelSegments: 5, curveSegments: 6 });
    geo.translate(0, 0, -0.01);
    const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, p.getZ(i) + Math.sin(y * 18 + x * 9) * 0.004 + U.noise(x * 20, y * 20) * 0.004); }
    geo.computeVertexNormals();
    const j = mesh(geo, mat); j.position.y = 0.16; g.add(j);
    if (o.collar) { const c = mesh(new THREE.TorusGeometry(0.05, 0.009, 8, 28, Math.PI), o.collar); c.rotation.z = Math.PI; c.position.set(0, 0.16 + 0.545, 0.02); g.add(c); }
    if (o.laces) for (let i = 0; i < 4; i++) { const l = mesh(new THREE.CylinderGeometry(0.0016, 0.0016, 0.03, 6), o.laces); l.rotation.z = Math.PI / 2 + (i % 2 ? 0.4 : -0.4); l.position.set(0, 0.16 + 0.5 - i * 0.016, 0.031); g.add(l); }
    const rod = mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.17, 10), MAT.metal(0x8a8a86, 0.35)); rod.position.y = 0.085; g.add(rod);
    const hanger = mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.42, 8), MAT.metal(0x8a8a86, 0.35)); hanger.rotation.z = Math.PI / 2; hanger.position.set(0, 0.16 + 0.5, -0.025); g.add(hanger);
    const base = mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.012, 32), MAT.wood('#4a2e18', 1)); base.position.y = 0.006; g.add(base);
    return g;
  }
  M.jersey1880 = () => jersey(MAT.fabric('#1d2b55', '#24356a', { pattern: 'knit' }, 22), { collar: MAT.fabric('#efe6d2', '#e3d8c2', { pattern: 'weave' }, 4), laces: MAT.fabric('#efe6d2', '#efe6d2', { pattern: 'weave' }, 2) });
  M.jerseyTr = function () {
    const g = jersey(MAT.fabric('#efe9dc', '#e6dfcf', { pattern: 'knit' }, 22), { collar: MAT.fabric('#1a1a1a', '#1a1a1a', { pattern: 'knit' }, 4) });
    const sock = MAT.fabric('#141414', '#222', { pattern: 'knit', hoops: 0 }, 10);
    for (const x of [-0.14, 0.14]) { const s = mesh(tube([[x, 0.02, 0.06], [x, 0.14, 0.07], [x, 0.24, 0.075], [x + (x < 0 ? -0.03 : 0.03), 0.27, 0.11], [x + (x < 0 ? -0.06 : 0.06), 0.27, 0.14]], 0.022, 40), sock); s.position.z = 0.02; g.add(s); }
    return g;
  };

  /* ---------- KARTLAR ---------- */
  M.cards = function () {
    const g = new THREE.Group();
    const base = mesh(rbox(0.12, 0.02, 0.05, 0.004, 3), MAT.wood('#5a3a20', 1)); base.position.y = 0.01; g.add(base);
    [[0xe9b51c, -0.025, 0.18], [0xc8261e, 0.025, -0.14]].forEach(([c, x, r]) => { const k = mesh(rbox(0.07, 0.1, 0.002, 0.0009, 2), MAT.plastic(c, 0.28, 0.6)); k.position.set(x, 0.07, 0); k.rotation.z = r; g.add(k); });
    return g;
  };

  /* ---------- KUPALAR ---------- */
  M.rimetTrophy = function () {
    const g = new THREE.Group(); const gold = MAT.gold(0.24);
    const base = mesh(new THREE.CylinderGeometry(0.068, 0.078, 0.09, 8), MAT.stone('lapis')); base.position.y = 0.045; base.rotation.y = Math.PI / 8; g.add(base);
    for (const y of [0.004, 0.088]) { const b = mesh(new THREE.CylinderGeometry(y > 0.05 ? 0.07 : 0.08, y > 0.05 ? 0.07 : 0.08, 0.008, 8), gold); b.position.y = y; b.rotation.y = Math.PI / 8; g.add(b); }
    const body = mesh(lathe([[0, 0.092], [0.04, 0.094], [0.036, 0.13], [0.028, 0.18], [0.02, 0.215], [0.026, 0.24], [0.02, 0.262], [0.01, 0.27], [0.012, 0.285], [0, 0.292]], 48), gold); g.add(body);
    const wingShape = new THREE.Shape(); wingShape.moveTo(0, 0); wingShape.bezierCurveTo(0.03, 0.02, 0.06, 0.07, 0.05, 0.13); wingShape.bezierCurveTo(0.03, 0.1, 0.02, 0.06, 0, 0.04); wingShape.closePath();
    for (const s of [-1, 1]) { const w = mesh(new THREE.ExtrudeGeometry(wingShape, { depth: 0.004, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.002, bevelSegments: 2 }), gold); w.position.set(0, 0.215, -0.012); w.scale.x = s; w.rotation.y = s * 0.5; g.add(w); }
    for (const s of [-1, 1]) { const a = mesh(new THREE.CapsuleGeometry(0.0055, 0.05, 4, 10), gold); a.position.set(s * 0.024, 0.29, 0.004); a.rotation.z = -s * 0.35; g.add(a); }
    const cup = mesh(lathe([[0, 0.3], [0.018, 0.302], [0.03, 0.318], [0.046, 0.348], [0.05, 0.352], [0.046, 0.352], [0.028, 0.322], [0.0, 0.308]], 8), gold); g.add(cup);
    return g;
  };
  M.wcTrophy = function () {
    const g = new THREE.Group(); const gold = MAT.gold(0.2);
    const base = mesh(lathe([[0, 0], [0.064, 0], [0.066, 0.004], [0.064, 0.044], [0.05, 0.05], [0, 0.05]], 64), gold); g.add(base);
    for (const y of [0.014, 0.032]) { const m = mesh(new THREE.CylinderGeometry(0.0655, 0.0655, 0.009, 64), MAT.stone('malachite')); m.position.y = y; g.add(m); }
    const prof = [[0.05, 0.05], [0.045, 0.07], [0.032, 0.11], [0.03, 0.15], [0.036, 0.19], [0.048, 0.23], [0.056, 0.26], [0.04, 0.27], [0, 0.272]];
    const body = mesh(lathe(prof, 96), gold);
    const p = body.geometry.attributes.position, v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const a = Math.atan2(v.z, v.x), r = Math.hypot(v.x, v.z); const rr = r * (1 + 0.16 * Math.sin(a * 2 + v.y * 40)); p.setXYZ(i, Math.cos(a) * rr, v.y, Math.sin(a) * rr); }
    body.geometry.computeVertexNormals(); g.add(body);
    for (let k = 0; k < 2; k++) {
      const pts = []; for (let i = 0; i <= 30; i++) { const t = i / 30, y = 0.06 + t * 0.22, a = k * Math.PI + t * Math.PI * 1.3, r = U.lerp(0.046, 0.058, Math.sin(t * Math.PI)); pts.push([Math.cos(a) * r, y, Math.sin(a) * r]); }
      g.add(mesh(tube(pts, 0.011, 80), gold));
    }
    // Dünya küresi (kıtalar kabartma)
    const gc = F.T.canvas(512, 256), cx = gc.getContext('2d'); cx.fillStyle = '#000'; cx.fillRect(0, 0, 512, 256);
    if (F.GEO) { cx.fillStyle = '#fff'; F.GEO.world.forEach((c) => c.r.forEach((ring) => { cx.beginPath(); for (let i = 0; i < ring.length; i += 2) { const x = ((ring[i] + 180) / 360) * 512, y = ((90 - ring[i + 1]) / 180) * 256; i ? cx.lineTo(x, y) : cx.moveTo(x, y); } cx.fill(); })); }
    const bt = F.T.tex(gc, { srgb: false });
    const globeMat = mc('wcglobe', () => tag(new THREE.MeshStandardMaterial({ color: 0xe8b850, metalness: 1, roughness: 0.2, bumpMap: bt, bumpScale: 0.02, envMapIntensity: 1.5 }), 'altin'));
    const globe = mesh(new THREE.SphereGeometry(0.062, 64, 48), globeMat); globe.position.y = 0.306; globe.rotation.y = 1.2; g.add(globe);
    return g;
  };
  function handle(pts, r) { return tube(pts, r, 60); }
  M.uclTrophy = function () {
    const g = new THREE.Group(); const s = MAT.silver(0.12);
    g.add(mesh(lathe([[0, 0], [0.11, 0], [0.11, 0.012], [0.085, 0.03], [0.045, 0.05], [0.038, 0.16], [0.05, 0.18], [0.04, 0.2], [0.07, 0.26], [0.13, 0.38], [0.14, 0.45], [0.12, 0.56], [0.09, 0.64], [0.095, 0.7], [0.115, 0.74], [0.105, 0.742], [0.085, 0.71], [0.0, 0.7]], 96), s));
    for (const k of [-1, 1]) g.add(mesh(handle([[k * 0.1, 0.71, 0], [k * 0.24, 0.72, 0], [k * 0.31, 0.62, 0], [k * 0.27, 0.46, 0], [k * 0.18, 0.37, 0], [k * 0.13, 0.4, 0]], 0.012), s));
    return g;
  };
  M.uefaCupTrophy = function () {
    const g = new THREE.Group(); const s = MAT.silver(0.16);
    const base = mesh(new THREE.CylinderGeometry(0.12, 0.13, 0.08, 48), MAT.stone('marble')); base.position.y = 0.04; g.add(base);
    g.add(mesh(lathe([[0, 0.08], [0.09, 0.08], [0.07, 0.1], [0.04, 0.12], [0.035, 0.24], [0.06, 0.27], [0.1, 0.3], [0.15, 0.38], [0.16, 0.45], [0.14, 0.52], [0.15, 0.56], [0.14, 0.565], [0.12, 0.53], [0, 0.52]], 12), s));
    return g;
  };
  M.delaunayTrophy = function () {
    const g = new THREE.Group(); const s = MAT.silver(0.12);
    g.add(mesh(lathe([[0, 0], [0.075, 0], [0.075, 0.03], [0.05, 0.05], [0.042, 0.2], [0.06, 0.4], [0.085, 0.55], [0.1, 0.6], [0.09, 0.602], [0.075, 0.57], [0, 0.56]], 96), s));
    return g;
  };
  M.faCupTrophy = function () {
    const g = new THREE.Group(); const s = MAT.silver(0.14);
    g.add(mesh(lathe([[0, 0], [0.07, 0], [0.07, 0.02], [0.04, 0.05], [0.03, 0.14], [0.06, 0.2], [0.11, 0.28], [0.12, 0.36], [0.1, 0.42], [0.09, 0.44], [0.06, 0.48], [0.03, 0.55], [0.02, 0.6], [0, 0.61]], 96), s));
    for (const k of [-1, 1]) g.add(mesh(handle([[k * 0.1, 0.4, 0], [k * 0.19, 0.42, 0], [k * 0.2, 0.33, 0], [k * 0.15, 0.26, 0], [k * 0.11, 0.27, 0]], 0.01), s));
    return g;
  };
  M.superLigTrophy = function () {
    const g = new THREE.Group(); const s = MAT.silver(0.14), gold = MAT.gold(0.25);
    const base = mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.07, 48), mc('blk', () => tag(new THREE.MeshStandardMaterial({ color: 0x15130f, roughness: 0.3 }), 'tas'))); base.position.y = 0.035; g.add(base);
    g.add(mesh(lathe([[0, 0.07], [0.06, 0.07], [0.035, 0.12], [0.03, 0.22], [0.07, 0.3], [0.12, 0.4], [0.13, 0.46], [0.12, 0.465], [0.1, 0.43], [0, 0.42]], 96), s));
    const star = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 - Math.PI / 2, r = i % 2 ? 0.012 : 0.028; i ? star.lineTo(Math.cos(a) * r, Math.sin(a) * r) : star.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
    const st = mesh(new THREE.ExtrudeGeometry(star, { depth: 0.004, bevelEnabled: false }), gold); st.position.set(0, 0.36, 0.105); st.rotation.x = -0.35; g.add(st);
    return g;
  };

  /* ---------- HİBRİT ÇİM KESİTİ ---------- */
  M.turf = function () {
    const g = new THREE.Group(); const S = 0.3;
    const layers = [['#5a5a58', 0.04, 'tas'], ['#b89a62', 0.05, 'tas'], ['#5e4128', 0.06, 'tas']];
    let y = 0; layers.forEach(([c, h, t]) => { const m = mesh(new THREE.BoxGeometry(S, h, S), mc('soil' + c, () => { const tx = F.T.stone(c); return tag(new THREE.MeshStandardMaterial({ map: tx.map, bumpMap: tx.bump, bumpScale: 0.01, roughness: 0.95 }), t); })); m.position.y = y + h / 2; y += h; g.add(m); });
    for (const x of [-0.08, 0.08]) { const pipe = mesh(new THREE.CylinderGeometry(0.008, 0.008, S + 0.002, 16), MAT.plastic(0xc0531d, 0.5, 0)); pipe.rotation.x = Math.PI / 2; pipe.position.set(x, 0.02, 0); g.add(pipe); }
    const blade = new THREE.PlaneGeometry(0.004, 0.032, 1, 3); blade.translate(0, 0.016, 0);
    { const p = blade.attributes.position; for (let i = 0; i < p.count; i++) { const yy = p.getY(i); p.setX(i, p.getX(i) * (1 - yy / 0.034)); p.setZ(i, (yy * yy) * 6); } blade.computeVertexNormals(); }
    const gm = mc('grass', () => tag(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.75, side: THREE.DoubleSide }), 'cim'));
    const n = 2600, im = new THREE.InstancedMesh(blade, gm, n); const dm = new THREE.Object3D(); const r = U.rng(4); const col = new THREE.Color();
    for (let i = 0; i < n; i++) { dm.position.set((r() - 0.5) * S * 0.98, y, (r() - 0.5) * S * 0.98); dm.rotation.set((r() - 0.5) * 0.4, r() * Math.PI * 2, (r() - 0.5) * 0.4); const sc = 0.7 + r() * 0.6; dm.scale.set(1, sc, 1); dm.updateMatrix(); im.setMatrixAt(i, dm.matrix); col.setHSL(0.24 + r() * 0.05, 0.5, 0.22 + r() * 0.12); im.setColorAt(i, col); }
    im.castShadow = true; im.receiveShadow = true; im.userData.mat = 'cim'; g.add(im);
    const fib = new THREE.CylinderGeometry(0.0007, 0.0009, 0.034, 4); fib.translate(0, 0.017, 0);
    const fm = mc('fiber', () => tag(new THREE.MeshStandardMaterial({ color: 0xb7d38c, roughness: 0.4 }), 'sentetik'));
    const f = new THREE.InstancedMesh(fib, fm, 320);
    for (let i = 0; i < 320; i++) { dm.position.set((r() - 0.5) * S * 0.96, y - 0.004, (r() - 0.5) * S * 0.96); dm.rotation.set((r() - 0.5) * 0.15, 0, (r() - 0.5) * 0.15); dm.scale.set(1, 1, 1); dm.updateMatrix(); f.setMatrixAt(i, dm.matrix); }
    f.userData.mat = 'sentetik'; g.add(f);
    return g;
  };

  /* ---------- MADALYA ---------- */
  M.medal = function () {
    const g = new THREE.Group();
    const c = F.T.canvas(256, 256), x = c.getContext('2d'); x.fillStyle = '#808080'; x.fillRect(0, 0, 256, 256);
    x.strokeStyle = '#fff'; x.lineWidth = 8; x.beginPath(); x.arc(128, 128, 104, 0, Math.PI * 2); x.stroke();
    x.fillStyle = '#fff'; x.font = '700 64px "Cormorant Garamond", serif'; x.textAlign = 'center'; x.fillText('2002', 128, 150);
    x.font = '600 26px Inter, sans-serif'; x.fillText('3 · ÜÇÜNCÜLÜK', 128, 196);
    for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * 0.32; x.beginPath(); x.arc(128 + Math.cos(a) * 70, 128 + Math.sin(a) * 70 + 4, 6, 0, Math.PI * 2); x.fill(); }
    const bt = F.T.tex(c, { srgb: false, clamp: true });
    const bm = mc('medal', () => tag(new THREE.MeshStandardMaterial({ color: 0xb8814a, metalness: 1, roughness: 0.3, bumpMap: bt, bumpScale: 0.05 }), 'altin'));
    const disc = mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.005, 64), [MAT.bronze(), bm, bm], 'altin'); disc.rotation.x = Math.PI / 2; disc.position.y = 0.09; g.add(disc);
    const rim = mesh(new THREE.TorusGeometry(0.04, 0.0025, 10, 64), MAT.bronze()); rim.position.y = 0.09; g.add(rim);
    const rib = MAT.fabric('#c8102e', '#f3ede0', { pattern: 'weave', vstripe: 5 }, 1);
    for (const s of [-1, 1]) { const r = mesh(ribbon([[s * 0.008, 0.13, 0.002], [s * 0.03, 0.2, 0.004], [s * 0.05, 0.27, 0.0]], 0.022, 20), rib); g.add(r); }
    const stand = mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.27, 8), MAT.metal(0x8a8a86, 0.35)); stand.position.set(0, 0.135, -0.03); g.add(stand);
    const bar = mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.13, 8), MAT.metal(0x8a8a86, 0.35)); bar.rotation.z = Math.PI / 2; bar.position.set(0, 0.27, -0.004); g.add(bar);
    const base = mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.01, 32), MAT.wood('#4a2e18', 1)); base.position.set(0, 0.005, -0.03); g.add(base);
    return g;
  };

  /* ---------- ATKI ---------- */
  M.scarf = function () {
    const g = new THREE.Group(); const fab = MAT.fabric('#c8102e', '#f3ede0', { pattern: 'knit', hoops: 10 }, 1);
    const pts = [[-0.13, 0.03, 0.03], [-0.12, 0.2, 0.03], [-0.08, 0.4, 0.03], [-0.02, 0.45, 0.01], [0.04, 0.44, 0.03], [0.09, 0.34, 0.04], [0.1, 0.16, 0.05], [0.12, 0.06, 0.06]];
    const geo = ribbon(pts, 0.12, 100); const s = mesh(geo, fab); g.add(s);
    const back = mesh(geo.clone().translate(0, 0, -0.006), fab); g.add(back);
    for (const end of [pts[0], pts[pts.length - 1]]) for (let i = 0; i < 9; i++) { const f = mesh(new THREE.CylinderGeometry(0.0016, 0.0016, 0.03, 5), fab); f.position.set(end[0], end[1] - 0.012, end[2] - 0.055 + i * 0.0137); g.add(f); }
    const post = mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.44, 8), MAT.metal(0x8a8a86, 0.35)); post.position.set(-0.02, 0.22, -0.04); g.add(post);
    const bar = mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.16, 10), MAT.wood('#6a4526', 1)); bar.rotation.x = Math.PI / 2; bar.position.set(-0.02, 0.43, 0.02); g.add(bar);
    const base = mesh(new THREE.CylinderGeometry(0.06, 0.065, 0.01, 32), MAT.wood('#4a2e18', 1)); base.position.set(-0.02, 0.005, -0.04); g.add(base);
    return g;
  };

  /* ---------- Genel kurucu ---------- */
  const geoCache = new Map();
  M.build = function (key) {
    if (!M[key] || key === 'build') return null;
    if (!geoCache.has(key)) { const g = M[key](); g.userData.key = key; geoCache.set(key, g); }
    const c = geoCache.get(key).clone(true);
    c.userData.key = key;
    return c;
  };
  F.Models = M;
})(window.FTT);
