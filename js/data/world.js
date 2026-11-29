/* ==========================================================================
   DÜNYADA FUTBOL — bölüm içeriği (2. üye)
   Not: Antik top oyunları modern futbolun "doğrudan atası" olarak sunulmaz;
   benzer fikirleri taşıyan ayrı gelenekler olarak anlatılır.
   ========================================================================== */
window.FTT = window.FTT || {};
FTT.CHAPTERS = FTT.CHAPTERS || {};
FTT.CHAPTERS.dunya = {
  member: 1,
  hero: {
    scene: 'cuju',
    eyebrow: '02 · Dünyada futbolun tarihi',
    title: 'Dünyada <em>Futbol</em>',
    lead: 'Topla oynanan oyunlar binlerce yıllık; ama bugün “futbol” dediğimiz oyun, 19. yüzyıl İngiltere’sinde yazılan kurallarla doğdu ve kısa sürede bütün dünyaya yayıldı.',
    side: 'Antik Çin’den Orta Çağ köy meydanlarına, Cambridge’den Paris’teki FIFA toplantısına ve Montevideo’daki ilk Dünya Kupası’na uzanan bir yolculuk.'
  },
  chapters: [
    {
      id: 'antik', kicker: 'MÖ 2. binyıl – MS 16. yüzyıl', title: 'Modern futbol öncesi top oyunları', scene: 'cuju',
      lead: 'Farklı kıtalarda, birbirinden habersiz pek çok top oyunu doğdu.',
      body: [
        'İnsanlar binlerce yıldır topla oyunlar oynuyor. Mezoamerika’da ağır kauçuk toplarla oynanan törensel oyunlar, Çin’de <strong>cuju</strong>, Japonya’da <strong>kemari</strong>, Antik Yunan’da <em>episkyros</em> ve Roma’da <em>harpastum</em> bunların en bilinenleridir.',
        'Bu oyunların bazıları ayakla oynanıyordu ve futbolu hatırlatıyordu. Ancak tarihçiler bu gelenekleri modern futbolun <strong>doğrudan ataları</strong> olarak görmez: Bugünkü oyun, 19. yüzyılda İngiltere’de yazılan ortak kurallarla şekillendi. Antik oyunlar, “topla oynama” fikrinin insanlık için ne kadar evrensel olduğunu gösterir.'
      ],
      cards: [
        { t: 'Mezoamerika top oyunu', k: 'MÖ 1600’ler civarından itibaren · Meksika ve Orta Amerika', x: 'Olmek, Maya ve Aztek kültürlerinde oynandı. Katı kauçuktan yapılmış ağır top genellikle kalçayla vurulurdu. Oyunun dinî ve törensel anlamları vardı.', tag: 'Kauçuk top' },
        { t: 'Cuju (蹴鞠)', k: 'MÖ 3. yüzyıldan itibaren · Çin', x: 'Adı “topa tekme atmak” anlamına gelir. Han Hanedanı döneminde askerî eğitimde kullanıldı. FIFA, cuju’yu futbola benzeyen ve bilimsel kanıtı bulunan en eski oyun olarak anar.', tag: 'Deri top' },
        { t: 'Kemari (蹴鞠)', k: '7. yüzyıldan itibaren · Japonya', x: 'Saray çevrelerinde oynanan, rekabetten çok iş birliğine dayanan bir oyundu. Oyuncular geyik derisinden yapılmış topu yere düşürmeden havada tutmaya çalışırdı.', tag: 'Geyik derisi' },
        { t: 'Episkyros ve harpastum', k: 'Antik Yunan ve Roma', x: 'İki takımın topu karşı tarafa geçirmeye çalıştığı, elle ve ayakla oynanan sert oyunlardı. Harpastum, Roma askerleri arasında yaygındı.', tag: 'Küçük, sert top' },
        { t: 'Orta Çağ halk futbolu', k: '12. yüzyıldan itibaren · İngiltere ve Fransa', x: 'Köyler veya mahalleler arasında, sınırsız sayıda oyuncuyla ve neredeyse kuralsız oynanırdı. Şişirilmiş domuz mesanesi top olarak kullanılırdı. İngiltere’deki Ashbourne Royal Shrovetide oyunu bu geleneği bugün de sürdürür.', tag: 'Domuz mesanesi' },
        { t: 'Calcio Fiorentino', k: '16. yüzyıl · Floransa', x: 'Rönesans Floransa’sında soyluların oynadığı, takımların ve kuralların belirli olduğu bir oyundu. 1530’daki kuşatma sırasında oynanan maç ünlüdür.', tag: 'İtalya' }
      ],
      note: { kind: 'info', title: 'Tarihsel doğruluk notu', text: 'Bu oyunlar, futbolun “ilk kez” nerede oynandığını göstermez. Benzer fikirlerin farklı kültürlerde ayrı ayrı ortaya çıktığını gösterir. Modern futbolun kökeni 19. yüzyıl İngiltere’sidir.' },
      src: ['fifa-history', 'britannica-football', 'goldblatt']
    },
    {
      id: 'yasaklar', kicker: '1314 – 1800’ler', title: 'Yasaklanan oyun: Orta Çağ’da futbol', scene: 'mob',
      body: [
        'Halk futbolu kalabalık, gürültülü ve çoğu zaman tehlikeliydi; dükkânlar zarar görüyor, yaralanmalar yaşanıyordu. Bu yüzden 1314’te Londra’da Kral II. Edward adına yayımlanan bir bildiriyle şehirde top oynamak yasaklandı.',
        'Sonraki yüzyıllarda İngiliz ve İskoç kralları da benzer yasaklar çıkardı. Gerekçelerden biri, gençlerin okçuluk talimi yerine top oynamasıydı. Yasaklara rağmen oyun halkın arasında yaşamaya devam etti.'
      ],
      facts: [{ n: '1314', l: 'Londra’da top oyunu yasağı' }, { n: 'Yüzyıllar', l: 'boyunca süren yasaklar ve oyunun direnişi' }],
      src: ['goldblatt', 'walvin']
    },
    {
      id: 'cambridge', kicker: '1800 – 1862', title: 'Okullar, Cambridge Kuralları ve ilk kulüpler', scene: 'cambridge1848',
      body: [
        '19. yüzyılda İngiliz okulları (Eton, Harrow, Rugby, Winchester gibi) futbolu öğrencilerin eğitiminin bir parçası yaptı. Ancak her okulun kuralı farklıydı. Bazı okullarda top elle taşınabiliyordu (bu gelenek ragbiye dönüştü), bazılarında yalnızca ayakla oynanıyordu.',
        'Farklı okullardan gelen öğrenciler üniversitede bir araya gelince ortak kurallara ihtiyaç duydular. <strong>1848’de Cambridge Üniversitesi’nde</strong> öğrenciler ilk ortak kuralları, yani <strong>Cambridge Kuralları’nı</strong> yazdı. 1848 metni günümüze ulaşmadı; elimizdeki en eski kopya 1856 tarihlidir.',
        'Okullar dışında da kulüpler doğdu. <strong>24 Ekim 1857’de kurulan Sheffield FC</strong>, bugün hâlâ var olan en eski futbol kulübü olarak kabul edilir ve FIFA tarafından da böyle tanınır. Sheffield’ın 1858’de yazdığı kurallar, modern oyunun gelişiminde önemli rol oynadı.'
      ],
      facts: [{ n: '1848', l: 'Cambridge Kuralları' }, { n: '1857', l: 'Sheffield FC, en eski kulüp' }, { n: '1862', l: 'Notts County, en eski profesyonel lig kulübü' }],
      src: ['thefa-history', 'sheffieldfc', 'goldblatt']
    },
    {
      id: 'fa1863', kicker: '26 Ekim – 8 Aralık 1863', title: '1863: Futbol Federasyonu (The FA) kuruluyor', scene: 'glasgow1872',
      body: [
        '<strong>26 Ekim 1863’te</strong> Londra’daki Freemasons’ Tavern’de toplanan kulüp temsilcileri, dünyanın ilk futbol federasyonu olan <strong>The Football Association’ı (FA)</strong> kurdu. Toplantıyı Barnes kulübünden <strong>Ebenezer Cobb Morley</strong> başlattı.',
        'Altı toplantının sonunda <strong>8 Aralık 1863’te</strong> 13 maddelik ilk “Oyun Kuralları” (Laws of the Game) kabul edildi. Topu elle taşımak ve rakibin bacağına tekme atmak (“hacking”) yasaklandı. Bu karara karşı çıkan Blackheath kulübü federasyondan ayrıldı; ayrılan gelenek 1871’de ragbi federasyonunu kuracaktı. Böylece futbol ile ragbi kesin olarak birbirinden ayrıldı.',
        'Oyunun resmî adı “association football” oldu. İngilizcedeki <em>soccer</em> kelimesi de “association” sözcüğünden türeyen bir öğrenci kısaltmasıdır.'
      ],
      quote: { text: 'Futbol ile ragbi, 1863’te aynı masadan iki ayrı yola çıktı.', by: 'Araştırma notumuz' },
      facts: [{ n: '13', l: 'maddelik ilk kural metni' }, { n: '11', l: 'kişilik takımlar (1870’lerde standartlaştı)' }],
      src: ['thefa-history', 'ifab', 'goldblatt']
    },
    {
      id: 'kurallar', kicker: '1866 – 2018', title: 'Kuralların kurumsallaşması', widget: 'rules',
      body: [
        'Kurallar bir kerede yazılıp bitmedi. Oyun yaygınlaştıkça yeni sorunlar çıktı ve kurallar sürekli güncellendi. 1886’da İngiltere, İskoçya, Galler ve İrlanda federasyonları kuralları birlikte yönetmek için <strong>Uluslararası Futbol Birliği Kurulu’nu (IFAB)</strong> kurdu. FIFA 1913’te bu kurula katıldı. IFAB bugün de futbol kurallarını belirleyen kurumdur.',
        'Aşağıdaki kartlarda, bugün bildiğimiz oyunu oluşturan önemli kural değişikliklerini görebilirsiniz. Bir karta dokunduğunuzda kuralın “öncesini” ve “sonrasını” görürsünüz.'
      ],
      src: ['ifab', 'thefa-history', 'wilson']
    },
    {
      id: 'ilkler', kicker: '1871 – 1888', title: 'İlk kupa, ilk millî maç, ilk lig', scene: 'glasgow1872',
      body: [
        '<strong>FA Cup</strong> 1871–72 sezonunda başladı ve bugün hâlâ oynanan en eski futbol turnuvasıdır. İlk finalde Wanderers, Royal Engineers’ı 1–0 yendi.',
        '<strong>30 Kasım 1872’de</strong> Glasgow’daki Hamilton Crescent sahasında İskoçya ile İngiltere karşılaştı. 0–0 biten bu maç, FIFA tarafından ilk resmî uluslararası futbol maçı olarak kabul edilir. İskoç takımı tamamen Queen’s Park kulübünün oyuncularından oluşuyordu.',
        'Kuzey İngiltere’de işçi sınıfından oyuncuların yükselmesiyle oyuncuya ücret ödenmesi tartışıldı. FA, profesyonelliği <strong>1885’te</strong> yasal hâle getirdi. <strong>1888’de</strong> Aston Villa yöneticisi William McGregor’un önerisiyle 12 kulüpten oluşan <strong>Football League</strong> kuruldu. Preston North End ilk sezonu yenilgisiz tamamladı ve FA Cup’ı da kazandı.'
      ],
      facts: [{ n: '1872', l: 'İlk resmî uluslararası maç' }, { n: '1885', l: 'Profesyonellik yasallaştı' }, { n: '1888', l: 'İlk lig: Football League' }],
      src: ['fifa-history', 'thefa-history', 'goldblatt']
    },
    {
      id: 'yayilis', kicker: '1867 – 1910', title: 'Futbol dünyaya yayılıyor', widget: 'spread',
      body: [
        'Futbolu dünyaya İngiliz denizciler, demiryolu mühendisleri, öğretmenler, tüccarlar ve yurt dışında okuyan öğrenciler taşıdı. Liman şehirleri (Buenos Aires, Montevideo, Cenova, Le Havre, İzmir, Selanik) çoğu zaman ilk durak oldu.',
        'Arjantin’de 1867’de Buenos Aires Football Club kuruldu ve ilk maçını oynadı. Brezilya’da Charles Miller, İngiltere’den getirdiği toplarla 1895’te São Paulo’da ilk düzenli maçlardan birini organize etti. Danimarka ve Hollanda 1889’da federasyon kurdu. İspanya’nın en eski kulübü Recreativo de Huelva (1889), İtalya’nınki Genoa (1893) oldu.',
        '<strong>3B Dünya Küresi</strong> bölümündeki “Başlat” düğmesiyle bu yayılışı oklarla izleyebilirsiniz.'
      ],
      src: ['goldblatt', 'fifa-history', 'britannica-football']
    },
    {
      id: 'fifa', kicker: '21 Mayıs 1904', title: 'FIFA’nın kuruluşu', scene: 'kadikoy1901',
      body: [
        'Uluslararası maçlar artınca ortak bir çatıya ihtiyaç doğdu. <strong>21 Mayıs 1904’te Paris’te</strong>, Rue Saint-Honoré 229 numaradaki binada yedi ülkenin temsilcileri <strong>FIFA’yı (Fédération Internationale de Football Association)</strong> kurdu: Fransa, Belçika, Danimarka, Hollanda, İspanya, İsveç ve İsviçre. Almanya aynı gün telgrafla katılma isteğini bildirdi.',
        'FIFA’nın ilk başkanı Fransız Robert Guérin oldu. İngiltere 1905’te katıldı. Futbol 1908 Londra Olimpiyatları’nda resmî olimpiyat sporu olarak yer aldı.',
        'FIFA’nın en uzun süre görev yapan başkanı <strong>Jules Rimet</strong> (1921–1954), dünya çapında bir turnuva fikrinin öncüsü oldu.'
      ],
      facts: [{ n: '7', l: 'kurucu ülke' }, { n: '1904', l: 'Paris' }, { n: '211', l: 'günümüzde üye federasyon' }],
      src: ['fifa-history', 'fifa-about']
    },
    {
      id: 'dunyakupasi', kicker: '13 – 30 Temmuz 1930', title: 'İlk Dünya Kupası: Uruguay 1930', scene: 'montevideo1930',
      body: [
        'İlk FIFA Dünya Kupası 1930’da <strong>Uruguay’da</strong> düzenlendi. Uruguay hem 1924 hem 1928 Olimpiyat şampiyonuydu ve bağımsızlığının 100. yılını kutluyordu. Turnuvaya 13 takım katıldı; uzun gemi yolculuğu nedeniyle Avrupa’dan yalnızca dört takım (Fransa, Belçika, Romanya, Yugoslavya) gitti.',
        'Turnuvanın ilk golünü Fransız <strong>Lucien Laurent</strong> Meksika’ya attı. <strong>30 Temmuz 1930’da</strong> Montevideo’daki Estadio Centenario’da oynanan finalde <strong>Uruguay, Arjantin’i 4–2 yenerek</strong> ilk dünya şampiyonu oldu.',
        'Finalde iki takım da kendi topunda ısrar etti: İlk yarı Arjantin’in, ikinci yarı Uruguay’ın topuyla oynandı. Bu ilginç ayrıntıyı 3B müzedeki 1930 tipi topun yanında bulabilirsiniz.'
      ],
      facts: [{ n: '13', l: 'takım' }, { n: '4–2', l: 'Uruguay – Arjantin' }, { n: '1930', l: 'Montevideo' }],
      src: ['fifa-wc1930', 'fifa-history', 'goldblatt']
    },
    {
      id: 'modern', kicker: '1950 – 2026', title: 'Modern futbolun gelişimi', scene: 'stadiumNight',
      body: [
        '<strong>Televizyon</strong> futbolu milyonlarca eve taşıdı. <strong>1954’te</strong> İsviçre’nin Basel kentinde Avrupa futbol birliği <strong>UEFA</strong> kuruldu; 1955–56’da başlayan Avrupa Kupası’nın ilk beş şampiyonu Real Madrid oldu. Güney Amerika’da Copa Libertadores 1960’ta başladı.',
        'Brezilya; Pelé ile 1958, 1962 ve 1970’te dünya şampiyonu oldu. Hollanda’nın 1970’lerdeki “Total Futbol” anlayışı taktik düşünceyi değiştirdi. <strong>Kadın futbolu</strong>, 1921’de İngiltere FA’nın koyduğu yasak gibi engellere rağmen büyüdü; ilk FIFA Kadınlar Dünya Kupası 1991’de Çin’de yapıldı ve ABD şampiyon oldu.',
        'Teknoloji de oyuna girdi: Kale çizgisi teknolojisi 2014 Dünya Kupası’nda, Video Yardımcı Hakem (VAR) 2018 Dünya Kupası’nda kullanıldı. 2022 Katar Dünya Kupası’nı Arjantin kazandı.',
        '<strong>2026 Dünya Kupası</strong> ilk kez <strong>48 takımla</strong> ve üç ülkede (ABD, Kanada, Meksika) oynandı. 19 Temmuz 2026’daki finalde <strong>İspanya, Arjantin’i uzatmada 1–0 yenerek</strong> ikinci kez dünya şampiyonu oldu.'
      ],
      facts: [{ n: '1954', l: 'UEFA kuruldu' }, { n: '1991', l: 'İlk Kadınlar Dünya Kupası' }, { n: '48', l: 'takımlı ilk Dünya Kupası (2026)' }],
      src: ['uefa-history', 'fifa-history', 'fifa-2026', 'ifab-var']
    }
  ],
  /* "Kuralların kurumsallaşması" etkileşimli kartları */
  rules: [
    { y: '1863', t: 'Elle oynama yasağı', b: 'Okuldan okula değişen kurallar; bazı yerlerde topu elle taşımak serbest.', a: 'FA’nın ilk kurallarıyla topu elle taşımak ve rakibin bacağına tekme atmak yasaklandı.' },
    { y: '1866', t: 'Ofsayt: üç oyuncu kuralı', b: 'Topun önündeki oyuncu oyun dışı sayılıyordu; ileri pas neredeyse imkânsızdı.', a: 'Oyuncu ile kale çizgisi arasında en az üç rakip varsa ileri pas serbest oldu.' },
    { y: '1872', t: 'Köşe vuruşu ve top ölçüsü', b: 'Top dışarı çıktığında oyunu başlatmanın ortak bir yolu yoktu; topun boyutu da belirsizdi.', a: 'Köşe vuruşu kurallara girdi; topun çevresi 27–28 inç (68–71 cm) olarak belirlendi.' },
    { y: '1875', t: 'Üst direk', b: 'Kalenin üstü bir şerit veya iple belirleniyordu.', a: 'Şerit yerine sert bir üst direk kullanılabildi; 1882’de üst direk zorunlu oldu.' },
    { y: '1878', t: 'Hakem düdüğü', b: 'Hakemler mendil sallayarak ya da bağırarak işaret veriyordu.', a: 'Düdüğün ilk kez bir maçta kullanıldığı yıl olarak 1878 gösterilir (yaygın kabul).' },
    { y: '1886', t: 'IFAB kuruldu', b: 'Her federasyon kuralları kendi başına değiştirebiliyordu.', a: 'Dört İngiliz federasyonu kuralları ortak yönetmek için IFAB’ı kurdu. FIFA 1913’te katıldı.' },
    { y: '1891', t: 'Penaltı, file ve saha hakemi', b: 'Kale önündeki kasıtlı fauller cezasız kalabiliyordu; iki “umpire” saha dışından karar veriyordu.', a: 'İrlandalı kaleci William McCrum’un önerdiği penaltı vuruşu geldi; hakem sahaya girdi; kale fileleri kullanılmaya başlandı.' },
    { y: '1925', t: 'Ofsayt: iki oyuncu kuralı', b: 'Üç oyuncu kuralı çok fazla ofsayta ve az gole yol açıyordu.', a: 'Gerekli rakip sayısı ikiye indi. Gol sayısı arttı; WM gibi yeni dizilişler doğdu.' },
    { y: '1970', t: 'Sarı ve kırmızı kart', b: 'Uyarılar yalnızca sözlüydü; dil sorunları yanlış anlaşılmalara yol açıyordu.', a: 'İngiliz hakem Ken Aston’ın trafik ışıklarından esinlenen fikriyle kartlar 1970 Dünya Kupası’nda kullanıldı.' },
    { y: '1992', t: 'Geri pas kuralı', b: 'Kaleciler takım arkadaşlarının ayakla verdiği pası elle tutabiliyordu; zaman geçirmek kolaydı.', a: 'Kaleci, takım arkadaşının ayakla kasıtlı verdiği pası elle tutamaz oldu. Oyun hızlandı.' },
    { y: '2018', t: 'VAR', b: 'Hakemler kritik pozisyonlarda yalnızca kendi gözlerine güveniyordu.', a: 'IFAB, Video Yardımcı Hakemi kurallara ekledi; ilk kez 2018 Dünya Kupası’nda kullanıldı.' }
  ]
};
