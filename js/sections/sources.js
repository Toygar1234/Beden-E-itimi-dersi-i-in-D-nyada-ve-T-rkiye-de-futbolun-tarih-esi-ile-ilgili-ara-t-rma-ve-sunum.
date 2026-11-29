/* KAYNAKÇA VE ARAŞTIRMA ARŞİVİ — kaynaklar arası farklılıklar, gruplanmış kaynakça, görsel notu */
(function (F) {
  'use strict';
  const U = F.U, h = U.h;
  F.register('kaynakca', {
    init(el) {
      const S = F.SOURCES;
      el.append(F.S.phero({ scene: 'library', eyebrow: '13 · Kaynakça ve araştırma arşivi', title: 'Kaynaklar ve <em>arşiv</em>', lead: 'Bu sergideki bilgiler kurumsal kaynaklar, akademik çalışmalar ve güvenilir basın arşivleriyle doğrulandı. Kaynakların birbirinden farklı bilgi verdiği yerleri de saklamadık.', side: 'Her bölümün altındaki “Kaynaklar” bağlantıları sizi doğrudan bu sayfadaki ilgili kayda getirir.' }, { member: 0 }));
      const debates = h('div.debates');
      S.debates.forEach((d, i) => debates.append(h('article.card.debate', { 'data-reveal': '', style: { '--i': i % 6 } },
        h('div.card__body', null, h('h3.h4', { text: d.t }),
          h('div.debate__ab', null, h('div.debate__a', null, h('span', { text: 'A' }), d.a), h('span.debate__vs', { text: 'ya da' }), h('div.debate__b', null, h('span', { text: 'B' }), d.b)),
          h('p.card__text', { text: d.x })))));
      const groups = h('div.srcgroups');
      S.groups.forEach((g) => {
        const items = Object.entries(S.list).filter(([, s]) => s.g === g.id).sort((a, b) => a[1].a.localeCompare(b[1].a, 'tr'));
        groups.append(h('section.srcgroup', { 'data-reveal': '' }, h('h3.h3', { text: g.title }), h('p.muted.small', { text: g.note }),
          h('ol.srclist', null, items.map(([k, s]) => h('li.src', { id: 'src-' + k, 'data-anchor': k }, h('span.src__a', { text: s.a }), ' ', s.u ? h('a.src__t', { href: s.u, target: '_blank', rel: 'noopener' }, s.t) : h('em.src__t', { text: s.t }), s.u ? h('span.src__u', { text: ' — ' + s.u.replace(/^https?:\/\//, '').split('/')[0] }) : null)))));
      });
      el.append(h('div.page', null,
        h('section.block', null, h('div.block__head', { 'data-reveal': '' }, h('p.eyebrow', { text: 'Araştırma arşivi' }), h('h2.h2', { text: 'Kaynaklar arasında farklılıklar' }), h('p.muted', { text: 'Tarih araştırmasında kaynaklar her zaman aynı bilgiyi vermez. Bulduğumuz farklılıkları ve hangi bilgiyi neden esas aldığımızı aşağıda gösterdik.' })), debates),
        h('section.block', null, h('div.block__head', { 'data-reveal': '' }, h('p.eyebrow', { text: 'Kaynakça' }), h('h2.h2', { text: 'Yararlandığımız kaynaklar' }), h('p.muted.small', { text: 'Güncel olaylar (2026 Dünya Kupası, play-off maçları) kurumsal ve basın kaynaklarından doğrulandı. Bağlantılar 29 Kasım 2026’da kontrol edildi.' })), groups),
        h('section.block', null, h('aside.note', { 'data-reveal': '' }, h('span.note__icon', { 'aria-hidden': 'true', text: 'i' }), h('div', null, h('strong.note__title', { text: 'Görseller ve modeller hakkında' }), h('p', { text: S.visuals }))))
      ), F.Footer.make());
      U.reveal(el);
    },
    enter(el, arg) {
      if (!arg) return;
      const t = el.querySelector('#src-' + CSS.escape(arg));
      if (t) { setTimeout(() => { t.scrollIntoView({ block: 'center' }); t.classList.add('is-hl'); setTimeout(() => t.classList.remove('is-hl'), 2400); }, 120); }
    }
  });
})(window.FTT);
