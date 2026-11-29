/* GİRİŞ, DÜNYA ve TÜRKİYE bölümleri + bölüm içi etkileşimli parçalar */
(function (F) {
  'use strict';
  const U = F.U, h = U.h, S = () => F.S;

  /* ---- Kural kartları (önce / sonra) ---- */
  function rulesWidget() {
    const rules = F.CHAPTERS.dunya.rules;
    const wrap = h('div.rules', { 'data-reveal': '' });
    rules.forEach((r) => {
      const c = h('button.rule', { type: 'button', 'aria-pressed': 'false' },
        h('span.rule__year', { text: r.y }), h('span.rule__title', { text: r.t }),
        h('span.rule__face.rule__before', null, h('em', { text: 'Önce' }), r.b),
        h('span.rule__face.rule__after', null, h('em', { text: 'Sonra' }), r.a),
        h('span.rule__hint', { text: 'Dokun: önce / sonra' }));
      c.addEventListener('click', () => c.setAttribute('aria-pressed', String(c.getAttribute('aria-pressed') !== 'true')));
      wrap.append(c);
    });
    return wrap;
  }
  /* ---- Yayılış özeti (küreye bağlantı) ---- */
  function spreadWidget() {
    const list = h('ol.spreadlist', { 'data-reveal': '' });
    F.PLACES.spread.slice(0, 18).forEach((s) => list.append(h('li', null, h('span.year', { text: s.y }), h('span', { text: s.t }))));
    return h('div.spreadw', null, list, h('a.btn.btn--primary', { href: '#/kure' }, '🌍 3B kürede yayılışı izle'));
  }
  /* ---- Büyük üçlü: kuruluş ve futbol şubesi ayrı ---- */
  function bigThree(ch) {
    const wrap = h('div.bigthree');
    ch.bigthree.forEach((c) => {
      wrap.append(h('article.card.big3', { 'data-reveal': '', style: { '--c1': c.colors[0], '--c2': c.colors[1] } },
        h('div.big3__band'),
        h('div.card__body', null,
          h('h3.card__title', { text: c.name }),
          h('div.big3__dates', null,
            h('div.big3__date', null, h('span.big3__k', { text: 'Kulübün kuruluşu' }), h('span.big3__v.year', { text: c.founded }), h('span.big3__n', { text: c.foundedNote })),
            h('div.big3__date', null, h('span.big3__k', { text: 'Futbol takımı / şubesi' }), h('span.big3__v.year', { text: c.branch }), h('span.big3__n', { text: c.branchNote }))),
          h('p.card__text', { text: c.extra }))));
    });
    return wrap;
  }
  /* ---- Büyük anlar şeridi ---- */
  function moments(ch) {
    const strip = h('div.moments', { 'data-reveal': '' });
    const detail = h('div.moments__detail.card');
    const show = (m, b) => { strip.querySelectorAll('.moment').forEach((x) => x.setAttribute('aria-pressed', 'false')); b.setAttribute('aria-pressed', 'true'); detail.innerHTML = ''; detail.append(h('span.year.moments__y', { text: m.y }), h('h3.h3', { text: m.t }), h('p', { text: m.x })); };
    ch.moments.forEach((m, i) => { const b = h('button.moment', { type: 'button', 'aria-pressed': 'false' }, h('span.moment__y', { text: m.y }), h('span.moment__t', { text: m.t })); b.addEventListener('click', () => show(m, b)); strip.append(b); if (i === ch.moments.length - 2) setTimeout(() => show(m, b)); });
    return h('div', null, strip, detail);
  }

  function registerChapter(id, data, widgets) {
    F.register(id, {
      init(el) {
        S().chapterPage(el, data, { widget: (ch) => (ch.widget && widgets[ch.widget] ? widgets[ch.widget](ch) : null) });
        el.append(S().next(id), F.Footer.make());
        U.reveal(el);
      },
      enter(el, arg) { if (arg) S().scrollTo(el, arg); }
    });
  }
  registerChapter('dunya', F.CHAPTERS.dunya, { rules: rulesWidget, spread: spreadWidget });
  registerChapter('turkiye', F.CHAPTERS.turkiye, { bigthree: bigThree, moments });

  /* ---------------- GİRİŞ VE ARAŞTIRMA ---------------- */
  F.register('giris', {
    init(el) {
      const I = F.INTRO;
      el.append(S().phero(I.hero, { member: 0, listen: () => I.hero.lead + ' ' + I.hero.side + ' Araştırma sorumuz: ' + I.question }));
      const team = h('div.team', { 'data-reveal': '' });
      F.TEAM.members.forEach((m, i) => {
        const mem = S().member(i);
        const name = h('span.team__name', { contenteditable: 'true', spellcheck: 'false', 'aria-label': (i + 1) + '. üyenin adı (düzenlenebilir)', text: mem.name });
        name.addEventListener('blur', () => { const o = U.store.get('team', {}); o[i] = name.textContent.trim(); U.store.set('team', o); F.toast('İsim kaydedildi (bu tarayıcıda).'); });
        name.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); name.blur(); } });
        team.append(h('article.card.team__card', null,
          h('span.team__badge', { text: m.captain ? 'Kaptan' : String(i + 1) }),
          name, h('span.team__role', { text: m.role }),
          h('a.team__link', { href: '#/' + m.topic, text: 'Bölümüne git →' })));
      });
      const map = h('div.sitemap');
      F.ORDER.filter((o) => o.id !== 'home' && o.id !== 'giris').forEach((o) => map.append(
        h('a.card.card--hover.sitemap__card', { href: '#/' + o.id, 'data-reveal': '' },
          h('div.card__media', null, S().painting(o.scene, 480, 300)),
          h('div.card__body', null, h('span.eyebrow', { text: o.num }), h('h3.card__title', { text: o.title }), h('p.card__meta', { text: o.short })))));
      el.append(h('div.page', null,
        h('section.qblock', { 'data-reveal': '' }, h('p.eyebrow', { text: 'Araştırma sorusu' }), h('p.qblock__q', { text: '“' + I.question + '”' })),
        h('section.block', null,
          h('div.block__head', { 'data-reveal': '' }, h('p.eyebrow', { text: 'Amaçlarımız' }), h('h2.h2', { text: 'Bu sergiyle neyi amaçladık?' })),
          h('ol.goals', null, I.goals.map((g, i) => h('li.goal', { 'data-reveal': '' }, h('span.goal__n', { text: String(i + 1).padStart(2, '0') }), h('span', { text: g }))))),
        h('section.block', null,
          h('div.block__head', { 'data-reveal': '' }, h('p.eyebrow', { text: 'Yöntem' }), h('h2.h2', { text: 'Nasıl araştırdık?' })),
          h('div.method', null, I.method.map((m) => h('article.card.method__card', { 'data-reveal': '' }, h('div.card__body', null, h('h3.h4', { text: m.t }), h('p.card__text', { text: m.x })))))),
        h('section.block', null,
          h('div.block__head', { 'data-reveal': '' }, h('p.eyebrow', { text: 'Ekibimiz' }), h('h2.h2', { text: 'Altı araştırmacı, altı konu' }), h('p.muted.small', { text: 'İsimlere dokunarak düzenleyebilirsiniz. Kalıcı değişiklik için js/data/team.js dosyasını güncelleyin.' })),
          team),
        h('section.block', null,
          h('div.block__head', { 'data-reveal': '' }, h('p.eyebrow', { text: 'Kullanım kılavuzu' }), h('h2.h2', { text: 'Sergiyi nasıl gezmeli?' })),
          h('div.method', null, I.howto.map((m) => h('article.card.method__card', { 'data-reveal': '' }, h('div.card__body', null, h('h3.h4', { text: m.t }), h('p.card__text', { text: m.x })))))),
        h('section.block', null,
          h('div.block__head', { 'data-reveal': '' }, h('p.eyebrow', { text: 'Sergi haritası' }), h('h2.h2', { text: 'Bütün bölümler' })),
          map)
      ), S().next('giris'), F.Footer.make());
      U.reveal(el);
    }
  });
})(window.FTT);
