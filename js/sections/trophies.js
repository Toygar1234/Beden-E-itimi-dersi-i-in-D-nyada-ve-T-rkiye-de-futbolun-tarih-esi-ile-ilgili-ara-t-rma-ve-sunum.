/* KUPALARIN TARİHİ — 3B kupa vitrini, kupa listesi ve doğuş sırası çizelgesi */
(function (F) {
  'use strict';
  const U = F.U, h = U.h;
  let viewer = null;
  const SILHOUETTE = '<svg viewBox="0 0 120 140" aria-hidden="true"><path d="M30 10h60v14c0 26-12 44-30 50-18-6-30-24-30-50z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M30 18H14c0 18 8 28 20 30M90 18h16c0 18-8 28-20 30" fill="none" stroke="currentColor" stroke-width="3"/><path d="M52 76h16v22H52zM36 98h48v12H36zM30 110h60v12H30z" fill="none" stroke="currentColor" stroke-width="3"/></svg>';

  F.register('kupalar', {
    init(el) {
      const D = F.TROPHIES;
      el.append(F.S.phero(D.hero, { member: D.member, listen: () => D.hero.lead + ' ' + D.list.map((t) => t.name + '. ' + t.story).join(' ') }));
      const stage = h('div.tview__stage');
      const info = h('div.tview__info');
      const list = h('div.tlist', { role: 'listbox', 'aria-label': 'Kupalar' });
      const placeholder = h('div.tview__ph', null, h('div.tview__sil', { html: SILHOUETTE }), h('p', { text: 'Bu kupa için 3B model hazırlanmadı.' }));
      function select(t, btn) {
        U.$$('.tlist__item', list).forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
        info.innerHTML = '';
        info.append(...[h('p.eyebrow', { text: t.org + ' · ' + t.since }), h('h2.h2', { text: t.name }),
          h('dl.insp__facts', null, h('dt', { text: 'Tasarım' }), h('dd', { text: t.designer || '—' }), h('dt', { text: 'Ölçü' }), h('dd', { text: t.size }), h('dt', { text: 'Malzeme' }), h('dd', { text: t.material })),
          h('p.insp__desc', { text: t.story }), h('div.insp__fact', null, h('strong', { text: 'Öne çıkan: ' }), t.fact),
          t.model ? h('p.insp__note', { text: 'Temsili 3B model: sürükleyerek döndürün, tekerlek veya iki parmakla yakınlaştırın.' }) : null].filter(Boolean));
        if (t.model && viewer) { placeholder.remove(); viewer.canvas.style.display = ''; viewer.setModel(t.model); }
        else { if (viewer) viewer.canvas.style.display = 'none'; stage.append(placeholder); }
      }
      D.list.forEach((t, i) => {
        const b = h('button.tlist__item', { type: 'button', role: 'option', 'aria-selected': String(i === 0) },
          h('span.tlist__icon', { html: t.model ? '<span class="tlist__3d">3B</span>' : SILHOUETTE }),
          h('span.tlist__txt', null, h('span.tlist__name', { text: t.name }), h('span.tlist__since', { text: t.since })));
        b.addEventListener('click', () => select(t, b)); list.append(b);
      });
      // Doğuş sırası
      const order = D.list.map((t) => ({ t, y: parseInt((t.since.match(/\d{4}/) || ['0'])[0], 10) })).filter((x) => x.y).sort((a, b) => a.y - b.y);
      const born = h('div.born', { 'data-reveal': '' }, order.map((o, i) => h('div.born__item', { style: { '--i': i } }, h('span.born__y.year', { text: o.y }), h('span.born__dot'), h('span.born__n', { text: o.t.name }))));
      el.append(h('div.page', null,
        h('section.block', null, h('div.block__head', { 'data-reveal': '' }, h('p.eyebrow', { text: '3B kupa vitrini' }), h('h2.h2', { text: 'Kupaları yakından inceleyin' })),
          h('div.tview', null, stage, info), list),
        h('section.block', null, h('div.block__head', { 'data-reveal': '' }, h('p.eyebrow', { text: 'Zaman çizgisi' }), h('h2.h2', { text: 'Kupaların doğuş sırası' })), born)
      ), F.S.next('kupalar'), F.Footer.make());
      if (F.K.supported) { viewer = F.Viewer(stage, { bg: 0x15213b, auto: 0.3 }); }
      select(D.list[0], list.firstChild);
      el._viewer = viewer; U.reveal(el);
    },
    enter(el) { el._viewer && el._viewer.start(); },
    leave(el) { el._viewer && el._viewer.stop(); }
  });
})(window.FTT);
