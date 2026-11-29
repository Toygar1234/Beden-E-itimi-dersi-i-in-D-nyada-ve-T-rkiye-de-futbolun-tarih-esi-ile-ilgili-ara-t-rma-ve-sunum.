/* ==========================================================================
   3B FUTBOL MÜZESİ — kuş bakışı, maket gibi incelenen beş salon
   Sürükle: gezin · iki parmak/tekerlek: yakınlaştır · sağ tık/Shift: döndür
   Bir vitrine dokun: kamera yaklaşır ve inceleme penceresi açılır.
   ========================================================================== */
(function (F) {
  'use strict';
  const U = F.U;
  const MU = {};

  function floorMat(kind) {
    if (kind === 'ahsap') { const t = F.T.parquet(); t.map.repeat.set(3, 3); t.bump.repeat.set(3, 3); return new THREE.MeshStandardMaterial({ map: t.map, bumpMap: t.bump, bumpScale: 0.04, roughness: 0.55, envMapIntensity: 0.6 }); }
    if (kind === 'tas') { const t = F.T.stone('#a8977c'); t.map.repeat.set(4, 4); t.bump.repeat.set(4, 4); return new THREE.MeshStandardMaterial({ map: t.map, bumpMap: t.bump, bumpScale: 0.06, roughness: 0.85 }); }
    const t = F.T.marble('#e4dccb', '#9a8a70'); t.map.repeat.set(3, 3); t.rough.repeat.set(3, 3); return new THREE.MeshStandardMaterial({ map: t.map, roughnessMap: t.rough, roughness: 1, envMapIntensity: 0.8 });
  }
  function poolTexture() {
    const c = F.T.canvas(128, 128), x = c.getContext('2d'); const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,225,170,0.55)'); g.addColorStop(1, 'rgba(255,225,170,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }

  MU.mount = function (container, opts) {
    opts = opts || {};
    const D = F.MUSEUM;
    const canvas = document.createElement('canvas'); canvas.className = 'stage-canvas'; container.prepend(canvas);
    const r = F.K.renderer(canvas, { shadows: true, exposure: 1.0 });
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0e1830);
    scene.fog = new THREE.Fog(0x0e1830, 40, 80);
    scene.environment = F.K.env(r);
    const cam = new THREE.PerspectiveCamera(34, 1, 0.1, 200);

    // Maket kaidesi
    const st = F.T.stone('#8f8068');
    const basePlat = new THREE.Mesh(F.Models.rbox(33, 0.8, 21, 0.25, 3), new THREE.MeshStandardMaterial({ map: st.map, roughness: 0.9, color: 0xc8b896 }));
    st.map.repeat.set(6, 4); basePlat.position.y = -0.41; basePlat.receiveShadow = true; scene.add(basePlat);

    // Salon zeminleri
    const rooms = {};
    D.rooms.forEach((rm) => {
      const [x0, z0, x1, z1] = rm.rect; const w = x1 - x0, d = z1 - z0;
      const f = new THREE.Mesh(new THREE.PlaneGeometry(w, d), floorMat(rm.floor)); f.rotation.x = -Math.PI / 2; f.position.set((x0 + x1) / 2, 0.002, (z0 + z1) / 2); f.receiveShadow = true; scene.add(f);
      // Halı (salon rengi)
      const rug = new THREE.Mesh(new THREE.PlaneGeometry(w - 2.2, d - 3.4), new THREE.MeshStandardMaterial({ color: new THREE.Color(rm.accent).lerp(new THREE.Color(0x2a2420), 0.55), roughness: 0.95 }));
      rug.rotation.x = -Math.PI / 2; rug.position.set((x0 + x1) / 2, 0.006, (z0 + z1) / 2 + 0.6); rug.receiveShadow = true; scene.add(rug);
      // Salon adı zemine yazılı
      const lab = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(w - 1.6, 8.5), 1.3), new THREE.MeshStandardMaterial({ map: F.K.textTexture([rm.name, rm.id + ' · ' + rm.era], { w: 1024, h: 160, size: 70, sub: 34, bg: null, fg: '#f3ead6', border: null }), transparent: true, roughness: 0.8 }));
      lab.rotation.x = -Math.PI / 2; lab.position.set((x0 + x1) / 2, 0.012, z0 + 1.05); scene.add(lab);
      rooms[rm.id] = { def: rm, center: new THREE.Vector3((x0 + x1) / 2, 0, (z0 + z1) / 2 + 0.5), size: Math.max(w, d) };
    });

    // Duvarlar (alçak, maket görünümü) — kapı boşluklarıyla
    const pl = F.T.plaster('#d8c9a8');
    const wallMat = new THREE.MeshStandardMaterial({ map: pl.map, bumpMap: pl.bump, bumpScale: 0.02, roughness: 0.9 });
    const capMat = new THREE.MeshStandardMaterial({ color: 0xc39a43, metalness: 0.9, roughness: 0.35 });
    const WH = 1.7, WT = 0.2;
    function wall(ax, az, bx, bz, gaps) {
      const horiz = az === bz; const len = horiz ? bx - ax : bz - az;
      const cuts = [0].concat((gaps || []).flatMap((gc) => [gc - 1.1, gc + 1.1])).concat([len]);
      for (let i = 0; i < cuts.length; i += 2) {
        const s = cuts[i], e = cuts[i + 1]; if (e - s < 0.05) continue;
        const L = e - s, mid = s + L / 2;
        const m = new THREE.Mesh(new THREE.BoxGeometry(horiz ? L : WT, WH, horiz ? WT : L), wallMat);
        m.position.set(horiz ? ax + mid : ax, WH / 2, horiz ? az : az + mid); m.castShadow = m.receiveShadow = true; scene.add(m);
        const c = new THREE.Mesh(new THREE.BoxGeometry(horiz ? L : WT + 0.06, 0.06, horiz ? WT + 0.06 : L), capMat); c.position.set(m.position.x, WH + 0.03, m.position.z); scene.add(c);
      }
    }
    wall(-15, -9, 15, -9); wall(-15, 9, 15, 9, [15]); wall(-15, -9, -15, 9); wall(15, -9, 15, 9);
    wall(-15, 0, 15, 0, [5, 12.5, 25]); wall(-5, -9, -5, 0, [4.5]); wall(5, -9, 5, 0, [4.5]); wall(0, 0, 0, 9, [4.5]);

    // Vitrinler
    const pool = poolTexture();
    const glassMat = new THREE.MeshStandardMaterial({ color: 0xeaf2ff, transparent: true, opacity: 0.12, roughness: 0.02, metalness: 0, envMapIntensity: 1.8, depthWrite: false });
    const brass = new THREE.LineBasicMaterial({ color: 0xd8b25a, transparent: true, opacity: 0.85 });
    const plinthMats = { ahsap: F.Models.MAT.wood('#3a2416', 2), tas: new THREE.MeshStandardMaterial({ color: 0x5b5246, roughness: 0.8 }), mermer: new THREE.MeshStandardMaterial({ color: 0x1d2538, roughness: 0.45 }) };
    const ringGeo = new THREE.TorusGeometry(0.62, 0.025, 8, 48);
    const vitrines = [];
    D.rooms.forEach((rm) => {
      const items = D.items.filter((it) => it.room === rm.id); const [x0, z0, x1, z1] = rm.rect;
      const n = items.length, cols = n <= 4 ? 2 : 3, rows = Math.ceil(n / cols);
      const w = x1 - x0, d = z1 - z0;
      items.forEach((it, i) => {
        const c = i % cols, rw = Math.floor(i / cols);
        const inRow = Math.min(cols, n - rw * cols);
        const x = x0 + w / 2 + (c - (inRow - 1) / 2) * Math.min(3.2, (w - 2) / cols);
        const z = z0 + 2.9 + rw * Math.min(3.0, (d - 3.6) / Math.max(1, rows - 0.4));
        const g = new THREE.Group(); g.position.set(x, 0, z);
        const plinth = new THREE.Mesh(F.Models.rbox(0.9, 0.95, 0.9, 0.04, 3), plinthMats[rm.floor] || plinthMats.mermer); plinth.position.y = 0.475; plinth.castShadow = plinth.receiveShadow = true; g.add(plinth);
        const glass = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.78, 0.84), glassMat); glass.position.y = 1.34; g.add(glass);
        const edges = new THREE.LineSegments(new THREE.EdgesGeometry(glass.geometry), brass); edges.position.copy(glass.position); g.add(edges);
        const model = F.Models.build(it.model);
        if (model) {
          const b = F.K.bounds(model); const sc = 0.6 / Math.max(b.size.x, b.size.y, b.size.z);
          model.scale.setScalar(sc); model.position.set(-b.center.x * sc, 0.95 - b.box.min.y * sc, -b.center.z * sc);
          const turn = new THREE.Group(); turn.add(model); turn.position.y = 0; g.add(turn); g.userData.turn = turn;
        }
        const poolM = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.MeshBasicMaterial({ map: pool, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
        poolM.rotation.x = -Math.PI / 2; poolM.position.y = 0.012; g.add(poolM);
        const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0xe0c27a, transparent: true, opacity: 0 })); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.02; g.add(ring);
        const num = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.25), new THREE.MeshBasicMaterial({ map: F.K.textTexture([rm.id + (i + 1)], { w: 128, h: 64, size: 44, bg: '#c39a43', fg: '#15213b', border: null }) }));
        num.position.set(0, 0.6, 0.452); g.add(num);
        g.userData.item = it; g.userData.ring = ring; g.userData.plinth = plinth;
        scene.add(g); vitrines.push(g);
      });
    });

    // Işıklar
    scene.add(new THREE.HemisphereLight(0xfff1dc, 0x24202a, 0.55));
    const sun = new THREE.DirectionalLight(0xffe6c4, 1.6); sun.position.set(-12, 22, 14); sun.castShadow = true;
    sun.shadow.mapSize.set(F.quality === 'low' ? 1024 : 2048, F.quality === 'low' ? 1024 : 2048); Object.assign(sun.shadow.camera, { left: -18, right: 18, top: 14, bottom: -14, near: 1, far: 60 }); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.02;
    scene.add(sun);
    D.rooms.forEach((rm) => { const c = rooms[rm.id].center; const p = new THREE.PointLight(0xffd7a0, 0.55, 14, 2); p.position.set(c.x, 4.5, c.z); scene.add(p); });

    // Kamera kontrolü
    const orbit = F.K.Orbit(cam, canvas, { target: new THREE.Vector3(0, 0, 0.5), dist: 34, min: 4, max: 46, theta: -0.35, phi: 0.72, minPhi: 0.25, maxPhi: 1.2, pan: true, drag: 'pan', bounds: [-15, -9, 15, 9], onTap: tap });
    const HOME = { target: new THREE.Vector3(0, 0, 0.5), dist: 34, theta: -0.35, phi: 0.72 };

    // Etkileşim
    const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let hover = null;
    function pick(e) {
      const b = canvas.getBoundingClientRect(); ndc.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1);
      ray.setFromCamera(ndc, cam); const hits = ray.intersectObjects(vitrines, true);
      if (!hits.length) return null; let o = hits[0].object; while (o && !o.userData.item) o = o.parent; return o;
    }
    function tap(e) {
      const v = pick(e); if (!v) return;
      focusVitrine(v);
      setTimeout(() => opts.onSelect && opts.onSelect(v.userData.item), F.motionOff ? 0 : 650);
    }
    function focusVitrine(v) { orbit.set({ target: v.position.clone().setY(0.9), dist: 4.6, phi: 0.95 }); }
    canvas.addEventListener('pointermove', (e) => {
      if (orbit.interacting) return;
      const v = pick(e); if (v !== hover) { hover = v; canvas.style.cursor = v ? 'pointer' : 'grab'; opts.onHover && opts.onHover(v ? v.userData.item : null, e); }
      else if (v && opts.onHover) opts.onHover(v.userData.item, e);
    });
    canvas.addEventListener('pointerleave', () => { hover = null; opts.onHover && opts.onHover(null); });

    const loop = F.K.loop((dt, t) => {
      orbit.update(dt);
      vitrines.forEach((v) => {
        if (v.userData.turn && !F.motionOff) v.userData.turn.rotation.y += dt * 0.25;
        const target = v === hover ? 0.9 : 0; const m = v.userData.ring.material; m.opacity = U.lerp(m.opacity, target, 0.15);
      });
      r.render(scene, cam);
    });
    const resize = () => F.K.fit(r, cam, container);
    window.addEventListener('resize', resize); resize();
    orbit.update(1);

    return {
      start() { resize(); loop.start(); },
      stop() { loop.stop(); },
      room(id) { const rm = rooms[id]; if (!rm) return; orbit.set({ target: rm.center.clone(), dist: 15, phi: 0.78 }); },
      home() { orbit.set({ target: HOME.target.clone(), dist: HOME.dist, theta: HOME.theta, phi: HOME.phi }); },
      zoom(f) { orbit.zoom(f); },
      rotate(a) { orbit.goal.theta += a; },
      focusItem(id) { const v = vitrines.find((x) => x.userData.item.id === id); if (v) focusVitrine(v); },
      items: () => vitrines.map((v) => v.userData.item)
    };
  };
  F.Museum = MU;
})(window.FTT);
