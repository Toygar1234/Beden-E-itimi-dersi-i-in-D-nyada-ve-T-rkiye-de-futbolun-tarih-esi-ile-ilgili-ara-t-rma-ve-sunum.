/* ==========================================================================
   BİLGİ YARIŞMASI — Dünya ve Türkiye turları birbirinden farklı sorular içerir.
   type: mc (çoktan seçmeli) · tf (doğru/yanlış) · order (kronolojik sıralama)
   a: doğru cevabın indeksi (order için doğru sıra zaten items dizisidir)
   ========================================================================== */
window.FTT = window.FTT || {};
FTT.QUIZ = {
  dunya: [
    { type: 'mc', q: 'Dünyanın ilk futbol federasyonu The FA hangi yıl kuruldu?', o: ['1848', '1857', '1863', '1904'], a: 2, e: 'The FA, 26 Ekim 1863’te Londra’da kuruldu.' },
    { type: 'mc', q: 'Bugün hâlâ var olan en eski futbol kulübü hangisidir?', o: ['Notts County', 'Sheffield FC', 'Queen’s Park', 'Genoa'], a: 1, e: 'Sheffield FC 24 Ekim 1857’de kuruldu ve FIFA tarafından en eski kulüp olarak tanınır.' },
    { type: 'mc', q: 'FIFA hangi şehirde kuruldu?', o: ['Londra', 'Zürih', 'Paris', 'Brüksel'], a: 2, e: 'FIFA 21 Mayıs 1904’te Paris’te yedi ülke tarafından kuruldu.' },
    { type: 'mc', q: 'İlk FIFA Dünya Kupası’nı hangi ülke kazandı?', o: ['Arjantin', 'Brezilya', 'İtalya', 'Uruguay'], a: 3, e: 'Uruguay, 1930’daki finalde Arjantin’i 4–2 yendi.' },
    { type: 'tf', q: 'İlk resmî uluslararası maç, İskoçya ile İngiltere arasında 0–0 bitti.', a: true, e: 'Maç 30 Kasım 1872’de Glasgow’da oynandı.' },
    { type: 'mc', q: 'Penaltı vuruşu kurallara hangi yıl girdi?', o: ['1863', '1891', '1925', '1970'], a: 1, e: 'İrlandalı kaleci William McCrum’un önerisiyle 1891’de.' },
    { type: 'mc', q: 'Sarı ve kırmızı kartlar ilk kez hangi Dünya Kupası’nda kullanıldı?', o: ['1954', '1966', '1970', '1986'], a: 2, e: 'Ken Aston’ın fikriyle 1970 Meksika Dünya Kupası’nda.' },
    { type: 'tf', q: 'Antik Çin’deki cuju, modern futbolun doğrudan atası olarak kabul edilir.', a: false, e: 'Cuju futbola benzeyen eski bir oyundur ama modern futbol 19. yüzyıl İngiltere’sindeki kurallarla doğmuştur.' },
    { type: 'mc', q: 'Üç Dünya Kupası kazanan tek oyuncu kimdir?', o: ['Maradona', 'Pelé', 'Beckenbauer', 'Messi'], a: 1, e: 'Pelé, 1958, 1962 ve 1970’te dünya şampiyonu oldu.' },
    { type: 'mc', q: '1970’te kullanılan 32 panelli top kaç beşgen panelden oluşur?', o: ['10', '12', '20', '32'], a: 1, e: '12 beşgen ve 20 altıgen panel.' },
    { type: 'mc', q: 'Ballon d’Or kazanan tek kaleci kimdir?', o: ['Lev Yaşin', 'Gianluigi Buffon', 'Manuel Neuer', 'Dino Zoff'], a: 0, e: 'Lev Yaşin, 1963’te.' },
    { type: 'tf', q: 'İlk FIFA Kadınlar Dünya Kupası 1991’de Çin’de düzenlendi.', a: true, e: 'Turnuvayı ABD kazandı.' },
    { type: 'mc', q: '2026 Dünya Kupası’nı hangi ülke kazandı?', o: ['Arjantin', 'Fransa', 'İspanya', 'Brezilya'], a: 2, e: 'İspanya, finalde Arjantin’i uzatmada 1–0 yendi.' },
    { type: 'mc', q: '2026 Dünya Kupası’nda kaç takım yer aldı?', o: ['24', '32', '40', '48'], a: 3, e: 'İlk kez 48 takım katıldı.' },
    { type: 'mc', q: 'UEFA hangi yıl kuruldu?', o: ['1904', '1930', '1954', '1992'], a: 2, e: '15 Haziran 1954’te İsviçre’nin Basel kentinde.' },
    { type: 'tf', q: 'VAR, ilk kez 2018 Dünya Kupası’nda kullanıldı.', a: true, e: 'IFAB, VAR’ı 2018’de kurallara ekledi.' },
    { type: 'mc', q: 'Futbol kurallarını bugün hangi kurum belirler?', o: ['UEFA', 'IFAB', 'The FA', 'CONMEBOL'], a: 1, e: 'Uluslararası Futbol Birliği Kurulu (IFAB), 1886’dan beri.' },
    { type: 'order', q: 'Bu olayları eskiden yeniye doğru sıralayın.', items: ['Cambridge Kuralları (1848)', 'The FA’nın kuruluşu (1863)', 'FIFA’nın kuruluşu (1904)', 'İlk Dünya Kupası (1930)'], e: '1848 → 1863 → 1904 → 1930' },
    { type: 'order', q: 'Ekipmanın evrimini sıralayın.', items: ['Domuz mesanesi top', 'Bağcıklı deri top', '32 panelli siyah-beyaz top', 'Sensörlü top'], e: 'Orta Çağ → 1870’ler → 1970 → 2022' },
    { type: 'mc', q: '“Total Futbol” anlayışıyla hangi ülke ve kulüp özdeşleşmiştir?', o: ['İtalya – Juventus', 'Hollanda – Ajax', 'Brezilya – Santos', 'Almanya – Bayern'], a: 1, e: 'Rinus Michels ve Johan Cruyff dönemi Ajax ve Hollanda.' }
  ],
  turkiye: [
    { type: 'mc', q: 'Türk gençlerinden oluşan ilk futbol takımı hangisidir?', o: ['Moda FC', 'Black Stockings', 'Elpis', 'HMS Imogene'], a: 1, e: 'Black Stockings 1899’da kuruldu (bazı kaynaklarda 1901).' },
    { type: 'mc', q: 'Türkiye’nin ilk resmî millî maçı hangi takımla oynandı?', o: ['Yunanistan', 'Bulgaristan', 'Romanya', 'Macaristan'], a: 2, e: '26 Ekim 1923, Taksim Stadı: Türkiye 2–2 Romanya.' },
    { type: 'mc', q: 'İlk millî maçta Türkiye’nin iki golünü kim attı?', o: ['Zeki Rıza Sporel', 'Lefter Küçükandonyadis', 'Metin Oktay', 'Hasan Kâmil Sporel'], a: 0, e: 'Zeki Rıza Sporel, 32. ve 50. dakikalarda.' },
    { type: 'mc', q: 'Türkiye Futbol Federasyonu’nun temeli hangi tarihte atıldı?', o: ['29 Ekim 1923', '23 Nisan 1923', '19 Mayıs 1919', '21 Şubat 1959'], a: 1, e: '23 Nisan 1923’te Futbol Heyet-i Müttehidesi adıyla.' },
    { type: 'tf', q: 'Beşiktaş kulübünün kuruluş tarihi ile futbol şubesinin kuruluş tarihi aynıdır.', a: false, e: 'Kulüp 1903’te Bereket Jimnastik Kulübü olarak kuruldu; futbol şubesi 1911’de oluştu.' },
    { type: 'mc', q: 'Galatasaray’ı kim önderliğinde hangi okulun öğrencileri kurdu?', o: ['Ali Sami Yen – Galatasaray Lisesi', 'Fuat Hüsnü – Robert Kolej', 'Zeki Rıza – Kabataş Lisesi', 'Ziya Songülen – Darüşşafaka'], a: 0, e: 'Ekim 1905’te Galatasaray Mekteb-i Sultanisi öğrencileri.' },
    { type: 'mc', q: '1959’da başlayan Millî Lig’in ilk şampiyonu hangi takımdır?', o: ['Galatasaray', 'Beşiktaş', 'Fenerbahçe', 'Trabzonspor'], a: 2, e: 'Fenerbahçe; Beşiktaş 1959–60 sezonunda şampiyon oldu.' },
    { type: 'mc', q: 'Ligde şampiyon olan ilk Anadolu kulübü hangisidir?', o: ['Bursaspor', 'Göztepe', 'Trabzonspor', 'Eskişehirspor'], a: 2, e: 'Trabzonspor, 1975–76 sezonunda.' },
    { type: 'tf', q: 'Galatasaray 2000 yılında UEFA Kupası’nı kazanan ilk Türk kulübü oldu.', a: true, e: '17 Mayıs 2000, Kopenhag: Arsenal’e karşı penaltılarda 4–1.' },
    { type: 'mc', q: 'Türkiye 2002 Dünya Kupası’nı kaçıncı sırada bitirdi?', o: ['Şampiyon', 'İkinci', 'Üçüncü', 'Çeyrek finalist'], a: 2, e: 'Üçüncülük maçında Güney Kore’yi 3–2 yendi.' },
    { type: 'mc', q: 'Dünya Kupası tarihinin en hızlı golü kaçıncı saniyede atıldı?', o: ['11.', '25.', '43.', '58.'], a: 0, e: 'Hakan Şükür, 2002’de Güney Kore’ye karşı.' },
    { type: 'mc', q: 'Kaynaklara göre Osmanlı topraklarında bilinen ilk futbol maçları hangi şehirlerde oynandı?', o: ['Ankara ve Konya', 'Selanik ve İzmir', 'Trabzon ve Samsun', 'Bursa ve Edirne'], a: 1, e: 'Selanik (1875) ve İzmir/Bornova (1877).' },
    { type: 'tf', q: 'Ulusal lig 2002–03 sezonundan beri “Süper Lig” adıyla anılıyor.', a: true, e: 'Lig 1959’da Millî Lig adıyla başladı, sonra 1. Lig oldu.' },
    { type: 'mc', q: '“İlk Türk futbolcu” olarak anılan isim kimdir?', o: ['Fuat Hüsnü Kayacan', 'Ali Sami Yen', 'Zeki Rıza Sporel', 'Lefter Küçükandonyadis'], a: 0, e: 'Fuat Hüsnü, 1898’de İzmir’de futbolla tanıştı ve Black Stockings’in kurucuları arasındaydı.' },
    { type: 'mc', q: 'Türkiye 2026 Dünya Kupası’na hangi takımı play-off finalinde yenerek katıldı?', o: ['Romanya', 'Kosova', 'Gürcistan', 'İsveç'], a: 1, e: '31 Mart 2026’da Priştine’de 1–0; golü Kerem Aktürkoğlu attı.' },
    { type: 'mc', q: 'Avrupa Altın Ayakkabı kazanan ilk Türk futbolcu kimdir?', o: ['Hakan Şükür', 'Tanju Çolak', 'Metin Oktay', 'Arda Turan'], a: 1, e: 'Tanju Çolak, 1987–88 sezonunda.' },
    { type: 'tf', q: 'Türkiye ilk kez 1954 Dünya Kupası’nda oynadı.', a: true, e: 'İsviçre’deki turnuvada Güney Kore’yi 7–0 yendi.' },
    { type: 'mc', q: 'EURO 2032’ye Türkiye hangi ülkeyle birlikte ev sahipliği yapacak?', o: ['Yunanistan', 'İtalya', 'İspanya', 'Almanya'], a: 1, e: 'UEFA, Ekim 2023’te Türkiye–İtalya ortak adaylığını seçti.' },
    { type: 'order', q: 'Türk futbolundaki bu olayları eskiden yeniye sıralayın.', items: ['Black Stockings (1899)', 'Galatasaray’ın kuruluşu (1905)', 'İlk millî maç (1923)', 'Millî Lig (1959)'], e: '1899 → 1905 → 1923 → 1959' },
    { type: 'order', q: 'Millî takımın büyük anlarını sıralayın.', items: ['İlk Dünya Kupası (1954)', 'İlk EURO (1996)', 'Dünya üçüncülüğü (2002)', 'EURO yarı finali (2008)'], e: '1954 → 1996 → 2002 → 2008' }
  ],
  ranks: [
    { min: 0, title: 'Amatör', text: 'Futbol tarihine güzel bir başlangıç! Bölümleri tekrar gezip yeniden deneyin.' },
    { min: 50, title: 'Profesyonel', text: 'Futbol tarihini iyi biliyorsunuz. Birkaç ayrıntıyla efsane olabilirsiniz.' },
    { min: 80, title: 'Efsane', text: 'Muhteşem! Dünya ve Türkiye futbol tarihini çok iyi öğrenmişsiniz.' }
  ]
};
