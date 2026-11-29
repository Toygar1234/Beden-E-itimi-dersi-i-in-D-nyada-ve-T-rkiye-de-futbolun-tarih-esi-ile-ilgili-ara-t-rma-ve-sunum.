/* ==========================================================================
   Prosedürel dokular: deri, ahşap, mermer, taş, kumaş (örgü/dokuma), karbon,
   sıva ve top panelleri. Her biri renk + kabartma (bump) + pürüzlülük üretir.
   Hepsi önbelleğe alınır; fotoğraf kullanılmaz.
   ========================================================================== */
(function (F) {
  'use strict';
  const U = F.U, N = U.noise;
  const T = {};
  const cache = new Map();
  const memo = (key, fn) => { if (!cache.has(key)) cache.set(key, fn()); return cache.get(key); };

  function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function tex(c, o) {
    o = o || {};
    const t = new THREE.CanvasTexture(c);
    if (o.srgb !== false) t.encoding = THREE.sRGBEncoding;
    t.wrapS = t.wrapT = o.clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
    if (o.repeat) t.repeat.set(o.repeat[0], o.repeat[1]);
    t.anisotropy = 8;
    return t;
  }
  /* Piksel piksel üç kanal (renk, yükseklik, pürüzlülük) üreten yardımcı */
  function gen(w, h, fn) {
    const cc = cv(w, h), bc = cv(w, h), rc = cv(w, h);
    const ci = cc.getContext('2d').createImageData(w, h), bi = bc.getContext('2d').createImageData(w, h), ri = rc.getContext('2d').createImageData(w, h);
    const out = { r: 0, g: 0, b: 0, h: 0.5, ro: 0.5 };
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      fn(x, y, out);
      const i = (y * w + x) * 4;
      ci.data[i] = out.r; ci.data[i + 1] = out.g; ci.data[i + 2] = out.b; ci.data[i + 3] = 255;
      const hv = U.clamp(out.h, 0, 1) * 255; bi.data[i] = bi.data[i + 1] = bi.data[i + 2] = hv; bi.data[i + 3] = 255;
      const rv = U.clamp(out.ro, 0, 1) * 255; ri.data[i] = ri.data[i + 1] = ri.data[i + 2] = rv; ri.data[i + 3] = 255;
    }
    cc.getContext('2d').putImageData(ci, 0, 0); bc.getContext('2d').putImageData(bi, 0, 0); rc.getContext('2d').putImageData(ri, 0, 0);
    return { color: cc, height: bc, rough: rc };
  }
  /* Dikişsiz döşenebilir gürültü (dört köşeyi harmanlar) */
  function tnoise(x, y, w, h, f, oct) {
    const a = N.fbm(x * f, y * f, oct), b = N.fbm((x - w) * f, y * f, oct), c = N.fbm(x * f, (y - h) * f, oct), d = N.fbm((x - w) * f, (y - h) * f, oct);
    const u = x / w, v = y / h;
    return U.lerp(U.lerp(a, b, u), U.lerp(c, d, u), v);
  }
  function pack(g, o) {
    return { map: tex(g.color, o), bump: tex(g.height, Object.assign({}, o, { srgb: false })), rough: tex(g.rough, Object.assign({}, o, { srgb: false })) };
  }

  /* ---------------- Deri ---------------- */
  T.leather = function (hex, o) {
    o = Object.assign({ size: 256, worn: 0.3, rep: 2 }, o);
    return memo('leather' + hex + o.worn + o.size, () => {
      const [R, G, B] = U.hex2rgb(hex); const W = o.size;
      const g = gen(W, W, (x, y, out) => {
        const m = tnoise(x, y, W, W, 0.02, 4);
        const cr = Math.abs(tnoise(x + 31, y + 17, W, W, 0.06, 3));
        const pore = tnoise(x, y, W, W, 0.5, 1);
        const crease = cr < 0.035 ? (0.035 - cr) * 10 : 0;
        const wear = o.worn * U.clamp(tnoise(x + 90, y + 40, W, W, 0.012, 3) * 2.2, 0, 1);
        const k = 1 + m * 0.35 - crease * 0.6 + wear * 0.35 + pore * 0.04;
        out.r = U.clamp(R * k, 0, 255); out.g = U.clamp(G * k, 0, 255); out.b = U.clamp(B * k * 0.98, 0, 255);
        out.h = 0.55 + m * 0.2 - crease * 1.2 - (pore < -0.1 ? 0.08 : 0);
        out.ro = 0.58 + m * 0.15 + wear * 0.2 + crease * 0.2;
      });
      return pack(g, { repeat: [o.rep, o.rep] });
    });
  };

  /* ---------------- Ahşap ---------------- */
  T.wood = function (hex, o) {
    o = Object.assign({ size: 256, rep: 1, rings: 22 }, o);
    return memo('wood' + hex + o.rings, () => {
      const [R, G, B] = U.hex2rgb(hex); const W = o.size;
      const g = gen(W, W, (x, y, out) => {
        const n = tnoise(x, y * 0.25, W, W * 0.25, 0.03, 3);
        const ring = Math.sin((x / W) * Math.PI * 2 * o.rings + n * 6) * 0.5 + 0.5;
        const fine = tnoise(x, y, W, W, 0.4, 1);
        const k = 0.82 + ring * 0.22 + fine * 0.05 + n * 0.15;
        out.r = U.clamp(R * k, 0, 255); out.g = U.clamp(G * k, 0, 255); out.b = U.clamp(B * k, 0, 255);
        out.h = 0.5 + ring * 0.12 + fine * 0.05; out.ro = 0.55 + ring * 0.12;
      });
      return pack(g, { repeat: [o.rep, o.rep] });
    });
  };

  /* Parke zemin (müze) */
  T.parquet = function () {
    return memo('parquet', () => {
      const W = 512, c = cv(W, W), x = c.getContext('2d'), b = cv(W, W), bx = b.getContext('2d');
      const r = U.rng(3); const pw = W / 8, ph = W / 2;
      bx.fillStyle = '#808080'; bx.fillRect(0, 0, W, W);
      for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) {
        const off = (i % 2) * ph * 0.5; const y0 = j * ph - off;
        const base = ['#7a4f2c', '#86593a', '#6e4526', '#8f6340'][(r() * 4) | 0];
        const gr = x.createLinearGradient(i * pw, 0, (i + 1) * pw, 0); gr.addColorStop(0, base); gr.addColorStop(0.5, U.mix(base, '#a87a4e', 0.25)); gr.addColorStop(1, base);
        x.fillStyle = gr; x.fillRect(i * pw, y0, pw, ph);
        for (let k = 0; k < 14; k++) { x.strokeStyle = 'rgba(40,20,8,0.18)'; x.lineWidth = 1; x.beginPath(); const xx = i * pw + r() * pw; x.moveTo(xx, y0); x.bezierCurveTo(xx + 4, y0 + ph * 0.3, xx - 4, y0 + ph * 0.6, xx + 2, y0 + ph); x.stroke(); }
        x.strokeStyle = 'rgba(25,12,5,0.7)'; x.lineWidth = 2; x.strokeRect(i * pw, y0, pw, ph);
        bx.strokeStyle = '#303030'; bx.lineWidth = 3; bx.strokeRect(i * pw, y0, pw, ph);
      }
      return { map: tex(c), bump: tex(b, { srgb: false }) };
    });
  };

  /* ---------------- Mermer / taş ---------------- */
  T.marble = function (hex, vein, o) {
    o = Object.assign({ size: 256, rep: 1 }, o);
    return memo('marble' + hex + vein, () => {
      const [R, G, B] = U.hex2rgb(hex), [VR, VG, VB] = U.hex2rgb(vein); const W = o.size;
      const g = gen(W, W, (x, y, out) => {
        const n = tnoise(x, y, W, W, 0.012, 5);
        const v = Math.abs(Math.sin((x + y) * 0.02 + n * 9));
        const t = Math.pow(1 - v, 9) * 0.85;
        const m = tnoise(x, y, W, W, 0.05, 2) * 0.06;
        out.r = U.lerp(R * (1 + m), VR, t); out.g = U.lerp(G * (1 + m), VG, t); out.b = U.lerp(B * (1 + m), VB, t);
        out.h = 0.5; out.ro = 0.16 + t * 0.15;
      });
      return pack(g, { repeat: [o.rep, o.rep] });
    });
  };
  T.stone = function (hex) {
    return memo('stone' + hex, () => {
      const [R, G, B] = U.hex2rgb(hex); const W = 256;
      const g = gen(W, W, (x, y, out) => {
        const n = tnoise(x, y, W, W, 0.04, 5); const cell = (Math.floor(x / 64) + Math.floor(y / 64)) % 2 ? 1.04 : 0.97;
        const grout = (x % 64 < 2 || y % 64 < 2) ? 0.7 : 1;
        const k = (0.9 + n * 0.3) * cell * grout;
        out.r = R * k; out.g = G * k; out.b = B * k; out.h = grout < 1 ? 0.2 : 0.5 + n * 0.3; out.ro = 0.7 + n * 0.1;
      });
      return pack(g, { repeat: [1, 1] });
    });
  };
  T.lapis = () => memo('lapis', () => { const W = 256; const g = gen(W, W, (x, y, o) => { const n = tnoise(x, y, W, W, 0.03, 5); const fleck = tnoise(x, y, W, W, 0.6, 1) > 0.42; o.r = 30 + n * 40 + (fleck ? 150 : 0); o.g = 55 + n * 40 + (fleck ? 120 : 0); o.b = 140 + n * 60 + (fleck ? 40 : 0); o.h = 0.5; o.ro = fleck ? 0.25 : 0.12; }); return pack(g, {}); });
  T.malachite = () => memo('malachite', () => { const W = 256; const g = gen(W, W, (x, y, o) => { const n = tnoise(x, y, W, W, 0.02, 4); const b = Math.sin(y * 0.25 + n * 14) * 0.5 + 0.5; o.r = 10 + b * 40; o.g = 80 + b * 90; o.b = 50 + b * 50; o.h = 0.5; o.ro = 0.15; }); return pack(g, {}); });

  /* ---------------- Kumaş ---------------- */
  T.fabric = function (a, b, o) {
    o = Object.assign({ pattern: 'knit', size: 256, rep: 4, stripe: 0 }, o);
    return memo('fabric' + a + b + o.pattern + o.stripe, () => {
      const A = U.hex2rgb(a), Bc = U.hex2rgb(b || a); const W = o.size;
      const g = gen(W, W, (x, y, out) => {
        let col = A, hh = 0.5;
        if (o.stripe) { const s = Math.floor((y / W) * o.stripe) % 2; col = s ? Bc : A; }
        if (o.hoops) { const s = Math.floor((y / W) * o.hoops) % 2; col = s ? Bc : A; }
        if (o.vstripe) { const s = Math.floor((x / W) * o.vstripe) % 2; col = s ? Bc : A; }
        if (o.pattern === 'knit') {
          const cx = (x % 8) / 8, cy = (y % 10) / 10; const v = Math.abs(cx - 0.5) * 2;
          const loop = Math.sin(cy * Math.PI) * (1 - Math.abs(v - (cy < 0.5 ? 0.6 : 0.4)));
          hh = 0.35 + loop * 0.5;
        } else if (o.pattern === 'weave') {
          const wx = Math.floor(x / 3) % 2, wy = Math.floor(y / 3) % 2; hh = (wx ^ wy) ? 0.65 : 0.4;
        } else if (o.pattern === 'mesh') {
          const d = Math.hypot((x % 6) - 3, (y % 6) - 3); hh = d < 1.6 ? 0.15 : 0.6;
        } else if (o.pattern === 'carbon') {
          const wx = Math.floor(x / 8) % 2, wy = Math.floor(y / 8) % 2; const s = (wx ^ wy) ? ((x % 8) / 8) : ((y % 8) / 8);
          hh = 0.4 + Math.sin(s * Math.PI) * 0.3; col = [24 + hh * 30, 26 + hh * 30, 30 + hh * 34];
        }
        const n = tnoise(x, y, W, W, 0.05, 2) * 0.08;
        const k = 0.86 + hh * 0.28 + n;
        out.r = U.clamp(col[0] * k, 0, 255); out.g = U.clamp(col[1] * k, 0, 255); out.b = U.clamp(col[2] * k, 0, 255);
        out.h = hh; out.ro = o.pattern === 'carbon' ? 0.3 : 0.85 - hh * 0.1;
      });
      return pack(g, { repeat: [o.rep, o.rep] });
    });
  };

  /* Sıva duvar */
  T.plaster = function (hex) {
    return memo('plaster' + hex, () => {
      const [R, G, B] = U.hex2rgb(hex); const W = 256;
      const g = gen(W, W, (x, y, out) => { const n = tnoise(x, y, W, W, 0.03, 5); const k = 0.95 + n * 0.12; out.r = R * k; out.g = G * k; out.b = B * k; out.h = 0.5 + n * 0.4; out.ro = 0.9; });
      return pack(g, { repeat: [2, 1] });
    });
  };
  /* Fırçalanmış metal pürüzlülüğü */
  T.brushed = () => memo('brushed', () => { const W = 256; const g = gen(W, W, (x, y, o) => { const n = tnoise(x, y * 0.02, W, W * 0.02, 0.4, 2); o.r = o.g = o.b = 255; o.h = 0.5 + n * 0.1; o.ro = 0.22 + n * 0.12; }); return pack(g, { repeat: [1, 1] }); });

  /* ---------------- Toplar (eşdikdörtgen küre dokuları) ---------------- */
  const PHI = (1 + Math.sqrt(5)) / 2;
  const nrm = (v) => { const l = Math.hypot(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l]; };
  const ICO = [[0, 1, PHI], [0, -1, PHI], [0, 1, -PHI], [0, -1, -PHI], [1, PHI, 0], [-1, PHI, 0], [1, -PHI, 0], [-1, -PHI, 0], [PHI, 0, 1], [-PHI, 0, 1], [PHI, 0, -1], [-PHI, 0, -1]].map(nrm);
  const DOD = [];
  for (const a of [1, -1]) for (const b of [1, -1]) for (const c of [1, -1]) DOD.push(nrm([a, b, c]));
  for (const a of [1, -1]) for (const b of [1, -1]) { DOD.push(nrm([0, a / PHI, b * PHI])); DOD.push(nrm([a / PHI, b * PHI, 0])); DOD.push(nrm([a * PHI, 0, b / PHI])); }
  const TET = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(nrm);

  function voronoi(d, C, H) {
    let b = -9, s = -9, bi = 0, si = 0;
    for (let i = 0; i < C.length; i++) { const c = C[i]; const v = (d[0] * c[0] + d[1] * c[1] + d[2] * c[2]) / (H ? H[i] : 1); if (v > b) { s = b; si = bi; b = v; bi = i; } else if (v > s) { s = v; si = i; } }
    const cb = C[bi], cs = C[si]; const sep = Math.sqrt(Math.max(1e-4, 2 - 2 * (cb[0] * cs[0] + cb[1] * cs[1] + cb[2] * cs[2])));
    return { id: bi, edge: (b - s) / sep * (H ? H[bi] : 1), c: cb };
  }
  function cubeStrips(d, n) {
    const ax = Math.abs(d[0]), ay = Math.abs(d[1]), az = Math.abs(d[2]);
    let f, a, b;
    if (ax >= ay && ax >= az) { f = d[0] > 0 ? 0 : 1; a = d[1] / ax; b = d[2] / ax; }
    else if (ay >= az) { f = d[1] > 0 ? 2 : 3; a = d[2] / ay; b = d[0] / ay; }
    else { f = d[2] > 0 ? 4 : 5; a = d[0] / az; b = d[1] / az; }
    const s = (a + 1) / 2 * n; const k = Math.min(n - 1, Math.floor(s));
    const e1 = Math.min(1 - Math.abs(a), 1 - Math.abs(b));
    const e2 = n > 1 ? Math.min(s - k, k + 1 - s) * 2 / n : 9;
    return { id: f * n + k, edge: Math.min(e1, e2) * 0.62 };
  }
  function gores(d, n) {
    const lon = Math.atan2(d[2], d[0]) + Math.PI; const lat = Math.asin(U.clamp(d[1], -1, 1));
    const cap = 0.22; const pl = Math.PI / 2 - Math.abs(lat);
    if (pl < cap) return { id: n + (d[1] > 0 ? 0 : 1), edge: (cap - pl) };
    const seg = (Math.PI * 2) / n; const k = Math.floor(lon / seg); const fr = lon / seg - k;
    return { id: k, edge: Math.min(Math.min(fr, 1 - fr) * seg * Math.cos(lat), pl - cap) };
  }

  const BALLS = {
    meso: { kind: 'none', base: '#2e2520', rough: 0.85, worn: 0.5 },
    cuju: { kind: 'vor', C: ICO, base: '#7a3a22', alt: '#6a3020', seam: 0.022, pillow: 0.18, stitch: true, worn: 0.5, rough: 0.7 },
    kemari: { kind: 'kemari', base: '#ece2cc', alt: '#e4d8be', band: '#5a3a24', seam: 0.02, pillow: 0.4, stitch: true, worn: 0.25, rough: 0.72 },
    ball1870: { kind: 'gores', n: 8, base: '#7b4a26', alt: '#6d4020', seam: 0.02, pillow: 0.14, stitch: true, worn: 0.55, rough: 0.66, lace: true },
    ball1930: { kind: 'cube', n: 2, base: '#8a5a30', alt: '#7d4f28', seam: 0.022, pillow: 0.12, stitch: true, worn: 0.4, rough: 0.6, lace: true },
    ball1923: { kind: 'cube', n: 2, base: '#6f4524', alt: '#643c1e', seam: 0.022, pillow: 0.12, stitch: true, worn: 0.6, rough: 0.66, lace: true },
    telstar: { kind: 'vor', C: ICO.concat(DOD), H: ICO.map(() => 2.327).concat(DOD.map(() => 2.267)), colors: (i) => (i < 12 ? '#1a1a1c' : '#f1ede4'), seam: 0.016, pillow: 0.09, stitch: true, worn: 0.08, rough: 0.42 },
    rihla: { kind: 'vor', C: DOD, colors: () => '#f3f1ec', seam: 0.008, pillow: 0.05, worn: 0, rough: 0.32, graphic: 'rihla', synthetic: true },
    trionda: { kind: 'vor', C: TET, wave: 0.2, colors: () => '#f4f2ee', seam: 0.012, pillow: 0.07, worn: 0, rough: 0.3, graphic: 'trionda', synthetic: true }
  };

  T.ball = function (type) {
    return memo('ball' + type, () => {
      const cfg = BALLS[type]; const W = 1024, H = 512;
      const base = U.hex2rgb(cfg.base || '#ffffff'), alt = cfg.alt ? U.hex2rgb(cfg.alt) : base;
      const gcol = { trionda: ['#c8102e', '#0a8a4a', '#1d4fb8', '#c39a43'], rihla: ['#c0531d', '#1b2a4a', '#c39a43', '#2f7fb6', '#e0c27a'] }[cfg.graphic];
      const d = [0, 0, 0];
      const g = gen(W, H, (x, y, out) => {
        const phi = (x / W) * Math.PI * 2, th = (y / H) * Math.PI;
        d[0] = -Math.cos(phi) * Math.sin(th); d[1] = Math.cos(th); d[2] = Math.sin(phi) * Math.sin(th);
        let p;
        if (cfg.kind === 'vor') {
          let q = d;
          if (cfg.wave) { q = nrm([d[0] + cfg.wave * Math.sin(4.5 * d[1] + 1.3), d[1] + cfg.wave * Math.sin(4.5 * d[2] + 0.4), d[2] + cfg.wave * Math.sin(4.5 * d[0] + 2.1)]); }
          p = voronoi(q, cfg.C, cfg.H);
        } else if (cfg.kind === 'cube') p = cubeStrips(d, cfg.n);
        else if (cfg.kind === 'gores') p = gores(d, cfg.n);
        else if (cfg.kind === 'kemari') { const lat = Math.asin(d[1]); const band = Math.abs(lat) < 0.16; p = band ? { id: 99, edge: 0.16 - Math.abs(lat) } : { id: lat > 0 ? 0 : 1, edge: Math.abs(lat) - 0.16 }; }
        else p = { id: 0, edge: 1 };
        let col = cfg.colors ? U.hex2rgb(cfg.colors(p.id)) : (p.id === 99 ? U.hex2rgb(cfg.band) : ((p.id % 2) ? alt : base));
        const gx = x * 0.5, gy = y * 0.5;
        const grain = N.fbm(gx * 0.08 + 3, gy * 0.08, 3);
        const scuff = cfg.worn * U.clamp(N.fbm(gx * 0.02 + p.id * 3, gy * 0.02, 3) * 2.4 - 0.1, 0, 1);
        let k = 1 + grain * (cfg.synthetic ? 0.03 : 0.22) + scuff * 0.45;
        // Grafikler
        if (cfg.graphic === 'trionda') {
          if (p.edge > 0.03 && p.edge < 0.1) col = U.hex2rgb(gcol[p.id % 4]);
          else if (p.edge >= 0.1 && p.edge < 0.115) col = U.hex2rgb('#c39a43');
        } else if (cfg.graphic === 'rihla') {
          const cd = d[0] * p.c[0] + d[1] * p.c[1] + d[2] * p.c[2];
          if (p.id % 3 !== 2 && p.edge > 0.02 && cd > 0.93) col = U.hex2rgb(gcol[p.id % 5]);
          if (p.edge > 0.015 && p.edge < 0.024) col = U.hex2rgb('#c9c4b8');
        }
        // Dikiş ve dikiş izleri
        const seam = p.edge < cfg.seam;
        const st = cfg.stitch && Math.abs(p.edge - cfg.seam * 1.9) < cfg.seam * 0.35 && ((d[0] * 31 + d[1] * 47 + d[2] * 23) * 7 % 1 + 1) % 1 < 0.5;
        if (seam) k *= 0.45; else if (st) k *= 0.72;
        // Bağcık yuvası
        let laceSlot = false;
        if (cfg.lace) { const lx = Math.abs(d[0]), ly = d[1], lz = d[2]; if (lz > 0.9 && lx < 0.045 && Math.abs(ly) < 0.26) laceSlot = true; }
        if (laceSlot) k *= 0.35;
        out.r = U.clamp(col[0] * k, 0, 255); out.g = U.clamp(col[1] * k, 0, 255); out.b = U.clamp(col[2] * k, 0, 255);
        const pil = U.smooth(U.clamp(p.edge / cfg.pillow, 0, 1)) || 0;
        out.h = (cfg.kind === 'none' ? 0.5 + grain * 0.3 : 0.25 + pil * 0.6 + grain * (cfg.synthetic ? 0.01 : 0.06)) - (seam ? 0.2 : 0) - (st ? 0.06 : 0) - (laceSlot ? 0.3 : 0);
        out.ro = cfg.rough + grain * 0.08 + scuff * 0.2 + (seam ? 0.15 : 0);
      });
      const r = pack(g, { clamp: false });
      r.map.wrapT = r.bump.wrapT = r.rough.wrapT = THREE.ClampToEdgeWrapping;
      return r;
    });
  };
  T.BALLS = BALLS;
  T.canvas = cv; T.tex = tex;
  F.T = T;
})(window.FTT);
