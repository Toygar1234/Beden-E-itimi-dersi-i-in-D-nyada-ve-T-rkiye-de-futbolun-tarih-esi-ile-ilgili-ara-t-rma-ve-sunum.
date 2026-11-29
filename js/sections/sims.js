/* ==========================================================================
   SİMÜLASYONLAR: Penaltı Atışı · Ofsayt Laboratuvarı · Diziliş Evrimi · Top Laboratuvarı
   Hepsi 2B tuval (canvas) ile çalışır; dokunmatik ve fare uyumludur.
   ========================================================================== */
(function (F) {
  'use strict';
  const U = F.U, h = U.h;
  const TAU = Math.PI * 2;

  function fitCanvas(cv, ratio) {
    const w = cv.parentNode.clientWidth || 800; const hh = Math.round(w / ratio);
    const d = U.dpr(2); cv.width = Math.round(w * d); cv.height = Math.round(hh * d); cv.style.height = hh + 'px';
    const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); return { c, W: w, H: hh };
  }
  const pt = (cv, e) => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };

  /* ======================= 1) PENALTI ======================= */
  function penalty(root) {
    const BALLS = {
      eski: { label: '1890’lar deri top', speed: 0.72, jitter: 0.08, col: '#7a4b26', note: 'Ağır deri top yavaş gider; kaleci için kurtarmak daha kolaydır.' },
      telstar: { label: '1970 siyah-beyaz top', speed: 0.88, jitter: 0.05, col: '#f1ede4', note: 'Daha hafif ve düzgün top; vuruşlar hızlanır.' },
      modern: { label: '2026 sentetik top', speed: 1, jitter: 0.035, col: '#f4f2ee', note: 'Su almayan, dengeli top; en hızlı ve isabetli vuruşlar.' }
    };
    const st = { ball: 'modern', phase: 'aim', aim: null, power: 0, pdir: 1, t: 0, shots: [], keeper: { x: 0, dive: 0 }, msg: 'Kaleye dokunarak nişan alın.' };
    const cv = h('canvas.sim__canvas', { 'aria-label': 'Penaltı oyunu alanı' });
    const ballSeg = h('div.seg', { role: 'group', 'aria-label': 'Top' });
    Object.entries(BALLS).forEach(([k, b]) => { const x = h('button', { type: 'button', 'aria-pressed': String(k === st.ball) }, b.label); x.addEventListener('click', () => { st.ball = k; U.$$('button', ballSeg).forEach((y) => y.setAttribute('aria-pressed', String(y === x))); note.textContent = b.note; }); ballSeg.append(x); });
    const note = h('p.sim__note', { text: BALLS[st.ball].note });
    const score = h('div.pen__score');
    const reset = h('button.btn.btn--ghost.btn--sm', { type: 'button', onclick: () => { st.shots = []; st.phase = 'aim'; st.msg = 'Kaleye dokunarak nişan alın.'; drawScore(); } }, '↺ Yeni seri');
    root.append(h('div.sim__stage', null, cv), h('div.sim__panel', null,
      h('h3.h3', { text: 'Penaltı Atışı' }), h('p', { text: 'Önce kaleye dokunarak nişan alın; ardından güç çubuğu doğru noktadayken yeniden dokunun. Beş vuruşluk seride kaç gol atabilirsiniz?' }),
      h('p.sim__label', { text: 'Dönemin topu' }), ballSeg, note, score, reset,
      h('div.insp__fact', null, h('strong', { text: 'Tarih notu: ' }), 'Penaltı vuruşu, İrlandalı kaleci William McCrum’un önerisiyle 1891’de futbol kurallarına girdi.')));
    function drawScore() { score.innerHTML = ''; for (let i = 0; i < 5; i++) { const s = st.shots[i]; score.append(h('span.pen__dot' + (s == null ? '' : s ? '.is-goal' : '.is-miss'), { title: s == null ? 'Vuruş ' + (i + 1) : s ? 'Gol' : 'Kaçtı' })); } score.append(h('span.pen__total', { text: st.shots.filter(Boolean).length + ' / ' + st.shots.length })); }
    drawScore();
    let g = fitCanvas(cv, 16 / 9), raf = 0;
    const goalRect = () => { const gw = g.W * 0.56, gh = gw * 0.33; return { x: (g.W - gw) / 2, y: g.H * 0.2, w: gw, h: gh }; };
    cv.addEventListener('pointerdown', (e) => {
      const [x, y] = pt(cv, e); const G = goalRect();
      if (st.shots.length >= 5) { st.shots = []; drawScore(); }
      if (st.phase === 'aim' || st.phase === 'done') {
        if (x > G.x - 30 && x < G.x + G.w + 30 && y > G.y - 30 && y < G.y + G.h + 10) { st.aim = [x, y]; st.phase = 'power'; st.power = 0; st.msg = 'Güç çubuğu dolarken yeniden dokunun!'; }
      } else if (st.phase === 'power') {
        const B = BALLS[st.ball]; const over = Math.max(0, st.power - 0.85) * 2.4; const j = B.jitter + over * 0.3;
        st.target = [st.aim[0] + (Math.random() - 0.5) * G.w * j * 2, st.aim[1] + (Math.random() - 0.5) * G.h * j * 2 - over * G.h * 0.8];
        st.speed = (0.55 + st.power * 0.45) * B.speed; st.phase = 'fly'; st.t = 0;
        const r = Math.random(); st.keeper.dive = r < 0.4 ? -1 : r < 0.8 ? 1 : 0; st.keeper.prog = 0;
        st.msg = '';
      }
    });
    function frame() {
      raf = requestAnimationFrame(frame);
      const c = g.c, W = g.W, H = g.H, G = goalRect();
      // Arka plan: gece stadı
      let gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#0f1a33'); gr.addColorStop(0.45, '#1d2c50'); gr.addColorStop(0.46, '#3e6a35'); gr.addColorStop(1, '#2a4a24'); c.fillStyle = gr; c.fillRect(0, 0, W, H);
      for (let i = 0; i < 160; i++) { c.fillStyle = ['#c0531d', '#efe6d2', '#c39a43', '#2a3a66'][i % 4]; c.globalAlpha = 0.5; c.beginPath(); c.arc((i * 97) % W, H * 0.08 + ((i * 53) % 50), 2.2, 0, TAU); c.fill(); }
      c.globalAlpha = 1;
      for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? 'rgba(255,255,230,0.05)' : 'rgba(0,0,0,0)'; c.fillRect(0, H * 0.46 + i * (H * 0.09), W, H * 0.09); }
      // Kale ve file
      c.strokeStyle = 'rgba(240,236,224,0.35)'; c.lineWidth = 1;
      for (let i = 0; i <= 20; i++) { const x = G.x + (G.w * i) / 20; c.beginPath(); c.moveTo(x, G.y); c.lineTo(x + (x - W / 2) * 0.06, G.y + G.h + 8); c.stroke(); }
      for (let j = 0; j <= 7; j++) { const y = G.y + (G.h * j) / 7; c.beginPath(); c.moveTo(G.x, y); c.lineTo(G.x + G.w, y); c.stroke(); }
      c.strokeStyle = '#f4efe3'; c.lineWidth = Math.max(4, W * 0.007); c.beginPath(); c.moveTo(G.x, G.y + G.h + 8); c.lineTo(G.x, G.y); c.lineTo(G.x + G.w, G.y); c.lineTo(G.x + G.w, G.y + G.h + 8); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, G.y + G.h + 8); c.lineTo(W, G.y + G.h + 8); c.stroke();
      // Kaleci
      const kp = st.phase === 'fly' || st.phase === 'done' ? U.clamp(st.keeper.prog, 0, 1) : 0;
      const kx = W / 2 + st.keeper.dive * kp * G.w * 0.33, ky = G.y + G.h + 6 - (st.keeper.dive ? Math.sin(kp * Math.PI) * G.h * 0.25 : kp * G.h * 0.3);
      c.save(); c.translate(kx, ky); if (st.keeper.dive) c.rotate(st.keeper.dive * kp * 1.15);
      F.Painter.figure(c, 0, 0, G.h * 0.95, kp > 0.05 ? (st.keeper.dive ? 'dive' : 'cheer') : 'keeper', { shirt: '#e0c27a', shorts: '#111', socks: '#e0c27a', longSleeve: true }, st.keeper.dive >= 0 ? 1 : -1);
      c.restore();
      // Top
      const spot = [W / 2, H * 0.86];
      if (st.phase === 'fly') {
        st.t += (1 / 60) / (0.75 / st.speed); st.keeper.prog += (1 / 60) / 0.55 * (st.t > 0.12 ? 1 : 0);
        if (st.t >= 1) {
          st.t = 1; st.phase = 'done';
          const [tx, ty] = st.target; const inGoal = tx > G.x + 4 && tx < G.x + G.w - 4 && ty > G.y + 4 && ty < G.y + G.h + 6;
          const reachX = W / 2 + st.keeper.dive * G.w * 0.33; const saved = inGoal && Math.abs(tx - reachX) < G.w * (0.17 + (1 - BALLS[st.ball].speed) * 0.25) && ty > G.y + G.h * 0.15;
          const goal = inGoal && !saved; st.shots.push(goal); drawScore();
          st.msg = goal ? 'GOL!' : saved ? 'Kaleci kurtardı!' : 'Top dışarı gitti!';
          if (st.shots.length >= 5) st.msg += '  Seri bitti: ' + st.shots.filter(Boolean).length + ' gol. Yeni seri için dokunun.';
          else setTimeout(() => { if (st.phase === 'done') { st.phase = 'aim'; } }, 1200);
        }
      }
      let bx = spot[0], by = spot[1], br = W * 0.018;
      if (st.phase === 'fly' || st.phase === 'done') { const e = U.ease.out(st.t); bx = U.lerp(spot[0], st.target[0], e); by = U.lerp(spot[1], st.target[1], e) - Math.sin(Math.PI * e) * H * 0.05; br = U.lerp(W * 0.018, W * 0.0075, e); }
      c.fillStyle = 'rgba(0,0,0,0.3)'; c.beginPath(); c.ellipse(bx, (st.phase === 'fly' ? U.lerp(spot[1], G.y + G.h + 8, st.t) : by) + br, br, br * 0.35, 0, 0, TAU); c.fill();
      c.fillStyle = BALLS[st.ball].col; c.beginPath(); c.arc(bx, by, br, 0, TAU); c.fill();
      c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 1; c.stroke();
      if (st.ball === 'telstar') { c.fillStyle = '#1a1a1c'; for (let i = 0; i < 5; i++) { const a = i * TAU / 5 + st.t * 6; c.beginPath(); c.arc(bx + Math.cos(a) * br * 0.55, by + Math.sin(a) * br * 0.55, br * 0.22, 0, TAU); c.fill(); } }
      if (st.ball === 'eski') { c.strokeStyle = 'rgba(40,20,8,0.7)'; c.beginPath(); c.moveTo(bx - br, by); c.quadraticCurveTo(bx, by - br * 0.5, bx + br, by); c.stroke(); }
      // Nişan ve güç
      if (st.aim && (st.phase === 'power' || st.phase === 'fly')) { c.strokeStyle = '#e0c27a'; c.lineWidth = 2; c.beginPath(); c.arc(st.aim[0], st.aim[1], 12, 0, TAU); c.moveTo(st.aim[0] - 18, st.aim[1]); c.lineTo(st.aim[0] + 18, st.aim[1]); c.moveTo(st.aim[0], st.aim[1] - 18); c.lineTo(st.aim[0], st.aim[1] + 18); c.stroke(); }
      if (st.phase === 'power') {
        st.power += 0.018 * st.pdir; if (st.power > 1) { st.power = 1; st.pdir = -1; } if (st.power < 0) { st.power = 0; st.pdir = 1; }
        const bw = W * 0.3, bxx = (W - bw) / 2, byy = H * 0.94; c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(bxx, byy, bw, 12);
        const pg = c.createLinearGradient(bxx, 0, bxx + bw, 0); pg.addColorStop(0, '#5c8a3b'); pg.addColorStop(0.75, '#e0c27a'); pg.addColorStop(0.86, '#c0531d'); pg.addColorStop(1, '#a8231a');
        c.fillStyle = pg; c.fillRect(bxx, byy, bw * st.power, 12); c.strokeStyle = '#f3ead6'; c.strokeRect(bxx + bw * 0.85, byy - 3, 1, 18);
      }
      if (st.msg) { c.font = `600 ${Math.max(16, W * 0.028)}px "Cormorant Garamond", serif`; c.textAlign = 'center'; c.fillStyle = '#f6eedc'; c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 8; c.fillText(st.msg, W / 2, H * 0.14); c.shadowBlur = 0; }
    }
    return { start() { g = fitCanvas(cv, 16 / 9); cancelAnimationFrame(raf); frame(); }, stop() { cancelAnimationFrame(raf); }, resize() { g = fitCanvas(cv, 16 / 9); } };
  }

  /* ======================= 2) OFSAYT LABORATUVARI ======================= */
  function offside(root) {
    const ERAS = {
      e1866: { label: '1866', need: 3, level: false, ownHalf: false, txt: 'Oyuncu ile kale çizgisi arasında en az ÜÇ rakip olmalıydı.' },
      e1925: { label: '1925', need: 2, level: false, ownHalf: true, txt: 'Gereken rakip sayısı İKİ’ye indi. Aynı hizada olmak hâlâ ofsayttı. (1907’den beri kendi yarı sahasında ofsayt yoktur.)' },
      e1990: { label: '1990', need: 2, level: true, ownHalf: true, txt: 'Sondan ikinci rakiple AYNI HİZADA olan oyuncu artık ofsayt değil.' },
      bugun: { label: 'Bugün', need: 2, level: true, ownHalf: true, txt: 'Aynı kural geçerli; kararlar VAR ve yarı otomatik ofsayt teknolojisiyle desteklenir.' }
    };
    let era = 'bugun';
    const P = [
      { id: 'A', x: 0.66, y: 0.45, team: 'att', label: 'Hücumcu' },
      { id: 'B', x: 0.42, y: 0.65, team: 'att', label: 'Pasör', ball: true },
      { id: 'D1', x: 0.7, y: 0.32, team: 'def' }, { id: 'D2', x: 0.62, y: 0.62, team: 'def' }, { id: 'D3', x: 0.55, y: 0.2, team: 'def' },
      { id: 'GK', x: 0.95, y: 0.5, team: 'def', label: 'Kaleci' }
    ];
    const cv = h('canvas.sim__canvas', { 'aria-label': 'Ofsayt sahası' });
    const verdict = h('div.off__verdict');
    const eraSeg = h('div.seg', { role: 'group', 'aria-label': 'Kural dönemi' });
    Object.entries(ERAS).forEach(([k, e]) => { const b = h('button', { type: 'button', 'aria-pressed': String(k === era) }, e.label); b.addEventListener('click', () => { era = k; U.$$('button', eraSeg).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); draw(); }); eraSeg.append(b); });
    const passBtn = h('button.btn.btn--accent.btn--sm', { type: 'button' }, '⚽ Pası ver');
    root.append(h('div.sim__stage', null, cv), h('div.sim__panel', null,
      h('h3.h3', { text: 'Ofsayt Laboratuvarı' }), h('p', { text: 'Oyuncuları sürükleyin. Turuncu hücumcu, pasın verildiği anda ofsaytta mı? Kural dönemini değiştirerek ofsayt kuralının nasıl geliştiğini görün.' }),
      h('p.sim__label', { text: 'Kural dönemi' }), eraSeg, verdict, passBtn,
      h('p.sim__note', { text: 'Sağdaki kale rakibin kalesidir. Orta çizginin solu hücum eden takımın kendi yarı sahasıdır.' })));
    let g = fitCanvas(cv, 1.6), drag = null, anim = 0;
    const toPx = (p) => [p.x * g.W, p.y * g.H];
    function evaluate() {
      const E = ERAS[era]; const A = P[0], B = P[1];
      const defs = P.filter((p) => p.team === 'def').map((p) => p.x).sort((a, b) => b - a);
      const lineX = defs[E.need - 1];
      const ahead = (x) => (E.level ? x >= A.x - 0.002 : x > A.x + 0.002);
      const between = defs.filter(ahead).length;
      const ownHalf = A.x < 0.5; const behindBall = A.x <= B.x;
      let off = false, why;
      if (E.ownHalf && ownHalf) why = 'Hücumcu kendi yarı sahasında: ofsayt olamaz.';
      else if (behindBall) why = 'Hücumcu topun gerisinde (ya da hizasında): ofsayt değil.';
      else if (between >= E.need) why = `Hücumcu ile kale çizgisi arasında ${between} rakip var; ${E.label} kuralına göre ${E.need} yeterli.`;
      else { off = true; why = `Hücumcu ile kale çizgisi arasında yalnızca ${between} rakip var; ${E.label} kuralına göre en az ${E.need} gerekir.`; }
      return { off, why, lineX };
    }
    function draw(passT) {
      const c = g.c, W = g.W, H = g.H;
      c.fillStyle = '#3f6b34'; c.fillRect(0, 0, W, H);
      for (let i = 0; i < 10; i++) { c.fillStyle = i % 2 ? 'rgba(255,255,220,0.05)' : 'rgba(0,0,0,0.03)'; c.fillRect((W * i) / 10, 0, W / 10, H); }
      c.strokeStyle = 'rgba(245,240,225,0.8)'; c.lineWidth = 2;
      c.strokeRect(W * 0.02, H * 0.04, W * 0.96, H * 0.92); c.beginPath(); c.moveTo(W / 2, H * 0.04); c.lineTo(W / 2, H * 0.96); c.stroke();
      c.beginPath(); c.arc(W / 2, H / 2, H * 0.16, 0, TAU); c.stroke();
      c.strokeRect(W * 0.98 - W * 0.16, H * 0.2, W * 0.16, H * 0.6); c.strokeRect(W * 0.98 - W * 0.055, H * 0.37, W * 0.055, H * 0.26);
      c.fillStyle = 'rgba(255,255,255,0.8)'; c.fillRect(W * 0.98, H * 0.44, 6, H * 0.12);
      const ev = evaluate();
      // Ofsayt çizgisi
      if (ev.lineX != null) { c.setLineDash([8, 6]); c.strokeStyle = '#e0c27a'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(ev.lineX * W, H * 0.04); c.lineTo(ev.lineX * W, H * 0.96); c.stroke(); c.setLineDash([]);
        c.font = '600 12px Inter, sans-serif'; c.fillStyle = '#f3e3b0'; c.textAlign = 'center'; c.fillText('ofsayt çizgisi', ev.lineX * W, H * 0.03 + 10); }
      if (!ERAS[era].ownHalf) { /* 1866: kendi yarı saha istisnası yok */ } else { c.fillStyle = 'rgba(15,27,51,0.12)'; c.fillRect(W * 0.02, H * 0.04, W * 0.48, H * 0.92); }
      // Pas çizgisi
      const [ax, ay] = toPx(P[0]), [bx, by] = toPx(P[1]);
      c.setLineDash([4, 6]); c.strokeStyle = 'rgba(255,255,255,0.5)'; c.beginPath(); c.moveTo(bx, by); c.lineTo(ax, ay); c.stroke(); c.setLineDash([]);
      P.forEach((p) => {
        const [x, y] = toPx(p); const r = Math.max(13, W * 0.018);
        c.fillStyle = 'rgba(0,0,0,0.25)'; c.beginPath(); c.ellipse(x + 2, y + r * 0.8, r, r * 0.4, 0, 0, TAU); c.fill();
        c.fillStyle = p.team === 'att' ? (p.id === 'A' ? (ev.off ? '#c8261e' : '#c0531d') : '#d9743a') : p.id === 'GK' ? '#e0c27a' : '#1b2a4a';
        c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.strokeStyle = '#f3ead6'; c.lineWidth = 2; c.stroke();
        c.fillStyle = p.id === 'GK' ? '#15213b' : '#fff'; c.font = `700 ${r * 0.8}px Inter, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(p.id, x, y + 1);
        if (p.label) { c.font = '600 12px Inter, sans-serif'; c.fillStyle = '#f6eedc'; c.fillText(p.label, x, y - r - 10); }
      });
      // Top
      let tx = bx + 16, ty = by + 10; if (passT != null) { tx = U.lerp(bx, ax, passT); ty = U.lerp(by, ay, passT); }
      c.fillStyle = '#f4f2ee'; c.beginPath(); c.arc(tx, ty, 7, 0, TAU); c.fill(); c.strokeStyle = '#111'; c.lineWidth = 1; c.stroke();
      if (passT === 1 && ev.off) { c.fillStyle = '#f2c500'; c.fillRect(W * 0.9, H * 0.02, 26, 18); c.fillStyle = '#3a2c20'; c.fillRect(W * 0.9 - 2, H * 0.02, 3, 44); }
      verdict.className = 'off__verdict ' + (ev.off ? 'is-off' : 'is-on');
      verdict.innerHTML = `<strong>${ev.off ? 'OFSAYT' : 'OFSAYT DEĞİL'}</strong><span>${U.esc(ev.why)}</span><em>${U.esc(ERAS[era].txt)}</em>`;
    }
    cv.addEventListener('pointerdown', (e) => { const [x, y] = pt(cv, e); drag = P.find((p) => Math.hypot(p.x * g.W - x, p.y * g.H - y) < 28) || null; if (drag) cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', (e) => { const [x, y] = pt(cv, e); if (!drag) { cv.style.cursor = P.some((p) => Math.hypot(p.x * g.W - x, p.y * g.H - y) < 28) ? 'grab' : 'default'; return; } drag.x = U.clamp(x / g.W, 0.03, 0.97); drag.y = U.clamp(y / g.H, 0.06, 0.94); draw(); });
    cv.addEventListener('pointerup', () => { drag = null; });
    passBtn.addEventListener('click', () => { cancelAnimationFrame(anim); const t0 = performance.now(); const step = (t) => { const k = Math.min(1, (t - t0) / 700); draw(U.ease.out(k)); if (k < 1) anim = requestAnimationFrame(step); }; anim = requestAnimationFrame(step); });
    return { start() { g = fitCanvas(cv, 1.6); draw(); }, stop() { cancelAnimationFrame(anim); }, resize() { g = fitCanvas(cv, 1.6); draw(); } };
  }

  /* ======================= 3) DİZİLİŞ EVRİMİ ======================= */
  function formations(root) {
    const BACK4 = [[0.15, 0.8], [0.38, 0.83], [0.62, 0.83], [0.85, 0.8]];
    const FS = [
      { n: '2-3-5 “Piramit”', y: '1880’ler', x: 'Beş forvetle oynanan bu dizilişte savunmada yalnızca iki oyuncu vardı. Ofsayt kuralı ileri pası zorlaştırdığı için oyun daha çok top sürmeye dayanıyordu.', p: [[0.35, 0.8], [0.65, 0.8], [0.2, 0.62], [0.5, 0.64], [0.8, 0.62], [0.08, 0.38], [0.29, 0.36], [0.5, 0.34], [0.71, 0.36], [0.92, 0.38]] },
      { n: 'WM (3-2-2-3)', y: '1925 sonrası', x: '1925’teki ofsayt değişikliği gol sayısını artırınca Arsenal teknik direktörü Herbert Chapman savunmaya üçüncü bir oyuncu ekledi. Yukarıdan bakınca oyuncular W ve M harflerini çizer.', p: [[0.25, 0.82], [0.5, 0.84], [0.75, 0.82], [0.35, 0.66], [0.65, 0.66], [0.35, 0.5], [0.65, 0.5], [0.12, 0.34], [0.5, 0.3], [0.88, 0.34]] },
      { n: '4-2-4', y: '1958 · Brezilya', x: 'Brezilya, dört kişilik savunma hattıyla 1958 Dünya Kupası’nı kazandı. Hem savunma hem hücum dengesi kuruldu.', p: BACK4.concat([[0.38, 0.6], [0.62, 0.6], [0.1, 0.36], [0.38, 0.32], [0.62, 0.32], [0.9, 0.36]]) },
      { n: '4-4-2', y: '1966 · İngiltere', x: 'İngiltere, kanat forvetleri yerine dört orta saha oyuncusu kullanarak 1966 Dünya Kupası’nı kazandı. 4-4-2 uzun yıllar en yaygın diziliş oldu.', p: BACK4.concat([[0.12, 0.58], [0.38, 0.6], [0.62, 0.6], [0.88, 0.58], [0.4, 0.33], [0.6, 0.33]]) },
      { n: '4-3-3 “Total Futbol”', y: '1970’ler · Hollanda', x: 'Ajax ve Hollanda’da oyuncular sürekli yer değiştirdi: Bir savunmacı hücuma çıktığında başka bir oyuncu onun yerini aldı.', p: BACK4.concat([[0.3, 0.58], [0.5, 0.62], [0.7, 0.58], [0.15, 0.34], [0.5, 0.3], [0.85, 0.34]]) },
      { n: '4-2-3-1', y: '2000’ler', x: 'İki savunma orta sahası savunmayı korurken üç oyuncu tek forvetin arkasında oyunu kurar. Modern futbolun en yaygın dizilişlerinden biridir.', p: BACK4.concat([[0.38, 0.66], [0.62, 0.66], [0.15, 0.46], [0.5, 0.48], [0.85, 0.46], [0.5, 0.3]]) }
    ];
    let cur = 0, from = FS[0].p, t = 1, raf = 0, auto = null;
    const cv = h('canvas.sim__canvas', { 'aria-label': 'Diziliş sahası' });
    const list = h('div.form__list');
    const desc = h('div.form__desc');
    FS.forEach((f, i) => { const b = h('button.form__btn', { type: 'button', 'aria-pressed': String(i === 0) }, h('span.form__y', { text: f.y }), h('span.form__n', { text: f.n })); b.addEventListener('click', () => { stopAuto(); go(i); }); list.append(b); });
    const autoBtn = h('button.btn.btn--accent.btn--sm', { type: 'button' }, '▶ Otomatik oynat');
    root.append(h('div.sim__stage', null, cv), h('div.sim__panel', null, h('h3.h3', { text: 'Diziliş Evrimi' }), h('p', { text: 'Futbolda oyuncuların sahaya yerleşimi zamanla değişti. Bir dönem seçin ya da otomatik oynatın.' }), list, desc, autoBtn));
    let g = fitCanvas(cv, 0.78);
    function go(i) { const sx = from.map((p, k) => [U.lerp(p[0], FS[cur].p[k][0], U.ease.inOut(t)), U.lerp(p[1], FS[cur].p[k][1], U.ease.inOut(t))]); from = sx; cur = i; t = 0; U.$$('.form__btn', list).forEach((b, k) => b.setAttribute('aria-pressed', String(k === i))); desc.innerHTML = ''; desc.append(h('span.year', { text: FS[i].y }), h('strong', { text: FS[i].n }), h('p', { text: FS[i].x })); }
    function stopAuto() { clearInterval(auto); auto = null; autoBtn.textContent = '▶ Otomatik oynat'; }
    autoBtn.addEventListener('click', () => { if (auto) { stopAuto(); return; } autoBtn.textContent = '⏸ Durdur'; go((cur + 1) % FS.length); auto = setInterval(() => go((cur + 1) % FS.length), 3200); });
    function frame() {
      raf = requestAnimationFrame(frame); t = Math.min(1, t + 1 / 70);
      const c = g.c, W = g.W, H = g.H;
      c.fillStyle = '#3f6b34'; c.fillRect(0, 0, W, H);
      for (let i = 0; i < 12; i++) if (i % 2) { c.fillStyle = 'rgba(255,255,220,0.05)'; c.fillRect(0, (H * i) / 12, W, H / 12); }
      c.strokeStyle = 'rgba(245,240,225,0.75)'; c.lineWidth = 2; c.strokeRect(W * 0.04, H * 0.03, W * 0.92, H * 0.94);
      c.beginPath(); c.moveTo(W * 0.04, H / 2); c.lineTo(W * 0.96, H / 2); c.stroke(); c.beginPath(); c.arc(W / 2, H / 2, W * 0.13, 0, TAU); c.stroke();
      c.strokeRect(W * 0.25, H * 0.03, W * 0.5, H * 0.13); c.strokeRect(W * 0.25, H * 0.84, W * 0.5, H * 0.13);
      const e = U.ease.inOut(t);
      const pos = [[0.5, 0.93]].concat(from.map((p, k) => [U.lerp(p[0], FS[cur].p[k][0], e), U.lerp(p[1], FS[cur].p[k][1], e)]));
      pos.forEach(([x, y], k) => {
        const px = W * (0.04 + x * 0.92), py = H * (0.03 + y * 0.94), r = Math.max(11, W * 0.035);
        c.fillStyle = 'rgba(0,0,0,0.25)'; c.beginPath(); c.ellipse(px + 2, py + r * 0.8, r, r * 0.35, 0, 0, TAU); c.fill();
        c.fillStyle = k === 0 ? '#e0c27a' : '#c0531d'; c.beginPath(); c.arc(px, py, r, 0, TAU); c.fill(); c.strokeStyle = '#f3ead6'; c.lineWidth = 2; c.stroke();
        c.fillStyle = k === 0 ? '#15213b' : '#fff'; c.font = `700 ${r * 0.85}px Inter, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(k + 1), px, py + 1);
      });
      c.font = `600 ${Math.max(18, W * 0.06)}px "Cormorant Garamond", serif`; c.fillStyle = 'rgba(246,238,220,0.9)'; c.textAlign = 'left'; c.fillText(FS[cur].n, W * 0.07, H * 0.08);
    }
    go(0); t = 1;
    return { start() { g = fitCanvas(cv, 0.78); cancelAnimationFrame(raf); frame(); }, stop() { cancelAnimationFrame(raf); stopAuto(); }, resize() { g = fitCanvas(cv, 0.78); } };
  }

  /* ======================= 4) TOP LABORATUVARI ======================= */
  function ballLab(root) {
    const BALLS = {
      kuru: { label: '1930 deri (kuru)', m: 0.43, cd: 0.32, col: '#8a5a30' },
      islak: { label: '1930 deri (ıslak)', m: 0.55, cd: 0.34, col: '#5a3a1e' },
      telstar: { label: '1970 Telstar', m: 0.43, cd: 0.27, col: '#e9e5dc' },
      modern: { label: '2026 sentetik', m: 0.43, cd: 0.24, col: '#c0531d' }
    };
    let ball = 'modern'; const shots = [];
    const cv = h('canvas.sim__canvas', { 'aria-label': 'Top yörüngesi grafiği' });
    const seg = h('div.seg', { role: 'group', 'aria-label': 'Top' });
    Object.entries(BALLS).forEach(([k, b]) => { const x = h('button', { type: 'button', 'aria-pressed': String(k === ball) }, b.label); x.addEventListener('click', () => { ball = k; U.$$('button', seg).forEach((y) => y.setAttribute('aria-pressed', String(y === x))); }); seg.append(x); });
    const slider = (label, min, max, val, unit) => { const out = h('output', { text: val + ' ' + unit }); const inp = h('input', { type: 'range', min, max, value: val, 'aria-label': label }); inp.addEventListener('input', () => (out.textContent = inp.value + ' ' + unit)); return { el: h('label.lab__slider', null, h('span', null, label, ' ', out), inp), inp }; };
    const sp = slider('Vuruş hızı', 40, 120, 90, 'km/s'), an = slider('Açı', 5, 45, 22, '°'), spin = slider('Geri dönüş (spin)', 0, 10, 4, 'tur/s');
    const res = h('div.lab__res');
    const shoot = h('button.btn.btn--accent', { type: 'button' }, '⚽ Vur');
    const clear = h('button.btn.btn--ghost.btn--sm', { type: 'button' }, 'Temizle');
    root.append(h('div.sim__stage', null, cv), h('div.sim__panel', null, h('h3.h3', { text: 'Top Laboratuvarı' }),
      h('p', { text: 'Aynı vuruşu farklı dönemlerin toplarıyla deneyin. Islak deri topun neden daha kısa gittiğini görün.' }),
      h('p.sim__label', { text: 'Top' }), seg, sp.el, an.el, spin.el, h('div.lab__btns', null, shoot, clear), res,
      h('p.sim__note', { text: 'Basitleştirilmiş fizik modeli: hava direnci ve Magnus etkisi hesaplanır. Islak topun kütlesi temsilidir.' })));
    let g = fitCanvas(cv, 2);
    function sim(b, v0, ang, rps) {
      const rho = 1.2, r = 0.11, A = Math.PI * r * r; let x = 0, y = 0.11, vx = v0 * Math.cos(ang), vy = v0 * Math.sin(ang); const path = [[x, y]]; let t = 0, maxY = 0;
      while (y > 0 && t < 8 && x < 80) {
        const v = Math.hypot(vx, vy); const S = (r * rps * TAU) / Math.max(v, 1); const cl = Math.min(0.35, 1.2 * S);
        const fd = 0.5 * rho * b.cd * A * v * v, fl = 0.5 * rho * cl * A * v * v;
        const ax = (-fd * vx / v - fl * vy / v) / b.m, ay = -9.81 + (-fd * vy / v + fl * vx / v) / b.m;
        vx += ax * 0.004; vy += ay * 0.004; x += vx * 0.004; y += vy * 0.004; t += 0.004; maxY = Math.max(maxY, y);
        if (path.length < 3000 && ((t * 250) | 0) % 3 === 0) path.push([x, y]);
      }
      return { path, x, maxY, t };
    }
    const sx = (x) => 40 + (x / 70) * (g.W - 60), sy = (y) => g.H - 28 - (y / 22) * (g.H - 50);
    function draw(progress) {
      const c = g.c, W = g.W, H = g.H;
      const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#1b2a4a'); gr.addColorStop(1, '#2a4a6a'); c.fillStyle = gr; c.fillRect(0, 0, W, H);
      c.fillStyle = '#3f6b34'; c.fillRect(0, H - 28, W, 28);
      c.strokeStyle = 'rgba(243,234,214,0.12)'; c.lineWidth = 1; c.fillStyle = 'rgba(243,234,214,0.6)'; c.font = '11px Inter, sans-serif'; c.textAlign = 'center';
      for (let m = 0; m <= 70; m += 10) { c.beginPath(); c.moveTo(sx(m), 0); c.lineTo(sx(m), H - 28); c.stroke(); c.fillText(m + ' m', sx(m), H - 10); }
      c.textAlign = 'left'; for (let m = 5; m <= 20; m += 5) { c.beginPath(); c.moveTo(40, sy(m)); c.lineTo(W, sy(m)); c.stroke(); c.fillText(m + ' m', 4, sy(m) + 4); }
      c.strokeStyle = '#f4efe3'; c.lineWidth = 3; c.beginPath(); c.moveTo(sx(30), H - 28); c.lineTo(sx(30), sy(2.44)); c.lineTo(sx(31.5), sy(2.44)); c.stroke(); c.fillText('kale (2,44 m)', sx(30) + 6, sy(2.44) - 6);
      shots.forEach((s, i) => {
        const last = i === shots.length - 1; const n = last && progress != null ? Math.floor(s.r.path.length * progress) : s.r.path.length;
        c.strokeStyle = BALLS[s.b].col; c.globalAlpha = last ? 1 : 0.45; c.lineWidth = last ? 3 : 2; c.beginPath();
        for (let k = 0; k < n; k++) { const [x, y] = s.r.path[k]; k ? c.lineTo(sx(x), sy(y)) : c.moveTo(sx(x), sy(y)); } c.stroke();
        if (n > 0) { const [x, y] = s.r.path[n - 1]; c.fillStyle = BALLS[s.b].col; c.beginPath(); c.arc(sx(x), sy(y), 6, 0, TAU); c.fill(); c.strokeStyle = '#111'; c.lineWidth = 1; c.stroke(); }
        c.globalAlpha = 1;
      });
    }
    let raf = 0;
    shoot.addEventListener('click', () => {
      const b = BALLS[ball]; const r = sim(b, +sp.inp.value / 3.6, (+an.inp.value * Math.PI) / 180, +spin.inp.value);
      shots.push({ b: ball, r }); if (shots.length > 5) shots.shift();
      res.innerHTML = ''; res.append(h('div', null, h('span', { text: 'Menzil' }), h('strong', { text: r.x.toFixed(1) + ' m' })), h('div', null, h('span', { text: 'En yüksek nokta' }), h('strong', { text: r.maxY.toFixed(1) + ' m' })), h('div', null, h('span', { text: 'Uçuş süresi' }), h('strong', { text: r.t.toFixed(2) + ' s' })));
      cancelAnimationFrame(raf); const t0 = performance.now(); const step = (t) => { const k = Math.min(1, (t - t0) / (F.motionOff ? 1 : 1200)); draw(k); if (k < 1) raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step);
    });
    clear.addEventListener('click', () => { shots.length = 0; res.innerHTML = ''; draw(); });
    return { start() { g = fitCanvas(cv, 2); draw(); }, stop() { cancelAnimationFrame(raf); }, resize() { g = fitCanvas(cv, 2); draw(); } };
  }

  F.register('simulasyon', {
    init(el) {
      el.append(F.S.phero({ scene: 'pitchDusk', eyebrow: '11 · Simülasyonlar', title: 'Oyna, dene, <em>öğren</em>', lead: 'Futbol tarihini dört etkileşimli simülasyonla deneyimleyin: dönemlerin toplarıyla penaltı atın, ofsayt kuralının evrimini test edin, dizilişlerin değişimini izleyin ve top fiziğini keşfedin.', side: 'Her simülasyonun yanında, kuralın veya ekipmanın tarihine dair kısa bir not bulunur.' }));
      const sims = [['pen', 'Penaltı Atışı', penalty], ['off', 'Ofsayt Laboratuvarı', offside], ['form', 'Diziliş Evrimi', formations], ['lab', 'Top Laboratuvarı', ballLab]];
      const tabs = h('div.seg.sims__tabs', { role: 'tablist', 'aria-label': 'Simülasyonlar' });
      const host = h('div.sims__host');
      const inst = {}; let cur = null;
      function open(id) {
        U.$$('button', tabs).forEach((b) => b.setAttribute('aria-selected', String(b.dataset.id === id)));
        Object.values(inst).forEach((x) => { x.box.hidden = true; x.api.stop(); });
        if (!inst[id]) { const box = h('div.sim'); host.append(box); const def = sims.find((s) => s[0] === id); inst[id] = { box, api: def[2](box) }; }
        inst[id].box.hidden = false; cur = id; requestAnimationFrame(() => inst[id].api.start());
      }
      sims.forEach(([id, label]) => { const b = h('button', { type: 'button', role: 'tab', 'aria-selected': 'false', 'data-id': id }, label); b.addEventListener('click', () => open(id)); tabs.append(b); });
      el.append(h('div.page', null, h('section.block', null, h('div', null, tabs), host)), F.S.next('simulasyon'), F.Footer.make());
      el._open = open; el._inst = inst; el._cur = () => cur;
      window.addEventListener('resize', () => { const c = cur && inst[cur]; if (c && el.classList.contains('is-active')) c.api.resize(); });
      U.reveal(el);
    },
    enter(el, arg) { el._open(arg && ['pen', 'off', 'form', 'lab'].includes(arg) ? arg : (el._cur() || 'pen')); },
    leave(el) { Object.values(el._inst).forEach((x) => x.api.stop()); }
  });
})(window.FTT);
