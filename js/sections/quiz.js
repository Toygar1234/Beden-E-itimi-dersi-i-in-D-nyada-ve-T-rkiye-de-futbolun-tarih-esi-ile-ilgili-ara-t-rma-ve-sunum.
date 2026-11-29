/* BİLGİ YARIŞMASI — Dünya ve Türkiye turları; çoktan seçmeli, doğru/yanlış, sıralama.
   Sınıf modu: iki takım sırayla cevap verir. Süre isteğe bağlı. */
(function (F) {
  'use strict';
  const U = F.U, h = U.h;
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  F.register('yarisma', {
    init(el) {
      const Q = F.QUIZ;
      const band = h('header.pband', null, h('div.pband__paint', null, F.S.painting('chalk', 1600, 600)), h('div.pband__shade'),
        h('div.pband__inner', null, h('p.eyebrow', { text: '12 · Bilgi yarışması' }), h('h1.pband__title', { html: 'Ne kadar <em>biliyorsun?</em>' }),
          h('p.pband__lead', { text: 'İki ayrı tur: Dünya futbol tarihi ve Türkiye futbol tarihi. Her turda 10 soru: çoktan seçmeli, doğru/yanlış ve tarih sıralama.' })));
      const stage = h('section.quiz');
      el.append(band, h('div.page', null, stage), F.Footer.make());
      const st = { mode: null, qs: [], i: 0, score: [0, 0], team: 0, teams: false, timer: false, left: 0, tick: 0, answered: false, log: [] };

      function startScreen() {
        clearInterval(st.tick); stage.innerHTML = '';
        const teamsT = h('input', { type: 'checkbox', id: 'q-teams' }), timerT = h('input', { type: 'checkbox', id: 'q-timer' });
        const card = (mode, title, sub, scene) => {
          const b = h('button.card.card--hover.quiz__mode', { type: 'button' }, h('div.card__media', null, F.S.painting(scene, 640, 400)), h('div.card__body', null, h('span.eyebrow', { text: Q[mode].length + ' soruluk havuz · 10 soru' }), h('h3.card__title', { text: title }), h('p.card__text', { text: sub })));
          b.addEventListener('click', () => begin(mode, teamsT.checked, timerT.checked)); return b;
        };
        stage.append(h('div.block__head', null, h('p.eyebrow', { text: 'Tur seçin' }), h('h2.h2', { text: 'Hangi tur ile başlayalım?' })),
          h('div.quiz__modes', null, card('dunya', 'Dünya futbol tarihi', 'Antik oyunlar, kurallar, FIFA, Dünya Kupaları, efsaneler ve ekipman.', 'glasgow1872'), card('turkiye', 'Türkiye futbol tarihi', 'Osmanlı’da ilk maçlar, ilk takımlar, TFF, millî takım ve kulüpler.', 'taksim1923')),
          h('div.quiz__opts2', null,
            h('label.quiz__toggle', { for: 'q-teams' }, teamsT, h('span', null, h('strong', { text: 'Sınıf modu' }), ' — iki takım sırayla cevaplar')),
            h('label.quiz__toggle', { for: 'q-timer' }, timerT, h('span', null, h('strong', { text: 'Süreli' }), ' — her soru için 25 saniye'))));
      }
      function begin(mode, teams, timer) {
        st.mode = mode; st.teams = teams; st.timer = timer; st.i = 0; st.score = [0, 0]; st.team = 0; st.log = [];
        const pool = Q[mode]; const orders = shuffle(pool.filter((q) => q.type === 'order')).slice(0, 2); const rest = shuffle(pool.filter((q) => q.type !== 'order')).slice(0, 8);
        st.qs = shuffle(rest.concat(orders)); question();
      }
      function question() {
        clearInterval(st.tick); stage.innerHTML = ''; st.answered = false;
        const q = st.qs[st.i]; const total = st.qs.length;
        const prog = h('div.quiz__progress', null, h('span', { style: { width: (st.i / total) * 100 + '%' } }));
        const head = h('div.quiz__head', null, h('span.tag.tag--navy', { text: (st.mode === 'dunya' ? 'Dünya turu' : 'Türkiye turu') + ' · Soru ' + (st.i + 1) + ' / ' + total }),
          st.teams ? h('span.quiz__turn', { text: (st.team ? 'B' : 'A') + ' takımının sırası' }) : null,
          h('span.quiz__score', { text: st.teams ? `A ${st.score[0]} – ${st.score[1]} B` : 'Puan: ' + st.score[0] }));
        const timerEl = st.timer ? h('div.quiz__timer', null, h('span')) : null;
        const fb = h('div.quiz__fb', { 'aria-live': 'polite' });
        const body = h('div.quiz__body');
        stage.append(...[prog, head, timerEl, h('h2.quiz__q', { text: q.q }), body, fb].filter(Boolean));
        if (q.type === 'mc' || q.type === 'tf') {
          const opts = q.type === 'tf' ? ['Doğru', 'Yanlış'] : q.o; const correct = q.type === 'tf' ? (q.a ? 0 : 1) : q.a;
          const box = h('div.quiz__opts' + (q.type === 'tf' ? '.is-tf' : ''));
          opts.forEach((o, k) => { const b = h('button.qopt', { type: 'button', 'data-k': k }, h('span.qopt__key', { text: q.type === 'tf' ? (k ? '✕' : '✓') : 'ABCD'[k] }), h('span', { text: o })); b.addEventListener('click', () => answer(k === correct, b, box, correct)); box.append(b); });
          body.append(box);
        } else {
          const items = shuffle(q.items.map((t, k) => ({ t, k })));
          const ol = h('ol.qord');
          const render = () => { ol.innerHTML = ''; items.forEach((it, k) => { const li = h('li.qord__item', null, h('span.qord__n', { text: k + 1 }), h('span.qord__t', { text: it.t }),
            h('span.qord__btns', null, h('button.icon-btn', { type: 'button', 'aria-label': 'Yukarı taşı', disabled: k === 0, html: '<svg viewBox="0 0 24 24"><path d="M6 15l6-6 6 6"/></svg>', onclick: () => { [items[k - 1], items[k]] = [items[k], items[k - 1]]; render(); } }),
              h('button.icon-btn', { type: 'button', 'aria-label': 'Aşağı taşı', disabled: k === items.length - 1, html: '<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>', onclick: () => { [items[k + 1], items[k]] = [items[k], items[k + 1]]; render(); } }))); ol.append(li); }); };
          render();
          const check = h('button.btn.btn--primary', { type: 'button' }, 'Sıralamayı kontrol et');
          check.addEventListener('click', () => { const ok = items.every((it, k) => it.k === k); U.$$('.qord__item', ol).forEach((li, k) => li.classList.add(items[k].k === k ? 'is-ok' : 'is-bad')); U.$$('button', ol).forEach((b) => (b.disabled = true)); check.disabled = true; answer(ok); });
          body.append(h('p.muted.small', { text: 'Okları kullanarak olayları eskiden yeniye sıralayın.' }), ol, check);
        }
        if (st.timer) { st.left = 25; const bar = timerEl.firstChild; st.tick = setInterval(() => { st.left -= 0.1; bar.style.width = (st.left / 25) * 100 + '%'; if (st.left <= 0) { clearInterval(st.tick); if (!st.answered) answer(false, null, body.querySelector('.quiz__opts'), q.type === 'tf' ? (q.a ? 0 : 1) : q.a, true); } }, 100); }
        el._keys = (e) => { if (st.answered) { if (e.key === 'Enter') next(); return; } const k = '1234'.indexOf(e.key); const bs = U.$$('.qopt', body); if (k >= 0 && bs[k]) bs[k].click(); };
      }
      function answer(ok, btn, box, correct, timeout) {
        if (st.answered) return; st.answered = true; clearInterval(st.tick);
        const q = st.qs[st.i];
        if (box) U.$$('.qopt', box).forEach((b, k) => { b.disabled = true; if (k === correct) b.classList.add('is-ok'); });
        if (btn && !ok) btn.classList.add('is-bad');
        if (ok) st.score[st.teams ? st.team : 0]++;
        st.log.push({ q: q.q, ok, e: q.e, team: st.team });
        const fb = U.$('.quiz__fb', stage);
        fb.className = 'quiz__fb ' + (ok ? 'is-ok' : 'is-bad');
        fb.innerHTML = '';
        const nb = h('button.btn.btn--accent', { type: 'button' }, st.i + 1 < st.qs.length ? 'Sonraki soru →' : 'Sonucu gör');
        nb.addEventListener('click', next);
        fb.append(h('strong', { text: timeout ? 'Süre doldu!' : ok ? 'Doğru!' : 'Yanlış.' }), h('p', { text: q.e }), nb);
        nb.focus({ preventScroll: true });
        U.$('.quiz__score', stage).textContent = st.teams ? `A ${st.score[0]} – ${st.score[1]} B` : 'Puan: ' + st.score[0];
      }
      function next() { st.i++; if (st.teams) st.team = 1 - st.team; if (st.i >= st.qs.length) result(); else question(); }
      function result() {
        clearInterval(st.tick); stage.innerHTML = '';
        const total = st.qs.length; const pct = st.teams ? 0 : Math.round((st.score[0] / total) * 100);
        const rank = F.QUIZ.ranks.slice().reverse().find((r) => pct >= r.min) || F.QUIZ.ranks[0];
        const medal = pct >= 80 ? '#e0c27a' : pct >= 50 ? '#cfd3da' : '#b8814a';
        const head = st.teams
          ? h('div.quiz__result', null, h('p.eyebrow', { text: 'Sınıf modu sonucu' }), h('h2.h1', { text: st.score[0] === st.score[1] ? 'Berabere!' : (st.score[0] > st.score[1] ? 'A' : 'B') + ' takımı kazandı!' }), h('p.quiz__big', { text: `A ${st.score[0]} – ${st.score[1]} B` }))
          : h('div.quiz__result', null,
            h('div.quiz__medal', { html: `<svg viewBox="0 0 120 150" width="120" height="150"><path d="M40 0h16l8 40H48z" fill="#c0531d"/><path d="M64 0h16l-8 40H56z" fill="#1b2a4a"/><circle cx="60" cy="92" r="46" fill="${medal}"/><circle cx="60" cy="92" r="36" fill="none" stroke="rgba(0,0,0,.2)" stroke-width="3"/><text x="60" y="104" text-anchor="middle" font-family="Cormorant Garamond, serif" font-size="34" font-weight="700" fill="#15213b">${st.score[0]}/${total}</text></svg>` }),
            h('p.eyebrow', { text: (st.mode === 'dunya' ? 'Dünya turu' : 'Türkiye turu') + ' · %' + pct }), h('h2.h1', { text: rank.title }), h('p.lead', { text: rank.text }));
        const review = h('ol.quiz__review', null, st.log.map((l) => h('li' + (l.ok ? '.is-ok' : '.is-bad'), null, h('span.quiz__rv', { text: l.ok ? '✓' : '✕' }), h('div', null, h('strong', { text: l.q }), h('p', { text: l.e })))));
        stage.append(head, h('div.quiz__again', null, h('button.btn.btn--primary', { type: 'button', onclick: () => begin(st.mode, st.teams, st.timer) }, 'Aynı turu tekrar oyna'), h('button.btn.btn--accent', { type: 'button', onclick: () => begin(st.mode === 'dunya' ? 'turkiye' : 'dunya', st.teams, st.timer) }, (st.mode === 'dunya' ? 'Türkiye' : 'Dünya') + ' turuna geç'), h('button.btn.btn--ghost', { type: 'button', onclick: startScreen }, 'Başa dön')),
          h('h3.h3', { text: 'Cevap anahtarı', style: { marginTop: '24px' } }), review);
      }
      startScreen(); el._start = startScreen;
    },
    enter(el) { el._keyH = (e) => { if (e.target.closest('input, textarea')) return; el._keys && el._keys(e); }; document.addEventListener('keydown', el._keyH); },
    leave(el) { document.removeEventListener('keydown', el._keyH); }
  });
})(window.FTT);
