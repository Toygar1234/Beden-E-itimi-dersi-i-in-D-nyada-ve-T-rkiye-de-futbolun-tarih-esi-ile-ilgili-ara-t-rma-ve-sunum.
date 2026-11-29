/* EFSANELER VE EKİPMAN — madalyon portreler (temsili) ve ekipmanın evrim şeritleri */
(function (F) {
  'use strict';
  const U = F.U, h = U.h;

  /* Temsili madalyon: forma renkleri, numara ve saç biçimiyle stilize büst (yüz benzerliği yok) */
  F.medallion = function (p, size) {
    const s = size || 150, [c1, c2] = p.kit, skin = p.skin || '#d9a77c', id = 'md' + p.id;
    const hair = { short: '<path d="M38 44c0-14 10-22 22-22s22 8 22 22c-6-6-14-8-22-8s-16 2-22 8z" fill="#2a1d14"/>', long: '<path d="M36 46c0-16 10-25 24-25s24 9 24 25v16c-3-8-6-12-8-14-5-3-11-4-16-4s-11 1-16 4c-2 2-5 6-8 14z" fill="#3a2416"/>', curly: '<g fill="#1f150e"><circle cx="44" cy="34" r="8"/><circle cx="54" cy="27" r="8"/><circle cx="66" cy="27" r="8"/><circle cx="76" cy="34" r="8"/><circle cx="40" cy="44" r="6"/><circle cx="80" cy="44" r="6"/></g>', bald: '<path d="M40 40c4-10 12-14 20-14s16 4 20 14c-6-3-13-4-20-4s-14 1-20 4z" fill="rgba(0,0,0,.15)"/>' }[p.hair] || '';
    return `<svg viewBox="0 0 120 120" width="${s}" height="${s}" aria-hidden="true"><defs>
      <radialGradient id="${id}b" cx="50%" cy="40%" r="65%"><stop offset="0" stop-color="#2a3d66"/><stop offset="1" stop-color="#101a33"/></radialGradient>
      <linearGradient id="${id}r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0d68f"/><stop offset=".5" stop-color="#a77d2b"/><stop offset="1" stop-color="#e9cf86"/></linearGradient>
      <clipPath id="${id}c"><circle cx="60" cy="60" r="50"/></clipPath></defs>
      <circle cx="60" cy="60" r="57" fill="url(#${id}r)"/><circle cx="60" cy="60" r="51" fill="url(#${id}b)"/>
      <g clip-path="url(#${id}c)">
        <path d="M20 120c0-26 16-40 40-40s40 14 40 40z" fill="${c1}"/>
        <path d="M60 80c-6 0-10 2-12 5l12 9 12-9c-2-3-6-5-12-5z" fill="${c2}"/>
        <rect x="53" y="64" width="14" height="18" rx="6" fill="${skin}"/>
        <ellipse cx="60" cy="48" rx="20" ry="23" fill="${skin}"/>${hair}
        <text x="60" y="113" text-anchor="middle" font-family="Inter, sans-serif" font-weight="800" font-size="18" fill="${c2}" opacity=".95">${p.num}</text>
      </g><circle cx="60" cy="60" r="51" fill="none" stroke="rgba(255,255,255,.18)"/></svg>`;
  };

  F.register('efsaneler', {
    init(el) {
      const L = F.LEGENDS; let filter = 'tumu';
      el.append(F.S.phero(L.hero, { member: L.member, listen: () => L.hero.lead + ' ' + L.players.map((p) => p.name + '. ' + p.achievement).join(' ') }));
      const seg = h('div.seg', { role: 'group', 'aria-label': 'Filtre' });
      [['tumu', 'Hepsi'], ['dunya', 'Dünya efsaneleri'], ['turkiye', 'Türkiye efsaneleri']].forEach(([id, l]) => seg.append(h('button', { type: 'button', 'aria-pressed': String(id === filter), 'data-f': id }, l)));
      const grid = h('div.legend-grid');
      function render() {
        grid.innerHTML = '';
        L.players.filter((p) => filter === 'tumu' || p.region === filter).forEach((p, i) => {
          const card = h('button.legend', { type: 'button', 'aria-pressed': 'false', style: { '--i': i % 8 }, 'aria-label': p.name + ' — ayrıntı için dokunun' },
            h('span.legend__inner', null,
              h('span.legend__front.card', null, h('span.legend__med', { html: F.medallion(p, 132) }), h('span.legend__name', { text: p.name }), h('span.legend__meta', { text: p.country + ' · ' + p.pos }), h('span.legend__years', { text: p.years })),
              h('span.legend__back.card.card--navy', null, h('span.legend__name', { text: p.name }), h('span.legend__ach', { text: p.achievement }), h('span.legend__text', { text: p.text }), h('span.legend__flip', { text: '↺ çevir' }))));
          card.addEventListener('click', () => card.setAttribute('aria-pressed', String(card.getAttribute('aria-pressed') !== 'true')));
          grid.append(card);
        });
      }
      seg.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; filter = b.dataset.f; U.$$('button', seg).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); render(); });
      // Ekipman evrimi
      const evo = h('div.evo');
      L.equipment.forEach((cat) => {
        const steps = h('ol.evo__steps');
        cat.steps.forEach((s) => {
          const ex = s.ex && F.MUSEUM.items.find((x) => x.id === s.ex);
          const li = h('li.evo__step', { 'data-reveal': '' }, h('span.evo__y', { text: s.y }), h('span.evo__x', { text: s.x }),
            ex ? h('button.btn.btn--ghost.btn--sm.evo__btn', { type: 'button', onclick: () => F.Inspector.open(ex, F.MUSEUM.items) }, '3B incele') : null);
          steps.append(li);
        });
        evo.append(h('section.evo__row', null, h('h3.evo__title', { text: cat.t }), steps));
      });
      el.append(h('div.page', null,
        h('section.block', null, h('div.block__head', { 'data-reveal': '' }, h('p.eyebrow', { text: 'Efsaneler' }), h('h2.h2', { text: 'Sahayı değiştiren oyuncular' }), h('p.muted.small', { text: 'Kartlara dokunarak çevirin. Madalyon portreler temsilidir; kişilerin yüz benzerliğini taşımaz.' })), h('div', null, seg), grid),
        h('section.block', null, h('div.block__head', { 'data-reveal': '' }, h('p.eyebrow', { text: 'Ekipmanın evrimi' }), h('h2.h2', { text: 'Toptan kramponlara: oyunun araçları' }), h('p.muted.small', { text: '“3B incele” düğmesiyle nesneyi müzedeki vitrinden çıkarıp yakından inceleyin.' })), evo)
      ), F.S.next('efsaneler'), F.Footer.make());
      render(); U.reveal(el);
    }
  });
})(window.FTT);
