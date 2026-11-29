/* 3B DÜNYA KÜRESİ sayfası — ülke bilgileri, tarihî yerler, yayılış animasyonu */
(function (F) {
  'use strict';
  const U = F.U, h = U.h;
  let G = null;

  const ICON = {
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    minus: '<svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg>',
    reset: '<svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>'
  };
  F.ICON = Object.assign(F.ICON || {}, ICON);

  F.register('kure', {
    init(el) {
      const stage = h('div.home__stage');
      const tip = h('div.tooltip');
      const panel = h('div.stage-panel.glass', { hidden: true });
      const year = h('span.spread-year', { text: '1863' }), text = h('span.spread-text', { text: '“Başlat” düğmesine basın: futbolun Londra’dan dünyaya yayılışını oklarla izleyin.' }), bar = h('span');
      const startBtn = h('button.btn.btn--accent', { type: 'button' }, '▶ Başlat');
      const pauseBtn = h('button.btn.btn--light.btn--sm', { type: 'button', disabled: true }, '⏸ Duraklat');
      const speedSeg = h('div.seg.seg--dark', { role: 'group', 'aria-label': 'Hız' }, h('button', { type: 'button', 'aria-pressed': 'true', 'data-s': '1' }, '1×'), h('button', { type: 'button', 'aria-pressed': 'false', 'data-s': '2' }, '2×'));
      const resetBtn = h('button.btn.btn--light.btn--sm', { type: 'button' }, '↺ Sıfırla');
      const eras = h('div.chips-row.glass', { role: 'group', 'aria-label': 'Dönem filtresi' }, h('span.stage-hint', { text: 'Tarihî yerler:' }));
      const eraBtns = [{ id: null, label: 'Tümü' }].concat(F.PLACES.eras.map((e) => ({ id: e.id, label: e.label })));
      eraBtns.forEach((e, i) => { const b = h('button.chip', { type: 'button', 'aria-pressed': String(i === 0) }, e.label); b.addEventListener('click', () => { U.$$('.chip', eras).forEach((x) => x.setAttribute('aria-pressed', 'false')); b.setAttribute('aria-pressed', 'true'); G && G.setEra(e.id); }); eras.append(b); });

      el.append(stage, h('div.stage-ui', null,
        h('div.stage-head', null, h('p.eyebrow', { text: '09 · 3B Dünya Küresi' }), h('h1', { html: 'Futbolun <em>yayılışı</em>' }),
          h('p', { text: 'Küreyi sürükleyerek döndürün, iki parmakla yakınlaştırın. Bir ülkeye dokunduğunuzda o ülkenin futbol bilgileri açılır. Renkli iğneler tarihî yerleri gösterir.' })),
        panel,
        h('div.stage-tools', null,
          h('button.icon-btn.icon-btn--glass', { type: 'button', 'aria-label': 'Yakınlaştır', html: ICON.plus, onclick: () => G && G.zoom(0.8) }),
          h('button.icon-btn.icon-btn--glass', { type: 'button', 'aria-label': 'Uzaklaştır', html: ICON.minus, onclick: () => G && G.zoom(1.25) })),
        h('div.stage-bottom', null,
          h('div.glass.spread-hud', null, year, text, h('div.spread-bar', null, bar), h('div.spread-ctrl', { style: { gridColumn: '1 / -1', padding: 0 } }, startBtn, pauseBtn, speedSeg, resetBtn)),
          eras)
      ), tip);

      if (!F.K.supported) { stage.append(h('div.stage-fallback', null, h('div.card', { style: { padding: '24px', maxWidth: '480px', color: 'var(--ink)' } }, h('h3.h3', { text: '3B küre bu cihazda açılamadı' }), h('p.muted', { text: 'Aynı bilgileri Tarih Atlası bölümünde haritalar üzerinde inceleyebilirsiniz.' }), h('a.btn.btn--primary', { href: '#/atlas', style: { marginTop: '12px' } }, 'Tarih Atlası’na git')))); return; }

      const showPanel = (nodes) => { panel.innerHTML = ''; panel.hidden = false; panel.append(h('button.icon-btn.panel__close', { type: 'button', 'aria-label': 'Kapat', html: ICON.close, onclick: () => { panel.hidden = true; } }), ...nodes); };
      const steps = F.PLACES.spread;
      G = F.Globe.mount(stage, {
        onCountry(name, info) {
          if (!name) { panel.hidden = true; return; }
          if (!info) { showPanel([h('p.eyebrow', { text: 'Ülke' }), h('h2', { text: name }), h('p', { text: 'Bu ülke için sergimizde ayrıntılı bilgi yok. Renkli (açık sarı) ülkelere dokunarak futbol bilgilerini görebilirsiniz.' })]); return; }
          showPanel([h('p.eyebrow', { text: 'Ülke' }), h('h2', { text: info.tr }), h('dl', null, h('dt', { text: 'Federasyon' }), h('dd', { text: info.fed }), h('dt', { text: 'Dünya Kupası' }), h('dd', { text: info.wc })), h('p', { text: info.x })]);
        },
        onPlace(pl) { const era = F.PLACES.eras.find((e) => e.id === pl.era); showPanel([h('p.eyebrow', { text: (era ? era.label : '') + ' · ' + pl.y }), h('h2', { text: pl.t }), h('p', { html: '<strong>' + U.esc(pl.name) + '</strong>' }), h('p', { text: pl.x })]); },
        onHover(name, e) { if (!name) { tip.classList.remove('is-on'); return; } tip.textContent = name; tip.style.left = e.clientX + 'px'; tip.style.top = e.clientY + 'px'; tip.classList.add('is-on'); },
        onSpread(i, s) {
          if (i < 0) { year.textContent = '1863'; text.textContent = '“Başlat” düğmesine basın: futbolun Londra’dan dünyaya yayılışını oklarla izleyin.'; bar.style.width = '0'; return; }
          year.textContent = s.y; text.textContent = s.t; bar.style.width = ((i + 1) / steps.length) * 100 + '%';
          year.animate && !F.motionOff && year.animate([{ transform: 'translateY(8px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 500, easing: 'ease-out' });
        },
        onSpreadEnd() { startBtn.textContent = '▶ Yeniden başlat'; pauseBtn.disabled = true; text.textContent = '1930: Montevideo’da ilk Dünya Kupası. Futbol artık bütün dünyanın oyunu.'; }
      });
      startBtn.addEventListener('click', () => { panel.hidden = true; G.startSpread(); pauseBtn.disabled = false; pauseBtn.textContent = '⏸ Duraklat'; startBtn.textContent = '▶ Baştan başlat'; });
      pauseBtn.addEventListener('click', () => { const p = G.pause(); pauseBtn.textContent = p ? '▶ Devam' : '⏸ Duraklat'; });
      resetBtn.addEventListener('click', () => { G.reset(); pauseBtn.disabled = true; startBtn.textContent = '▶ Başlat'; U.$$('.chip', eras).forEach((x, i) => x.setAttribute('aria-pressed', String(i === 0))); });
      speedSeg.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; U.$$('button', speedSeg).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); G.setSpeed(+b.dataset.s); });
      el._G = G;
    },
    enter(el, arg) { G && G.start(); if (G && arg === 'baslat') setTimeout(() => G.startSpread(), 400); },
    leave() { G && G.stop(); }
  });
})(window.FTT);
