/* ==========================================================================
   KAYNAKÇA, ARAŞTIRMA ARŞİVİ ve GİRİŞ BÖLÜMÜ
   ========================================================================== */
window.FTT = window.FTT || {};
FTT.SOURCES = {
  groups: [
    { id: 'kurum', title: 'Kurumsal kaynaklar', note: 'Federasyonların ve kural kurullarının resmî yayınları.' },
    { id: 'kitap', title: 'Kitaplar ve ansiklopediler', note: 'Akademik ve popüler tarih çalışmaları.' },
    { id: 'makale', title: 'Akademik makaleler ve arşivler', note: 'Hakemli dergiler, istatistik arşivleri, kulüp tarihçeleri.' },
    { id: 'basin', title: 'Basın ve güncel kaynaklar', note: 'Güncel olaylar (2023–2026) için haber kaynakları.' }
  ],
  list: {
    'fifa-history': { g: 'kurum', a: 'FIFA', t: 'History of FIFA / History of football', u: 'https://inside.fifa.com/about-fifa/organisation/history' },
    'fifa-about': { g: 'kurum', a: 'FIFA', t: 'About FIFA — Member associations', u: 'https://inside.fifa.com/about-fifa' },
    'fifa-wc1930': { g: 'kurum', a: 'FIFA', t: 'FIFA World Cup Uruguay 1930', u: 'https://www.fifa.com/en/tournaments/mens/worldcup/1930uruguay' },
    'fifa-trophy': { g: 'kurum', a: 'FIFA', t: 'The FIFA World Cup Trophy', u: 'https://www.fifa.com' },
    'fifa-wwc': { g: 'kurum', a: 'FIFA', t: 'FIFA Women’s World Cup — Tournament history', u: 'https://www.fifa.com' },
    'fifa-2002': { g: 'kurum', a: 'FIFA', t: '2002 FIFA World Cup Korea/Japan — Match reports', u: 'https://www.fifa.com' },
    'fifa-2026': { g: 'kurum', a: 'FIFA', t: 'Spain crowned World Cup 2026 champions in New York New Jersey (19 Temmuz 2026)', u: 'https://inside.fifa.com/en/news/spain-crowned-world-cup-2026-champions-new-york-new-jersey' },
    'fifa-trionda': { g: 'kurum', a: 'FIFA', t: 'FIFA celebrates launch of official match ball of World Cup 26: TRIONDA', u: 'https://inside.fifa.com/en/news/fifa-celebrates-launch-official-match-ball-world-cup-26-trionda' },
    'ifab': { g: 'kurum', a: 'IFAB', t: 'Laws of the Game ve kuralların tarihçesi', u: 'https://www.theifab.com' },
    'ifab-var': { g: 'kurum', a: 'IFAB', t: 'Video Assistant Referee (VAR) protocol', u: 'https://www.theifab.com' },
    'thefa-history': { g: 'kurum', a: 'The Football Association', t: 'History of The FA', u: 'https://www.thefa.com' },
    'thefa-women': { g: 'kurum', a: 'The Football Association', t: 'Kadın futbolu tarihi ve 1921 yasağı', u: 'https://www.thefa.com' },
    'uefa-history': { g: 'kurum', a: 'UEFA', t: 'UEFA’nın tarihçesi ve turnuva arşivi', u: 'https://www.uefa.com/insideuefa/about-uefa/history/' },
    'uefa-2000': { g: 'kurum', a: 'UEFA', t: 'Snapshot: Galatasaray win historic UEFA Cup (17 Mayıs 2000)', u: 'https://www.uefa.com/uefaeuropaleague/news/0221-0e90c1e2d4d0-6b6135fa4c69-1000--snap-shot-galatasaray-win-historic-uefa-cup/' },
    'uefa-2026-playoff': { g: 'kurum', a: 'UEFA', t: 'Kosovo 0-1 Türkiye: Türkiye qualify for 2026 World Cup finals (31 Mart 2026)', u: 'https://www.uefa.com/european-qualifiers/news/02a3-2047a70882b5-871b4ed13110-1000--kosovo-0-1-turkiye-highlights-turkiye-qualify-for-2026-world/' },
    'uefa-euro2032': { g: 'kurum', a: 'UEFA', t: 'UEFA EURO 2032: Türkiye ve İtalya ortak ev sahipliği kararı (10 Ekim 2023)', u: 'https://www.uefa.com' },
    'conmebol': { g: 'kurum', a: 'CONMEBOL', t: 'Historia de la CONMEBOL y de la Copa América', u: 'https://www.conmebol.com' },
    'tff-tarihce': { g: 'kurum', a: 'Türkiye Futbol Federasyonu', t: 'Türk futbol tarihi', u: 'https://www.tff.org/default.aspx?pageID=293' },
    'tff-milli': { g: 'kurum', a: 'Türkiye Futbol Federasyonu', t: 'A Millî Takım tarihçesi', u: 'https://www.tff.org/default.aspx?pageID=310' },
    'tff-superlig': { g: 'kurum', a: 'Türkiye Futbol Federasyonu', t: 'Süper Lig tarihçesi ve şampiyonlar', u: 'https://www.tff.org/default.aspx?pageID=545' },
    'tff-kadin': { g: 'kurum', a: 'Türkiye Futbol Federasyonu', t: 'Kadın futbolu', u: 'https://www.tff.org/default.aspx?pageID=731' },
    'tff-2026': { g: 'kurum', a: 'Türkiye Futbol Federasyonu', t: 'TamSaha, 260. sayı (Temmuz 2026) — 2026 Dünya Kupası', u: 'https://www.tff.org/Resources/Tamsaha/260/26-27/' },
    'tamsaha-228': { g: 'kurum', a: 'Türkiye Futbol Federasyonu', t: 'TamSaha, 228. sayı (Kasım 2023) — İlk millî maçın 100. yılı', u: 'https://www.tff.org/Resources/Tamsaha/228/106-107/' },
    'sheffieldfc': { g: 'makale', a: 'Sheffield FC', t: 'Club history — The world’s first football club', u: 'https://www.sheffieldfc.com' },
    'bjk-tarihce': { g: 'makale', a: 'Beşiktaş JK', t: 'Kulüp tarihçesi', u: 'https://www.bjk.com.tr/en/cms/tarihce/2/73' },
    'gs-tarihce': { g: 'makale', a: 'Galatasaray SK', t: 'Kulüp tarihi', u: 'https://www.galatasaray.org' },
    'trabzonspor-tarihce': { g: 'makale', a: 'Trabzonspor', t: 'Club history', u: 'https://www.trabzonspor.org.tr/club/history' },
    'rsssf-istanbul': { g: 'makale', a: 'RSSSF', t: 'Turkey — İstanbul League 1904–1918', u: 'https://rsssf.org/tablest/turk-istpre14.html' },
    'dergipark-osmanli': { g: 'makale', a: 'DergiPark', t: 'Osmanlı’da futbolun başlangıcı ve ilk Türk takımları üzerine makale', u: 'https://dergipark.org.tr/tr/download/article-file/3585362' },
    'goldblatt': { g: 'kitap', a: 'Goldblatt, David', t: 'The Ball Is Round: A Global History of Football. Londra: Viking, 2006.', u: null },
    'wilson': { g: 'kitap', a: 'Wilson, Jonathan', t: 'Inverting the Pyramid: The History of Football Tactics. Londra: Orion, 2008.', u: null },
    'walvin': { g: 'kitap', a: 'Walvin, James', t: 'The People’s Game: The History of Football Revisited. Edinburgh: Mainstream, 1994.', u: null },
    'murray': { g: 'kitap', a: 'Murray, Bill', t: 'The World’s Game: A History of Soccer. Urbana: University of Illinois Press, 1996.', u: null },
    'atabeyoglu': { g: 'kitap', a: 'Atabeyoğlu, Cem', t: '1453–1991 Türk Spor Tarihi Ansiklopedisi. İstanbul, 1991.', u: null },
    'akin': { g: 'kitap', a: 'Akın, Yiğit', t: 'Gürbüz ve Yavuz Evlatlar: Erken Cumhuriyet’te Beden Terbiyesi ve Spor Politikaları. İstanbul: İletişim Yayınları, 2004.', u: null },
    'britannica-football': { g: 'kitap', a: 'Encyclopaedia Britannica', t: 'Football (soccer) — History', u: 'https://www.britannica.com/sports/football-soccer' },
    'haberturk-1923': { g: 'basin', a: 'Habertürk', t: 'A Millî Takımımızın miladı: 26 Ekim 1923', u: 'https://www.haberturk.com/a-milli-takimimizin-miladi-26-ekim-1923-3631682-spor' },
    'sabah-afyoncu': { g: 'basin', a: 'Afyoncu, Erhan (Sabah)', t: 'İlk millî maçımızı 103 yıl önce oynamıştık (19 Haziran 2016)', u: 'https://www.sabah.com.tr/yazarlar/erhan-afyoncu/2016/06/19/ilk-milli-macimizi-103-yil-once-oynamistik' },
    'milliyet-bornova': { g: 'basin', a: 'Altın, Altan (Milliyet)', t: 'Tarihine sahip çıkan kent', u: 'https://www.milliyet.com.tr/yazarlar/altan-altin/tarihine-sahip-cikan-kent-2785538' },
    'npr-2026': { g: 'basin', a: 'NPR', t: 'Spain is the 2026 World Cup champion, defeating Argentina for its 2nd title (19 Temmuz 2026)', u: 'https://www.npr.org/2026/07/19/nx-s1-5899071/2026-world-cup-fifa-argentina-spain-final-championship' },
    'aljazeera-2026': { g: 'basin', a: 'Al Jazeera', t: '‘An incredible feeling’: Turkiye beat Kosovo to end 24-year World Cup wait (1 Nisan 2026)', u: 'https://www.aljazeera.com/sports/2026/4/1/turkiye-beat-kosovo-to-end-24-year-world-cup-wait' },
    'fanatik-2026': { g: 'basin', a: 'Fanatik', t: 'Türkiye – ABD: 3-2 (2026 Dünya Kupası D Grubu)', u: 'https://fanatik.com.tr/turkiye/live-turkiye-amerika-birlesik-devletleri-maci-canli-anlatim-dunya-kupasi-turkiye-abd-mac-skoru-ve-istatistikleri-2628387' },
    'dezeen-trionda': { g: 'basin', a: 'Dezeen', t: 'Adidas Trionda, FIFA World Cup 2026 (3 Ekim 2025)', u: 'https://www.dezeen.com/2025/10/03/adidas-trionda-fifa-world-cup-2026-canada-usa-mexico/' }
  },
  /* Kaynaklar arasındaki farklılıklar — araştırma arşivinin kalbi */
  debates: [
    { t: 'Türkiye’deki ilk futbol maçı', a: 'Selanik, 1875', b: 'İzmir / Bornova, 1877', x: 'Her iki iddia da İngilizlerin oynadığı maçlara dayanır. Bornova’daki anıt 1877’yi gösterir. Osmanlı dönemi futbol tarihi tam olarak yazılmamıştır; arşiv çalışmaları sürmektedir.' },
    { t: 'Black Stockings’in kuruluş yılı', a: '1899 (çoğu kaynak)', b: '1901 (bazı kaynaklar)', x: 'Polis baskınıyla biten maçın 1901’de oynandığı belirtilir; bu nedenle bazı kaynaklar kuruluşu da 1901’e yerleştirir.' },
    { t: 'Beşiktaş: kulüp mü, futbol şubesi mi?', a: 'Kulüp: Mart 1903', b: 'Futbol şubesi: Ağustos 1911', x: 'Kulüp jimnastik kulübü olarak kuruldu. Kuruluş günü de kaynaklarda 3 veya 19 Mart 1903 olarak farklı verilir.' },
    { t: 'İlk millî maç', a: '26 Ekim 1923, Romanya (resmî kabul)', b: '30 Mart 1913, İngiliz gemi personeline karşı (bazı araştırmacılar)', x: '1913 maçındaki karma takımın “millî takım” sayılıp sayılmayacağı tartışmalıdır. TFF ve FIFA kayıtları 1923’ü esas alır.' },
    { t: 'Türkiye’deki ilk lig', a: 'İstanbul Futbol Ligi, 1904', b: 'Bazı çalışmalarda 1899', x: 'Çoğu kaynak 1904–05 sezonunu ilk lig sezonu olarak kabul eder.' },
    { t: 'Kadın futbol ligi', a: '1993', b: '1994', x: 'TFF’nin 1993’te kadın futbolunu resmî olarak başlatma kararı aldığı, ilk resmî ligin 1993–94 sezonunda oynandığı belirtilir; kaynaklar yılı farklı yazar.' },
    { t: 'Trabzonspor’un ilk şampiyonluğu', a: '1975–76 sezonu', b: '“1976 şampiyonluğu”', x: 'Bu bir çelişki değil, adlandırma farkıdır: Sezon 1975’te başlayıp 1976’da bitmiştir.' },
    { t: 'Cambridge Kuralları’nın metni', a: '1848’de yazıldı', b: 'Elimizdeki en eski kopya 1856 tarihli', x: '1848’deki ilk metin günümüze ulaşmamıştır; içeriği sonraki kopyalardan ve tanıklıklardan bilinir.' },
    { t: 'Romanya’nın golcüsünün adı (1923)', a: 'Ganzel', b: 'Isidor Gansl', x: 'Türkçe kaynaklarda farklı yazımlar kullanılmıştır; aynı oyuncuyu ifade eder.' }
  ],
  visuals: 'Bu sitede hiçbir fotoğraf kullanılmamıştır. Tablolar, portreler ve 3B modellerin tamamı kodla üretilmiş TEMSİLİ canlandırmalardır; tarihî belge değildir. Portreler kişilerin yüz benzerliğini taşımaz. Kulüp armaları gerçek logolar değil, kulüp renkleriyle çizilmiş kalkanlardır. Harita sınırları Natural Earth (kamu malı) verisine dayanır ve günümüz sınırlarını gösterir.'
};

