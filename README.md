# Futbolun Zaman Yolculuğu · Football: Through Time

**Dünyada ve Türkiye'de futbolun tarihçesi** konulu Beden Eğitimi grup araştırma projesi için hazırlanmış, 3B, etkileşimli ve animasyonlu bir dijital sergi.

## Nasıl açılır?

Kurulum gerekmez ve internet olmadan da çalışır. Bütün kütüphaneler ve yazı tipleri `assets/` klasöründedir.

1. Depoyu indirin (GitHub'da **Code → Download ZIP**) ve klasörü açın.
2. `index.html` dosyasına çift tıklayın. Chrome veya Edge önerilir.
3. Akıllı tahtada: sağ üstteki ⚙ **Ayarlar → Akıllı tahta** yazı boyutunu ve **Tam ekran** seçeneğini kullanın.

> İsterseniz GitHub Pages ile çevrim içi de yayınlayabilirsiniz: **Settings → Pages → Branch** seçin ve kaydedin.

## Bölümler

| No | Bölüm | Kim sunar | Etkileşim |
|----|-------|-----------|-----------|
| 00 | Ana sayfa | — | Sinematik 3B müze salonu, dönen tablolar, bölüm şeridi |
| 01 | Giriş ve Araştırma | Takım kaptanı | Araştırma sorusu, yöntem, düzenlenebilir ekip kartları |
| 02 | Dünyada Futbol | 2. üye | Antik oyunlar, 1863, kural kartları (önce/sonra), FIFA, 1930 |
| 03 | Türkiye'de Futbol | 3. üye | Selanik/İzmir, Black Stockings, kuruluş ve futbol şubesi ayrımı, TFF, 2026 |
| 04 | Kulüplerin Tarihi | 4. üye | Temsili armalar, kulüp yaşı çizelgesi |
| 05 | Kupaların Tarihi | 5. üye | Döndürülebilir 3B kupalar, doğuş sırası |
| 06 | Efsaneler ve Ekipman | 6. üye | Çevrilebilir madalyon kartlar, ekipman evrimi ve 3B inceleme |
| 07 | Etkileşimli Kronoloji | — | Dünya / Türkiye / karşılaştırma, kategori ve dönem filtreleri |
| 08 | Tarih Atlası | — | Dünya ve Türkiye haritaları, İstanbul yakınlaştırması |
| 09 | 3B Dünya Küresi | — | Ülke bilgileri ve futbolun yayılış animasyonu |
| 10 | 3B Futbol Müzesi | — | 5 salon, 29 vitrin; döndür, yakınlaştır, malzemeleri vurgula |
| 11 | Simülasyonlar | — | Penaltı, ofsayt laboratuvarı, diziliş evrimi, top fiziği |
| 12 | Bilgi Yarışması | Bütün grup | İki tur, sınıf modu (2 takım), süreli mod |
| 13 | Kaynakça ve Arşiv | — | Kaynaklar arası farklılıklar ve gruplanmış kaynakça |

## Sunum modu (40 dakika)

Sağ üstteki **Sunum Modu** düğmesine basın (kısayol: `P`). Akış `js/data/presentation.js` dosyasındadır.

| Tuş | İşlev |
|-----|-------|
| `→` `PageDown` | İleri |
| `←` `PageUp` | Geri |
| `L` | Adım listesi |
| `T` | Süreyi durdur |
| `F` | Tam ekran |
| `Esc` | Sunumdan çık |

Sunum kumandaları (clicker) PageUp/PageDown gönderdiği için doğrudan çalışır.

## Ekip isimlerini yazmak

`js/data/team.js` dosyasında `name` alanlarını doldurun. Giriş bölümündeki ekip kartlarındaki isimlere dokunarak da düzenleyebilirsiniz; ancak bu değişiklik yalnızca o tarayıcıda saklanır.

## Proje yapısı

```
index.html
css/        tasarım sistemi (base), bölümler (views, sections), altbilgi (footer)
js/data/    bütün tarihî içerik — metinler, kronoloji, atlas, müze, yarışma, kaynakça
js/core/    yardımcılar, yağlıboya "ressam" motoru, yönlendirme
js/three/   3B: ortak araçlar, prosedürel dokular ve modeller, giriş salonu, müze, küre
js/sections bölüm arayüzleri
assets/     three.js r147, yerel yazı tipleri (Cormorant Garamond, Inter)
```

Tarihî içerik kod içine gömülmedi, `js/data/` altında tutuldu. Böylece aynı bilgi kronolojide, haritada, müzede, yarışmada ve sunumda yeniden kullanılıyor.

## Görseller hakkında

Bu sitede hiç fotoğraf yoktur. Tablolar, portreler ve 3B modellerin tamamı kodla üretilmiş **temsili** canlandırmalardır. Portreler kişilerin yüz benzerliğini taşımaz. Kulüp armaları gerçek logo değildir. Harita sınırları Natural Earth (kamu malı) verisine dayanır.

## Lisanslar

- three.js — MIT (`assets/vendor/three.LICENSE.txt`)
- world-atlas / Natural Earth — kamu malı veri, ISC paket lisansı
- Cormorant Garamond ve Inter — SIL Open Font License
