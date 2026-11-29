/* ==========================================================================
   Ressam (Painter): Fotoğraf yerine kodla üretilen, yağlıboya görünümlü
   TEMSİLİ canlandırmalar. Önce sade bir kompozisyon çizilir, ardından
   binlerce fırça darbesiyle "boyanır". Tüm sahneler aynı palet ve ışık
   anlayışını kullanır; böylece görseller birbiriyle uyumlu kalır.
   ========================================================================== */
(function (F) {
  'use strict';
  const U = F.U;
  const TAU = Math.PI * 2;

  const SKY = {
    golden: ['#e9d3a6', '#efc98e', '#e7a76a', '#c97b4a'],
    dusk: ['#2b3c62', '#59607a', '#b07f6c', '#e6a465', '#f2d49a'],
    day: ['#8fa6bd', '#b9c2c4', '#ded2b7', '#eee0c1'],
    storm: ['#4e5a72', '#7d8590', '#bdb29a', '#ddcfb0'],
    night: ['#0c1630', '#18264a', '#2a3b64', '#45557a'],
    dawn: ['#c9b9a6', '#e8cfae', '#f1d9b0', '#f4e3c4'],
    parchment: ['#e8d9b6', '#e4d2aa', '#dcc69a', '#d4bb8a']
  };

  /* ---------------- Kompozisyon araçları ---------------- */
  function skyGrad(c, W, H, stops, hz) {
    const g = c.createLinearGradient(0, 0, 0, H * hz);
    stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s));
    c.fillStyle = g; c.fillRect(0, 0, W, H);
  }
  function glow(c, x, y, r, col, a) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, U.rgba(col, a)); g.addColorStop(1, U.rgba(col, 0));
    c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function clouds(c, W, H, r, n, yMax, light, shade) {
    for (let i = 0; i < n; i++) {
      const cx = r() * W, cy = (0.05 + r() * yMax) * H, sw = (0.08 + r() * 0.16) * W;
      for (let k = 0; k < 9; k++) {
        const ex = cx + (r() - 0.5) * sw, ey = cy + (r() - 0.5) * sw * 0.18;
        const rx = sw * (0.15 + r() * 0.2), ry = rx * (0.32 + r() * 0.15);
        c.fillStyle = U.rgba(shade, 0.22); c.beginPath(); c.ellipse(ex, ey + ry * 0.35, rx, ry, 0, 0, TAU); c.fill();
        c.fillStyle = U.rgba(light, 0.35); c.beginPath(); c.ellipse(ex, ey, rx * 0.9, ry * 0.85, 0, 0, TAU); c.fill();
      }
    }
  }
  function ridge(c, W, H, y, amp, col, r, freq) {
    const seed = r() * 100;
    c.fillStyle = col; c.beginPath(); c.moveTo(0, H);
    for (let x = 0; x <= W; x += 4) c.lineTo(x, y * H - Math.abs(U.noise.fbm(x * (freq || 0.006) + seed, seed, 4)) * amp * H - amp * H * 0.2);
    c.lineTo(W, H); c.closePath(); c.fill();
  }
  function rect(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); }

  function skyline(c, type, W, gy, col, r, haze) {
    c.fillStyle = col;
    if (type === 'victorian') {
      let x = -10;
      while (x < W + 10) {
        const w = 14 + r() * 34, h = 14 + r() * 38; rect(c, x, gy - h, w, h + 2, col);
        if (r() < 0.55) { c.beginPath(); c.moveTo(x - 2, gy - h); c.lineTo(x + w / 2, gy - h - 10 - r() * 8); c.lineTo(x + w + 2, gy - h); c.fill(); }
        if (r() < 0.35) { const cx = x + r() * w; rect(c, cx, gy - h - 26 - r() * 30, 5, 60, col); smokePlume(c, cx + 2, gy - h - 50, r, haze, 0.8); c.fillStyle = col; }
        x += w + r() * 4;
      }
      const sx = W * (0.15 + r() * 0.2); c.beginPath(); c.moveTo(sx, gy - 110); c.lineTo(sx - 9, gy - 50); c.lineTo(sx + 9, gy - 50); c.fill(); rect(c, sx - 10, gy - 52, 20, 52, col);
    } else if (type === 'istanbul') {
      const dome = (x, w, h) => { rect(c, x - w / 2, gy - h, w, h, col); c.beginPath(); c.ellipse(x, gy - h, w * 0.42, w * 0.36, 0, Math.PI, TAU); c.fill(); rect(c, x - 1.5, gy - h - w * 0.36 - 8, 3, 9, col); };
      const minaret = (x, h) => { rect(c, x - 2.5, gy - h, 5, h, col); c.beginPath(); c.moveTo(x - 3.5, gy - h); c.lineTo(x, gy - h - 16); c.lineTo(x + 3.5, gy - h); c.fill(); rect(c, x - 4, gy - h * 0.72, 8, 3, col); };
      for (let x = 0; x < W; x += 10 + r() * 16) rect(c, x, gy - 8 - r() * 14, 12 + r() * 10, 30, col);
      [[0.22, 1], [0.5, 1.25], [0.78, 0.9]].forEach(([fx, s]) => {
        const x = fx * W; dome(x, 64 * s, 26 * s);
        dome(x - 40 * s, 30 * s, 16 * s); dome(x + 40 * s, 30 * s, 16 * s);
        minaret(x - 62 * s, 92 * s); minaret(x + 62 * s, 92 * s);
        if (s > 1.1) { minaret(x - 78 * s, 84 * s); minaret(x + 78 * s, 84 * s); }
      });
      const gx = W * 0.92; rect(c, gx - 7, gy - 70, 14, 70, col); c.beginPath(); c.moveTo(gx - 9, gy - 70); c.lineTo(gx, gy - 96); c.lineTo(gx + 9, gy - 70); c.fill();
    } else if (type === 'chinese') {
      const pav = (x, w, tiers) => {
        let y = gy; for (let t = 0; t < tiers; t++) {
          const tw = w * (1 - t * 0.22), th = 16 - t * 2;
          rect(c, x - tw * 0.36, y - th, tw * 0.72, th, col);
          c.beginPath(); c.moveTo(x - tw * 0.62, y - th + 2); c.quadraticCurveTo(x - tw * 0.4, y - th - 4, x, y - th - 12); c.quadraticCurveTo(x + tw * 0.4, y - th - 4, x + tw * 0.62, y - th + 2); c.closePath(); c.fill();
          y -= th + 10;
        }
      };
      pav(W * 0.2, 90, 2); pav(W * 0.8, 120, 3); pav(W * 0.55, 60, 1);
      for (let i = 0; i < 6; i++) { const tx = r() * W; c.beginPath(); c.ellipse(tx, gy - 30, 22, 30, 0, 0, TAU); c.fill(); rect(c, tx - 2, gy - 30, 4, 30, col); }
    } else if (type === 'village') {
      let x = -10;
      while (x < W) {
        const w = 22 + r() * 30, h = 16 + r() * 18; rect(c, x, gy - h, w, h, col);
        c.beginPath(); c.moveTo(x - 4, gy - h); c.lineTo(x + w / 2, gy - h - w * 0.55); c.lineTo(x + w + 4, gy - h); c.fill(); x += w + 2 + r() * 10;
      }
      const tx = W * 0.68; rect(c, tx, gy - 96, 26, 96, col); c.beginPath(); c.moveTo(tx - 3, gy - 96); c.lineTo(tx + 13, gy - 140); c.lineTo(tx + 29, gy - 96); c.fill();
    } else if (type === 'gothic') {
      rect(c, W * 0.18, gy - 46, W * 0.6, 46, col);
      for (let i = 0; i < 9; i++) { const x = W * 0.18 + i * W * 0.075; rect(c, x, gy - 58, 7, 58, col); c.beginPath(); c.moveTo(x - 1, gy - 58); c.lineTo(x + 3.5, gy - 70); c.lineTo(x + 8, gy - 58); c.fill(); }
      [0.3, 0.62].forEach((f) => { const x = W * f; rect(c, x - 14, gy - 112, 28, 112, col); for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(x - 15 + k * 9, gy - 112); c.lineTo(x - 11 + k * 9, gy - 128); c.lineTo(x - 7 + k * 9, gy - 112); c.fill(); } });
    } else if (type === 'stadium' || type === 'centenario') {
      c.beginPath(); c.moveTo(-10, gy); c.lineTo(-10, gy - 64); c.quadraticCurveTo(W / 2, gy - 96, W + 10, gy - 64); c.lineTo(W + 10, gy); c.fill();
      if (type === 'centenario') { const x = W * 0.5; rect(c, x - 9, gy - 190, 18, 120, col); rect(c, x - 13, gy - 192, 26, 10, col); for (let k = 0; k < 6; k++) rect(c, x - 9, gy - 180 + k * 18, 18, 2, haze); }
    } else if (type === 'floodlights') {
      c.beginPath(); c.moveTo(-10, gy); c.lineTo(-10, gy - 90); c.quadraticCurveTo(W / 2, gy - 130, W + 10, gy - 90); c.lineTo(W + 10, gy); c.fill();
      [0.08, 0.92].forEach((f) => { const x = W * f; rect(c, x - 3, gy - 200, 6, 200, col); rect(c, x - 20, gy - 214, 40, 18, col); });
    }
  }

  function smokePlume(c, x, y, r, col, s) {
    for (let i = 0; i < 14; i++) {
      const t = i / 14; c.fillStyle = U.rgba(col || '#cbbfa8', 0.22 * (1 - t));
      c.beginPath(); c.arc(x + t * 60 * s + (r() - 0.5) * 8, y - t * 70 * s, (6 + t * 26) * s, 0, TAU); c.fill();
    }
  }

  function ground(c, W, H, gy, far, near, stripes) {
    const g = c.createLinearGradient(0, gy, 0, H); g.addColorStop(0, far); g.addColorStop(1, near);
    c.fillStyle = g; c.fillRect(0, gy, W, H - gy);
    if (stripes) {
      for (let i = 0; i < 14; i++) {
        if (i % 2) continue;
        const t0 = Math.pow(i / 14, 1.6), t1 = Math.pow((i + 1) / 14, 1.6);
        c.fillStyle = 'rgba(255,255,230,0.05)'; c.fillRect(0, gy + (H - gy) * t0, W, (H - gy) * (t1 - t0));
      }
    }
  }
  function pitchLines(c, W, H, gy, a) {
    c.strokeStyle = `rgba(245,238,220,${a || 0.55})`; c.lineWidth = 2;
    c.beginPath(); c.moveTo(W * 0.02, gy + (H - gy) * 0.08); c.lineTo(W * 0.98, gy + (H - gy) * 0.08); c.stroke();
    c.beginPath(); c.ellipse(W * 0.5, gy + (H - gy) * 0.45, W * 0.16, (H - gy) * 0.12, 0, 0, TAU); c.stroke();
    c.beginPath(); c.moveTo(W * 0.5, gy + (H - gy) * 0.08); c.lineTo(W * 0.5, H); c.stroke();
  }

  function crowd(c, W, y0, y1, r, cols, hats) {
    const rows = Math.max(3, ((y1 - y0) / 6) | 0);
    for (let j = 0; j < rows; j++) {
      const y = y0 + (j / rows) * (y1 - y0), sz = 2.2 + (j / rows) * 2.6;
      for (let x = -4; x < W + 4; x += sz * (1.7 + r() * 0.6)) {
        c.fillStyle = cols[(r() * cols.length) | 0];
        c.beginPath(); c.ellipse(x, y + sz * 1.4, sz * 1.1, sz * 1.3, 0, 0, TAU); c.fill();
        c.fillStyle = r() < 0.5 ? '#d9a77c' : '#b98258'; c.beginPath(); c.arc(x, y, sz * 0.75, 0, TAU); c.fill();
        if (hats && r() < 0.55) { c.fillStyle = '#1d1a18'; c.fillRect(x - sz * 0.6, y - sz * 1.9, sz * 1.2, sz * 1.3); c.fillRect(x - sz, y - sz * 0.7, sz * 2, sz * 0.35); }
      }
    }
  }

  /* İnsan figürü: açılar dikeyden (aşağı) ölçülür, + ileri yön */
  const POSES = {
    stand: { lean: 0.02, legs: [-0.08, 0.02, 0.1, 0.02], arms: [-0.12, 0.1, 0.16, 0.1] },
    run: { lean: 0.22, legs: [-0.55, 1.05, 0.55, 0.25], arms: [0.75, -1.2, -0.6, -0.9] },
    run2: { lean: 0.2, legs: [0.5, 0.2, -0.6, 1.1], arms: [-0.6, -0.9, 0.8, -1.2] },
    kick: { lean: -0.12, legs: [0.05, 0.05, -1.25, 0.25], arms: [-1.3, -0.3, 1.1, 0.3] },
    keeper: { lean: 0.05, legs: [-0.32, 0.3, 0.32, -0.3], arms: [-2.3, -0.3, 2.3, 0.3] },
    dive: { lean: 1.25, legs: [0.2, 0.3, -0.25, 0.4], arms: [2.6, 0.1, 2.9, 0.1] },
    cheer: { lean: -0.05, legs: [-0.12, 0.02, 0.12, 0.02], arms: [-2.7, 0.2, 2.7, -0.2] },
    head: { lean: -0.05, legs: [-0.1, 0.5, 0.25, 0.7], arms: [-1.4, -0.3, 1.4, 0.3] },
    walk: { lean: 0.06, legs: [-0.25, 0.25, 0.22, 0.05], arms: [0.3, -0.2, -0.25, -0.2] }
  };
  function limb(c, x, y, a1, l1, a2, l2, w, col1, col2, dir) {
    const x1 = x + Math.sin(a1) * l1 * dir, y1 = y + Math.cos(a1) * l1;
    const x2 = x1 + Math.sin(a1 + a2) * l2 * dir, y2 = y1 + Math.cos(a1 + a2) * l2;
    c.lineWidth = w; c.strokeStyle = col1; c.beginPath(); c.moveTo(x, y); c.lineTo(x1, y1); c.stroke();
    c.strokeStyle = col2; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
    return [x2, y2];
  }
  function figure(c, x, fy, h, pose, kit, dir) {
    const P = POSES[pose] || POSES.stand; dir = dir || 1; kit = kit || {};
    const skin = kit.skin || '#c99470', shirt = kit.shirt || '#efe6d2', shorts = kit.shorts || '#1b2a4a', socks = kit.socks || shorts;
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
    const hipY = fy - h * 0.47, lean = P.lean * dir;
    const shX = x + Math.sin(lean) * h * 0.33, shY = hipY - Math.cos(P.lean) * h * 0.33;
    const leg = h * 0.245, lw = h * 0.085;
    const knee = kit.knickers ? shorts : skin;
    if (kit.robe) {
      c.fillStyle = kit.robe; c.beginPath(); c.moveTo(shX - h * 0.1, shY); c.lineTo(shX + h * 0.1, shY); c.lineTo(x + h * 0.17 * dir, fy - h * 0.06); c.lineTo(x - h * 0.17 * dir, fy - h * 0.04); c.closePath(); c.fill();
      limb(c, x - h * 0.05, fy - h * 0.1, P.legs[0] * 0.4, h * 0.06, 0, h * 0.04, lw * 0.8, '#2a201a', '#2a201a', dir);
      limb(c, x + h * 0.05, fy - h * 0.1, P.legs[2] * 0.4, h * 0.06, 0, h * 0.04, lw * 0.8, '#2a201a', '#2a201a', dir);
    } else {
      // Bacaklar (arkadaki önce)
      limb(c, x, hipY, P.legs[0], leg, P.legs[1], leg, lw, kit.knickers ? shorts : skin, socks, dir);
      c.lineWidth = lw * 1.15; c.strokeStyle = shorts; c.beginPath(); c.moveTo(x, hipY); c.lineTo(x + Math.sin(P.legs[0]) * leg * (kit.knickers ? 0.95 : 0.45) * dir, hipY + Math.cos(P.legs[0]) * leg * (kit.knickers ? 0.95 : 0.45)); c.stroke();
      limb(c, x, hipY, P.legs[2], leg, P.legs[3], leg, lw, knee, socks, dir);
      c.strokeStyle = shorts; c.beginPath(); c.moveTo(x, hipY); c.lineTo(x + Math.sin(P.legs[2]) * leg * (kit.knickers ? 0.95 : 0.45) * dir, hipY + Math.cos(P.legs[2]) * leg * (kit.knickers ? 0.95 : 0.45)); c.stroke();
    }
    // Gövde
    c.strokeStyle = kit.robe || shirt; c.lineWidth = h * 0.17; c.beginPath(); c.moveTo(x, hipY - h * 0.02); c.lineTo(shX, shY + h * 0.04); c.stroke();
    if (kit.stripe) { c.strokeStyle = kit.stripe; c.lineWidth = h * 0.05; c.beginPath(); c.moveTo(x, hipY - h * 0.02); c.lineTo(shX, shY + h * 0.04); c.stroke(); }
    // Kollar
    const aw = h * 0.062, ua = h * 0.17, fa = h * 0.16, sleeve = kit.longSleeve || kit.robe ? (kit.robe || shirt) : skin;
    limb(c, shX, shY + h * 0.02, P.arms[0], ua, P.arms[1], fa, aw, kit.robe || shirt, sleeve, dir);
    limb(c, shX, shY + h * 0.02, P.arms[2], ua, P.arms[3], fa, aw, kit.robe || shirt, sleeve, dir);
    // Baş
    const hx = shX + Math.sin(lean) * h * 0.09, hy = shY - h * 0.085;
    c.fillStyle = skin; c.beginPath(); c.arc(hx, hy, h * 0.068, 0, TAU); c.fill();
    c.fillStyle = kit.hair || '#2a1d14'; c.beginPath(); c.arc(hx, hy - h * 0.012, h * 0.066, Math.PI * 1.05, Math.PI * 1.95); c.fill();
    if (kit.cap) { c.fillStyle = kit.cap; c.beginPath(); c.ellipse(hx, hy - h * 0.035, h * 0.075, h * 0.045, 0, Math.PI, TAU); c.fill(); c.fillRect(hx - h * 0.02 * -dir, hy - h * 0.04, h * 0.09 * dir, h * 0.018); }
    if (kit.fez) { c.fillStyle = '#9e2a1e'; c.fillRect(hx - h * 0.045, hy - h * 0.13, h * 0.09, h * 0.08); }
    if (kit.tophat) { c.fillStyle = '#1b1715'; c.fillRect(hx - h * 0.05, hy - h * 0.17, h * 0.1, h * 0.12); c.fillRect(hx - h * 0.08, hy - h * 0.06, h * 0.16, h * 0.02); }
    if (kit.hat) { c.fillStyle = kit.hat; c.beginPath(); c.ellipse(hx, hy - h * 0.06, h * 0.06, h * 0.05, 0, Math.PI, TAU); c.fill(); }
    c.restore();
  }
  function ball(c, x, y, rad, col) {
    c.fillStyle = col || '#7b4a26'; c.beginPath(); c.arc(x, y, rad, 0, TAU); c.fill();
    c.fillStyle = 'rgba(255,240,210,0.45)'; c.beginPath(); c.arc(x - rad * 0.35, y - rad * 0.35, rad * 0.4, 0, TAU); c.fill();
    c.fillStyle = 'rgba(0,0,0,0.25)'; c.beginPath(); c.ellipse(x + rad * 0.3, y + rad * 1.9, rad * 1.2, rad * 0.35, 0, 0, TAU); c.fill();
  }
  function shadow(c, x, y, w) { c.fillStyle = 'rgba(20,20,10,0.22)'; c.beginPath(); c.ellipse(x, y, w, w * 0.22, 0, 0, TAU); c.fill(); }
  function goal(c, x, y, w, h, col, net) {
    c.strokeStyle = col; c.lineWidth = Math.max(2, h * 0.05); c.lineCap = 'round';
    c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - h); c.lineTo(x + w, y - h); c.lineTo(x + w, y); c.stroke();
    if (net) { c.strokeStyle = 'rgba(240,235,220,0.35)'; c.lineWidth = 0.8; for (let i = 1; i < 10; i++) { c.beginPath(); c.moveTo(x + (w * i) / 10, y - h); c.lineTo(x + (w * i) / 10 + h * 0.1, y - h * 0.1); c.stroke(); } }
  }
  function flag(c, x, y, h, cols, crescent) {
    c.fillStyle = '#3a2c20'; c.fillRect(x, y - h, 2, h);
    c.fillStyle = cols[0]; c.beginPath(); c.moveTo(x + 2, y - h); c.quadraticCurveTo(x + h * 0.3, y - h * 1.04, x + h * 0.55, y - h * 0.98); c.lineTo(x + h * 0.55, y - h * 0.66); c.quadraticCurveTo(x + h * 0.3, y - h * 0.7, x + 2, y - h * 0.64); c.fill();
    if (crescent) { c.fillStyle = '#f3ead6'; c.beginPath(); c.arc(x + h * 0.2, y - h * 0.82, h * 0.08, 0, TAU); c.fill(); c.fillStyle = cols[0]; c.beginPath(); c.arc(x + h * 0.225, y - h * 0.82, h * 0.066, 0, TAU); c.fill(); c.fillStyle = '#f3ead6'; c.beginPath(); c.arc(x + h * 0.32, y - h * 0.82, h * 0.03, 0, TAU); c.fill(); }
  }
  function water(c, W, y0, y1, col, r) {
    const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, U.mix(col, '#f2d49a', 0.35)); g.addColorStop(1, col);
    c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0);
    for (let i = 0; i < 60; i++) { c.fillStyle = 'rgba(255,230,180,0.18)'; c.fillRect(r() * W, y0 + r() * (y1 - y0), 6 + r() * 22, 1.2); }
  }
  /* Perspektif: ufuk çizgisine göre figür boyu */
  function persp(gy, H, y, hMin, hMax) { const t = U.clamp((y - gy) / (H - gy), 0, 1); return U.lerp(hMin, hMax, Math.pow(t, 1.05)); }
  function team(c, r, W, H, gy, n, kits, poses, xr, yr, hMin, hMax) {
    const list = [];
    for (let i = 0; i < n; i++) list.push({ x: (xr[0] + r() * (xr[1] - xr[0])) * W, y: (yr[0] + r() * (yr[1] - yr[0])) * H, kit: kits[i % kits.length], pose: poses[(r() * poses.length) | 0], dir: r() < 0.5 ? -1 : 1 });
    list.sort((a, b) => a.y - b.y).forEach((p) => { const hh = persp(gy, H, p.y, hMin, hMax); shadow(c, p.x, p.y, hh * 0.18); figure(c, p.x, p.y, hh, p.pose, p.kit, p.dir); });
  }

  /* ---------------- Sahneler ---------------- */
  const KIT = {
    scot: { shirt: '#1d2b55', shorts: '#efe6d2', socks: '#1d2b55', knickers: true, cap: '#a8321f', longSleeve: true },
    eng: { shirt: '#f1eadb', shorts: '#e8e0cf', socks: '#1d2b55', knickers: true, cap: '#1d2b55', longSleeve: true },
    istW: { shirt: '#efe6d2', shorts: '#1c1c1c', socks: '#111', knickers: true, longSleeve: true },
    istD: { shirt: '#6b2a20', shorts: '#efe6d2', socks: '#6b2a20', knickers: true, longSleeve: true },
    tr: { shirt: '#f1eadb', shorts: '#1b1b1b', socks: '#b3261e', longSleeve: true },
    ro: { shirt: '#d8b23a', shorts: '#1d2b55', socks: '#1d2b55', longSleeve: true },
    uru: { shirt: '#7fa7cf', shorts: '#1b1b1b', socks: '#1b1b1b', longSleeve: true },
    arg: { shirt: '#e9edf0', stripe: '#7fa7cf', shorts: '#1b1b1b', socks: '#1b1b1b', longSleeve: true },
    modA: { shirt: '#c0531d', shorts: '#efe6d2', socks: '#c0531d' },
    modB: { shirt: '#1b2a4a', shorts: '#1b2a4a', socks: '#efe6d2' },
    robeA: { robe: '#7d2e22', hat: '#1a1410' }, robeB: { robe: '#2f4a6b', hat: '#1a1410' }, robeC: { robe: '#a3742e', hat: '#1a1410' },
    medA: { shirt: '#6e5a3a', shorts: '#3e3324', socks: '#3e3324', knickers: true, longSleeve: true, hat: '#4a3a28' },
    medB: { shirt: '#8a4a2a', shorts: '#4a3a2a', socks: '#4a3a2a', knickers: true, longSleeve: true },
    medC: { shirt: '#5a6040', shorts: '#3a3020', socks: '#3a3020', knickers: true, longSleeve: true },
    student: { shirt: '#efe6d2', shorts: '#2a2a2a', socks: '#2a2a2a', knickers: true, longSleeve: true, cap: '#1d2b55' }
  };

  const SCENES = {
    glasgow1872: {
      cap: 'Temsili canlandırma · Glasgow, 1872', title: 'İlk uluslararası maç',
      draw(c, W, H, r) {
        const gy = H * 0.56; skyGrad(c, W, H, SKY.golden, 0.6); glow(c, W * 0.74, gy - H * 0.05, W * 0.35, '#ffe2a8', 0.75);
        clouds(c, W, H, r, 7, 0.32, '#f6e3bf', '#9a7f74'); skyline(c, 'victorian', W, gy, '#8a7a72', r, '#cdbfa8');
        crowd(c, W, gy - 4, gy + 22, r, ['#2a2622', '#3c342c', '#5a4636', '#1f2a40'], true);
        ground(c, W, H, gy + 22, '#8b8f55', '#4d5a2c', false);
        team(c, r, W, H, gy, 9, [KIT.scot, KIT.eng], ['run', 'run2', 'stand', 'walk'], [0.05, 0.95], [0.66, 0.8], 30, 70);
        figure(c, W * 0.44, H * 0.9, 120, 'kick', KIT.scot, 1); shadow(c, W * 0.44, H * 0.9, 22);
        figure(c, W * 0.6, H * 0.93, 126, 'run', KIT.eng, -1); shadow(c, W * 0.6, H * 0.93, 22);
        ball(c, W * 0.52, H * 0.86, 7, '#6d4322');
      }
    },
    cuju: {
      cap: 'Temsili canlandırma · Cuju, Antik Çin', title: 'Cuju',
      draw(c, W, H, r) {
        const gy = H * 0.6; skyGrad(c, W, H, SKY.dawn, 0.62); glow(c, W * 0.3, H * 0.32, W * 0.3, '#fff0c8', 0.6);
        ridge(c, W, H, 0.5, 0.16, '#b7a990', r, 0.004); ridge(c, W, H, 0.56, 0.1, '#9b8f76', r, 0.007);
        skyline(c, 'chinese', W, gy, '#6e5a4a', r);
        ground(c, W, H, gy, '#c2a878', '#8c7148', false);
        // Fengliuyan: iki direk arasında, ortasında delik olan ağ
        const gx = W * 0.5, top = gy - H * 0.36; c.fillStyle = '#5b2c1c'; c.fillRect(gx - 70, top, 5, gy - top + 30); c.fillRect(gx + 65, top, 5, gy - top + 30);
        c.fillStyle = 'rgba(232,220,190,0.55)'; c.fillRect(gx - 65, top + 8, 130, 70); c.fillStyle = '#c8a87a'; c.beginPath(); c.arc(gx, top + 36, 15, 0, TAU); c.fill();
        c.strokeStyle = 'rgba(90,60,40,0.5)'; c.lineWidth = 1; for (let i = 0; i < 13; i++) { c.beginPath(); c.moveTo(gx - 65 + i * 10, top + 8); c.lineTo(gx - 65 + i * 10, top + 78); c.stroke(); }
        flag(c, gx - 68, top + 2, 40, ['#a8321f']); flag(c, gx + 67, top + 2, 40, ['#2f4a6b']);
        team(c, r, W, H, gy, 7, [KIT.robeA, KIT.robeB, KIT.robeC], ['stand', 'walk', 'cheer'], [0.04, 0.96], [0.66, 0.8], 34, 66);
        figure(c, W * 0.4, H * 0.92, 124, 'kick', KIT.robeA, 1); shadow(c, W * 0.4, H * 0.92, 24);
        figure(c, W * 0.66, H * 0.9, 118, 'head', KIT.robeB, -1); shadow(c, W * 0.66, H * 0.9, 22);
        ball(c, W * 0.53, H * 0.62, 8, '#8a3b22');
      }
    },
    mob: {
      cap: 'Temsili canlandırma · Orta Çağ İngiltere’sinde halk futbolu', title: 'Halk futbolu',
      draw(c, W, H, r) {
        const gy = H * 0.58; skyGrad(c, W, H, SKY.storm, 0.6); glow(c, W * 0.8, H * 0.3, W * 0.3, '#f2cf96', 0.55);
        clouds(c, W, H, r, 9, 0.36, '#d9cdb4', '#5e6070'); skyline(c, 'village', W, gy, '#5e5650', r);
        ground(c, W, H, gy, '#8b8256', '#5a4c30', false);
        for (let i = 0; i < 20; i++) { c.fillStyle = 'rgba(200,180,140,0.12)'; c.beginPath(); c.arc(W * 0.5 + (r() - 0.5) * W * 0.4, H * 0.75 + (r() - 0.5) * 50, 20 + r() * 40, 0, TAU); c.fill(); }
        team(c, r, W, H, gy, 34, [KIT.medA, KIT.medB, KIT.medC], ['run', 'run2', 'walk', 'cheer'], [0.25, 0.78], [0.66, 0.92], 40, 104);
        ball(c, W * 0.52, H * 0.66, 9, '#c7b48e');
      }
    },
    cambridge1848: {
      cap: 'Temsili canlandırma · Cambridge, 1848', title: 'Cambridge Kuralları',
      draw(c, W, H, r) {
        const gy = H * 0.56; skyGrad(c, W, H, SKY.day, 0.6); clouds(c, W, H, r, 8, 0.3, '#f4ead2', '#8c949b');
        skyline(c, 'gothic', W, gy, '#7f7468', r); ground(c, W, H, gy, '#8e9a5c', '#56632f', true);
        team(c, r, W, H, gy, 10, [KIT.student, KIT.eng], ['run', 'run2', 'stand', 'walk'], [0.05, 0.95], [0.64, 0.84], 30, 76);
        goal(c, W * 0.06, H * 0.78, 60, 46, '#efe6d2', false);
        figure(c, W * 0.52, H * 0.93, 122, 'run', KIT.student, 1); shadow(c, W * 0.52, H * 0.93, 22); ball(c, W * 0.6, H * 0.9, 7, '#6d4322');
      }
    },
    kadikoy1901: {
      cap: 'Temsili canlandırma · Papazın Çayırı, Kadıköy (1900’ler)', title: 'Kadıköy',
      draw(c, W, H, r) {
        const hz = H * 0.5; skyGrad(c, W, H, SKY.golden, 0.52); glow(c, W * 0.36, hz - 20, W * 0.3, '#ffe3ae', 0.7);
        clouds(c, W, H, r, 6, 0.28, '#f7e4c0', '#a68a7a'); skyline(c, 'istanbul', W, hz, '#7d6c6a', r);
        water(c, W, hz, hz + H * 0.08, '#6f7f8c', r); const gy = hz + H * 0.08;
        ground(c, W, H, gy, '#9a9656', '#55602e', false);
        crowd(c, W * 0.35, gy - 2, gy + 10, r, ['#2a2622', '#45372c'], false);
        team(c, r, W, H, gy, 8, [KIT.istW, KIT.istD], ['run', 'run2', 'stand'], [0.08, 0.92], [0.7, 0.84], 30, 70);
        goal(c, W * 0.86, H * 0.8, 64, 44, '#efe6d2', false);
        figure(c, W * 0.42, H * 0.94, 124, 'run', KIT.istW, 1); shadow(c, W * 0.42, H * 0.94, 22);
        figure(c, W * 0.58, H * 0.92, 118, 'kick', KIT.istD, -1); shadow(c, W * 0.58, H * 0.92, 22); ball(c, W * 0.5, H * 0.88, 7, '#6d4322');
      }
    },
    taksim1923: {
      cap: 'Temsili canlandırma · Taksim Stadı, 26 Ekim 1923', title: 'İlk millî maç',
      draw(c, W, H, r) {
        const gy = H * 0.5; skyGrad(c, W, H, SKY.golden, 0.52); glow(c, W * 0.7, gy - 30, W * 0.3, '#ffe3ae', 0.6);
        clouds(c, W, H, r, 6, 0.26, '#f7e4c0', '#a68a7a'); skyline(c, 'istanbul', W, gy - 30, '#9a8a80', r);
        skyline(c, 'stadium', W, gy + 10, '#5a4a42', r);
        crowd(c, W, gy - 34, gy + 8, r, ['#2a2622', '#3c342c', '#6a2a20', '#1f2a40'], false);
        for (let i = 0; i < 6; i++) flag(c, W * (0.1 + i * 0.16), gy - 30, 40, ['#b3261e'], true);
        ground(c, W, H, gy + 10, '#8f9654', '#4f5c2b', true);
        team(c, r, W, H, gy, 9, [KIT.tr, KIT.ro], ['run', 'run2', 'stand', 'walk'], [0.06, 0.94], [0.64, 0.8], 30, 72);
        figure(c, W * 0.46, H * 0.93, 126, 'kick', KIT.tr, 1); shadow(c, W * 0.46, H * 0.93, 22);
        figure(c, W * 0.62, H * 0.91, 118, 'run', KIT.ro, -1); shadow(c, W * 0.62, H * 0.91, 22); ball(c, W * 0.54, H * 0.88, 7, '#6d4322');
      }
    },
    montevideo1930: {
      cap: 'Temsili canlandırma · Estadio Centenario, Montevideo, 1930', title: 'İlk Dünya Kupası',
      draw(c, W, H, r) {
        const gy = H * 0.56; skyGrad(c, W, H, SKY.day, 0.6); clouds(c, W, H, r, 7, 0.3, '#f6ecd6', '#8f97a0');
        skyline(c, 'centenario', W, gy, '#6e6a6a', r, '#9a9590');
        crowd(c, W, gy - 60, gy - 2, r, ['#2a2622', '#3c342c', '#4c5a74', '#e9e1cf'], true);
        ground(c, W, H, gy, '#8f9a58', '#4f5c2b', true); pitchLines(c, W, H, gy, 0.4);
        team(c, r, W, H, gy, 10, [KIT.uru, KIT.arg], ['run', 'run2', 'stand', 'head'], [0.05, 0.95], [0.64, 0.82], 30, 74);
        figure(c, W * 0.4, H * 0.93, 126, 'kick', KIT.uru, 1); shadow(c, W * 0.4, H * 0.93, 22);
        figure(c, W * 0.6, H * 0.94, 124, 'run', KIT.arg, -1); shadow(c, W * 0.6, H * 0.94, 22); ball(c, W * 0.49, H * 0.88, 7, '#7a4b26');
      }
    },
    stadiumNight: {
      cap: 'Temsili canlandırma · Günümüzün stadyum gecesi', title: 'Modern futbol',
      draw(c, W, H, r) {
        const gy = H * 0.52; skyGrad(c, W, H, SKY.night, 0.55);
        for (let i = 0; i < 90; i++) { c.fillStyle = `rgba(255,240,210,${0.2 + r() * 0.6})`; c.fillRect(r() * W, r() * gy * 0.6, 1.3, 1.3); }
        skyline(c, 'floodlights', W, gy, '#121a2e', r);
        [0.08, 0.92].forEach((f) => glow(c, W * f, gy - 205, W * 0.22, '#fff1cc', 0.9));
        crowd(c, W, gy - 84, gy - 2, r, ['#1b2340', '#2a3256', '#c0531d', '#e9e1cf', '#c39a43'], false);
        ground(c, W, H, gy, '#4f7a3a', '#2e4a22', true); pitchLines(c, W, H, gy, 0.6);
        team(c, r, W, H, gy, 10, [KIT.modA, KIT.modB], ['run', 'run2', 'stand', 'head'], [0.05, 0.95], [0.62, 0.8], 28, 72);
        figure(c, W * 0.47, H * 0.94, 130, 'kick', KIT.modA, 1); shadow(c, W * 0.47, H * 0.94, 24); ball(c, W * 0.55, H * 0.88, 7, '#efe6d2');
        glow(c, W * 0.5, H * 0.75, W * 0.5, '#f4e2b0', 0.12);
      }
    },
    istanbulDusk: {
      cap: 'Temsili canlandırma · İstanbul silueti ve futbolun doğduğu çayırlar', title: 'Türkiye',
      draw(c, W, H, r) {
        const hz = H * 0.54; skyGrad(c, W, H, SKY.dusk, 0.56); glow(c, W * 0.5, hz - 16, W * 0.42, '#ffd79a', 0.7);
        clouds(c, W, H, r, 6, 0.3, '#f2c99a', '#5e5f7a'); skyline(c, 'istanbul', W, hz, '#3b3a52', r);
        water(c, W, hz, hz + H * 0.1, '#465068', r); const gy = hz + H * 0.1;
        ground(c, W, H, gy, '#6f7044', '#3a4024', false);
        team(c, r, W, H, gy, 6, [KIT.istW, KIT.istD], ['run', 'stand', 'walk'], [0.08, 0.92], [0.72, 0.86], 30, 66);
        figure(c, W * 0.5, H * 0.95, 128, 'kick', KIT.istW, 1); shadow(c, W * 0.5, H * 0.95, 24); ball(c, W * 0.58, H * 0.9, 7, '#6d4322');
      }
    },
    hall: {
      cap: 'Temsili canlandırma · Kupalar salonu', title: 'Kupalar',
      draw(c, W, H, r) {
        const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3a3a4a'); g.addColorStop(0.6, '#6a5a4a'); g.addColorStop(1, '#2a2420');
        c.fillStyle = g; c.fillRect(0, 0, W, H);
        for (let i = 0; i < 6; i++) { const x = W * (0.08 + i * 0.168); c.fillStyle = '#8a7a64'; c.fillRect(x - 14, H * 0.08, 28, H * 0.68); c.fillStyle = '#a89676'; c.fillRect(x - 20, H * 0.06, 40, 14); c.fillRect(x - 20, H * 0.74, 40, 12); }
        c.fillStyle = '#4a3a2a'; c.fillRect(0, H * 0.76, W, H * 0.24);
        glow(c, W * 0.5, H * 0.45, W * 0.32, '#ffe3a8', 0.55);
        c.fillStyle = '#5a4a3a'; c.fillRect(W * 0.44, H * 0.6, W * 0.12, H * 0.2);
        c.fillStyle = '#d8b25a'; c.beginPath(); c.moveTo(W * 0.47, H * 0.6); c.quadraticCurveTo(W * 0.46, H * 0.42, W * 0.5, H * 0.34); c.quadraticCurveTo(W * 0.54, H * 0.42, W * 0.53, H * 0.6); c.fill();
        c.beginPath(); c.arc(W * 0.5, H * 0.32, W * 0.03, 0, TAU); c.fill();
        for (let i = 0; i < 3; i++) { const x = W * (0.2 + i * 0.3) + (i === 1 ? 1e4 : 0); figure(c, x, H * 0.97, 150, 'stand', { shirt: '#1a1a22', shorts: '#1a1a22', socks: '#1a1a22', longSleeve: true, skin: '#2a2622', hair: '#1a1a1a' }, 1); }
      }
    },
    library: {
      cap: 'Temsili canlandırma · Araştırma arşivi', title: 'Kaynaklar',
      draw(c, W, H, r) {
        c.fillStyle = '#3a2c22'; c.fillRect(0, 0, W, H);
        for (let row = 0; row < 6; row++) {
          const y = H * 0.04 + row * H * 0.12; c.fillStyle = '#2a1f18'; c.fillRect(0, y + H * 0.1, W, 6);
          for (let x = 0; x < W;) { const w = 6 + r() * 12, h = H * (0.07 + r() * 0.03); c.fillStyle = ['#6b2a20', '#1d2b55', '#7a5a2a', '#3c4a2c', '#8a6a3a', '#c39a43', '#4a2a2a'][(r() * 7) | 0]; c.fillRect(x, y + H * 0.1 - h, w, h); x += w + 1; }
        }
        glow(c, W * 0.7, H * 0.5, W * 0.4, '#ffd9a0', 0.55);
        c.fillStyle = '#5a3a24'; c.fillRect(0, H * 0.78, W, H * 0.22);
        c.fillStyle = '#efe2c4'; c.save(); c.translate(W * 0.36, H * 0.82); c.rotate(-0.06); c.fillRect(0, 0, W * 0.22, H * 0.06); c.restore();
        ball(c, W * 0.7, H * 0.74, 26, '#7a4b26');
        c.fillStyle = '#2a2a3a'; c.fillRect(W * 0.12, H * 0.66, 60, H * 0.12);
      }
    },
    pitchDusk: {
      cap: 'Temsili canlandırma · Akşam antrenmanı', title: 'Simülasyonlar',
      draw(c, W, H, r) {
        const gy = H * 0.5; skyGrad(c, W, H, SKY.dusk, 0.52); glow(c, W * 0.5, gy, W * 0.45, '#ffd79a', 0.75);
        ridge(c, W, H, 0.5, 0.06, '#4a4a5a', r, 0.005);
        ground(c, W, H, gy, '#6f7a44', '#2f3a1e', true); pitchLines(c, W, H, gy, 0.45);
        goal(c, W * 0.44, gy + 22, W * 0.12, 36, '#efe6d2', true);
        figure(c, W * 0.5, gy + 22, 34, 'keeper', KIT.modB, 1);
        figure(c, W * 0.42, H * 0.95, 140, 'kick', KIT.modA, 1); shadow(c, W * 0.42, H * 0.95, 26); ball(c, W * 0.5, H * 0.9, 8, '#efe6d2');
      }
    },
    chalk: {
      cap: 'Temsili canlandırma · Taktik tahtası', title: 'Yarışma',
      draw(c, W, H, r) {
        c.fillStyle = '#25362e'; c.fillRect(0, 0, W, H); glow(c, W * 0.5, H * 0.4, W * 0.6, '#5a7a64', 0.4);
        c.strokeStyle = 'rgba(240,235,220,0.7)'; c.lineWidth = 2; c.strokeRect(W * 0.08, H * 0.12, W * 0.84, H * 0.76);
        c.beginPath(); c.moveTo(W * 0.5, H * 0.12); c.lineTo(W * 0.5, H * 0.88); c.stroke(); c.beginPath(); c.arc(W * 0.5, H * 0.5, H * 0.12, 0, TAU); c.stroke();
        c.strokeRect(W * 0.08, H * 0.32, W * 0.1, H * 0.36); c.strokeRect(W * 0.82, H * 0.32, W * 0.1, H * 0.36);
        c.font = `600 ${H * 0.08}px serif`; c.fillStyle = 'rgba(240,235,220,0.85)';
        [[0.25, 0.3, 'X'], [0.3, 0.5, 'X'], [0.25, 0.7, 'X'], [0.38, 0.4, 'O'], [0.38, 0.62, 'O'], [0.62, 0.5, 'O']].forEach(([x, y, t]) => c.fillText(t, W * x, H * y));
        c.strokeStyle = 'rgba(224,194,122,0.85)'; c.beginPath(); c.moveTo(W * 0.4, H * 0.42); c.quadraticCurveTo(W * 0.55, H * 0.2, W * 0.7, H * 0.45); c.stroke();
      }
    },
    map: {
      cap: 'Temsili canlandırma · Eski dünya haritası', title: 'Atlas',
      draw(c, W, H, r) {
        skyGrad(c, W, H, ['#d9d0b4', '#cfc6a8', '#c4bc9e', '#b9b293'], 1);
        const geo = F.GEO && F.GEO.world;
        if (geo) {
          c.fillStyle = '#b8955c'; c.strokeStyle = '#5e4424'; c.lineWidth = 1.2;
          geo.forEach((ct) => ct.r.forEach((ring) => { c.beginPath(); for (let i = 0; i < ring.length; i += 2) { const x = ((ring[i] + 180) / 360) * W, y = ((90 - ring[i + 1]) / 180) * H * 1.08 - H * 0.06; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.closePath(); c.fill(); c.stroke(); }));
        }
        c.strokeStyle = 'rgba(122,95,54,0.35)'; c.lineWidth = 0.6;
        for (let i = 1; i < 12; i++) { c.beginPath(); c.moveTo((W * i) / 12, 0); c.lineTo((W * i) / 12, H); c.stroke(); }
        for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(0, (H * i) / 6); c.lineTo(W, (H * i) / 6); c.stroke(); }
        const cx = W * 0.12, cy = H * 0.78, R = H * 0.12; c.fillStyle = '#8a3b22'; c.beginPath(); c.moveTo(cx, cy - R); c.lineTo(cx + R * 0.2, cy); c.lineTo(cx, cy + R); c.lineTo(cx - R * 0.2, cy); c.fill();
        c.fillStyle = '#1d2b55'; c.beginPath(); c.moveTo(cx - R, cy); c.lineTo(cx, cy - R * 0.2); c.lineTo(cx + R, cy); c.lineTo(cx, cy + R * 0.2); c.fill();
      }
    },
    meadow: {
      cap: 'Temsili canlandırma · Mavi saatte bir çayır sahası', title: 'Çayır',
      draw(c, W, H, r) {
        const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#22335a'); g.addColorStop(0.35, '#5a6490'); g.addColorStop(0.55, '#b48a9a'); g.addColorStop(0.66, '#e6b483'); g.addColorStop(1, '#e6b483');
        c.fillStyle = g; c.fillRect(0, 0, W, H);
        for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(255,244,220,${0.3 + r() * 0.6})`; c.fillRect(r() * W, r() * H * 0.35, 1.4, 1.4); }
        glow(c, W * 0.62, H * 0.64, W * 0.4, '#ffd9a0', 0.55);
        ridge(c, W, H, 0.66, 0.05, '#7d7d9c', r, 0.004); ridge(c, W, H, 0.7, 0.06, '#5f6a86', r, 0.005);
        for (let i = 0; i < 6; i++) { c.fillStyle = 'rgba(226,214,226,0.22)'; c.fillRect(0, H * (0.66 + i * 0.015), W, H * 0.02); }
        ridge(c, W, H, 0.76, 0.07, '#4a5a48', r, 0.004);
        c.fillStyle = '#3a4a32'; c.beginPath(); c.moveTo(0, H * 0.62); c.quadraticCurveTo(W * 0.32, H * 0.7, W * 0.55, H * 0.86); c.lineTo(W * 0.62, H); c.lineTo(0, H); c.fill();
        goal(c, W * 0.7, H * 0.8, 70, 30, '#efe6d2', true);
        ball(c, W * 0.3, H * 0.82, 6, '#7a4b26');
      }
    },
    legend: {
      cap: 'Temsili canlandırma · Efsanelerin sahnesi', title: 'Efsaneler',
      draw(c, W, H, r) {
        const gy = H * 0.56; skyGrad(c, W, H, SKY.night, 0.6);
        skyline(c, 'floodlights', W, gy, '#121a2e', r); [0.08, 0.92].forEach((f) => glow(c, W * f, gy - 205, W * 0.2, '#fff1cc', 0.8));
        crowd(c, W, gy - 84, gy - 2, r, ['#1b2340', '#2a3256', '#c0531d', '#c39a43'], false);
        ground(c, W, H, gy, '#3e6230', '#203519', true);
        const sp = c.createRadialGradient(W * 0.5, H * 0.2, 10, W * 0.5, H * 0.8, H * 0.7); sp.addColorStop(0, 'rgba(255,240,200,0.0)'); sp.addColorStop(0.5, 'rgba(255,236,190,0.28)'); sp.addColorStop(1, 'rgba(255,236,190,0)');
        c.fillStyle = sp; c.beginPath(); c.moveTo(W * 0.46, 0); c.lineTo(W * 0.54, 0); c.lineTo(W * 0.68, H); c.lineTo(W * 0.32, H); c.fill();
        figure(c, W * 0.5, H * 0.95, 190, 'cheer', KIT.modA, 1); shadow(c, W * 0.5, H * 0.95, 40);
      }
    }
  };

  /* ---------------- Fırça (yağlıboya) geçişi ---------------- */
  let weave = null;
  function weavePattern(c) {
    if (!weave) {
      weave = document.createElement('canvas'); weave.width = weave.height = 96; const w = weave.getContext('2d');
      const id = w.createImageData(96, 96); const r = U.rng(7);
      for (let y = 0; y < 96; y++) for (let x = 0; x < 96; x++) {
        const v = 128 + (r() - 0.5) * 60 + ((x % 3 === 0) ? 14 : 0) + ((y % 3 === 0) ? -10 : 0);
        const i = (y * 96 + x) * 4; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255;
      }
      w.putImageData(id, 0, 0);
    }
    return c.createPattern(weave, 'repeat');
  }

  function paintInto(out, name, opts) {
    opts = opts || {};
    const sc = SCENES[name] || SCENES.glasgow1872;
    const W = out.width, H = out.height;
    // 1) Kompozisyon (sabit referans çözünürlükte çizilir, sonra ölçeklenir)
    const bw = 640, bh = Math.round(640 * (H / W));
    const base = document.createElement('canvas'); base.width = bw; base.height = bh;
    const b = base.getContext('2d');
    const r = U.rng(U.hash(name));
    sc.draw(b, bw, bh, r);
    const data = b.getImageData(0, 0, bw, bh).data;
    const c = out.getContext('2d');
    c.setTransform(1, 0, 0, 1, 0, 0);
    // 2) Alt boya (yumuşak)
    c.filter = 'blur(' + Math.max(1, W / 420) + 'px)'; c.drawImage(base, 0, 0, W, H); c.filter = 'none';
    // 3) Fırça darbeleri
    const sx = bw / W, sy = bh / H, L = W / 1280;
    const quality = opts.quality || 1;
    const passes = [
      { n: (W * H) / 260, len: 20, wid: 6.5, a: 0.85 },
      { n: (W * H) / 120, len: 11, wid: 3.6, a: 0.85 },
      { n: (W * H) / 85, len: 5.5, wid: 2, a: 0.9, edge: 0.06 }
    ];
    const lum = (x, y) => { x = U.clamp(x | 0, 0, bw - 1); y = U.clamp(y | 0, 0, bh - 1); const i = (y * bw + x) * 4; return data[i] * 0.3 + data[i + 1] * 0.59 + data[i + 2] * 0.11; };
    for (const p of passes) {
      const n = Math.round(p.n * quality);
      for (let k = 0; k < n; k++) {
        const x = r() * W, y = r() * H; const bx = x * sx, by = y * sy;
        const gx = lum(bx + 2, by) - lum(bx - 2, by), gy = lum(bx, by + 2) - lum(bx, by - 2);
        const mag = Math.abs(gx) + Math.abs(gy);
        if (p.edge && mag < 40 && r() > p.edge) continue;
        let ang = mag > 18 ? Math.atan2(gy, gx) + Math.PI / 2 : U.noise(x * 0.0035, y * 0.0035) * 2.2 + (y < H * 0.5 ? 0 : 0.2);
        const i = ((U.clamp(by | 0, 0, bh - 1)) * bw + U.clamp(bx | 0, 0, bw - 1)) * 4;
        const j = (r() - 0.5) * 22;
        c.fillStyle = `rgba(${U.clamp(data[i] + j, 0, 255) | 0},${U.clamp(data[i + 1] + j, 0, 255) | 0},${U.clamp(data[i + 2] + j * 0.8, 0, 255) | 0},${p.a})`;
        const len = p.len * L * (0.6 + r() * 0.8) * (mag > 40 ? 0.6 : 1), wid = p.wid * L * (0.7 + r() * 0.6);
        const cs = Math.cos(ang), sn = Math.sin(ang);
        c.setTransform(cs, sn, -sn, cs, x, y);
        c.beginPath(); c.ellipse(0, 0, len, wid, 0, 0, TAU); c.fill();
      }
    }
    c.setTransform(1, 0, 0, 1, 0, 0);
    // 4) Tuval dokusu, sıcak sır ve vinyet
    c.globalCompositeOperation = 'overlay'; c.globalAlpha = 0.16; c.fillStyle = weavePattern(c); c.fillRect(0, 0, W, H);
    c.globalCompositeOperation = 'soft-light'; c.globalAlpha = 0.25; c.fillStyle = '#f0c88c'; c.fillRect(0, 0, W, H);
    c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
    const vg = c.createRadialGradient(W / 2, H * 0.48, Math.min(W, H) * 0.35, W / 2, H / 2, Math.max(W, H) * 0.75);
    vg.addColorStop(0, 'rgba(14,24,48,0)'); vg.addColorStop(1, `rgba(14,24,48,${opts.vignette == null ? 0.45 : opts.vignette})`);
    c.fillStyle = vg; c.fillRect(0, 0, W, H);
    return out;
  }

  const cache = new Map();
  function paint(name, W, H, opts) {
    const key = name + '|' + W + '|' + H;
    if (cache.has(key)) return cache.get(key);
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    paintInto(cv, name, opts); cache.set(key, cv); return cv;
  }
  /* Var olan bir tuvale kopyala (önbellekten) */
  function into(canvas, name, W, H, opts) {
    const src = paint(name, W, H, opts);
    canvas.width = W; canvas.height = H; canvas.getContext('2d').drawImage(src, 0, 0);
    return canvas;
  }

  F.Painter = { paint, into, scenes: SCENES, figure, ball, POSES, KIT, caption: (n) => (SCENES[n] || {}).cap || 'Temsili canlandırma' };
})(window.FTT);
