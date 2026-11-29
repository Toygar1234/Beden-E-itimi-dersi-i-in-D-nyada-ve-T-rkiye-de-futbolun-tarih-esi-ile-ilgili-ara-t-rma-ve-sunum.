/* Uygulama çekirdeği: bölüm kaydı, yönlendirme, geçiş perdesi, menü, ayarlar, klavye */
(function (F) {
  'use strict';
  const U = F.U, $ = U.$, $$ = U.$$;

  /* Bölüm sırası (menü, ← → gezinme ve ana sayfa şeridi aynı listeyi kullanır) */
  F.ORDER = [
    { id: 'home', num: '00', title: 'Ana Sayfa', short: 'Giriş salonu', scene: 'glasgow1872', dark: true },
    { id: 'giris', num: '01', title: 'Giriş ve Araştırma', short: 'Proje, yöntem, ekip', scene: 'cambridge1848' },
    { id: 'dunya', num: '02', title: 'Dünyada Futbol', short: 'Antik oyunlardan FIFA’ya', scene: 'cuju' },
    { id: 'turkiye', num: '03', title: 'Türkiye’de Futbol', short: 'Selanik’ten 2026’ya', scene: 'istanbulDusk' },
    { id: 'kulupler', num: '04', title: 'Kulüplerin Tarihi', short: 'İlk kulüpler ve devler', scene: 'kadikoy1901' },
    { id: 'kupalar', num: '05', title: 'Kupaların Tarihi', short: 'Dünya Kupası’ndan Süper Lig’e', scene: 'montevideo1930' },
    { id: 'efsaneler', num: '06', title: 'Efsaneler ve Ekipman', short: 'Oyuncular, top, krampon', scene: 'legend' },
    { id: 'kronoloji', num: '07', title: 'Etkileşimli Kronoloji', short: 'Dünya ve Türkiye çizelgeleri', scene: 'mob' },
    { id: 'atlas', num: '08', title: 'Tarih Atlası', short: 'Haritalarda futbol', scene: 'map' },
    { id: 'kure', num: '09', title: '3B Dünya Küresi', short: 'Futbolun yayılışı', scene: 'stadiumNight', dark: true },
    { id: 'muze', num: '10', title: '3B Futbol Müzesi', short: 'Vitrinlerdeki tarih', scene: 'hall', dark: true },
    { id: 'simulasyon', num: '11', title: 'Simülasyonlar', short: 'Penaltı, ofsayt, diziliş', scene: 'pitchDusk' },
    { id: 'yarisma', num: '12', title: 'Bilgi Yarışması', short: 'Dünya ve Türkiye turu', scene: 'chalk' },
    { id: 'kaynakca', num: '13', title: 'Kaynakça ve Arşiv', short: 'Kaynaklar, farklılıklar', scene: 'library' }
  ];
  F.views = {};
  F.register = function (id, def) { F.views[id] = Object.assign({ inited: false }, def); };
  F.current = null;

  /* ---------- Bildirim ---------- */
  let toastT = 0;
  F.toast = function (msg, ms) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('is-on');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('is-on'), ms || 2600);
  };

  /* ---------- Modal ---------- */
  F.modal = function (content, opts) {
    opts = opts || {};
    const root = $('#modal-root');
    const box = U.h('div.modal__box', { role: 'dialog', 'aria-modal': 'true', 'aria-label': opts.label || 'Ayrıntı' }, content);
    const wrap = U.h('div.modal', null, box);
    if (opts.wide) box.style.width = 'min(1200px, 100%)';
    const close = () => { wrap.remove(); document.removeEventListener('keydown', onKey, true); opts.onClose && opts.onClose(); if (last) last.focus && last.focus(); };
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
    const last = document.activeElement;
    wrap.addEventListener('pointerdown', (e) => { if (e.target === wrap) close(); });
    document.addEventListener('keydown', onKey, true);
    root.append(wrap);
    const f = box.querySelector('button, [href], input, [tabindex]'); f && f.focus();
    return close;
  };

  /* ---------- Geçiş perdesi (sis/boya silmesi) ---------- */
  const veil = { el: null, cv: null, blobs: null };
  function veilDraw(t, dir) {
    const cv = veil.cv, c = cv.getContext('2d'), W = cv.width, H = cv.height;
    c.clearRect(0, 0, W, H);
    if (!veil.blobs) { const r = U.rng(11); veil.blobs = Array.from({ length: 70 }, () => ({ x: r(), y: r(), s: 0.5 + r(), d: r() })); }
    const dark = document.documentElement.dataset.theme === 'dark';
    const col = dark ? [17, 28, 51] : [239, 230, 210];
    for (const b of veil.blobs) {
      const k = U.clamp((t * 1.6 - b.d * 0.6), 0, 1);
      if (k <= 0) continue;
      const R = Math.max(W, H) * 0.32 * b.s * U.ease.out(k);
      const x = (dir > 0 ? b.x : 1 - b.x) * W, y = b.y * H;
      const g = c.createRadialGradient(x, y, 0, x, y, R);
      g.addColorStop(0, `rgba(${col},1)`); g.addColorStop(0.6, `rgba(${col},0.92)`); g.addColorStop(1, `rgba(${col},0)`);
      c.fillStyle = g; c.fillRect(x - R, y - R, R * 2, R * 2);
    }
    if (t > 0.55) { c.fillStyle = `rgba(${col},${U.clamp((t - 0.55) / 0.45, 0, 1)})`; c.fillRect(0, 0, W, H); }
  }
  async function veilRun(swap, dir) {
    if (F.motionOff) { await swap(); return; }
    veil.el = veil.el || $('#veil'); veil.cv = veil.cv || $('#veil-canvas');
    veil.cv.width = Math.round(innerWidth / 3); veil.cv.height = Math.round(innerHeight / 3);
    veil.el.style.transition = 'none'; veil.el.style.opacity = '1';
    await U.tween(420, (t) => veilDraw(t, dir), U.ease.inOut);
    await swap();
    await U.wait(60);
    veil.el.style.transition = 'opacity .55s cubic-bezier(.22,.7,.2,1)'; veil.el.style.opacity = '0';
  }

  /* ---------- Yönlendirme ---------- */
  function parseHash() {
    const m = location.hash.match(/^#\/?([\w-]*)(?:\/(.*))?$/);
    const id = (m && m[1]) || 'home';
    return { id: F.views[id] ? id : 'home', arg: m && m[2] ? decodeURIComponent(m[2]) : null };
  }
  F.go = function (id, arg) {
    const h = '#/' + (id === 'home' ? '' : id) + (arg ? '/' + encodeURIComponent(arg) : '');
    if (location.hash === h) route(); else location.hash = h;
  };
  let routing = false, pending = null;
  async function route() {
    const { id, arg } = parseHash();
    if (routing) { pending = true; return; }
    routing = true;
    const prev = F.current;
    const idx = (x) => F.ORDER.findIndex((o) => o.id === x);
    const dir = prev ? (idx(id) >= idx(prev) ? 1 : -1) : 1;
    const doSwap = async () => {
      if (prev && prev !== id) {
        const pv = F.views[prev]; const pel = viewEl(prev);
        pel.classList.remove('is-active'); pv.leave && pv.leave(pel);
      }
      const v = F.views[id], el = viewEl(id);
      if (!v.inited) { v.inited = true; try { v.init && v.init(el); } catch (err) { console.error(err); showError(el, err); } }
      el.classList.add('is-active');
      if (el.classList.contains('view--scroll') && prev !== id && !arg) el.scrollTop = 0;
      F.current = id;
      try { v.enter && v.enter(el, arg); } catch (err) { console.error(err); }
      updateChrome(id, el);
    };
    if (prev === id) await doSwap(); else if (prev) await veilRun(doSwap, dir); else await doSwap();
    closeMenu(); closeSettings();
    routing = false;
    if (pending) { pending = null; route(); }
  }
  function showError(el, err) {
    el.append(U.h('div.card', { style: { margin: '120px auto', maxWidth: '560px', padding: '24px' } },
      U.h('h3.h3', { text: 'Bu bölüm yüklenemedi' }), U.h('p.muted', { text: 'Tarayıcınız bazı özellikleri desteklemiyor olabilir. Diğer bölümler çalışmaya devam eder. (' + (err && err.message) + ')' })));
  }
  const viewEl = (id) => $(`.view[data-view="${id}"]`);
  F.viewEl = viewEl;

  function updateChrome(id, el) {
    const o = F.ORDER.find((x) => x.id === id) || F.ORDER[0];
    const tb = $('#topbar');
    tb.classList.toggle('is-dark', !!o.dark);
    tb.classList.remove('is-solid');
    $('#topbar-label').textContent = id === 'home' ? 'Beden Eğitimi · Araştırma Sergisi' : o.num + ' · ' + o.title;
    document.title = (id === 'home' ? '' : o.title + ' — ') + 'Futbolun Zaman Yolculuğu';
    $$('#menu-list a').forEach((a) => a.toggleAttribute('aria-current', a.dataset.id === id));
    if (el.classList.contains('view--scroll')) onScroll(el);
  }
  function onScroll(el) {
    const tb = $('#topbar'); const hero = el.querySelector(':scope > .phero, :scope > .pband');
    const limit = hero ? hero.offsetHeight - 70 : 40;
    tb.classList.toggle('is-solid', el.scrollTop > 12);
    tb.classList.toggle('is-dark', el.scrollTop <= limit && !!hero);
  }

  /* ---------- Menü ---------- */
  function buildMenu() {
    const list = $('#menu-list'); const prev = $('#menu-preview');
    F.ORDER.forEach((o) => {
      const a = U.h('a', { href: '#/' + (o.id === 'home' ? '' : o.id), 'data-id': o.id },
        U.h('span.menu__num', { text: o.num }), U.h('span.menu__title', { text: o.title }), U.h('span.menu__desc', { text: o.short }));
      const show = () => { try { F.Painter.into(prev, o.scene, 800, 1000); } catch (e) { /* */ } };
      a.addEventListener('mouseenter', show); a.addEventListener('focus', show);
      list.append(U.h('li', null, a));
    });
  }
  function openMenu() {
    const m = $('#menu'); m.hidden = false; $('.menu-toggle').setAttribute('aria-expanded', 'true');
    $('#topbar').classList.add('is-dark');
    try { F.Painter.into($('#menu-preview'), (F.ORDER.find((o) => o.id === F.current) || F.ORDER[0]).scene, 800, 1000); } catch (e) { /* */ }
    const a = $('#menu-list a[aria-current]') || $('#menu-list a'); a && a.focus();
  }
  function closeMenu() {
    const m = $('#menu'); if (m.hidden) return; m.hidden = true; $('.menu-toggle').setAttribute('aria-expanded', 'false');
    const o = F.ORDER.find((x) => x.id === F.current); $('#topbar').classList.toggle('is-dark', !!(o && o.dark));
    const el = F.current && viewEl(F.current); if (el && el.classList.contains('view--scroll')) onScroll(el);
  }
  F.toggleMenu = () => ($('#menu').hidden ? openMenu() : closeMenu());

  /* ---------- Ayarlar ---------- */
  function closeSettings() { $('#settings').hidden = true; }
  function applySettings() {
    const s = F.settings, root = document.documentElement;
    root.dataset.theme = s.theme;
    root.style.setProperty('--fs', s.fs);
    root.classList.toggle('no-motion', s.motion === 'off');
    F.motionOff = s.motion === 'off' || matchMedia('(prefers-reduced-motion: reduce)').matches;
    F.quality = s.quality;
    $$('[data-theme-set]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.themeSet === s.theme));
    $$('[data-fs]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.fs === +s.fs)));
    $$('[data-motion]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.motion === s.motion));
    $$('[data-quality]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.quality === s.quality));
    document.dispatchEvent(new CustomEvent('ftt:settings'));
  }
  F.settings = Object.assign({ theme: 'light', fs: 1, motion: 'on', quality: 'high' }, U.store.get('settings', {}));
  F.saveSettings = () => { U.store.set('settings', F.settings); applySettings(); };

  F.fullscreen = function () {
    const d = document;
    if (!d.fullscreenElement && !d.webkitFullscreenElement) (d.documentElement.requestFullscreen || d.documentElement.webkitRequestFullscreen || (() => {})).call(d.documentElement);
    else (d.exitFullscreen || d.webkitExitFullscreen).call(d);
  };

  /* ---------- Başlatma ---------- */
  F.start = function () {
    buildMenu(); applySettings();
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-action]'); if (!b) return;
      if (b.tagName === 'A') e.preventDefault();
      const a = b.dataset.action;
      if (a === 'menu') F.toggleMenu();
      else if (a === 'settings') { const s = $('#settings'); s.hidden = !s.hidden; closeMenu(); }
      else if (a === 'fullscreen') F.fullscreen();
      else if (a === 'present') F.Present && F.Present.start();
      else if (a === 'go') F.go(b.dataset.to, b.dataset.arg);
    });
    $('#settings').addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.themeSet) F.settings.theme = b.dataset.themeSet;
      if (b.dataset.fs) F.settings.fs = +b.dataset.fs;
      if (b.dataset.motion) F.settings.motion = b.dataset.motion;
      if (b.dataset.quality) F.settings.quality = b.dataset.quality;
      F.saveSettings();
    });
    document.addEventListener('pointerdown', (e) => {
      const s = $('#settings'); if (!s.hidden && !s.contains(e.target) && !e.target.closest('[data-action="settings"]')) closeSettings();
    });
    $$('.view--scroll').forEach((el) => el.addEventListener('scroll', () => { if (el.classList.contains('is-active')) onScroll(el); }, { passive: true }));
    document.addEventListener('keydown', (e) => {
      if (e.target.closest('input, textarea, select, [contenteditable="true"]')) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (F.Present && F.Present.active) return; // sunum modu kendi tuşlarını yönetir
      const v = F.views[F.current];
      if (e.key === 'Escape') { closeMenu(); closeSettings(); }
      else if (e.key === 'm' || e.key === 'M') F.toggleMenu();
      else if (e.key === 'f' || e.key === 'F') F.fullscreen();
      else if (e.key === 'p' || e.key === 'P') F.Present && F.Present.start();
      else if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && !(v && v.ownsArrows) && $('#menu').hidden && !$('.modal')) {
        const i = F.ORDER.findIndex((o) => o.id === F.current);
        const n = F.ORDER[U.clamp(i + (e.key === 'ArrowRight' ? 1 : -1), 0, F.ORDER.length - 1)];
        if (n.id !== F.current) F.go(n.id);
      }
    });
    window.addEventListener('hashchange', route);
    route();
  };
})(window.FTT);
