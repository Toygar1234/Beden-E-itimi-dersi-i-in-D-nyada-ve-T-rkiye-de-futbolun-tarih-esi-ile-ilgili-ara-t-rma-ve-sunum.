/* ==========================================================================
   Nesne görüntüleyici (stüdyo) ve müze inceleme penceresi
   Döndür (sürükle), yakınlaştır (tekerlek / iki parmak), malzemeleri vurgula.
   ========================================================================== */
(function (F) {
  'use strict';
  const U = F.U;

  /* ---------- Yeniden kullanılabilir stüdyo görüntüleyici ---------- */
  function Viewer(container, o) {
    o = o || {};
    const canvas = document.createElement('canvas'); canvas.className = 'viewer-canvas'; container.append(canvas);
    const r = F.K.renderer(canvas, { shadows: true, alpha: false, exposure: 1.1 });
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(o.bg || 0x15213b);
    scene.environment = F.K.env(r);
    const cam = new THREE.PerspectiveCamera(32, 1, 0.01, 50);
    // Siklorama (kıvrık fon)
    const cyc = new THREE.Mesh(new THREE.CylinderGeometry(6, 6, 6, 64, 1, true, Math.PI * 0.5, Math.PI), new THREE.MeshStandardMaterial({ color: o.cyc || 0x1d2b4c, roughness: 0.95, side: THREE.BackSide }));
    cyc.position.set(0, 2.6, 0); scene.add(cyc);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(6, 64), new THREE.MeshStandardMaterial({ color: o.floor || 0x1a2644, roughness: 0.9 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.8, 0.05, 64), new THREE.MeshStandardMaterial({ color: 0x0f1830, roughness: 0.35, metalness: 0.2 })); disc.position.y = 0.025; disc.receiveShadow = true; scene.add(disc);
    const ringm = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.008, 8, 96), new THREE.MeshStandardMaterial({ color: 0xc39a43, metalness: 1, roughness: 0.3 })); ringm.rotation.x = Math.PI / 2; ringm.position.y = 0.05; scene.add(ringm);
    scene.add(new THREE.HemisphereLight(0xfff3e0, 0x1a2240, 0.45));
    const key = new THREE.DirectionalLight(0xffecd2, 2.3); key.position.set(2.2, 4, 2.6); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 4;
    Object.assign(key.shadow.camera, { left: -1.5, right: 1.5, top: 1.5, bottom: -1.5, near: 0.5, far: 12 }); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.01; scene.add(key);
    const rim = new THREE.DirectionalLight(0xbcd0ff, 1.1); rim.position.set(-3, 2.2, -2.5); scene.add(rim);
    const fill = new THREE.PointLight(0xffd9a8, 0.5, 8, 2); fill.position.set(-1.5, 1, 2.5); scene.add(fill);

    const pivot = new THREE.Group(); scene.add(pivot);
    const orbit = F.K.Orbit(cam, canvas, { target: new THREE.Vector3(0, 0.55, 0), dist: 3.1, min: 1.2, max: 6, theta: 0.5, phi: 1.2, minPhi: 0.3, maxPhi: 1.52, auto: o.auto == null ? 0.25 : o.auto });
    let model = null, mats = [], hl = null, hlT = 0;

    function setModel(keyName) {
      if (model) { pivot.remove(model); model = null; }
      const m = F.Models.build(keyName); if (!m) return;
      mats = [];
      m.traverse((ch) => {
        if (!ch.isMesh && !ch.isLineSegments) return;
        if (Array.isArray(ch.material)) ch.material = ch.material.map((x) => x.clone()); else ch.material = ch.material.clone();
        (Array.isArray(ch.material) ? ch.material : [ch.material]).forEach((mm) => { mats.push({ m: mm, tag: ch.userData.mat, color: mm.color ? mm.color.clone() : null, em: mm.emissive ? mm.emissive.clone() : null }); });
      });
      const b = F.K.bounds(m); const sc = 1.1 / Math.max(b.size.x, b.size.y, b.size.z);
      m.scale.setScalar(sc); m.position.set(-b.center.x * sc, 0.05 - b.box.min.y * sc, -b.center.z * sc);
      model = m; pivot.add(m); hl = null;
      const h = b.size.y * sc; orbit.set({ target: new THREE.Vector3(0, 0.05 + h / 2, 0), dist: 2.7 + h * 0.6, theta: 0.5, phi: 1.2 }, true);
      return { size: b.size };
    }
    function highlight(tagName) {
      hl = tagName; hlT = 0;
      mats.forEach((x) => {
        if (x.color) x.m.color.copy(x.color);
        if (x.em) x.m.emissive.copy(x.em);
        if (tagName && x.tag !== tagName && x.color) x.m.color.multiplyScalar(0.22);
      });
    }
    const loop = F.K.loop((dt, t) => {
      orbit.update(dt);
      if (hl) { const k = 0.25 + Math.sin(t * 4) * 0.12; const c = new THREE.Color((F.MUSEUM.materials[hl] || {}).color || '#e0c27a'); mats.forEach((x) => { if (x.tag === hl && x.em) x.m.emissive.copy(c).multiplyScalar(k); }); }
      r.render(scene, cam);
    });
    let host = container;
    const resize = () => F.K.fit(r, cam, host);
    const ro = 'ResizeObserver' in window ? new ResizeObserver(resize) : null; ro && ro.observe(host);
    window.addEventListener('resize', resize);
    return {
      canvas, setModel, highlight, orbit,
      attach(el) { if (el === host) return; ro && ro.unobserve(host); host = el; el.append(canvas); ro && ro.observe(el); resize(); },
      start() { resize(); loop.start(); }, stop() { loop.stop(); },
      reset() { orbit.set({ theta: 0.5, phi: 1.2 }); }, zoom: (f) => orbit.zoom(f),
      auto(on) { orbit.autoRotate = on ? 0.25 : 0; }, get autoOn() { return !!orbit.autoRotate; }
    };
  }
  F.Viewer = Viewer;

  /* ---------- İnceleme penceresi (müze, efsaneler, kupalar) ---------- */
  let shared = null;
  F.Inspector = {
    open(item, list) {
      const h = U.h;
      const D = F.MUSEUM;
      const room = D.rooms.find((r) => r.id === item.room);
      const stage = h('div.insp__stage');
      const tools = h('div.insp__tools');
      const box = h('div.insp', null, stage, h('div.insp__info'));
      const info = box.querySelector('.insp__info');
      const close = F.modal(box, { wide: true, label: item.name, onClose: () => { shared && shared.stop(); U.speech.stop(); } });
      if (!F.K.supported) {
        stage.append(h('div.insp__fallback', null, h('p', { text: 'Bu cihazda 3B görüntüleme desteklenmiyor. Nesne bilgileri sağda yer alıyor.' })));
      } else {
        if (!shared) shared = Viewer(stage); else shared.attach(stage);
        try { shared.setModel(item.model); } catch (e) { console.error(e); }
        shared.highlight(null); shared.start();
        stage.append(tools);
        const btn = (label, svg, fn) => { const b = h('button.icon-btn.icon-btn--glass', { type: 'button', 'aria-label': label, title: label, html: svg }); b.addEventListener('click', fn); tools.append(b); return b; };
        btn('Yakınlaştır', '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>', () => shared.zoom(0.8));
        btn('Uzaklaştır', '<svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg>', () => shared.zoom(1.25));
        const ab = btn('Otomatik döndür', '<svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/></svg>', () => { shared.auto(!shared.autoOn); ab.classList.toggle('is-on', shared.autoOn); });
        ab.classList.add('is-on');
        btn('Sıfırla', '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>', () => shared.reset());
        stage.append(h('p.insp__hint', { text: 'Sürükleyerek döndürün · tekerlek veya iki parmakla yakınlaştırın' }));
      }
      const mats = h('div.insp__mats', null, h('span.insp__label', { text: 'Malzemeler' }));
      (item.mats || []).forEach((m) => {
        const md = D.materials[m] || { label: m, color: '#999' };
        const c = h('button.chip', { type: 'button', 'aria-pressed': 'false' }, h('span.chip__dot', { style: { color: md.color } }), md.label);
        c.addEventListener('click', () => { const on = c.getAttribute('aria-pressed') !== 'true'; mats.querySelectorAll('.chip').forEach((x) => x.setAttribute('aria-pressed', 'false')); c.setAttribute('aria-pressed', String(on)); shared && shared.highlight(on ? m : null); });
        mats.append(c);
      });
      const idx = list ? list.findIndex((x) => x.id === item.id) : -1;
      const nav = h('div.insp__nav');
      if (list && list.length > 1) {
        const prev = h('button.btn.btn--ghost.btn--sm', { type: 'button', text: '← Önceki vitrin' }), next = h('button.btn.btn--ghost.btn--sm', { type: 'button', text: 'Sonraki vitrin →' });
        prev.addEventListener('click', () => { close(); F.Inspector.open(list[(idx - 1 + list.length) % list.length], list); });
        next.addEventListener('click', () => { close(); F.Inspector.open(list[(idx + 1) % list.length], list); });
        nav.append(prev, next);
      }
      const listen = h('button.btn.btn--ghost.btn--sm', { type: 'button' }, '🔊 Dinle');
      listen.addEventListener('click', () => U.speech.speaking ? U.speech.stop() : U.speech.speak(item.name + '. ' + item.date + '. ' + item.desc + ' Biliyor muydunuz? ' + item.fact));
      info.append(
        h('button.icon-btn.insp__close', { type: 'button', 'aria-label': 'Kapat', html: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>', onclick: () => close() }),
        h('p.eyebrow', { text: (room ? room.id + ' · ' + room.name : 'Müze') }),
        h('h2.h2', { text: item.name }),
        h('p.insp__date', null, h('span.year', { text: item.date })),
        h('dl.insp__facts', null, h('dt', { text: 'Gerçek boyut' }), h('dd', { text: item.size || '—' })),
        mats,
        h('p.insp__desc', { text: item.desc }),
        h('div.insp__fact', null, h('strong', { text: 'Biliyor muydunuz? ' }), item.fact),
        h('p.insp__note', { text: 'Kodla üretilmiş temsili 3B model; gerçek bir müze objesinin taraması değildir.' }),
        h('div.insp__actions', null, listen, nav)
      );
    }
  };
})(window.FTT);
