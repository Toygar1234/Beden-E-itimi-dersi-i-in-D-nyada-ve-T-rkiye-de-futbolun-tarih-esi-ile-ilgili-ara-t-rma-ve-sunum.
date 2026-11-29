/* Başlangıç: giriş perdesi, ön boyama ve uygulamayı başlatma */
(function (F) {
  'use strict';
  const U = F.U, $ = U.$;
  const curtain = $('#curtain'), bar = $('#curtain-progress'), status = $('#curtain-status'), enter = $('#curtain-enter');

  const steps = [
    ['Arşivden tablolar çıkarılıyor…', () => { ['glasgow1872', 'cuju', 'kadikoy1901'].forEach((n) => F.Painter.paint(n, 320, 200)); }],
    ['Müze salonları aydınlatılıyor…', () => { if (F.K.supported) { F.T.leather('#7b4a26'); F.T.ball('ball1930'); } }],
    ['Haritalar açılıyor…', () => { F.Painter.paint('map', 320, 200); }],
    ['Sergi hazır.', () => {}]
  ];
  async function boot() {
    for (let i = 0; i < steps.length; i++) {
      status.textContent = steps[i][0];
      await new Promise((r) => setTimeout(r, 30));
      try { steps[i][1](); } catch (e) { console.error(e); }
      bar.style.width = ((i + 1) / steps.length) * 100 + '%';
    }
    try { F.start(); } catch (e) { console.error(e); }
    enter.disabled = false; enter.focus({ preventScroll: true });
    if (!F.K.supported) status.textContent = 'Bu cihazda 3B desteklenmiyor; içerik ve haritalar yine de çalışır.';
    // Sunum modu veya derin bağlantıyla gelindiyse perdeyi beklemeden aç
    if (location.hash && location.hash.length > 2) open();
    else setTimeout(() => { if (!curtain.classList.contains('is-gone')) status.textContent = 'Girmek için dokunun ya da Enter’a basın.'; }, 600);
  }
  function open() {
    curtain.classList.add('is-gone');
    setTimeout(() => { curtain.hidden = true; }, 1100);
    if (F.current === 'home' && F.Home) F.Home.restart();
  }
  enter.addEventListener('click', open);
  document.addEventListener('keydown', (e) => { if (!curtain.classList.contains('is-gone') && !enter.disabled && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(); } });
  curtain.addEventListener('click', (e) => { if (!enter.disabled && e.target !== enter) open(); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})(window.FTT);
