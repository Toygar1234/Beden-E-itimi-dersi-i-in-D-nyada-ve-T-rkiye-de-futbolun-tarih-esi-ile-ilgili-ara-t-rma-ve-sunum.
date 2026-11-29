/* ANA SAYFA — sinematik giriş salonu ve şablondaki düzen:
   sol altta büyük başlık, sağda kısa metin, sağ üstte afiş kartı, altta bölüm şeridi ve sayaç */
(function (F) {
  'use strict';
  const U = F.U, h = U.h;
  let hero = null, el0 = null, stripIdx = 0, stripTimer = 0;

  function caption(name) { return F.Painter.caption(name); }

  F.register('home', {
    ownsArrows: false,
    init(el) {
      el0 = el;
      const chapters = F.ORDER.filter((o) => o.id !== 'home');
      const capEl = h('p.home__cap', { text: caption('glasgow1872') });
      const strip = h('div.home__strip', { role: 'list' });
      chapters.forEach((o, i) => {
        const b = h('a.home__chip', { href: '#/' + o.id, role: 'listitem', 'data-i': i },
          h('span.home__thumb', null, F.S.painting(o.scene, 320, 200)),
          h('span.home__chiptxt', null, h('span.home__chipnum', { text: o.num }), h('span.home__chiptitle', { text: o.title })));
        strip.append(b);
      });
      const counter = h('div.home__counter', null, h('span.home__count', { text: '01' }), h('span.home__of', { text: ' / ' + String(chapters.length).padStart(2, '0') }), h('span.home__label', { text: 'Sergi' }));
      const poster = h('a.home__poster', { href: '#', 'aria-label': 'Sunum modunu başlat', 'data-action': 'present' },
        h('span.home__posterimg', null, F.S.painting('taksim1923', 360, 460)),
        h('span.home__postertxt', null, h('strong', { text: 'Sunum modu' }), h('span', { text: '40 dakikalık ders akışı · P' })));
      const overlay = h('div.home__ui', null,
        poster,
        h('div.home__side', null,
          h('p', { text: 'Topla oynanan oyunlar binlerce yıllık. Ama bugünkü futbol 1863’te Londra’da yazılan kurallarla doğdu. Bu sergide futbolun dünyada ve Türkiye’deki hikâyesini müzede, haritalarda ve oyunlarda keşfedin.' }),
          h('div.home__ctas', null,
            h('a.btn.btn--light', { href: '#/giris' }, 'Keşfe başla'),
            h('a.btn.btn--accent', { href: '#/muze' }, '3B müzeye gir'))
        ),
        h('div.home__titlewrap', null,
          capEl,
          h('h1.home__title', { html: 'Futbolun<br><em>Zaman Yolculuğu</em>' }),
          h('p.home__sub', { text: 'Dünyada ve Türkiye’de futbolun tarihçesi · Beden Eğitimi Araştırma Sergisi' })),
        h('div.home__bottom', null, strip, counter)
      );
      const stage = h('div.home__stage');
      const fallback = h('div.home__fallback', null, F.S.painting('glasgow1872', 1600, 900));
      el.append(stage, h('div.home__vignette'), overlay);

      if (F.K.supported) {
        try {
          hero = F.Hero.mount(stage, {
            onPainting: (name) => { capEl.classList.remove('is-in'); setTimeout(() => { capEl.textContent = caption(name); capEl.classList.add('is-in'); }, 400); },
            onVitrine: () => F.go('muze')
          });
        } catch (e) { console.error(e); stage.append(fallback); }
      } else stage.append(fallback);

      // Bölüm şeridi: otomatik vurgulama (şablondaki 01/04 sayacı gibi)
      const chips = U.$$('.home__chip', strip);
      const setActive = (i) => { stripIdx = i; chips.forEach((c, k) => c.classList.toggle('is-on', k === i)); U.$('.home__count', counter).textContent = String(i + 1).padStart(2, '0'); };
      setActive(0);
      chips.forEach((c, i) => c.addEventListener('mouseenter', () => setActive(i)));
      el._cycle = () => { clearInterval(stripTimer); if (F.motionOff) return; stripTimer = setInterval(() => setActive((stripIdx + 1) % chips.length), 4500); };
      requestAnimationFrame(() => capEl.classList.add('is-in'));
    },
    enter(el) { hero && hero.start(); el._cycle && el._cycle(); },
    leave() { hero && hero.stop(); clearInterval(stripTimer); }
  });
  F.Home = { skipIntro: () => hero && hero.skipIntro(), restart: () => hero && hero.restartIntro() };
})(window.FTT);
