/* ==========================================================================
   ALTBİLGİ — Driftbar "Meadow Footer" şablonundan uyarlandı:
   kâğıt rengi üst bölüm (marka bloğu + üç bağlantı sütunu), alt yarıda
   mavi saatte bir çayır sahası (video yerine yağlıboya canlandırma + ateş
   böcekleri), sise gömülen dev buzlu cam "Futbol" yazısı.
   ========================================================================== */
(function (F) {
  'use strict';
  const U = F.U, h = U.h;
  const BALL = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7.2l3.6 2.6-1.4 4.2H9.8L8.4 9.8z" fill="currentColor"/><path d="M12 2.2v5M15.6 9.8l4.6-1.6M14.2 14l2.8 4M9.8 14L7 18M8.4 9.8L3.8 8.2" stroke="currentColor" stroke-width="1.4" fill="none"/></svg>';
  const AVATAR = '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#e6dcc6"/><circle cx="12" cy="9.2" r="4.4" fill="#1b2a4a"/><path d="M3 25c0-6 4-9.4 9-9.4S21 19 21 25Z" fill="#1b2a4a"/></svg>';

  function fireflies(stage) {
    const cv = h('canvas.footer__flies', { 'aria-hidden': 'true' }); stage.append(cv);
    const ctx = cv.getContext('2d'); const r = U.rng(21);
    const flies = Array.from({ length: 46 }, () => ({ x: r(), y: 0.62 + r() * 0.36, p: r() * 6.28, s: 0.4 + r() * 0.8, a: r() * 6.28 }));
    let raf = 0, vis = false;
    function draw(t) {
      raf = requestAnimationFrame(draw);
      const W = cv.clientWidth, H = cv.clientHeight; if (!W) return;
      if (cv.width !== W) { cv.width = W; cv.height = H; }
      ctx.clearRect(0, 0, W, H);
      flies.forEach((f) => {
        f.a += 0.004 * f.s; const x = (f.x + Math.sin(f.a + t * 0.0002) * 0.02) * W, y = (f.y + Math.cos(f.a * 1.3) * 0.015) * H;
        const al = 0.35 + 0.65 * Math.max(0, Math.sin(t * 0.002 * f.s + f.p));
        const g = ctx.createRadialGradient(x, y, 0, x, y, 9); g.addColorStop(0, `rgba(255,226,150,${al})`); g.addColorStop(1, 'rgba(255,226,150,0)');
        ctx.fillStyle = g; ctx.fillRect(x - 9, y - 9, 18, 18);
      });
    }
    if ('IntersectionObserver' in window) new IntersectionObserver((en) => { en.forEach((e) => { vis = e.isIntersecting; if (vis && !F.motionOff) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); } else cancelAnimationFrame(raf); }); }).observe(cv);
  }

  F.Footer = {
    make() {
      const cap = F.S.member(0);
      const col = (title, links, menu) => h('nav.col' + (menu ? '.col--menu' : ''), { 'aria-label': title }, h('h3.col__title', { text: title }),
        h('ul.col__list', null, links.map(([t, href, ext]) => h('li', null, h('a', ext ? { href, target: '_blank', rel: 'noopener' } : { href }, t)))));
      const stage = h('div.footer__stage', { 'aria-hidden': 'true' }, h('div.footer__paint', null, F.S.painting('meadow', 1600, 900)));
      const el = h('footer.footer', null,
        stage,
        h('p.footer__wordmark', { 'aria-hidden': 'true', text: 'Futbol' }),
        h('div.footer__fog', { 'aria-hidden': 'true' }),
        h('div.footer__content', null,
          h('div.brand', null,
            h('a.brand__logo', { href: '#/', 'aria-label': 'Futbolun Zaman Yolculuğu ana sayfa' }, h('span.brand__tile'), 'Futbolun Zaman Yolculuğu'),
            h('h2.brand__title', { text: 'Bir oyunun binlerce yıllık hikâyesi' }),
            h('p.brand__text', { text: 'Antik top oyunlarından 2026 Dünya Kupası’na; Kadıköy çayırlarından Taksim Stadı’na. Dünya ve Türkiye futbol tarihini müze, harita, kronoloji ve oyunlarla anlatan bir Beden Eğitimi araştırma sergisi.' }),
            h('a.brand__cta', { href: '#', 'data-action': 'present', html: BALL + 'Sunumu başlat' }),
            h('p.brand__copy', { text: '© ' + F.TEAM.year + ' Beden Eğitimi Araştırma Grubu · ' + F.TEAM.city }),
            h('p.brand__by', null, 'Emekle hazırlandı ', h('span.brand__heart', { 'aria-label': 'sevgiyle', text: '💙' }), ' · ', h('span.brand__author', null, h('span.brand__avatar', { 'aria-hidden': 'true', html: AVATAR }), cap.name + ' ve ekibi')),
            h('ul.brand__status', { 'aria-label': 'Sergi bilgileri' },
              h('li.chip2', null, h('span.chip2__dot', { 'aria-hidden': 'true' }), F.TEAM.members.length + ' araştırmacı'),
              h('li.chip2', { html: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7" /><path d="M20 4v7h-7" /></svg>' + (F.TIMELINE.dunya.length + F.TIMELINE.turkiye.length) + ' kronoloji kaydı' }),
              h('li.chip2', { html: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-2.9-5.4 2.9 1.1-6L3.2 9.4l6.1-.8Z" /></svg>' + Object.keys(F.SOURCES.list).length + ' kaynak' }))
          ),
          col('Menü', [['Giriş', '#/giris'], ['Dünyada Futbol', '#/dunya'], ['Türkiye’de Futbol', '#/turkiye'], ['Kulüpler', '#/kulupler'], ['Kupalar', '#/kupalar']], true),
          col('Keşfet', [['Efsaneler ve ekipman', '#/efsaneler'], ['Etkileşimli kronoloji', '#/kronoloji'], ['Tarih atlası', '#/atlas'], ['3B dünya küresi', '#/kure'], ['3B futbol müzesi', '#/muze'], ['Simülasyonlar', '#/simulasyon'], ['Bilgi yarışması', '#/yarisma']]),
          col('Kurumlar', [['FIFA', 'https://inside.fifa.com', 1], ['UEFA', 'https://www.uefa.com', 1], ['IFAB', 'https://www.theifab.com', 1], ['TFF', 'https://www.tff.org', 1], ['The FA', 'https://www.thefa.com', 1], ['Kaynakça ve arşiv', '#/kaynakca']])
        )
      );
      fireflies(stage);
      return el;
    }
  };
})(window.FTT);
