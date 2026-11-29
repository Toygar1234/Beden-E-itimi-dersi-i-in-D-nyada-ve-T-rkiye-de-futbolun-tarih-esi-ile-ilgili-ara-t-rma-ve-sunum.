/* KULÜPLERİN TARİHİ — temsili armalar, kulüp kartları, "kulüp yaşı" çizelgesi */
(function (F) {
  'use strict';
  const U = F.U, h = U.h;

  /* Temsili arma: kulüp renkleriyle kalkan + baş harfler (gerçek logo değildir) */
  F.crest = function (c, size) {
    const init = c.name.replace(/FC |SK |JK /g, '').split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
    const id = 'cr' + c.id;
    return `<svg viewBox="0 0 100 116" width="${size || 72}" height="${(size || 72) * 1.16}" aria-hidden="true">
      <defs><clipPath id="${id}"><path d="M50 4 L92 16 L92 58 C92 86 72 104 50 112 C28 104 8 86 8 58 L8 16 Z"/></clipPath>
      <linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
      <g clip-path="url(#${id})"><rect width="100" height="116" fill="${c.colors[0]}"/><path d="M50 0 L100 0 L100 116 L50 116 Z" fill="${c.colors[1]}"/>
      <path d="M8 62 L50 44 L92 62 L92 76 L50 58 L8 76Z" fill="${c.colors[0] === '#111111' ? '#c39a43' : 'rgba(255,255,255,.85)'}"/><rect width="100" height="116" fill="url(#${id}g)"/></g>
      <path d="M50 4 L92 16 L92 58 C92 86 72 104 50 112 C28 104 8 86 8 58 L8 16 Z" fill="none" stroke="#c39a43" stroke-width="4"/>
      <text x="50" y="38" text-anchor="middle" font-family="Cormorant Garamond, serif" font-weight="700" font-size="26" fill="#fff" stroke="rgba(0,0,0,.35)" stroke-width=".8">${init}</text>
      <text x="50" y="96" text-anchor="middle" font-family="Inter, sans-serif" font-weight="700" font-size="11" fill="#fff" stroke="rgba(0,0,0,.35)" stroke-width=".5">${c.founded}</text></svg>`;
  };

  function openClub(c) {
    const box = h('div.panel.cmodal', null,
      h('button.icon-btn.panel__close', { type: 'button', 'aria-label': 'Kapat', html: F.ICON.close, onclick: () => close() }),
      h('div.cmodal__head', null, h('div.cmodal__crest', { html: F.crest(c, 120) }),
        h('div', null, h('p.eyebrow', { text: c.city + ' · ' + c.country }), h('h2.h2', { text: c.name }), h('p.muted', { text: '“' + c.nick + '”' }))),
      h('div.cmodal__dates', null,
        h('div.big3__date', null, h('span.big3__k', { text: 'Kuruluş' }), h('span.big3__v.year', { text: c.founded })),
        c.branch ? h('div.big3__date', null, h('span.big3__k', { text: 'Futbol şubesi' }), h('span.big3__v.year', { text: c.branch })) : null,
        h('div.big3__date', null, h('span.big3__k', { text: 'Yaşı (2026)' }), h('span.big3__v.year', { text: (2026 - c.founded) + ' yıl' }))),
      h('p.cmodal__story', { text: c.story }),
      h('p.insp__note', { text: 'Arma temsilidir; kulübün gerçek logosu değildir.' }));
    const close = F.modal(box, { label: c.name });
  }

  F.register('kulupler', {
    init(el) {
      const C = F.CLUBS; let filter = 'tumu';
      el.append(F.S.phero(C.hero, { member: C.member, listen: () => C.hero.lead + ' ' + C.intro.join(' ') }));
      const seg = h('div.seg', { role: 'group', 'aria-label': 'Filtre' });
      [['tumu', 'Bütün kulüpler'], ['dunya', 'Dünya'], ['turkiye', 'Türkiye']].forEach(([id, l]) => seg.append(h('button', { type: 'button', 'aria-pressed': String(id === filter), 'data-f': id }, l)));
      const grid = h('div.clubgrid');
      const chart = h('div.agechart', { 'data-reveal': '' });
      function render() {
        grid.innerHTML = '';
        C.list.filter((c) => filter === 'tumu' || c.region === filter).forEach((c, i) => {
          const b = h('button.card.card--hover.club', { type: 'button', style: { '--i': i % 8, '--c1': c.colors[0], '--c2': c.colors[1] } },
            h('div.club__crest', { html: F.crest(c, 64) }),
            h('div.club__body', null, h('span.club__meta', { text: c.city + ' · ' + c.country }), h('span.club__name', { text: c.name }), h('span.club__fact', { text: c.fact })),
            h('span.club__year.year', { text: c.founded }));
          b.addEventListener('click', () => openClub(c)); grid.append(b);
        });
        // Kulüp yaşı çizelgesi
        chart.innerHTML = '';
        const y0 = 1850, y1 = 2026;
        chart.append(h('div.agechart__axis', null, [1850, 1875, 1900, 1925, 1950, 1975, 2000, 2026].map((y) => h('span', { style: { left: ((y - y0) / (y1 - y0)) * 100 + '%' }, text: y }))));
        C.list.filter((c) => filter === 'tumu' || c.region === filter).slice().sort((a, b) => a.founded - b.founded).forEach((c) => {
          const left = ((c.founded - y0) / (y1 - y0)) * 100;
          const row = h('button.agechart__row', { type: 'button', 'aria-label': c.name + ', ' + c.founded + ' yılında kuruldu' },
            h('span.agechart__label', null, c.region === 'turkiye' ? h('span.agechart__tr', { text: 'TR' }) : null, c.name),
            h('span.agechart__lane', null, h('span.agechart__bar', { style: { left: left + '%', width: (100 - left) + '%', background: `linear-gradient(90deg, ${c.colors[0]}, ${c.colors[1] === '#111111' ? '#555' : c.colors[1]})` } }, h('span.agechart__y', { text: c.founded + (c.branch ? ' (futbol ' + c.branch + ')' : '') }))));
          row.addEventListener('click', () => openClub(c)); chart.append(row);
        });
      }
      seg.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; filter = b.dataset.f; U.$$('button', seg).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); render(); });
      el.append(h('div.page', null,
        h('section.block', null, h('div.block__head', { 'data-reveal': '' }, h('p.eyebrow', { text: 'Kulüpler nasıl doğdu?' }), h('h2.h2', { text: 'Okul bahçesinden stadyuma' })),
          h('div.prose', { 'data-reveal': '', html: C.intro.map((p) => '<p>' + U.esc(p) + '</p>').join('') }), h('div', null, seg), grid),
        h('section.block', null, h('div.block__head', { 'data-reveal': '' }, h('p.eyebrow', { text: 'Kulüp yaşı çizelgesi' }), h('h2.h2', { text: 'Hangi kulüp ne kadar eski?' }), h('p.muted.small', { text: 'Çubuklar kuruluş yılından 2026’ya uzanır. Türkiye kulüpleri “TR” ile işaretlidir. Bir çubuğa dokunarak kulübün hikâyesini açın.' })), chart),
        h('section.block', null, h('div.block__head', { 'data-reveal': '' }, h('p.eyebrow', { text: 'Kulüp kültürü' }), h('h2.h2', { text: 'Renkler, stadyumlar ve derbiler' })),
          h('div.method', null, C.culture.map((c) => h('article.card.method__card', { 'data-reveal': '' }, h('div.card__body', null, h('h3.h4', { text: c.t }), h('p.card__text', { text: c.x })))))),
        h('p.insp__note', { text: 'Not: Sitedeki armalar kulüp renkleriyle çizilmiş temsili kalkanlardır; gerçek logolar değildir.' })
      ), F.S.next('kulupler'), F.Footer.make());
      render(); U.reveal(el);
    }
  });
})(window.FTT);
