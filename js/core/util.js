/* Ortak yardımcılar: DOM, matematik, tween, gürültü, depolama, sesli anlatım */
window.FTT = window.FTT || {};
(function (F) {
  'use strict';
  const U = {};

  U.$ = (sel, root) => (root || document).querySelector(sel);
  U.$$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  /* h('div.card#x', {attrs}, children...) — küçük eleman oluşturucu */
  U.h = function (tag, attrs, ...kids) {
    const m = tag.match(/^([a-z0-9-]+)?((?:[.#][\w-]+)*)$/i);
    const el = document.createElement((m && m[1]) || 'div');
    if (m && m[2]) m[2].replace(/([.#])([\w-]+)/g, (_, t, v) => { t === '.' ? el.classList.add(v) : (el.id = v); });
    if (attrs) for (const k in attrs) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === 'html') el.innerHTML = v;
      else if (k === 'text') el.textContent = v;
      else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else if (k === 'style' && typeof v === 'object') { for (const sk in v) { if (sk.startsWith('--')) el.style.setProperty(sk, v[sk]); else el.style[sk] = v[sk]; } }
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    return el;
  };
  U.esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  U.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  U.lerp = (a, b, t) => a + (b - a) * t;
  U.smooth = (t) => t * t * (3 - 2 * t);
  U.ease = {
    out: (t) => 1 - Math.pow(1 - t, 3),
    inOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
    outQuint: (t) => 1 - Math.pow(1 - t, 5),
    outBack: (t) => { const c1 = 1.4, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
    linear: (t) => t
  };

  /* tween: rAF tabanlı, Promise döndürür */
  U.tween = function (dur, fn, ease) {
    ease = ease || U.ease.inOut;
    if (F.motionOff) dur = Math.min(dur, 1);
    return new Promise((res) => {
      const t0 = performance.now();
      function step(now) {
        const t = U.clamp((now - t0) / dur, 0, 1);
        fn(ease(t), t);
        if (t < 1) requestAnimationFrame(step); else res();
      }
      requestAnimationFrame(step);
    });
  };
  U.wait = (ms) => new Promise((r) => setTimeout(r, ms));

  /* Tohumlu rastgele sayı üreteci */
  U.rng = function (seed) {
    let a = (seed >>> 0) || 1;
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };
  U.hash = (str) => { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };

  /* 2B değer gürültüsü (fbm) */
  U.noise = (function () {
    const p = new Uint8Array(512); const r = U.rng(1905);
    for (let i = 0; i < 256; i++) p[i] = i;
    for (let i = 255; i > 0; i--) { const j = (r() * (i + 1)) | 0; const t = p[i]; p[i] = p[j]; p[j] = t; }
    for (let i = 0; i < 256; i++) p[i + 256] = p[i];
    const g = (h, x, y) => { const v = h & 3; return ((v & 1) ? -x : x) + ((v & 2) ? -y : y); };
    function n2(x, y) {
      const X = Math.floor(x) & 255, Y = Math.floor(y) & 255; x -= Math.floor(x); y -= Math.floor(y);
      const u = x * x * x * (x * (x * 6 - 15) + 10), v = y * y * y * (y * (y * 6 - 15) + 10);
      const A = p[X] + Y, B = p[X + 1] + Y;
      return U.lerp(U.lerp(g(p[A], x, y), g(p[B], x - 1, y), u), U.lerp(g(p[A + 1], x, y - 1), g(p[B + 1], x - 1, y - 1), u), v);
    }
    n2.fbm = function (x, y, oct) { let s = 0, a = 0.5, f = 1; for (let i = 0; i < (oct || 4); i++) { s += a * n2(x * f, y * f); f *= 2; a *= 0.5; } return s; };
    return n2;
  })();

  /* Renk yardımcıları */
  U.hex2rgb = (hex) => { const n = parseInt(hex.replace('#', ''), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  U.mix = (a, b, t) => { const A = U.hex2rgb(a), B = U.hex2rgb(b); return 'rgb(' + A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',') + ')'; };
  U.rgba = (hex, a) => { const c = U.hex2rgb(hex); return `rgba(${c[0]},${c[1]},${c[2]},${a})`; };

  /* Güvenli yerel depolama */
  U.store = {
    get(k, d) { try { const v = localStorage.getItem('ftt:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('ftt:' + k, JSON.stringify(v)); } catch (e) { /* özel pencere */ } }
  };

  /* Sesli anlatım (Web Speech API, Türkçe ses varsa) */
  U.speech = {
    supported: 'speechSynthesis' in window,
    speaking: false,
    speak(text, onEnd) {
      if (!this.supported) { F.toast && F.toast('Bu tarayıcı sesli anlatımı desteklemiyor.'); return; }
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'tr-TR'; u.rate = 0.98; u.pitch = 1;
      const v = speechSynthesis.getVoices().find((x) => /^tr/i.test(x.lang));
      if (v) u.voice = v;
      u.onend = u.onerror = () => { this.speaking = false; onEnd && onEnd(); };
      this.speaking = true; speechSynthesis.speak(u);
    },
    stop() { if (this.supported) speechSynthesis.cancel(); this.speaking = false; }
  };

  /* Görünürlük gözlemcisi: öğeler ekrana girince sınıf ekler */
  U.reveal = function (root) {
    const items = U.$$('[data-reveal]', root);
    if (!('IntersectionObserver' in window)) { items.forEach((e) => e.classList.add('is-in')); return; }
    const io = new IntersectionObserver((ents) => {
      ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { root: root.closest('.view') || null, threshold: 0.12 });
    items.forEach((e) => io.observe(e));
  };

  /* Sürükleme/kaydırma yardımcıları (fare + dokunmatik) */
  U.drag = function (el, h) {
    let id = null, sx = 0, sy = 0, lx = 0, ly = 0, moved = false;
    el.addEventListener('pointerdown', (e) => {
      if (e.button > 0) return;
      id = e.pointerId; sx = lx = e.clientX; sy = ly = e.clientY; moved = false;
      h.start && h.start(e);
    });
    window.addEventListener('pointermove', (e) => {
      if (e.pointerId !== id) return;
      const dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY;
      if (Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy) > 5) moved = true;
      h.move && h.move(dx, dy, e);
    });
    const end = (e) => { if (e.pointerId !== id) return; id = null; h.end && h.end(moved, e); };
    window.addEventListener('pointerup', end); window.addEventListener('pointercancel', end);
  };

  U.fmtNum = (n) => n.toLocaleString('tr-TR');
  U.isTouch = () => matchMedia('(pointer: coarse)').matches;
  U.dpr = (max) => Math.min(window.devicePixelRatio || 1, max || 2);

  F.U = U;
})(window.FTT);
