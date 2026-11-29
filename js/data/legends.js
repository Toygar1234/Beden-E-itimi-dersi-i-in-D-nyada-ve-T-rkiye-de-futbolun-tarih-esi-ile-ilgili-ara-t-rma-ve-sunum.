/* ==========================================================================
   EFSANELER VE EKİPMAN (6. üye)
   Portreler fotoğraf değildir: Kişilerin benzerliğini taşımayan, forma renkleri
   ve formayla çizilmiş temsili madalyon illüstrasyonlarıdır.
   ========================================================================== */
window.FTT = window.FTT || {};
FTT.LEGENDS = {
  member: 5,
  hero: {
    scene: 'legend', eyebrow: '06 · Efsaneler ve ekipman', title: 'Efsaneler ve <em>Ekipman</em>',
    lead: 'Futbolun hikâyesini sahadaki insanlar ve onların kullandığı araçlar yazdı: ağır deri toplardan sensörlü toplara, demir burunlu botlardan karbon tabanlı kramponlara.',
    side: 'Dünyanın ve Türkiye’nin efsane futbolcuları; topun, kramponun, eldivenin ve formanın evrimi.'
  },
  players: [
    { id: 'pele', region: 'dunya', name: 'Pelé', country: 'Brezilya', years: '1956–1977', pos: 'Forvet', kit: ['#f2c500', '#0a7a3d'], num: 10, hair: 'short', skin: '#6b4429', achievement: 'Üç Dünya Kupası kazanan tek oyuncu (1958, 1962, 1970).', text: '1958’de 17 yaşında Dünya Kupası finalinde gol attı. Kariyeri boyunca Santos’ta oynadı ve futbolun dünya çapındaki ilk süperstarlarından oldu.' },
    { id: 'distefano', region: 'dunya', name: 'Alfredo Di Stéfano', country: 'Arjantin / İspanya', years: '1945–1966', pos: 'Forvet', kit: ['#f3ede0', '#c39a43'], num: 9, hair: 'bald', skin: '#d9a77c', achievement: 'Real Madrid ile ilk beş Avrupa Kupası’nı kazandı.', text: 'Sahanın her yerinde oynayabilen, modern “tam futbolcu” anlayışının öncülerinden biri olarak görülür.' },
    { id: 'puskas', region: 'dunya', name: 'Ferenc Puskás', country: 'Macaristan', years: '1943–1966', pos: 'Forvet', kit: ['#c8102e', '#f3ede0'], num: 10, hair: 'short', skin: '#e0b08a', achievement: '1950’lerin “Altın Takım” Macaristan’ının kaptanı.', text: 'Macaristan 1953’te İngiltere’yi Wembley’de 6–3 yendi. FIFA’nın yılın en güzel golüne verdiği ödül onun adını taşır.' },
    { id: 'yashin', region: 'dunya', name: 'Lev Yaşin', country: 'Sovyetler Birliği', years: '1950–1971', pos: 'Kaleci', kit: ['#111111', '#111111'], num: 1, hair: 'short', skin: '#e0b08a', achievement: 'Ballon d’Or kazanan tek kaleci (1963).', text: 'Siyah formasıyla “Kara Örümcek” olarak anıldı. Ceza sahasından çıkıp oyunu yöneten modern kaleciliğin öncülerindendir.' },
    { id: 'cruyff', region: 'dunya', name: 'Johan Cruyff', country: 'Hollanda', years: '1964–1984', pos: 'Forvet / Orta saha', kit: ['#f36c21', '#111111'], num: 14, hair: 'long', skin: '#e8bc94', achievement: '“Total Futbol”un sahadaki yüzü; üç kez Ballon d’Or.', text: 'Ajax ile üç Avrupa Kupası kazandı. Teknik direktör olarak da Barcelona’nın oyun anlayışını derinden etkiledi.' },
    { id: 'beckenbauer', region: 'dunya', name: 'Franz Beckenbauer', country: 'Batı Almanya', years: '1964–1983', pos: 'Libero', kit: ['#f3ede0', '#111111'], num: 5, hair: 'short', skin: '#e8bc94', achievement: 'Dünya Kupası’nı hem oyuncu (1974) hem teknik direktör (1990) olarak kazandı.', text: '“Kaiser” lakabıyla bilinir. Savunmadan oyun kuran libero rolünü dünyaya tanıttı.' },
    { id: 'maradona', region: 'dunya', name: 'Diego Maradona', country: 'Arjantin', years: '1976–1997', pos: 'Orta saha', kit: ['#9fc8ea', '#f3ede0'], num: 10, hair: 'curly', skin: '#c99470', achievement: '1986 Dünya Kupası şampiyonu ve turnuvanın en iyi oyuncusu.', text: 'İngiltere’ye attığı ve “Yüzyılın Golü” seçilen gol, tek başına beş rakibi geçerek atılmıştı.' },
    { id: 'zidane', region: 'dunya', name: 'Zinedine Zidane', country: 'Fransa', years: '1989–2006', pos: 'Orta saha', kit: ['#1d2b55', '#f3ede0'], num: 10, hair: 'bald', skin: '#d9a77c', achievement: '1998 Dünya Kupası finalinde iki gol attı.', text: 'Zarif top kontrolüyle tanındı. Teknik direktör olarak Real Madrid’le üst üste üç Şampiyonlar Ligi kazandı.' },
    { id: 'marta', region: 'dunya', name: 'Marta', country: 'Brezilya', years: '2000–günümüz', pos: 'Forvet', kit: ['#f2c500', '#0a7a3d'], num: 10, hair: 'long', skin: '#a8724c', achievement: 'Dünya Kupası tarihinin (kadın ve erkek) en golcü oyuncularından.', text: 'Altı kez FIFA yılın oyuncusu seçildi. Kadın futbolunun dünya çapında tanınmasında büyük rol oynadı.' },
    { id: 'messi', region: 'dunya', name: 'Lionel Messi', country: 'Arjantin', years: '2004–günümüz', pos: 'Forvet', kit: ['#9fc8ea', '#f3ede0'], num: 10, hair: 'short', skin: '#e0b08a', achievement: '2022 Dünya Kupası şampiyonu; en çok Ballon d’Or kazanan oyuncu.', text: 'Barcelona’da yetişti; 2022’de Arjantin’i 36 yıl sonra dünya şampiyonluğuna taşıdı ve turnuvanın en iyi oyuncusu seçildi.' },
    { id: 'ronaldo', region: 'dunya', name: 'Cristiano Ronaldo', country: 'Portekiz', years: '2002–günümüz', pos: 'Forvet', kit: ['#c8102e', '#0a7a3d'], num: 7, hair: 'short', skin: '#d9a77c', achievement: 'Millî takımlar tarihinde en çok gol atan erkek oyuncu.', text: 'Portekiz’le 2016 Avrupa Şampiyonası’nı kazandı. Beş kez Ballon d’Or aldı.' },
    { id: 'zekiriza', region: 'turkiye', name: 'Zeki Rıza Sporel', country: 'Türkiye', years: '1915–1934', pos: 'Forvet', kit: ['#0b2a6b', '#f2c500'], num: 9, hair: 'short', skin: '#d9a77c', achievement: 'Türkiye’nin ilk millî maçındaki iki golün sahibi (1923).', text: 'Fenerbahçe’nin efsane golcüsü. 26 Ekim 1923’teki Romanya maçında millî takımın tarihindeki ilk golü attı.' },
    { id: 'lefter', region: 'turkiye', name: 'Lefter Küçükandonyadis', country: 'Türkiye', years: '1947–1964', pos: 'Forvet', kit: ['#0b2a6b', '#f2c500'], num: 10, hair: 'short', skin: '#d9a77c', achievement: '“Ordinaryüs” lakaplı; 1954 Dünya Kupası kadrosunda.', text: 'Büyükada doğumlu Lefter, Fenerbahçe’nin ve millî takımın en sevilen oyuncularından biri oldu. İtalya ve Fransa’da da oynadı.' },
    { id: 'turgay', region: 'turkiye', name: 'Turgay Şeren', country: 'Türkiye', years: '1950–1967', pos: 'Kaleci', kit: ['#a6192e', '#f2b705'], num: 1, hair: 'short', skin: '#d9a77c', achievement: '“Berlin Panteri” lakabıyla tanınan efsane kaleci.', text: 'Galatasaray ve millî takımın uzun yıllar kalesini korudu. Lakabını 1951’de Berlin’de Batı Almanya’ya karşı gösterdiği performanstan aldı.' },
    { id: 'metin', region: 'turkiye', name: 'Metin Oktay', country: 'Türkiye', years: '1955–1969', pos: 'Forvet', kit: ['#a6192e', '#f2b705'], num: 9, hair: 'short', skin: '#d9a77c', achievement: '“Taçsız Kral”; ligde defalarca gol kralı oldu.', text: 'Galatasaray’ın efsane golcüsü. Ağları yırtan şutuyla anılan Metin Oktay, Türk futbolunun en sevilen isimlerinden biridir.' },
    { id: 'tanju', region: 'turkiye', name: 'Tanju Çolak', country: 'Türkiye', years: '1981–1996', pos: 'Forvet', kit: ['#a6192e', '#f2b705'], num: 9, hair: 'curly', skin: '#d9a77c', achievement: '1987–88’de Avrupa Altın Ayakkabı ödülünü kazandı.', text: 'Samsunspor, Galatasaray ve Fenerbahçe’de oynadı. Avrupa’nın en golcü oyuncusu seçilen ilk Türk futbolcudur.' },
    { id: 'hakan', region: 'turkiye', name: 'Hakan Şükür', country: 'Türkiye', years: '1987–2008', pos: 'Forvet', kit: ['#c8102e', '#f3ede0'], num: 9, hair: 'short', skin: '#e0b08a', achievement: 'Dünya Kupası tarihinin en hızlı golü (2002, 11. saniye).', text: 'Millî takımın en golcü oyuncusudur. 2000’de Galatasaray’ın UEFA Kupası zaferinde de yer aldı.' },
    { id: 'rustu', region: 'turkiye', name: 'Rüştü Reçber', country: 'Türkiye', years: '1992–2012', pos: 'Kaleci', kit: ['#111111', '#c8102e'], num: 1, hair: 'long', skin: '#d9a77c', achievement: '2002 Dünya Kupası’nın en iyi on bir oyuncusu arasında.', text: 'Yüzündeki siyah çizgiler ve refleksleriyle tanındı. 2002 Dünya Kupası üçüncülüğünün kahramanlarındandır.' },
    { id: 'terim', region: 'turkiye', name: 'Fatih Terim', country: 'Türkiye', years: '1969–1985 (oyuncu)', pos: 'Savunma · Teknik direktör', kit: ['#a6192e', '#f2b705'], num: 4, hair: 'short', skin: '#d9a77c', achievement: '2000 UEFA Kupası’nı kazanan Galatasaray’ın teknik direktörü.', text: 'Oyuncu olarak millî takımın kaptanlığını yaptı. Teknik direktör olarak Türkiye’yi EURO 96’ya ve EURO 2008 yarı finaline taşıdı.' }
  ],
  /* Ekipmanın evrimi — her satır 3B müzedeki bir vitrine bağlanır */
  equipment: [
    { id: 'top', t: 'Top', steps: [
      { y: 'Orta Çağ', x: 'Şişirilmiş domuz mesanesi; şekli düzensiz, ömrü kısa.', ex: 'bladder' },
      { y: '1855', x: 'Charles Goodyear vulkanize kauçuk iç lastiği kullanan toplar geliştirdi.', ex: null },
      { y: '1872', x: 'FA, topun çevresini 27–28 inç olarak belirledi. Toplar deri dilimlerden dikilir, bağcıkla kapatılırdı.', ex: 'ball1870' },
      { y: '1930', x: 'Dilimli kahverengi deri toplar ıslandıkça ağırlaşırdı.', ex: 'ball1930' },
      { y: '1970', x: 'Siyah beyaz 32 panelli Telstar, televizyonda kolay görünsün diye tasarlandı.', ex: 'telstar' },
      { y: '1986', x: 'İlk tamamen sentetik Dünya Kupası topu kullanıldı; su almayan toplar dönemi başladı.', ex: null },
      { y: '2022', x: 'Topun içine hareket sensörü yerleştirildi; veriler VAR sistemine aktarıldı.', ex: 'rihla' },
      { y: '2026', x: 'Dört panelli, sensörlü yeni nesil top kullanıldı.', ex: 'trionda' }
    ] },
    { id: 'krampon', t: 'Krampon', steps: [
      { y: '1800’ler', x: 'Ağır, bileği kapatan, burnu sertleştirilmiş deri iş botları.', ex: 'boot1890' },
      { y: '1891', x: 'Tabana deri çivi ve şeritler takılmasına kurallarla izin verildi.', ex: null },
      { y: '1954', x: 'Vidalı (sökülüp takılabilen) krampon çivileri Dünya Kupası’nda ün kazandı.', ex: 'boot1954' },
      { y: '2000’ler', x: 'Sentetik ve örgü üst yüzeyler, karbon taban; bir krampon 200 gramın altına indi.', ex: 'bootModern' }
    ] },
    { id: 'eldiven', t: 'Kaleci eldiveni', steps: [
      { y: '1880’ler', x: 'Kaleci eldiveni için patent alındı ama yaygınlaşmadı; kaleciler çoğunlukla çıplak elle oynadı.', ex: null },
      { y: '1970’ler', x: 'Pamuklu ve lastik kaplı eldivenler yaygınlaştı.', ex: 'glove1970' },
      { y: 'Günümüz', x: 'Lateks avuç içi, parmak koruyucular ve bilek bandı.', ex: 'gloveModern' }
    ] },
    { id: 'tekmelik', t: 'Tekmelik', steps: [
      { y: '1874', x: 'Sam Weller Widdowson, kriket tekmeliklerini kısaltıp çorabın üstüne bağladı.', ex: 'shin1874' },
      { y: '1990', x: 'Tekmelik zorunlu hâle getirildi.', ex: null },
      { y: 'Günümüz', x: 'Hafif karbon ve köpük tekmelikler.', ex: 'shinModern' }
    ] },
    { id: 'forma', t: 'Forma', steps: [
      { y: '1870’ler', x: 'Kalın yün formalar ve dizin altına inen pantolonlar; ıslanınca çok ağırlaşırdı.', ex: 'jersey1880' },
      { y: '1930’lar', x: 'Forma numaraları yaygınlaşmaya başladı.', ex: null },
      { y: 'Günümüz', x: 'Hafif, nefes alan, geri dönüştürülmüş polyester formalar.', ex: 'jerseyModern' }
    ] }
  ]
};
