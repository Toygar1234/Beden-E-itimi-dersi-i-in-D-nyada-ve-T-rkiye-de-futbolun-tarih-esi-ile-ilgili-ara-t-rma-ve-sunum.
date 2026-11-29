/* TARİH ATLASI — Dünya ve Türkiye haritaları (SVG), dönem filtreleri,
   yakınlaştırma/kaydırma, İstanbul kümesi ve konum bilgi panelleri. */
(function (F) {
  'use strict';
  const U = F.U, h = U.h;
  const NS = 'http://www.w3.org/2000/svg';
  const sv = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
  const ERA_COL = { antik: '#8a3b22', '1800': '#c0531d', '1900': '#b98a2e', '1950': '#3f5f96', '2000': '#1b2a4a' };

  const MAPS = {
    dunya: { w: 1000, lon0: -170, lon1: 190, lat0: 82, lat1: -58, k: 1, title: 'Futbolun Dünya Atlası', places: () => F.PLACES.world, geo: () => F.GEO.world },
    turkiye: { w: 1000, lon0: 19, lon1: 45.5, lat0: 43.6, lat1: 34.6, k: Math.cos(39 * Math.PI / 180), title: 'Osmanlı’dan Cumhuriyet’e Futbol Atlası', places: () => F.PLACES.turkiye, geo: () => F.GEO.region }
  };
  function proj(m, lon, lat) { const sx = m.w / ((m.lon1 - m.lon0) * m.k); return [(lon - m.lon0) * m.k * sx, (m.lat0 - lat) * sx]; }
  function height(m) { const sx = m.w / ((m.lon1 - m.lon0) * m.k); return (m.lat0 - m.lat1) * sx; }

  function drawMap(svg, m, id) {
    svg.innerHTML = '';
    const H = height(m); svg.setAttribute('viewBox', `0 0 ${m.w} ${H}`);
    const defs = sv('defs', {});
    defs.innerHTML = `<pattern id="hatch-${id}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><line x1="0" y1="0" x2="0" y2="8" stroke="rgba(27,42,74,0.07)" stroke-width="2"/></pattern>
      <radialGradient id="sea-${id}" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#cfd6d4"/><stop offset="1" stop-color="#b3bec2"/></radialGradient>
      <filter id="ink-${id}"><feTurbulence baseFrequency="0.9" numOctaves="2" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.2"/></filter>`;
    svg.append(defs);
    svg.append(sv('rect', { x: -2000, y: -2000, width: m.w + 4000, height: H + 4000, fill: `url(#sea-${id})` }));
    svg.append(sv('rect', { x: -2000, y: -2000, width: m.w + 4000, height: H + 4000, fill: `url(#hatch-${id})` }));
    const g = sv('g', { class: 'atlas__land' });
    m.geo().forEach((ct) => {
      let d = '';
      ct.r.forEach((ring) => {
        let prevLon = null;
        for (let i = 0; i < ring.length; i += 2) {
          let lon = ring[i]; if (id === 'dunya' && lon < -170) lon += 360;
          if (prevLon != null && Math.abs(lon - prevLon) > 180) { d += 'Z'; prevLon = null; }
          const [x, y] = proj(m, lon, ring[i + 1]); d += (prevLon == null ? 'M' : 'L') + x.toFixed(1) + ' ' + y.toFixed(1); prevLon = lon;
        }
        d += 'Z';
      });
      const isTr = ct.n === 'Turkey';
      const known = id === 'dunya' && F.PLACES.countries[ct.n];
      g.append(sv('path', { d, class: 'atlas__country' + (isTr ? ' is-tr' : '') + (known ? ' is-known' : ''), 'data-n': ct.n }));
    });
    svg.append(g);
    // Enlem/boylam çizgileri
    const grat = sv('g', { class: 'atlas__grat' });
    const step = id === 'dunya' ? 30 : 2;
    for (let lon = Math.ceil(m.lon0 / step) * step; lon <= m.lon1; lon += step) { const [x] = proj(m, lon, 0); grat.append(sv('line', { x1: x, y1: 0, x2: x, y2: H })); }
    for (let lat = Math.ceil(m.lat1 / step) * step; lat <= m.lat0; lat += step) { const [, y] = proj(m, m.lon0, lat); grat.append(sv('line', { x1: 0, y1: y, x2: m.w, y2: y })); }
    svg.append(grat);
    if (id === 'turkiye') {
      [['İstanbul', 28.97, 41.6], ['Ankara', 32.85, 39.6], ['İzmir', 26.6, 38.1], ['Selanik', 22.9, 40.95], ['Trabzon', 39.7, 41.25], ['Karadeniz', 34.5, 42.6], ['Akdeniz', 31.5, 35.5], ['Ege Denizi', 25, 38.6]].forEach(([t, lon, lat], i) => {
        const [x, y] = proj(m, lon, lat); const tx = sv('text', { x, y, class: i >= 5 ? 'atlas__sea' : 'atlas__city' }); tx.textContent = t; svg.append(tx);
      });
    }
    // Pusula ve kartuş
    const [cx, cy] = [m.w - 60, H - 60];
    const comp = sv('g', { class: 'atlas__compass', transform: `translate(${cx} ${cy})` });
    comp.innerHTML = '<circle r="34" fill="none" stroke="#7a5a30" stroke-width="1"/><path d="M0 -40 L7 0 L0 40 L-7 0Z" fill="#8a3b22"/><path d="M-40 0 L0 7 L40 0 L0 -7Z" fill="#1b2a4a"/><text y="-46" text-anchor="middle">K</text>';
    svg.append(comp);
    const cart = sv('g', { class: 'atlas__cart', transform: 'translate(24 24)' });
    cart.innerHTML = `<rect width="${Math.min(360, m.w * 0.45)}" height="46" rx="6"/><text x="16" y="30">${m.title}</text>`;
    svg.append(cart);
    return H;
  }

  F.register('atlas', {
    init(el) {
      const st = { map: 'dunya', era: null, zoom: 1, cx: 500, cy: 250, H: 500 };
      const band = h('header.pband', null, h('div.pband__paint', null, F.S.painting('map', 1600, 600)), h('div.pband__shade'),
        h('div.pband__inner', null, h('p.eyebrow', { text: '08 · Tarih atlası' }), h('h1.pband__title', { html: 'Haritalarda <em>futbol</em>' }),
          h('p.pband__lead', { text: 'Futbolun doğduğu, kurallara bağlandığı ve büyüdüğü yerler. Bir işarete dokunun, dönem filtreleriyle zamanda gezinin, İstanbul’u yakınlaştırarak tarihî sahaları görün.' })));
      const tabs = h('div.seg', { role: 'tablist', 'aria-label': 'Harita' }, h('button', { type: 'button', role: 'tab', 'aria-selected': 'true', 'data-m': 'dunya' }, 'Dünya atlası'), h('button', { type: 'button', role: 'tab', 'aria-selected': 'false', 'data-m': 'turkiye' }, 'Türkiye atlası'));
      const eras = h('div.atlas__eras', { role: 'group', 'aria-label': 'Dönem filtresi' });
      [{ id: null, label: 'Bütün dönemler' }].concat(F.PLACES.eras).forEach((e, i) => { const b = h('button.chip', { type: 'button', 'aria-pressed': String(i === 0), 'data-e': e.id || '' }, e.id ? h('span.chip__dot', { style: { color: ERA_COL[e.id] } }) : null, e.label); eras.append(b); });
      const svg = sv('svg', { class: 'atlas__svg', role: 'img', 'aria-label': 'Tarih atlası haritası' });
      const markers = sv('g', { class: 'atlas__markers' });
      const mapBox = h('div.atlas__map', null, svg);
      const panel = h('div.atlas__panel.card');
      const list = h('ol.atlas__list');
      const tip = h('div.tooltip');
      const zoomUI = h('div.atlas__zoom', null,
        h('button.icon-btn', { type: 'button', 'aria-label': 'Yakınlaştır', html: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>', onclick: () => zoomBy(1.5) }),
        h('button.icon-btn', { type: 'button', 'aria-label': 'Uzaklaştır', html: '<svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg>', onclick: () => zoomBy(1 / 1.5) }),
        h('button.icon-btn', { type: 'button', 'aria-label': 'Haritayı sıfırla', html: '<svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/></svg>', onclick: () => reset() }));
      mapBox.append(zoomUI);
      el.append(band, h('section.atlas', null, h('div.atlas__bar', null, tabs, eras), h('div.atlas__grid', null, mapBox, h('aside.atlas__side', null, panel, h('h3.h4', { text: 'Konumlar', style: { margin: '18px 0 8px' } }), list))), F.S.next('atlas'), F.Footer.make(), tip);

      function setView() { const vw = 1000 / st.zoom, vh = st.H / st.zoom; st.cx = U.clamp(st.cx, vw / 2 - 100, 1000 - vw / 2 + 100); st.cy = U.clamp(st.cy, vh / 2 - 60, st.H - vh / 2 + 60); svg.setAttribute('viewBox', `${st.cx - vw / 2} ${st.cy - vh / 2} ${vw} ${vh}`); svg.style.setProperty('--z', st.zoom); updateMarkers(); }
      function zoomBy(f, px, py) { const nz = U.clamp(st.zoom * f, 1, 40); if (px != null) { st.cx = px + (st.cx - px) * (st.zoom / nz); st.cy = py + (st.cy - py) * (st.zoom / nz); } st.zoom = nz; setView(); }
      function reset() { st.zoom = 1; st.cx = 500; st.cy = st.H / 2; setView(); }
      function show(p) {
        const era = F.PLACES.eras.find((e) => e.id === p.era);
        panel.innerHTML = ''; panel.dataset.sel = p.id;
        panel.append(h('p.eyebrow', { text: (era ? era.label : '') + ' · ' + p.y }), h('h2.h3', { text: p.t }), h('p.atlas__pname', { text: p.name }), h('p', { text: p.x }));
        U.$$('.atlas__mk', markers).forEach((m) => m.classList.toggle('is-sel', m.dataset.id === p.id));
        U.$$('li', list).forEach((li) => li.classList.toggle('is-sel', li.dataset.id === p.id));
      }
      function focus(p) { const [x, y] = proj(MAPS[st.map], p.lon, p.lat); st.cx = x; st.cy = y; st.zoom = Math.max(st.zoom, p.ist ? 26 : st.map === 'dunya' ? 3 : 2); setView(); show(p); }
      function updateMarkers() {
        const m = MAPS[st.map]; markers.innerHTML = '';
        const ps = m.places().filter((p) => !st.era || p.era === st.era);
        const r = 7 / Math.sqrt(st.zoom) + 1.5 / st.zoom;
        const clusterIst = st.map === 'turkiye' && st.zoom < 8;
        const ist = ps.filter((p) => p.ist);
        ps.forEach((p, i) => {
          if (clusterIst && p.ist) return;
          const [x, y] = proj(m, p.lon, p.lat);
          const g = sv('g', { class: 'atlas__mk', transform: `translate(${x} ${y})`, 'data-id': p.id, tabindex: '0', role: 'button', 'aria-label': p.name + ', ' + p.y });
          g.append(sv('circle', { r: r * 2.1, class: 'atlas__pulse', fill: ERA_COL[p.era] }), sv('circle', { r, fill: ERA_COL[p.era], stroke: '#f3ead6', 'stroke-width': r * 0.3 }));
          if (st.map === 'turkiye' || st.zoom >= 2.2) { const t = sv('text', { y: -r * 1.7, 'font-size': 11 / st.zoom * Math.min(st.zoom, 2.2) }); t.textContent = p.y; g.append(t); }
          g.addEventListener('click', (e) => { e.stopPropagation(); show(p); });
          g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(p); } });
          g.addEventListener('pointerenter', (e) => { tip.textContent = p.name; tip.style.left = e.clientX + 'px'; tip.style.top = e.clientY + 'px'; tip.classList.add('is-on'); });
          g.addEventListener('pointerleave', () => tip.classList.remove('is-on'));
          if (panel.dataset.sel === p.id) g.classList.add('is-sel');
          markers.append(g);
        });
        if (clusterIst && ist.length) {
          const [x, y] = proj(m, 28.98, 41.02); const R = 13 / Math.sqrt(st.zoom);
          const g = sv('g', { class: 'atlas__mk atlas__cluster', transform: `translate(${x} ${y})`, tabindex: '0', role: 'button', 'aria-label': 'İstanbul: ' + ist.length + ' tarihî yer — yakınlaştır' });
          g.append(sv('circle', { r: R * 1.5, class: 'atlas__pulse', fill: '#c0531d' }), sv('circle', { r: R, fill: '#1b2a4a', stroke: '#e0c27a', 'stroke-width': R * 0.18 }));
          const t = sv('text', { y: R * 0.38, 'text-anchor': 'middle', class: 'atlas__count', 'font-size': R * 1.05 }); t.textContent = ist.length; g.append(t);
          const lb = sv('text', { y: -R * 1.7, 'text-anchor': 'middle', 'font-size': 12 / Math.sqrt(st.zoom) }); lb.textContent = 'İstanbul — yakınlaştır'; g.append(lb);
          g.addEventListener('click', (e) => { e.stopPropagation(); st.cx = x; st.cy = y; st.zoom = 26; setView(); F.toast('İstanbul’daki tarihî yerler gösteriliyor.'); });
          markers.append(g);
        }
        svg.append(markers);
        list.innerHTML = '';
        ps.forEach((p) => { const li = h('li', { 'data-id': p.id }, h('button', { type: 'button' }, h('span.chip__dot', { style: { color: ERA_COL[p.era] } }), h('span.atlas__ly', { text: p.y }), h('span', { text: p.name }))); li.querySelector('button').addEventListener('click', () => focus(p)); list.append(li); });
      }
      function load(id) {
        st.map = id; st.H = drawMap(svg, MAPS[id], id); st.zoom = 1; st.cx = 500; st.cy = st.H / 2;
        U.$$('button', tabs).forEach((b) => b.setAttribute('aria-selected', String(b.dataset.m === id)));
        const first = MAPS[id].places().find((p) => !st.era || p.era === st.era) || MAPS[id].places()[0];
        setView(); show(first);
      }
      tabs.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) load(b.dataset.m); });
      eras.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; st.era = b.dataset.e || null; U.$$('.chip', eras).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); updateMarkers(); });
      // Kaydırma / yakınlaştırma
      const toSvg = (cx, cy) => { const b = svg.getBoundingClientRect(); const vb = svg.viewBox.baseVal; const s = Math.max(vb.width / b.width, vb.height / b.height); const ox = (b.width - vb.width / s) / 2, oy = (b.height - vb.height / s) / 2; return [vb.x + (cx - b.left - ox) * s, vb.y + (cy - b.top - oy) * s, s]; };
      svg.addEventListener('wheel', (e) => { e.preventDefault(); const [x, y] = toSvg(e.clientX, e.clientY); zoomBy(e.deltaY < 0 ? 1.25 : 0.8, x, y); }, { passive: false });
      const pts = new Map(); let pinch = 0;
      svg.addEventListener('pointerdown', (e) => { pts.set(e.pointerId, [e.clientX, e.clientY]); });
      window.addEventListener('pointermove', (e) => {
        if (!pts.has(e.pointerId)) return; const [px, py] = pts.get(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]);
        if (pts.size === 2) { const [a, b] = [...pts.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) { const [x, y] = toSvg((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); zoomBy(d / pinch, x, y); } pinch = d; return; }
        const s = toSvg(0, 0)[2]; st.cx -= (e.clientX - px) * s; st.cy -= (e.clientY - py) * s; setView();
      });
      const up = (e) => { pts.delete(e.pointerId); if (pts.size < 2) pinch = 0; };
      window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
      el._load = load; load('dunya'); U.reveal(el);
    },
    enter(el, arg) { if (arg === 'turkiye' || arg === 'dunya') { el._load(arg); setTimeout(() => { const t = el.querySelector('.atlas'); t && t.scrollIntoView({ block: 'start' }); }, 60); } }
  });
})(window.FTT);