/* GİRİŞ VE ARAŞTIRMA bölümü */
FTT.INTRO = {
  hero: {
    scene: 'cambridge1848', eyebrow: '01 · Giriş ve araştırma', title: 'Futbolun <em>Zaman Yolculuğu</em>',
    lead: 'Beden Eğitimi dersi için hazırladığımız bu dijital sergi, futbolun antik top oyunlarından 2026 Dünya Kupası’na uzanan hikâyesini dünyada ve Türkiye’de anlatıyor.',
    side: 'Altı kişilik bir ekip olarak her birimiz bir konuyu araştırdık. Sonuçları müze, harita, kronoloji, simülasyon ve yarışmalarla keşfedilebilir hâle getirdik.'
  },
  question: 'Futbol nasıl ortaya çıktı, nasıl kurallara bağlandı ve dünyaya ve Türkiye’ye nasıl yayıldı?',
  goals: [
    'Modern futbolun doğuşunu ve kuralların gelişimini doğru tarihlerle anlatmak',
    'Türkiye’de futbolun Osmanlı’dan bugüne gelişimini ve ilk takımları tanıtmak',
    'Kulüplerin, kupaların ve efsane futbolcuların hikâyelerini bir araya getirmek',
    'Bilgiyi okumanın ötesine taşıyıp keşfedilen, denenen ve oynanan bir deneyime dönüştürmek'
  ],
  method: [
    { t: 'Kaynak taraması', x: 'FIFA, IFAB, UEFA ve TFF gibi kurumların resmî sayfalarını; akademik kitapları, hakemli makaleleri (DergiPark) ve gazete arşivlerini taradık.' },
    { t: 'Çapraz doğrulama', x: 'Her önemli tarihi en az iki kaynakla karşılaştırdık. Farklı tarih veren kaynakları “Kaynaklar arasında farklılık” notuyla açıkça gösterdik.' },
    { t: 'Doğru ayrımlar', x: 'Antik top oyunlarını modern futbolun doğrudan atası olarak sunmadık; kulüp kuruluş tarihi ile futbol şubesi tarihini ayrı yazdık.' },
    { t: 'Görselleştirme', x: 'Bilgileri tek bir veri yapısında topladık; aynı bilgi kronolojide, haritada, müzede, yarışmada ve sunumda yeniden kullanılıyor.' }
  ],
  howto: [
    { t: 'Keşif modu', x: 'Menüden (☰) istediğiniz bölüme gidin. Klavyede ← → tuşlarıyla bölümler arasında geçiş yapabilirsiniz.' },
    { t: 'Sunum modu', x: 'Sağ üstteki “Sunum Modu” düğmesi ders akışına göre hazırlanmış adımları açar. Sunum kumandası (PageUp/PageDown) da çalışır.' },
    { t: 'Akıllı tahta', x: 'Ayarlar’dan (⚙) “Akıllı tahta” yazı boyutunu ve tam ekranı seçin. Bütün düğmeler dokunmatik ekrana uygundur.' },
    { t: 'Sesli anlatım', x: 'Bölümlerdeki “Dinle” düğmesi metni Türkçe olarak sesli okur (tarayıcı desteklerse).' }
  ]
};
