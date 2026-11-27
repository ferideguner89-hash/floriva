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

### Ürünler ve Alışveriş

![Ana sayfadaki otomatik ürün sliderı](./docs/screenshots/urun-slideri.jpg)

| Ürün kataloğu | Ürün detayı |
| --- | --- |
| ![Kategori filtreleri ve ürün kartları](./docs/screenshots/urun-katalogu.jpg) | ![Aşkın Ateşi ürününün görseli, fiyatı ve özellikleri](./docs/screenshots/urun-detayi.jpg) |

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
  <img src="./docs/screenshots/mobil-ana-sayfa.jpg" width="360" alt="Floriva ana sayfası ve kapalı gezinme menüsünün mobil görünümü">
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

<a name="kaynak-sablon"></a>

## Kaynak Şablon ve Kullanım İzinleri

Floriva’nın başlangıcında Gardenium kaynak uygulamasının tamamı, Git geçmişiyle birlikte içe aktarıldı. Başlangıç sürümü `769f6ab` idi. Görsel tasarım, Bedimcode’un Responsive Plants Website şablonuyla ortak bileşenler içerir.

### Kullanılan görsel şablon

- `src/App.css` dosyasındaki renk, tipografi, sayfa yerleşimi ve ekran boyutuna uyum kuralları. Üst menü, alt bilgi ve ürün kartlarında bu görsel yapı Floriva’ya uyarlandı.
- `Steps.jsx`, `Capsule.jsx` ve yönetim panelindeki `DashCard.jsx` ile `StockCard.jsx` bileşenlerinde kaynak şablondan uyarlanan kart düzenleri.
- `src/components/Floriva/img/` altında kaynaktan gelen `home.png`, `about.png` ve `product1.png`–`product6.png`.

### Floriva’da geliştirilen işlevler

- Yerel ürün kataloğu, filtreleme, sıralama ve otomatik ürün vitrini.
- Demo oturumu ve rol kontrolü, sepet, sipariş, stok güncelleme ve yönetim grafikleri.
- Duyuru ve dosya yönetimi, kurumsal içerik düzenleme, bakım rehberleri ve destek önizlemesi.

Eski ürün adresleri Floriva sayfalarına yönlendirilir. Önceki tema tercihi okunur ve eski oturum anahtarı temizlenir.

- [Gardenium — Ankit Kumar](https://github.com/ankitsimari/Gardenium)
- [Gardenium kaynak geçmişi ve katkıda bulunanlar](https://github.com/ankitsimari/Gardenium/commits/master/)
- [Responsive Plants Website — Bedimcode](https://github.com/bedimcode/responsive-plants-website)

Kaynak şablonun ve yukarıda listelenen sekiz görselin yeniden dağıtım izinleri henüz doğrulanmamıştır.

## Tasarım ve Geliştirme

**Feride Güner**

Kocaeli Üniversitesi · Bilişim Sistemleri Mühendisliği · TBL303 Web Tasarımı
