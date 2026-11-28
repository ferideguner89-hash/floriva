<h1 align="center">Floriva</h1>

<p align="center">Çiçek ve bitki kataloğu, bakım rehberleri ve demo yönetim paneli.</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-3E6553?style=flat-square" alt="React">
  <img src="https://img.shields.io/badge/Redux-3E6553?style=flat-square" alt="Redux">
  <img src="https://img.shields.io/badge/Bootstrap-3E6553?style=flat-square" alt="Bootstrap">
  <img src="https://img.shields.io/badge/Chart.js-3E6553?style=flat-square" alt="Chart.js">
</p>

<p align="center">
  <img src="./docs/screenshots/ana-sayfa.jpg" alt="Floriva ana sayfasının masaüstü görünümü">
</p>

## İçindekiler

- [Proje Hakkında](#proje-hakkında)
- [Ziyaretçi Özellikleri](#ziyaretçi-özellikleri)
- [Yönetim Paneli](#yönetim-paneli)
- [Proje Ekran Görüntüleri](#proje-ekran-görüntüleri)
- [Temel Teknolojiler](#temel-teknolojiler)
- [Sistem Mimarisi ve İş Akışı](#sistem-mimarisi)
- [Kurulum ve Çalıştırma](#kurulum-ve-çalıştırma)
- [Kaynak Şablon ve Kullanım İzinleri](#kaynak-sablon)
- [Tasarım ve Geliştirme](#tasarım-ve-geliştirme)

## Proje Hakkında

Floriva, Kocaeli Üniversitesi Teknoloji Fakültesi Bilişim Sistemleri Mühendisliği Bölümünde 2026–2027 güz dönemi TBL303 Web Tasarımı dersi kapsamında geliştirilen, farklı ekran boyutlarına uyumlu bir web uygulamasıdır.

Ziyaretçiler çiçek ve bitkileri inceleyebilir, bakım rehberlerine ulaşabilir ve demo sipariş oluşturabilir. Yöneticiler ürün ve stok bilgilerini, duyuruları ve kurumsal sayfaları aynı uygulamadan düzenleyebilir.

Proje eğitim amaçlıdır. Demo sipariş ve destek önizlemesi tarayıcıda çalışır. Gerçek ödeme veya bağış işlemi yapılmaz.

## Demo Girişi

| Rol | E-posta | Şifre |
| --- | --- | --- |
| Yönetici | `yonetici@floriva.example` | `FlorivaAdmin2026!` |
| Ziyaretçi | `ziyaretci@floriva.example` | `FlorivaKullanici2026!` |

Bu herkese açık örnek hesaplar gerçek kullanıcı bilgisi değildir. Oturum `sessionStorage` içinde, katalog, sepet, sipariş ve içerik verileri tarayıcı depolamasında tutulur; sunucuya veya diğer cihazlara aktarılmaz. Tarayıcı verisi temizlenirse demo kayıtları silinebilir.

## Ziyaretçi Özellikleri

### Ürün ve Alışveriş

- Otomatik geçişli ürün vitrini, filtrelenebilir katalog ve ürün detayları
- Demo müşteri hesabı, sepet, sipariş onayı ve sipariş geçmişi

### Kurumsal İçerikler

- Hakkımızda, Misyon-Vizyon, Birimlerimiz ve Sayılarla Floriva
- Duyurular, harita ve iletişim formu
- Bağış ağacı ve destek önizlemesi

### Bitki Bakımı

- Sulama, ışık ihtiyacı ve mevsimsel bakım rehberleri

## Yönetim Paneli

| Bölüm | İşlev |
| --- | --- |
| Genel Bakış | Stok ve sipariş özetlerini kart ve grafiklerle gösterir. |
| Ürün Yönetimi | Ürünleri listeler, ekler, düzenler ve stok bilgilerini günceller. |
| Duyuru Yönetimi | Duyuru ekleme, düzenleme, silme ve PDF, Word veya görsel ekleme işlemlerini sağlar. |
| İçerik Yönetimi | Kurumsal sayfaların metin ve görsellerini düzenler. |
| Sipariş Yönetimi | Demo siparişleri listeler ve durumlarını günceller. |

## Proje Ekran Görüntüleri

Ekran görüntüleri güncel üretim derlemesinden alındı.

### Ürünler ve Alışveriş

![Ana sayfadaki otomatik ürün sliderı](./docs/screenshots/urun-slideri.jpg)

| Ürün kataloğu | Ürün detayı |
| --- | --- |
| ![Kategori filtreleri ve ürün kartları](./docs/screenshots/urun-katalogu.jpg) | ![Monstera ürününün görseli, fiyatı ve özellikleri](./docs/screenshots/urun-detayi.jpg) |

### Bakım, Destek ve İstatistikler

| Bitki bakım rehberi | Bağış ağacı |
| --- | --- |
| ![Sulama rehberi ve bitki gruplarına göre öneriler](./docs/screenshots/bitki-bakim-rehberi.jpg) | ![Bağış ağacı ve demo destek tutarı seçenekleri](./docs/screenshots/bagis-agaci.jpg) |

![Sayılarla Floriva sayfasındaki ürün ve bakım rehberi grafikleri](./docs/screenshots/sayilarla-floriva.jpg)

### Yönetim Paneli

![Genel Bakış ekranında stok ve demo sipariş grafikleri](./docs/screenshots/yonetim-paneli.jpg)

| Ürün yönetimi | Duyuru yönetimi |
| --- | --- |
| ![Yönetim panelinde ürün listesi ve stok adetleri](./docs/screenshots/urun-yonetimi.jpg) | ![Yönetim panelinde duyuru ekleme ve mevcut duyuruları düzenleme alanları](./docs/screenshots/duyuru-yonetimi.jpg) |

### Mobil Görünüm

<p align="center">
  <img src="./docs/screenshots/mobil-ana-sayfa.jpg" width="390" alt="Floriva ana sayfası ve kapalı gezinme menüsünün mobil görünümü">
</p>

## Temel Teknolojiler

| Teknoloji | Projedeki görevi |
| --- | --- |
| React ve React Router | Arayüz bileşenleri, sayfa gezinmesi ve yönetim rotalarının korunması |
| Redux | Katalog, içerik, sepet ve demo oturum durumunun yönetimi |
| Bootstrap ve Material UI | Ekrana uyumlu düzen ve arayüz bileşenleri |
| Chart.js | Stok ve sipariş verilerinin görselleştirilmesi |
| LocalStorage, IndexedDB ve SessionStorage | Tarayıcıda ticaret verileri, içerik ve demo oturumu için depolama |

<a name="sistem-mimarisi"></a>

## Sistem Mimarisi ve İş Akışı

### Sistem mimarisi

```mermaid
flowchart TD
    Arayuz["React · ziyaretçi ve yönetim ekranları"] <--> Durum["Redux"]
    Durum <--> Ticaret["LocalStorage · katalog, sepet, sipariş"]
    Durum <--> Icerik["IndexedDB · duyurular ve kurumsal içerik"]
    Durum <--> Oturum["SessionStorage · demo oturumu"]

    classDef default fill:#eaf3ec,stroke:#528663,color:#223b2e
    classDef vurgu fill:#3e6553,stroke:#3e6553,color:#ffffff
    class Durum vurgu
```

### Kullanıcı ve yönetici iş akışı

```mermaid
flowchart TD
    Katalog["Katalog ve ürün detayı"] --> Sepet["Sepet"]
    Sepet -->|Demo müşteri oturumuyla| Onay["Sipariş onayı"]
    Onay -->|Stok yeterliyse| Kayit["Sipariş kaydı ve stok güncelleme"]
    Giris["Demo yönetici girişi"] -->|Yönetici rolüyle| Panel["Yönetim paneli"]
    Panel --> Islem["Bölüm seç ve işlemi yap"]

    classDef default fill:#eaf3ec,stroke:#528663,color:#223b2e
    classDef vurgu fill:#3e6553,stroke:#3e6553,color:#ffffff
    class Kayit,Panel vurgu
```

## Kurulum ve Çalıştırma

Depoyu indirin, bağımlılıkları yükleyin ve uygulamayı başlatın.

```bash
git clone https://github.com/ferideguner89-hash/floriva.git
cd floriva
npm install
npm start
```

Testleri çalıştırın.

```bash
npm test -- --watchAll=false
```

Üretim derlemesini oluşturun.

```bash
npm run build
```

### GitHub Pages

Beklenen yayın adresi: https://ferideguner89-hash.github.io/floriva/ (GitHub Pages ayarı ve dağıtımı doğrulandıktan sonra etkinleşir). Uygulama `package.json` içindeki `homepage` ayarıyla `/floriva/` alt yoluna göre derlenir. `HashRouter`, ziyaretçi ve yönetim rotalarının GitHub Pages üzerinde doğrudan açılmasını sağlar. `main` dalına gönderilen commitler `.github/workflows/pages.yml` üzerinden derlenir ve `build/` klasörü yayımlanır. GitHub deposunda **Settings → Pages → Build and deployment → Source → GitHub Actions** seçili olmalıdır.

<a name="kaynak-sablon"></a>

## Kaynak Şablon ve Kullanım İzinleri

Floriva’nın başlangıcında Gardenium kaynak uygulamasının tamamı, Git geçmişiyle birlikte içe aktarıldı. Başlangıç sürümü `769f6ab` idi. Görsel tasarım, Bedimcode’un Responsive Plants Website şablonuyla ortak bileşenler içerir.

### Güncel arayüz

Floriva’nın yeşil renk paleti ve bitki mağazası kimliği korunuyor. Ana stil dosyası, gezinme, alt bilgi, ana sayfa, ürün kartları ve yönetim panelleri için özgün yerleşimler geliştirildi. Açık lisanslı hazır arayüz yapı taşları olarak Bootstrap 5.3.2 ve Material UI bileşenleri kullanılıyor.

[Lisans envanteri ve kaynaklar](./docs/UCUNCU-TARAF-LISANSLARI.md) · [Floriva için MIT lisans taslağı](./docs/MIT-LISANS-TASLAGI.md)

### Floriva’da geliştirilen işlevler

- Yerel ürün kataloğu, filtreleme, sıralama ve otomatik ürün vitrini.
- Demo oturumu ve rol kontrolü, sepet, sipariş, stok güncelleme ve yönetim grafikleri.
- Duyuru ve dosya yönetimi, kurumsal içerik düzenleme, bakım rehberleri ve destek önizlemesi.

Eski ürün adresleri Floriva sayfalarına yönlendirilir. Önceki tema tercihi okunur ve eski oturum anahtarı temizlenir.

- [Gardenium — Ankit Kumar](https://github.com/ankitsimari/Gardenium)
- [Gardenium kaynak geçmişi ve katkıda bulunanlar](https://github.com/ankitsimari/Gardenium/commits/master/)
- [Responsive Plants Website — Bedimcode](https://github.com/bedimcode/responsive-plants-website)

Gardenium ve Bedimcode kaynak depolarında incelenen README ve dosya listelerinde şablonun yeniden dağıtım iznini doğrulayan bir lisans kaydı bulunamadı. Atıflar tarihsel kaynağı gösterir. Eski commit’lerin izin durumu aynıdır.

### Bitki görsellerinin kaynakları

Ana sayfa, tanıtım, vitrin, buket ve saksı bitkisi görselleri için 18 Pexels fotoğrafı kullanıldı. Her kaynak sayfasındaki ücretsiz kullanım ibaresi 28 Kasım 2026 tarihinde kontrol edildi. Pexels Lisansı web sitelerinde kullanıma ve düzenlemeye izin verir, atıf zorunlu değildir. Pexels, fotoğrafların tek başına dağıtımını veya satışını yasaklar. Floriva bunları uygulama arayüzünün parçası olarak kullanır. [Pexels Lisansı](https://www.pexels.com/license/) · [Kullanım koşulları](https://www.pexels.com/terms-of-service/)

Fotoğraflar mevcut kare ve portre oranlarına göre kırpılıp WebP olarak yerel dosyalara kaydedildi. Tablodaki dosyalar `src/components/Floriva/img/` altında yer alır. Duyuru ve bakım sayfaları katalogla aynı ilgili dosyaları kullanır. Ana sayfa ve tanıtım için orijinal Pexels dosyaları korunarak yalnızca arka planları şeffaflaştırılmış WebP türevleri hazırlandı.

| Dosya | Kullanım | Fotoğrafçı ve kaynak | Lisans |
| --- | --- | --- | --- |
| `home.webp`, `home-cutout.webp` | Ana sayfa · saksıda Monstera | [Danna Putra · Pexels 32293880](https://www.pexels.com/photo/monstera-deliciosa-plant-in-white-pot-32293880/) | [Pexels Lisansı](https://www.pexels.com/license/) |
| `about.webp`, `about-cutout.webp` | Tanıtım · üç saksıda kaktüs | [Scott Webb · Pexels 1903965](https://www.pexels.com/photo/three-potted-cactus-plants-1903965/) | [Pexels Lisansı](https://www.pexels.com/license/) |
| `product1.webp` | Kaktüs | [Rafa De · Pexels 97260](https://www.pexels.com/photo/green-cactus-potted-plant-on-white-ceramic-pot-97260/) | [Pexels Lisansı](https://www.pexels.com/license/) |
| `product2.webp` | Saksı Kaktüsü | [EL The Explorer · Pexels 12243539](https://www.pexels.com/photo/a-cactus-in-a-pot-12243539/) | [Pexels Lisansı](https://www.pexels.com/license/) |
| `product3.webp` | Aloe Vera | [Tara Winstead · Pexels 7663180](https://www.pexels.com/photo/an-aloe-vera-plant-in-a-small-white-pot-7663180/) | [Pexels Lisansı](https://www.pexels.com/license/) |
| `product4.webp` | Sukulent · Echeveria | [Atul Mohan · Pexels 33322495](https://www.pexels.com/photo/echeveria-succulent-in-terracotta-pot-33322495/) | [Pexels Lisansı](https://www.pexels.com/license/) |
| `product5.webp` | Saksı Sukulenti · yeşim bitkisi | [Amelia Cui · Pexels 8507297](https://www.pexels.com/photo/a-close-up-shot-of-a-succulent-in-a-pot-8507297/) | [Pexels Lisansı](https://www.pexels.com/license/) |
| `product6.webp` | Yeşil Bitki · salon sarmaşığı | [Aleksander Dumała · Pexels 20075996](https://www.pexels.com/photo/close-up-of-a-pothos-plant-in-a-white-pot-20075996/) | [Pexels Lisansı](https://www.pexels.com/license/) |
| `cicekbuketleri/gul.webp` | Aşkın Ateşi · kırmızı gül buketi | [Edanur Sonkaya · Pexels 17352948](https://www.pexels.com/photo/red-roses-in-bouquet-17352948/) | [Pexels Lisansı](https://www.pexels.com/license/) |
| `cicekbuketleri/papatya.webp` | Bahar Esintisi · papatya buketi | [DUET. PHOTO · Pexels 29448336](https://www.pexels.com/photo/beautiful-bouquet-of-daisies-wrapped-in-paper-29448336/) | [Pexels Lisansı](https://www.pexels.com/license/) |
| `cicekbuketleri/lale.webp` | Pembe Düşler · pembe lale buketi | [umut izgi · Pexels 24738255](https://www.pexels.com/photo/pink-tulips-bouquet-24738255/) | [Pexels Lisansı](https://www.pexels.com/license/) |
| `cicekbuketleri/lilyum.webp` | Lilyum Zarafeti · beyaz lilyumlar | [Rafael Albaladejo · Pexels 15436097](https://www.pexels.com/photo/casa-blanca-oriental-lilies-on-white-base-15436097/) | [Pexels Lisansı](https://www.pexels.com/license/) |
| `saksibitkileri/beyaz-orkide.webp` | Beyaz Orkide | [Jan Kopřiva · Pexels 11577347](https://www.pexels.com/photo/a-close-up-shot-of-potted-white-orchids-11577347/) | [Pexels Lisansı](https://www.pexels.com/license/) |
| `saksibitkileri/monstera.webp` | Monstera | [Rejoice Denhere · Pexels 27022471](https://www.pexels.com/photo/a-monstera-plant-in-a-white-pot-27022471/) | [Pexels Lisansı](https://www.pexels.com/license/) |
| `saksibitkileri/baris-cicegi.webp` | Barış Çiçeği | [Manish Walter · Pexels 21656889](https://www.pexels.com/photo/peace-lily-flower-in-a-white-pot-against-black-background-21656889/) | [Pexels Lisansı](https://www.pexels.com/license/) |
| `saksibitkileri/pasa-kilici.webp` | Paşa Kılıcı | [Damian Apanasowicz · Pexels 4185555](https://www.pexels.com/photo/snake-plant-on-a-white-pot-4185555/) | [Pexels Lisansı](https://www.pexels.com/license/) |
| `saksibitkileri/kaucuk-bitkisi.webp` | Kauçuk Bitkisi | [Alex Staudinger · Pexels 4596578](https://www.pexels.com/photo/a-plant-with-white-background-4596578/) | [Pexels Lisansı](https://www.pexels.com/license/) |
| `saksibitkileri/sukulent-aranzmani.webp` | Sukulent Aranjmanı | [Natalia Sevruk · Pexels 36620944](https://www.pexels.com/photo/close-up-of-various-succulents-in-decorative-pot-36620944/) | [Pexels Lisansı](https://www.pexels.com/license/) |

Önceki `home.png`, `about.png` ve `product1.png`–`product6.png` dosyaları Gardenium’un `769f6ab` kaynak ağacına kadar izlenebiliyor. Eski buket ve saksı bitkisi PNG’leri Floriva’nın Git geçmişinde yer alıyor. Güncel uygulama yukarıda kaynakları belirtilen 18 Pexels fotoğrafını ve ana sayfa ile tanıtım için bunlardan türetilen şeffaf WebP görsellerini kullanır. Gardenium ve Bedimcode atıfları projenin gerçek geliştirme geçmişini belgelemeye devam eder.

## Tasarım ve Geliştirme

**Feride Güner**

Kocaeli Üniversitesi · Bilişim Sistemleri Mühendisliği · TBL303 Web Tasarımı
