/* 3B FUTBOL MÜZESİ sayfası — salon seçimi, gezinme araçları, katalog */
(function (F) {
  'use strict';
  const U = F.U, h = U.h;
  let MU = null;

  function catalog() {
    const D = F.MUSEUM; const wrap = h('div.panel', { style: { borderRadius: 'var(--r-lg)' } },
      h('p.eyebrow', { text: 'Müze katalogu' }), h('h2.h2', { text: 'Bütün vitrinler', style: { margin: '6px 0 14px' } }));
    D.rooms.forEach((rm) => {
      const items = D.items.filter((i) => i.room === rm.id);
      wrap.append(h('h3.h4', { text: rm.id + ' · ' + rm.name + ' (' + rm.era + ')', style: { margin: '14px 0 8px' } }));
      const grid = h('div.catalog');
      items.forEach((it, k) => { const b = h('button.catalog__item', { type: 'button' }, h('span.catalog__id', { text: rm.id + (k + 1) }), h('span.catalog__name', { text: it.name }), h('span.catalog__date', { text: it.date })); b.addEventListener('click', () => { close(); MU && MU.focusItem(it.id); F.Inspector.open(it, D.items); }); grid.append(b); });
      wrap.append(grid);
    });
    const close = F.modal(wrap, { label: 'Müze katalogu' });
  }

  F.register('muze', {
    init(el) {
      const D = F.MUSEUM;
      const stage = h('div.home__stage'); const tip = h('div.tooltip');
      const rooms = h('div.chips-row.glass', { role: 'group', 'aria-label': 'Salonlar' });
      const all = h('button.chip', { type: 'button', 'aria-pressed': 'true' }, 'Bütün müze');
      all.addEventListener('click', () => { press(all); MU && MU.home(); }); rooms.append(all);
      const press = (b) => U.$$('.chip', rooms).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      D.rooms.forEach((rm) => { const b = h('button.chip', { type: 'button', 'aria-pressed': 'false' }, h('span.chip__dot', { style: { color: rm.accent } }), rm.id + ' · ' + rm.name); b.addEventListener('click', () => { press(b); MU && MU.room(rm.id); }); rooms.append(b); });
      const I = F.ICON;
      el.append(stage, h('div.stage-ui', null,
        h('div.stage-head', null, h('p.eyebrow', { text: '10 · 3B Futbol Müzesi' }), h('h1', { html: 'Vitrinlerdeki <em>tarih</em>' }),
          h('p', { text: 'Beş salonda ' + D.items.length + ' vitrin. Sürükleyerek gezin, tekerlek veya iki parmakla yakınlaştırın. Bir vitrine dokunun: nesne ekranınıza gelir, döndürüp inceleyebilirsiniz.' })),
        h('div.stage-tools', null,
          h('button.icon-btn.icon-btn--glass', { type: 'button', 'aria-label': 'Yakınlaştır', html: I.plus, onclick: () => MU && MU.zoom(0.75) }),
          h('button.icon-btn.icon-btn--glass', { type: 'button', 'aria-label': 'Uzaklaştır', html: I.minus, onclick: () => MU && MU.zoom(1.3) }),
          h('button.icon-btn.icon-btn--glass', { type: 'button', 'aria-label': 'Sola döndür', html: '<svg viewBox="0 0 24 24"><path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/></svg>', onclick: () => MU && MU.rotate(0.5) }),
          h('button.icon-btn.icon-btn--glass', { type: 'button', 'aria-label': 'Sağa döndür', html: '<svg viewBox="0 0 24 24"><path d="M15 14l5-5-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h3"/></svg>', onclick: () => MU && MU.rotate(-0.5) }),
          h('button.icon-btn.icon-btn--glass', { type: 'button', 'aria-label': 'Başlangıç görünümü', html: I.reset, onclick: () => { press(all); MU && MU.home(); } })),
        h('div.stage-bottom', null, rooms,
          h('div.glass', { style: { display: 'flex', alignItems: 'center', gap: '6px', padding: '6px' } },
            h('span.stage-hint', { text: 'Sürükle: gez · Sağ tık / Shift: döndür' }),
            h('button.btn.btn--gold.btn--sm', { type: 'button', onclick: catalog }, '☰ Katalog')))
      ), tip);
      if (!F.K.supported) { stage.append(h('div.stage-fallback', null, h('div.card', { style: { padding: '24px', maxWidth: '520px', color: 'var(--ink)' } }, h('h3.h3', { text: '3B müze bu cihazda açılamadı' }), h('p.muted', { text: 'Vitrinlerdeki bütün nesnelerin bilgilerine katalogdan ulaşabilirsiniz.' }), h('button.btn.btn--primary', { type: 'button', style: { marginTop: '12px' }, onclick: catalog }, 'Katalogu aç')))); return; }
      MU = F.Museum.mount(stage, {
        onSelect: (it) => F.Inspector.open(it, D.items),
        onHover: (it, e) => { if (!it) { tip.classList.remove('is-on'); return; } tip.textContent = it.name + ' · ' + it.date; tip.style.left = e.clientX + 'px'; tip.style.top = e.clientY + 'px'; tip.classList.add('is-on'); }
      });
    },
    enter(el, arg) { MU && MU.start(); if (MU && arg) { MU.focusItem(arg); const it = F.MUSEUM.items.find((x) => x.id === arg); it && setTimeout(() => F.Inspector.open(it, F.MUSEUM.items), 700); } },
    leave() { MU && MU.stop(); }
  });
})(window.FTT);
