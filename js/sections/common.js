/* Bölümlerin ortak yapı taşları: sayfa başlığı (tablo), bölüm metni, kaynak etiketleri, ekip */
(function (F) {
  'use strict';
  const U = F.U, h = U.h;
  const S = {};

  /* Ekip üyesi (tarayıcıda düzenlenen isimler öncelikli) */
  S.member = function (i) {
    const m = (F.TEAM.members[i] || {}); const over = U.store.get('team', {});
    return { name: (over[i] && over[i].trim()) || m.name, role: m.role, captain: m.captain };
  };

  /* Tembel boyanan tablo tuvali: ekrana girince çizilir */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((ents) => {
    ents.forEach((en) => { if (en.isIntersecting) { const c = en.target; io.unobserve(c); paintNow(c); } });
  }, { rootMargin: '300px' }) : null;
  function paintNow(c) {
    const w = +c.dataset.w, hh = +c.dataset.h;
    try { F.Painter.into(c, c.dataset.scene, w, hh); c.classList.add('is-painted'); } catch (e) { console.error(e); }
  }
  S.painting = function (scene, w, hh, cls) {
    const c = h('canvas' + (cls ? '.' + cls : ''), { 'data-scene': scene, 'data-w': w, 'data-h': hh, role: 'img', 'aria-label': F.Painter.caption(scene) });
    c.width = 16; c.height = 9;
    if (io) io.observe(c); else paintNow(c);
    return c;
  };
  S.frame = function (scene, cap) {
    return h('figure.frame-fig', null, h('div.frame', null, S.painting(scene, 1200, 675)), h('figcaption.frame__cap', { text: cap || F.Painter.caption(scene) }));
  };

  /* Sayfa başlığı — şablondaki gibi tam ekran tablo, sol altta büyük serif başlık */
  S.phero = function (cfg, o) {
    o = o || {};
    const cap = F.Painter.caption(cfg.scene);
    const el = h('header.phero', { 'data-reveal': '' },
      h('div.phero__paint', null, S.painting(cfg.scene, 1600, 900)),
      h('div.phero__shade'),
      h('div.phero__inner', null,
        h('p.eyebrow.phero__eyebrow', { text: cfg.eyebrow }),
        h('h1.phero__title', { html: cfg.title }),
        h('p.phero__cap', { text: cap })
      ),
      h('div.phero__side', null, h('p', { text: cfg.lead })),
      h('div.phero__bottom', null,
        o.member != null ? h('span.phero__member', null, h('span.phero__dot'), 'Sunan: ', h('strong', { text: S.member(o.member).name }), ' · ' + S.member(o.member).role) : null,
        h('span.phero__scroll', { 'aria-hidden': 'true' }, 'Aşağı kaydırın', h('i'))
      )
    );
    if (cfg.side) el.querySelector('.phero__side').append(h('p.phero__side2', { text: cfg.side }));
    if (o.listen) {
      const b = h('button.btn.btn--light.btn--sm.phero__listen', { type: 'button' }, '🔊 Dinle');
      b.addEventListener('click', () => { if (U.speech.speaking) { U.speech.stop(); b.textContent = '🔊 Dinle'; } else { U.speech.speak(o.listen(), () => (b.textContent = '🔊 Dinle')); b.textContent = '■ Durdur'; } });
      el.querySelector('.phero__side').append(b);
    }
    return el;
  };

  /* Kaynak etiketleri */
  S.refs = function (keys) {
    if (!keys || !keys.length) return null;
    const wrap = h('p.refs', null, h('span.refs__label', { text: 'Kaynaklar:' }));
    keys.forEach((k, i) => {
      const s = F.SOURCES.list[k]; if (!s) return;
      const a = h('a.refs__item', { href: '#/kaynakca/' + k, title: s.t }, s.a);
      wrap.append(a); if (i < keys.length - 1) wrap.append(' · ');
    });
    return wrap;
  };

  /* Bilgi kutuları (rakamlar) */
  S.facts = function (facts) {
    if (!facts) return null;
    return h('div.facts', null, facts.map((f) => h('div.fact', { 'data-reveal': '' }, h('span.fact__n', { text: f.n }), h('span.fact__l', { text: f.l }))));
  };
  S.note = function (n) {
    if (!n) return null;
    return h('aside.note' + (n.kind === 'debate' ? '.note--debate' : ''), { 'data-reveal': '' },
      h('span.note__icon', { 'aria-hidden': 'true', text: n.kind === 'debate' ? '⚖' : 'i' }),
      h('div', null, h('strong.note__title', { text: n.title }), h('p', { text: n.text })));
  };
  S.cards = function (cards) {
    if (!cards) return null;
    return h('div.icards', null, cards.map((c, i) => h('article.card.icard', { 'data-reveal': '', style: { '--i': i } },
      h('div.icard__top', null, h('span.tag.tag--gold', { text: c.tag || '' })),
      h('h3.card__title', { text: c.t }), h('p.card__meta', { text: c.k }), h('p.card__text', { text: c.x }))));
  };

  /* Bölüm iskeleti: başlık + sabit yan menü + bölümler + altbilgi */
  S.chapterPage = function (el, data, extra) {
    extra = extra || {};
    el.append(S.phero(data.hero, { member: data.member, listen: () => data.hero.lead + ' ' + data.chapters.map((c) => c.title + '. ' + c.body.join(' ').replace(/<[^>]+>/g, '')).join(' ') }));
    const nav = h('nav.chnav', { 'aria-label': 'Bölüm içi gezinme' }, h('p.chnav__title', { text: 'Bu bölümde' }));
    const main = h('div.chmain');
    data.chapters.forEach((ch, i) => {
      const a = h('a.chnav__link', { href: '#', 'data-target': ch.id }, h('span.chnav__num', { text: String(i + 1).padStart(2, '0') }), h('span', { text: ch.title }));
      a.addEventListener('click', (e) => { e.preventDefault(); const t = el.querySelector('#ch-' + ch.id); t && t.scrollIntoView({ behavior: F.motionOff ? 'auto' : 'smooth', block: 'start' }); });
      nav.append(a);
      const sec = h('section.chapter', { id: 'ch-' + ch.id, 'data-id': ch.id },
        h('div.chapter__head', { 'data-reveal': '' }, h('p.eyebrow', { text: ch.kicker }), h('h2.h2', { text: ch.title }), ch.lead ? h('p.lead', { text: ch.lead }) : null),
        h('div.prose', { 'data-reveal': '', html: ch.body.map((p) => '<p>' + p + '</p>').join('') }),
        ch.scene ? S.frame(ch.scene) : null,
        S.facts(ch.facts),
        ch.quote ? h('blockquote.quote', { 'data-reveal': '' }, h('p', { text: '“' + ch.quote.text + '”' }), h('cite', { text: ch.quote.by })) : null,
        S.cards(ch.cards),
        extra.widget ? extra.widget(ch) : null,
        S.note(ch.note),
        S.refs(ch.src)
      );
      main.append(sec);
    });
    el.append(h('div.chwrap', null, nav, main));
    // Okunan bölümü yan menüde işaretle
    if ('IntersectionObserver' in window) {
      const ob = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) nav.querySelectorAll('.chnav__link').forEach((a) => a.classList.toggle('is-on', a.dataset.target === en.target.dataset.id)); }), { root: el, rootMargin: '-40% 0px -55% 0px' });
      main.querySelectorAll('.chapter').forEach((s) => ob.observe(s));
    }
    return main;
  };

  /* Sonraki bölüm bağlantısı */
  S.next = function (id) {
    const i = F.ORDER.findIndex((o) => o.id === id); const n = F.ORDER[i + 1]; if (!n) return null;
    const a = h('a.nextch', { href: '#/' + n.id, 'data-reveal': '' },
      h('div.nextch__paint', null, S.painting(n.scene, 960, 540)),
      h('div.nextch__txt', null, h('span.eyebrow', { text: 'Sıradaki bölüm · ' + n.num }), h('span.nextch__title', { text: n.title }), h('span.nextch__desc', { text: n.short + ' →' })));
    return a;
  };

  /* Bir bölüme ok ile kaydır */
  S.scrollTo = function (el, id) { const t = el.querySelector('#ch-' + id) || el.querySelector('[data-anchor="' + id + '"]'); if (t) setTimeout(() => t.scrollIntoView({ behavior: 'auto', block: 'start' }), 80); };

  F.S = S;
})(window.FTT);
