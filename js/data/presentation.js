/* ==========================================================================
   SUNUM MODU — 40 dakikalık ders akışı
   kind: 'slide' (sunum ekranı) · 'live' (sitedeki etkileşimli bölüme geçer)
   who: ekip üyesi indeksi (team.js) · min: önerilen süre (dakika)
   ========================================================================== */
window.FTT = window.FTT || {};
FTT.PRESENT = {
  minutes: 40,
  steps: [
    { kind: 'slide', who: 0, min: 2, scene: 'glasgow1872', eyebrow: 'Beden Eğitimi · Grup Araştırma Sunumu', title: 'Futbolun <em>Zaman Yolculuğu</em>', sub: 'Dünyada ve Türkiye’de futbolun tarihçesi', team: true },
    { kind: 'slide', who: 0, min: 2, scene: 'cambridge1848', eyebrow: 'Araştırma sorumuz', title: 'Futbol nasıl <em>doğdu</em> ve nasıl yayıldı?', bullets: ['Kurumsal kaynaklar: FIFA, IFAB, UEFA, TFF', 'Akademik kitaplar, makaleler ve gazete arşivleri', 'Her önemli tarih en az iki kaynakla doğrulandı', 'Kaynaklar arasındaki farklılıklar açıkça gösterildi'] },
    { kind: 'slide', who: 1, min: 3, scene: 'cuju', eyebrow: 'Dünyada futbol · 1', title: 'Top oyunları: <em>binlerce yıllık</em> bir fikir', bullets: ['Mezoamerika’nın kauçuk toplu oyunu (MÖ 1600’ler)', 'Çin’de cuju, Japonya’da kemari', 'Orta Çağ’ın kuralsız halk futbolu ve yasaklar (1314)', 'Önemli: Bunlar modern futbolun doğrudan atası değildir'] },
    { kind: 'slide', who: 1, min: 3, scene: 'glasgow1872', eyebrow: 'Dünyada futbol · 2', title: '1863: <em>Kurallar</em> yazılıyor', bullets: ['1848 Cambridge Kuralları · 1857 Sheffield FC', '26 Ekim 1863: The FA kuruldu; 8 Aralık’ta 13 kural', 'Futbol ve ragbi ayrıldı', '1872: ilk FA Cup finali ve ilk uluslararası maç (0–0)'] },
    { kind: 'live', who: 1, min: 2, view: 'dunya', arg: 'kurallar', title: 'Canlı: Kuralların evrimi', hint: 'Kural kartlarına dokunarak “önce / sonra” farkını gösterin: ofsayt, penaltı, kartlar, VAR.' },
    { kind: 'slide', who: 1, min: 2, scene: 'montevideo1930', eyebrow: 'Dünyada futbol · 3', title: 'FIFA ve <em>ilk Dünya Kupası</em>', bullets: ['21 Mayıs 1904: FIFA, Paris’te 7 ülkeyle kuruldu', '1930: Uruguay 4–2 Arjantin, Montevideo', '1954 UEFA · 1991 Kadınlar Dünya Kupası', '2026: 48 takım, şampiyon İspanya'] },
    { kind: 'live', who: 1, min: 2, view: 'kure', title: 'Canlı: Futbolun dünyaya yayılışı', hint: '“Başlat” düğmesine basın. Oklar futbolun Londra’dan dünyaya yayılışını yıl yıl gösterir. Bir ülkeye dokunarak bilgisini açın.' },
    { kind: 'slide', who: 2, min: 3, scene: 'kadikoy1901', eyebrow: 'Türkiye’de futbol · 1', title: 'Osmanlı’da <em>ilk adımlar</em>', bullets: ['1875 Selanik · 1877 İzmir/Bornova: İngilizlerin maçları', '1899: Black Stockings — ilk Türk takımı', '1901: Kadıköy’de polis baskını', '1904: İstanbul Futbol Ligi'] },
    { kind: 'slide', who: 2, min: 2, scene: 'taksim1923', eyebrow: 'Türkiye’de futbol · 2', title: 'Cumhuriyet ve <em>ilk millî maç</em>', bullets: ['23 Nisan 1923: Federasyonun temeli atıldı', '21 Mayıs 1923: FIFA üyeliği', '26 Ekim 1923: Türkiye 2–2 Romanya (Zeki Rıza ×2)', '1959: Millî Lig · 2002: Dünya üçüncülüğü · 2026: Dünya Kupası'] },
    { kind: 'live', who: 2, min: 2, view: 'atlas', arg: 'turkiye', title: 'Canlı: Türkiye tarih atlası', hint: 'Selanik, İzmir ve İstanbul işaretlerine dokunun. İstanbul’u yakınlaştırarak Kadıköy, Taksim ve Beşiktaş’ı gösterin.' },
    { kind: 'live', who: 3, min: 3, view: 'kulupler', title: 'Canlı: Kulüplerin tarihi', hint: 'Sheffield FC ile başlayın, “Kulüp yaşı” çizelgesini gösterin, ardından Beşiktaş, Galatasaray ve Fenerbahçe kartlarını açın.' },
    { kind: 'live', who: 4, min: 2, view: 'kupalar', title: 'Canlı: Kupaların tarihi', hint: 'Kupaları 3B olarak döndürün. Jules Rimet’nin kaybolan hikâyesini ve Galatasaray’ın UEFA Kupası’nı anlatın.' },
    { kind: 'live', who: 5, min: 2, view: 'efsaneler', title: 'Canlı: Efsaneler ve ekipman', hint: 'Bir dünya ve bir Türkiye efsanesi seçin; sonra topun ve kramponun evrim şeridini gösterin.' },
    { kind: 'live', who: 5, min: 3, view: 'muze', title: 'Canlı: 3B Futbol Müzesi', hint: 'Salonlar arasında gezinin. Bir vitrine dokunun; nesneyi döndürüp yakınlaştırın ve “Malzemeler” ile deri, metal, kumaş farkını gösterin.' },
    { kind: 'live', who: 6, min: 3, view: 'simulasyon', arg: 'off', title: 'Canlı: Simülasyonlar', hint: 'Ofsayt Laboratuvarı’nda dönemi değiştirerek aynı pozisyonun kararını karşılaştırın; sonra Penaltı Atışı’nda sınıftan birine vuruş yaptırın.' },
    { kind: 'live', who: 0, min: 2, view: 'kronoloji', title: 'Canlı: Etkileşimli kronoloji', hint: 'Dünya ve Türkiye çizelgeleri arasında geçiş yapın; dönem filtrelerini kullanın.' },
    { kind: 'live', who: 0, min: 4, view: 'yarisma', title: 'Canlı: Sınıfla bilgi yarışması', hint: 'Sınıfı iki takıma ayırın ve “Sınıf modu”nu açın. Dünya ve Türkiye turlarından birini seçin.' },
    { kind: 'live', who: 6, min: 2, view: 'kaynakca', title: 'Canlı: Kaynakça ve genel özet', hint: '“Kaynaklar arasında farklılıklar” kartlarından ikisini gösterin, kaynak gruplarını tanıtın ve sunumu kısaca özetleyin.' },
    { kind: 'slide', who: 0, min: 1, scene: 'library', eyebrow: 'Kapanış', title: 'Teşekkürler', sub: 'Kaynakça ve araştırma arşivi sitenin “Kaynakça” bölümündedir.', team: true, end: true }
  ]
};
