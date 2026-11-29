/* ETKİLEŞİMLİ KRONOLOJİ — Dünya / Türkiye / Birlikte; kategori ve dönem filtreleri,
   sürüklenebilir zaman şeridi, mini harita ve ayrıntı paneli. ← → ile olaylar arasında gezinir. */
(function (F) {
  'use strict';
  const U = F.U, h = U.h;
  const T = () => F.TIMELINE;

  F.register('kronoloji', {
    ownsArrows: true,
    init(el) {
      const st = { mode: 'dunya', cats: new Set(Object.keys(T().cats)), sel: 0, list: [] };
      const band = h('header.pband', null, h('div.pband__paint', null, F.S.painting('mob', 1600, 600)), h('div.pband__shade'),
        h('div.pband__inner', null, h('p.eyebrow', { text: '07 · Etkileşimli kronoloji' }), h('h1.pband__title', { html: 'Zamanın <em>şeridi</em>' }),
          h('p.pband__lead', { text: 'Dünya ve Türkiye futbol tarihinin önemli anları, iki ayrı çizelgede. Şeridi sürükleyin, bir karta dokunun ya da klavyede ← → tuşlarını kullanın.' })));
      const modeSeg = h('div.seg', { role: 'tablist', 'aria-label': 'Çizelge' });
      [['dunya', 'Dünya'], ['turkiye', 'Türkiye'], ['ikisi', 'Karşılaştır']].forEach(([id, l]) => { const b = h('button', { type: 'button', role: 'tab', 'aria-selected': String(id === st.mode), 'data-m': id }, l); modeSeg.append(b); });
      const catRow = h('div.tl__cats', { role: 'group', 'aria-label': 'Kategori filtresi' });
      Object.entries(T().cats).forEach(([k, c]) => { const b = h('button.chip', { type: 'button', 'aria-pressed': 'true', 'data-c': k }, h('span.chip__dot', { style: { color: c.color } }), c.label); catRow.append(b); });
      const eraRow = h('div.tl__eras');
      const viewport = h('div.tl__viewport', { tabindex: '0', 'aria-label': 'Zaman şeridi' });
      const track = h('div.tl__track'); viewport.append(track);
      const mini = h('div.tl__mini', { 'aria-hidden': 'true' }); const win = h('div.tl__win'); mini.append(win);
      const detail = h('article.tl__detail.card', { 'aria-live': 'polite' });
      const yearInput = h('input.tl__range', { type: 'range', min: '0', max: '1', value: '0', 'aria-label': 'Olaylar arasında kaydır' });
      el.append(band, h('section.tl', null,
        h('div.tl__bar', null, modeSeg, catRow),
        eraRow,
        viewport,
        h('div.tl__nav', null, h('button.icon-btn', { type: 'button', 'aria-label': 'Önceki olay', html: '<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>', onclick: () => select(st.sel - 1) }), yearInput, h('button.icon-btn', { type: 'button', 'aria-label': 'Sonraki olay', html: '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>', onclick: () => select(st.sel + 1) })),
        mini, detail
      ), F.S.next('kronoloji'), F.Footer.make());

      function build() {
        const T0 = T();
        let list = st.mode === 'ikisi' ? T0.dunya.map((e) => Object.assign({ r: 'dunya' }, e)).concat(T0.turkiye.map((e) => Object.assign({ r: 'turkiye' }, e))) : T0[st.mode].map((e) => Object.assign({ r: st.mode }, e));
        list = list.filter((e) => st.cats.has(e.c)).sort((a, b) => a.y - b.y);
        st.list = list; track.innerHTML = ''; mini.querySelectorAll('.tl__minidot').forEach((d) => d.remove());
        const gap = 190, pad = 120, W = pad * 2 + Math.max(1, list.length - 1) * gap;
        track.style.width = W + 'px';
        // Dönem bantları
        const eras = T0.eras[st.mode === 'turkiye' ? 'turkiye' : 'dunya'];
        eraRow.innerHTML = '';
        eras.forEach((er) => {
          const idx = list.map((e, i) => (e.y >= er.from && e.y <= er.to ? i : -1)).filter((i) => i >= 0);
          if (!idx.length) return;
          const x0 = pad + idx[0] * gap - gap / 2, x1 = pad + idx[idx.length - 1] * gap + gap / 2;
          track.append(h('div.tl__era', { style: { left: x0 + 'px', width: (x1 - x0) + 'px' } }, h('div.tl__erapaint', null, F.S.painting(er.scene, 640, 240)), h('span.tl__eraname', { text: er.name })));
          const jb = h('button.chip', { type: 'button' }, er.name); jb.addEventListener('click', () => select(idx[0])); eraRow.append(jb);
        });
        track.append(h('div.tl__axis'));
        list.forEach((e, i) => {
          const c = T0.cats[e.c]; const up = i % 2 === 0;
          const b = h('button.tl__ev' + (up ? '.is-up' : '.is-down') + (e.key ? '.is-key' : ''), { type: 'button', style: { left: (pad + i * gap) + 'px', '--cc': c.color }, 'data-i': i, 'aria-label': e.d + ': ' + e.t },
            h('span.tl__stem'), h('span.tl__dot'),
            h('span.tl__card', null, h('span.tl__y', { text: e.d }), h('span.tl__t', { text: e.t }), st.mode === 'ikisi' ? h('span.tl__region', { text: e.r === 'turkiye' ? 'Türkiye' : 'Dünya' }) : h('span.tl__cat', { text: c.label })));
          b.addEventListener('click', () => { if (!dragMoved) select(i); });
          track.append(b);
          mini.append(h('span.tl__minidot', { style: { left: ((i + 0.5) / list.length) * 100 + '%', background: c.color } }));
        });
        yearInput.max = String(Math.max(0, list.length - 1));
        select(Math.min(st.sel, list.length - 1), true);
      }
      function select(i, instant) {
        if (!st.list.length) { detail.innerHTML = '<p class="muted">Seçili kategorilerde olay yok.</p>'; return; }
        i = U.clamp(i, 0, st.list.length - 1); st.sel = i; yearInput.value = String(i);
        U.$$('.tl__ev', track).forEach((b) => b.classList.toggle('is-sel', +b.dataset.i === i));
        const e = st.list[i], c = T().cats[e.c], s = F.SOURCES.list[e.s];
        detail.innerHTML = '';
        detail.append(...[h('div.tl__dhead', null, h('span.year.tl__dy', { text: e.d }), h('span.tag', { style: { background: c.color, color: '#fff' }, text: c.label }), st.mode === 'ikisi' ? h('span.tag.tag--navy', { text: e.r === 'turkiye' ? 'Türkiye' : 'Dünya' }) : null),
          h('h2.h3', { text: e.t }), h('p', { text: e.x }),
          s ? h('p.refs', null, h('span.refs__label', { text: 'Kaynak:' }), h('a.refs__item', { href: '#/kaynakca/' + e.s, text: s.a + ' — ' + s.t })) : null,
          h('p.small.muted', { text: (i + 1) + ' / ' + st.list.length })].filter(Boolean));
        const x = 120 + i * 190 - viewport.clientWidth / 2;
        viewport.scrollTo({ left: x, behavior: instant || F.motionOff ? 'auto' : 'smooth' });
      }
      function syncMini() { const W = track.scrollWidth || 1; win.style.left = (viewport.scrollLeft / W) * 100 + '%'; win.style.width = Math.min(100, (viewport.clientWidth / W) * 100) + '%'; }
      viewport.addEventListener('scroll', syncMini, { passive: true });
      viewport.addEventListener('wheel', (e) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { viewport.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
      let dragMoved = false;
      U.drag(viewport, { start: () => { dragMoved = false; viewport.classList.add('is-drag'); }, move: (dx) => { if (Math.abs(dx) > 0) dragMoved = true; viewport.scrollLeft -= dx; }, end: () => { viewport.classList.remove('is-drag'); setTimeout(() => (dragMoved = false), 50); } });
      mini.addEventListener('pointerdown', (e) => { const b = mini.getBoundingClientRect(); const f = (e.clientX - b.left) / b.width; viewport.scrollLeft = f * track.scrollWidth - viewport.clientWidth / 2; });
      yearInput.addEventListener('input', () => select(+yearInput.value));
      modeSeg.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; st.mode = b.dataset.m; st.sel = 0; U.$$('button', modeSeg).forEach((x) => x.setAttribute('aria-selected', String(x === b))); build(); });
      catRow.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const k = b.dataset.c; if (st.cats.has(k) && st.cats.size > 1) st.cats.delete(k); else st.cats.add(k); b.setAttribute('aria-pressed', String(st.cats.has(k))); st.sel = 0; build(); });
      el._key = (e) => { if (e.key === 'ArrowRight') { select(st.sel + 1); e.preventDefault(); } if (e.key === 'ArrowLeft') { select(st.sel - 1); e.preventDefault(); } };
      el._build = build; el._st = st; el._modeSeg = modeSeg;
      build(); syncMini(); U.reveal(el);
    },
    enter(el, arg) {
      if (arg && (arg === 'turkiye' || arg === 'dunya' || arg === 'ikisi') && el._st.mode !== arg) { el._st.mode = arg; U.$$('button', el._modeSeg).forEach((x) => x.setAttribute('aria-selected', String(x.dataset.m === arg))); el._build(); }
      document.addEventListener('keydown', el._key);
    },
    leave(el) { document.removeEventListener('keydown', el._key); }
  });
})(window.FTT);
