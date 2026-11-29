/* ==========================================================================
   SUNUM MODU — ders akışına göre slaytlar + canlı bölümler.
   Tuşlar: → / PageDown / Boşluk: ileri · ← / PageUp: geri · Esc: çık
           F: tam ekran · T: süreyi durdur · L: adım listesi
   ========================================================================== */
(function (F) {
  'use strict';
  const U = F.U, h = U.h;
  const P = { active: false, i: 0, elapsed: 0, paused: false, tick: 0 };
  const root = () => U.$('#present');
  const mmss = (s) => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(Math.floor(s % 60)).padStart(2, '0');

  function build() {
    const r = root(); r.innerHTML = '';
    const steps = F.PRESENT.steps;
    r.append(
      h('div.present__slide', { 'aria-live': 'polite' }),
      h('div.present__live.glass'),
      h('div.present__list.panel', { hidden: true }),
      h('div.present__hud', { role: 'toolbar', 'aria-label': 'Sunum kontrolleri' },
        h('div.present__segs', null, steps.map((s, k) => h('button.present__seg' + (s.kind === 'live' ? '.is-live' : ''), { type: 'button', 'aria-label': (k + 1) + '. adım: ' + (s.title || '').replace(/<[^>]+>/g, ''), 'data-k': k, onclick: () => go(k) }))),
        h('div.present__row', null,
          h('div.present__info', null, h('span.present__count'), h('span.present__title')),
          h('div.present__ctrl', null,
            h('span.present__timer', { title: 'Geçen süre / ders süresi (T: durdur)' }),
            h('button.icon-btn.icon-btn--glass', { type: 'button', 'aria-label': 'Önceki (←)', html: '<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>', onclick: () => go(P.i - 1) }),
            h('button.btn.btn--accent.btn--sm', { type: 'button', onclick: () => go(P.i + 1) }, 'İleri →'),
            h('button.icon-btn.icon-btn--glass.present__pause', { type: 'button', 'aria-label': 'Süreyi durdur / sürdür (T)', html: '<svg viewBox="0 0 24 24"><path d="M9 5v14M15 5v14"/></svg>', onclick: togglePause }),
            h('button.icon-btn.icon-btn--glass', { type: 'button', 'aria-label': 'Adım listesi (L)', html: '<svg viewBox="0 0 24 24"><path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/></svg>', onclick: toggleList }),
            h('button.icon-btn.icon-btn--glass', { type: 'button', 'aria-label': 'Tam ekran (F)', html: '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>', onclick: () => F.fullscreen() }),
            h('button.icon-btn.icon-btn--glass', { type: 'button', 'aria-label': 'Sunumdan çık (Esc)', html: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>', onclick: stop })))));
    const list = U.$('.present__list', r);
    list.append(h('h3.h4', { text: 'Ders akışı · ' + F.PRESENT.minutes + ' dakika' }), h('ol', null, steps.map((s, k) => {
      const li = h('li', null, h('button', { type: 'button', onclick: () => { toggleList(); go(k); } }, h('span.present__lk', { text: s.kind === 'live' ? 'Canlı' : 'Slayt' }), h('span', { html: s.title }), h('span.present__lm', { text: F.S.member(s.who).name + ' · ' + s.min + ' dk' })));
      return li;
    })));
  }
  function togglePause() { P.paused = !P.paused; U.$('.present__pause', root()).classList.toggle('is-on', P.paused); F.toast(P.paused ? 'Süre durduruldu' : 'Süre devam ediyor', 1200); }
  function toggleList() { const l = U.$('.present__list', root()); l.hidden = !l.hidden; }
  function planned(k) { return F.PRESENT.steps.slice(0, k + 1).reduce((a, s) => a + s.min, 0) * 60; }
  function updTimer() {
    const t = U.$('.present__timer', root()); if (!t) return;
    t.textContent = mmss(P.elapsed) + ' / ' + mmss(F.PRESENT.minutes * 60);
    t.classList.toggle('is-late', P.elapsed > planned(P.i) + 30);
    t.classList.toggle('is-over', P.elapsed > F.PRESENT.minutes * 60);
  }
  function slideHTML(s) {
    const m = F.S.member(s.who);
    const box = h('div.pslide', null,
      h('div.pslide__paint', null, F.S.painting(s.scene, 1600, 900)), h('div.pslide__shade'),
      h('div.pslide__inner', null,
        h('p.eyebrow.pslide__eyebrow', { text: s.eyebrow || '' }),
        h('h2.pslide__title', { html: s.title }),
        s.sub ? h('p.pslide__sub', { text: s.sub }) : null,
        s.bullets ? h('ol.pslide__bullets', null, s.bullets.map((b, k) => h('li', { style: { '--k': k } }, h('span.pslide__n', { text: String(k + 1).padStart(2, '0') }), h('span', { text: b })))) : null,
        s.team ? h('ul.pslide__team', null, F.TEAM.members.map((_, k) => { const mm = F.S.member(k); return h('li', null, h('strong', { text: mm.name }), h('span', { text: mm.role })); })) : null),
      h('p.pslide__who', null, h('span.phero__dot'), 'Sunan: ', h('strong', { text: m.name }), ' · ' + m.role + ' · önerilen ' + s.min + ' dk'));
    return box;
  }
  function go(k) {
    const steps = F.PRESENT.steps; k = U.clamp(k, 0, steps.length - 1); P.i = k; U.store.set('presentStep', k);
    const s = steps[k], r = root();
    const slide = U.$('.present__slide', r), live = U.$('.present__live', r);
    U.$$('.present__seg', r).forEach((b, j) => { b.classList.toggle('is-done', j < k); b.classList.toggle('is-cur', j === k); });
    U.$('.present__count', r).textContent = String(k + 1).padStart(2, '0') + ' / ' + String(steps.length).padStart(2, '0');
    U.$('.present__title', r).innerHTML = (s.kind === 'live' ? '<span class="present__badge">Canlı</span> ' : '') + s.title;
    if (s.kind === 'slide') {
      slide.innerHTML = ''; slide.append(slideHTML(s)); slide.classList.add('is-on'); live.classList.remove('is-on');
    } else {
      slide.classList.remove('is-on');
      const m = F.S.member(s.who);
      live.innerHTML = ''; live.append(h('p.eyebrow', { text: 'Canlı bölüm · ' + m.name }), h('h3', { html: s.title }), h('p', { text: s.hint }));
      live.classList.add('is-on');
      F.go(s.view, s.arg);
    }
    updTimer();
  }
  function onKey(e) {
    if (!P.active) return;
    if (e.target.closest('input, textarea, [contenteditable="true"]')) return;
    const v = F.views[F.current]; const live = F.PRESENT.steps[P.i].kind === 'live';
    const arrowsFree = !(live && v && v.ownsArrows);
    if (e.key === 'PageDown' || (e.key === 'ArrowRight' && arrowsFree) || (e.key === ' ' && !live)) { e.preventDefault(); go(P.i + 1); }
    else if (e.key === 'PageUp' || (e.key === 'ArrowLeft' && arrowsFree)) { e.preventDefault(); go(P.i - 1); }
    else if (e.key === 'Escape') { if (U.$('.modal')) return; stop(); }
    else if (e.key === 'f' || e.key === 'F') F.fullscreen();
    else if (e.key === 't' || e.key === 'T') togglePause();
    else if (e.key === 'l' || e.key === 'L') toggleList();
    else if (e.key === 'Home') go(0); else if (e.key === 'End') go(F.PRESENT.steps.length - 1);
  }
  function start(from) {
    if (P.active) return;
    build(); P.active = true; const r = root(); r.hidden = false; document.body.classList.add('is-presenting');
    P.elapsed = 0; P.paused = false; clearInterval(P.tick);
    P.tick = setInterval(() => { if (!P.paused && !document.hidden) { P.elapsed++; updTimer(); } }, 1000);
    document.addEventListener('keydown', onKey);
    const saved = U.store.get('presentStep', 0);
    go(from != null ? from : 0);
    if (saved > 0 && from == null) F.toast('Sunum baştan başladı. Kaldığınız yere dönmek için “L” ile listeyi açın.', 3200);
    if (!document.fullscreenElement) { try { F.fullscreen(); } catch (e) { /* */ } }
  }
  function stop() {
    if (!P.active) return;
    P.active = false; clearInterval(P.tick); document.removeEventListener('keydown', onKey);
    const r = root(); r.hidden = true; r.innerHTML = ''; document.body.classList.remove('is-presenting');
    F.toast('Sunum modundan çıkıldı. Süre: ' + mmss(P.elapsed));
  }
  F.Present = { start, stop, go, get active() { return P.active; } };
})(window.FTT);
