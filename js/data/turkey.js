/* ==========================================================================
   TÜRKİYE'DE FUTBOL — bölüm içeriği (3. üye)
   Kaynaklar arasında tarih farkı olan yerler "farklılık" notuyla belirtildi.
   Kulüplerin kuruluş tarihi ile futbol şubesinin kuruluş tarihi ayrı yazıldı.
   ========================================================================== */
window.FTT = window.FTT || {};
FTT.CHAPTERS = FTT.CHAPTERS || {};
FTT.CHAPTERS.turkiye = {
  member: 2,
  hero: {
    scene: 'istanbulDusk',
    eyebrow: '03 · Türkiye’de futbolun tarihi',
    title: 'Türkiye’de <em>Futbol</em>',
    lead: 'Futbol Osmanlı topraklarına 19. yüzyılın son çeyreğinde liman şehirlerinden girdi. Yasaklara, savaşlara ve zor yıllara rağmen bir Cumhuriyet tutkusuna dönüştü.',
    side: 'Selanik ve İzmir’deki ilk maçlardan Kadıköy çayırlarına, Taksim Stadı’ndaki ilk millî maçtan 2002 üçüncülüğüne ve 2026 Dünya Kupası’na.'
  },
  chapters: [
    {
      id: 'osmanli', kicker: '1870’ler – 1900', title: 'Osmanlı topraklarında ilk maçlar', scene: 'kadikoy1901',
      body: [
        'Futbol Osmanlı İmparatorluğu’na İngiliz tüccarlar, denizciler ve demiryolu çalışanları aracılığıyla geldi. İlk maçlar, yabancıların yoğun olduğu <strong>liman şehirlerinde</strong> oynandı: <strong>Selanik, İzmir ve İstanbul</strong>.',
        'Kaynaklarda bilinen en eski maçlar olarak <strong>1875’te Selanik’te</strong> ve <strong>1877’de İzmir’de (Bornova)</strong> İngilizlerin oynadığı maçlar gösterilir. Bornova’daki bir anıtta “Türkiye’de ilk futbol oyunu 1877’de burada oynanmıştır” yazar. İstanbul’da oyun Kadıköy ve Moda’daki İngiliz ailelerinin çevresinde yayıldı. Kadıköy’deki <strong>Papazın Çayırı</strong> (bugün Fenerbahçe’nin stadının bulunduğu alan) futbolun ilk sahalarından biriydi.',
        'II. Abdülhamid döneminde kalabalık toplanmalara şüpheyle bakılıyordu. Müslüman gençlerin futbol oynaması hoş karşılanmıyor, maçlar zaman zaman polis tarafından dağıtılıyordu. Buna rağmen gençler oyuna ilgi duymaya devam etti. Kaynaklara göre <strong>Fuat Hüsnü (Kayacan)</strong> 1898’de askerlik görevi için bulunduğu İzmir’de futbolla tanıştı; bu yüzden “ilk Türk futbolcu” olarak anılır.'
      ],
      note: { kind: 'debate', title: 'Kaynaklar arasında farklılık', text: 'Türkiye’deki ilk futbol maçının yeri ve tarihi kesin değildir. Bazı kaynaklar Selanik’i (1875), bazıları İzmir/Bornova’yı (1877) gösterir. Osmanlı dönemi futbol tarihi arşiv çalışmalarıyla hâlâ araştırılmaktadır.' },
      facts: [{ n: '1875', l: 'Selanik’te bilinen ilk maçlar' }, { n: '1877', l: 'İzmir / Bornova' }, { n: '1898', l: 'Fuat Hüsnü futbolla tanışıyor' }],
      src: ['tff-tarihce', 'dergipark-osmanli', 'akin', 'atabeyoglu']
    },
    {
      id: 'blackstockings', kicker: '1899 – 1901', title: 'Black Stockings: İlk Türk futbol takımı', scene: 'kadikoy1901',
      body: [
        'Türk gençlerinden oluşan ilk futbol takımı <strong>Black Stockings (Siyah Çoraplılar)</strong> oldu. Takım İstanbul’da, <strong>Fuat Hüsnü (Kayacan) ve Reşat Danyal</strong> gibi gençlerin öncülüğünde kuruldu. Polisin dikkatini çekmemek için İngilizce bir ad seçildiği anlatılır.',
        'Takımın Kadıköy’de, Papazın Çayırı’nda Rum gençlerden oluşan bir takımla oynadığı ilk maç <strong>polis baskınıyla yarıda kaldı</strong>. Oyuncular hakkında işlem yapıldı ve takım dağıldı. Kısa ömrüne rağmen Black Stockings, Türk futbolunun başlangıç noktası kabul edilir. Kurucularından Fuat Hüsnü daha sonra Fenerbahçe’nin kuruluşunda da yer aldı.'
      ],
      note: { kind: 'debate', title: 'Kaynaklar arasında farklılık', text: 'Takımın kuruluş yılı çoğu kaynakta 1899, bazılarında 1901 olarak geçer. Polis baskınıyla biten maçın 1901’de oynandığı belirtilir.' },
      facts: [{ n: '1899', l: 'Kuruluş (yaygın kabul)' }, { n: '1901', l: 'Baskınla biten ilk maç' }],
      src: ['tff-tarihce', 'dergipark-osmanli', 'atabeyoglu']
    },
    {
      id: 'lig1904', kicker: '1904 – 1912', title: 'İstanbul Futbol Ligi ve ilk Türk kulüpleri', scene: 'kadikoy1901',
      body: [
        '1904’te İstanbul’da yaşayan İngilizlerin öncülüğünde <strong>İstanbul Futbol Ligi</strong> kuruldu. İlk sezona Moda, Kadıköy (Cadi-Keuy), Rumların takımı Elpis ve İngiliz elçilik gemisinin mürettebatından oluşan <strong>HMS Imogene</strong> katıldı. İlk şampiyon HMS Imogene oldu (1904–05).',
        '1908’de II. Meşrutiyet’in ilanıyla dernek kurma ve toplanma serbestliği arttı. Türk kulüpleri hızla çoğaldı. <strong>Galatasaray, 1908–09 sezonunda</strong> ligi kazanarak bu ligde şampiyon olan ilk Türk takımı oldu.',
        'Bu yıllarda futbol İzmir’de (Karşıyaka 1912, Altay 1914) ve Anadolu’nun diğer şehirlerinde de yayılmaya başladı.'
      ],
      facts: [{ n: '1904', l: 'İstanbul Futbol Ligi' }, { n: '1908', l: 'II. Meşrutiyet: kulüpler çoğalıyor' }, { n: '1909', l: 'İlk Türk şampiyon: Galatasaray' }],
      src: ['tff-tarihce', 'rsssf-istanbul', 'atabeyoglu']
    },
    {
      id: 'buyukler', kicker: '1903 · 1905 · 1907', title: 'Beşiktaş, Galatasaray ve Fenerbahçe’nin doğuşu', widget: 'bigthree',
      body: [
        'Türk futbolunun üç köklü kulübü birkaç yıl arayla kuruldu. Burada önemli bir ayrıntı var: <strong>Bir kulübün kuruluş tarihi ile futbol şubesinin kuruluş tarihi her zaman aynı değildir.</strong> Aşağıdaki kartlarda iki tarihi ayrı ayrı görebilirsiniz.'
      ],
      bigthree: [
        { id: 'bjk', name: 'Beşiktaş', colors: ['#111111', '#f3ede0'], founded: 'Mart 1903', foundedNote: 'Bereket Jimnastik Kulübü adıyla; jimnastik, güreş ve boks gibi dallarla kuruldu.', branch: 'Ağustos 1911', branchNote: 'Valideçeşme takımının oyuncularının kulübe katılmasıyla futbol şubesi oluştu.', extra: '26 Ocak 1911’de “Beşiktaş Osmanlı Jimnastik Kulübü” adıyla resmen tescil edildi; resmî olarak tescil edilen ilk Türk spor kulübü olarak anılır.' },
        { id: 'gs', name: 'Galatasaray', colors: ['#a6192e', '#f2b705'], founded: 'Ekim 1905', foundedNote: 'Galatasaray Mekteb-i Sultanisi (Galatasaray Lisesi) öğrencileri tarafından, Ali Sami (Yen) önderliğinde kuruldu.', branch: '1905', branchNote: 'Kulüp doğrudan bir futbol takımı olarak kuruldu; ilk maçını Kasım 1905’te Kadıköy’de oynadı.', extra: 'Kulübün kurucu başkanı Ali Sami Yen, 1923’teki ilk millî maçta takımın teknik direktörlüğünü de yaptı.' },
        { id: 'fb', name: 'Fenerbahçe', colors: ['#0b2a6b', '#f2c500'], founded: '1907', foundedNote: 'Kadıköy’de, Ziya Songülen, Ayetullah Bey ve Necip Okaner’in öncülüğünde kuruldu.', branch: '1907', branchNote: 'Kulüp futbol takımı olarak kuruldu; Black Stockings’in kurucularından Fuat Hüsnü de çalışmalara katıldı.', extra: 'Fenerbahçe, 1959’da başlayan Millî Lig’in ilk şampiyonu oldu.' }
      ],
      src: ['bjk-tarihce', 'gs-tarihce', 'tff-tarihce']
    },
    {
      id: 'tff', kicker: '1922 – 1924', title: 'Cumhuriyet: TFF ve ilk millî maç', scene: 'taksim1923',
      body: [
        'Kurtuluş Savaşı yıllarında spor da yeniden örgütlendi. 1922’de spor kulüplerini tek çatıda toplayan Türkiye İdman Cemiyetleri İttifakı kuruldu. <strong>23 Nisan 1923’te</strong> İstanbul Şehzadebaşı’ndaki Letafet Apartmanı’nda yapılan toplantıyla <strong>Futbol Heyet-i Müttehidesi</strong>, yani bugünkü <strong>Türkiye Futbol Federasyonu’nun (TFF)</strong> temeli atıldı.',
        'Federasyon, <strong>21 Mayıs 1923’te FIFA’ya</strong> kesin olarak üye oldu. <strong>26 Ekim 1923’te</strong>, Cumhuriyetin ilanından üç gün önce, Taksim Stadı’nda <strong>Türkiye’nin ilk resmî millî maçı</strong> Romanya ile oynandı ve <strong>2–2</strong> sona erdi. Türkiye’nin iki golünü de <strong>Zeki Rıza Sporel</strong> attı. Takımın kaptanı Hasan Kâmil Sporel, teknik direktörü Ali Sami Yen’di.',
        'Millî takım ilk büyük uluslararası turnuvasına 1924 Paris Olimpiyatları’nda katıldı.'
      ],
      note: { kind: 'debate', title: 'Kaynaklar arasında farklılık', text: 'Bazı araştırmacılar, Fenerbahçe ve Galatasaraylı oyunculardan oluşan bir karmanın 1913’te bir İngiliz gemi personeline karşı oynadığı maçı ilk “millî” karşılaşma olarak görür. Resmî kabul ise 26 Ekim 1923’teki Romanya maçıdır.' },
      facts: [{ n: '23.04.1923', l: 'Federasyonun kuruluşu' }, { n: '21.05.1923', l: 'FIFA üyeliği' }, { n: '2–2', l: 'İlk millî maç, Romanya' }],
      src: ['tff-tarihce', 'tff-milli', 'tamsaha-228', 'haberturk-1923']
    },
    {
      id: 'lig', kicker: '1924 – 2026', title: 'Türkiye’de lig futbolunun gelişimi', scene: 'stadiumNight',
      body: [
        'Cumhuriyetin ilk yıllarında futbol İstanbul, Ankara ve İzmir gibi şehirlerdeki bölgesel liglerde oynandı. Türkiye şampiyonları bu liglerin şampiyonları arasında belirleniyordu. 1936’da Ankara’da <strong>19 Mayıs Stadyumu</strong> açıldı; başkentte de futbol güçlendi (Gençlerbirliği 1923’te kuruldu).',
        '1950’lerde profesyonelliğe geçildi. <strong>21 Şubat 1959’da</strong> bütün Türkiye’yi kapsayan ilk ulusal lig olan <strong>Millî Lig</strong> başladı ve ilk şampiyonu <strong>Fenerbahçe</strong> oldu. Lig kısa süre sonra “1. Lig” adını aldı; <strong>2002–03 sezonundan itibaren “Süper Lig”</strong> adıyla anılmaktadır. <strong>Türkiye Kupası</strong> ise 1962–63 sezonundan beri düzenleniyor.',
        '<strong>Trabzonspor</strong> 1975–76 sezonunda şampiyon olarak ligi kazanan ilk Anadolu kulübü oldu ve Anadolu futbolunun sembolü hâline geldi. 2009–10’da Bursaspor da şampiyonluk yaşadı.',
        '<strong>Kadın futbolu</strong> da kendi yolunu açtı: Türkiye’de ilk kadın futbol maçı 1954’te İzmir’de oynandı; ilk resmî kadın ligi 1990’ların başında kuruldu ve Kadın A Millî Takımı 1995’te oluşturuldu.'
      ],
      facts: [{ n: '1959', l: 'Millî Lig başladı' }, { n: '1976', l: 'İlk Anadolu şampiyonu: Trabzonspor' }, { n: '2002–03', l: '“Süper Lig” adı' }],
      src: ['tff-superlig', 'tff-tarihce', 'trabzonspor-tarihce', 'tff-kadin']
    },
    {
      id: 'zirveler', kicker: '1948 – 2026', title: 'Millî takımın ve kulüplerin büyük anları', widget: 'moments',
      body: [
        'Türk futbolunun dünya sahnesindeki yükselişi sabırla geldi. Aşağıdaki zaman şeridinde, millî takımın ve kulüplerin unutulmaz anlarını görebilirsiniz.'
      ],
      moments: [
        { y: '1948', t: 'Londra Olimpiyatları', x: 'Millî takım Olimpiyatlarda çeyrek finale yükseldi.' },
        { y: '1954', t: 'İlk Dünya Kupası', x: 'İsviçre’deki Dünya Kupası’nda Türkiye ilk kez yer aldı ve Güney Kore’yi 7–0 yendi.' },
        { y: '1996', t: 'İlk Avrupa Şampiyonası', x: 'Türkiye, İngiltere’deki EURO 96 ile ilk kez Avrupa Şampiyonası’nda oynadı.' },
        { y: '2000', t: 'Galatasaray Avrupa’nın zirvesinde', x: '17 Mayıs 2000’de Kopenhag’da Arsenal ile 0–0 biten UEFA Kupası finalini penaltılarda 4–1 kazandı. Bu, bir Türk takımının ilk Avrupa kupasıdır. Aynı yıl UEFA Süper Kupası’nı da Real Madrid’i yenerek aldı.' },
        { y: '2002', t: 'Dünya üçüncülüğü', x: 'Kore-Japonya’daki Dünya Kupası’nda Türkiye üçüncü oldu. Hakan Şükür, Güney Kore’ye karşı maçın 11. saniyesinde Dünya Kupası tarihinin en hızlı golünü attı.' },
        { y: '2008', t: 'EURO 2008 yarı finali', x: 'Son dakika dönüşleriyle hafızalara kazınan turnuvada Türkiye yarı finale yükseldi.' },
        { y: '2024', t: 'EURO 2024 çeyrek finali', x: 'Almanya’daki turnuvada Türkiye çeyrek finale yükseldi.' },
        { y: '2026', t: '24 yıl sonra Dünya Kupası', x: 'Play-off’ta Romanya’yı (1–0) ve Priştine’de Kosova’yı (1–0) yenerek turnuvaya katıldı. D Grubu’nda Avustralya’ya (0–2) ve Paraguay’a (0–1) yenildi, ABD’yi 3–2 yendi ama gruptan çıkamadı.' },
        { y: '2032', t: 'EURO 2032', x: 'Türkiye, İtalya ile birlikte EURO 2032’ye ev sahipliği yapacak.' }
      ],
      src: ['tff-milli', 'uefa-2000', 'fifa-2002', 'uefa-2026-playoff', 'tff-2026', 'uefa-euro2032']
    }
  ]
};
