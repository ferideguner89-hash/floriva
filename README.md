<h1 align="center">Floriva</h1>

<p align="center"><a href="https://ferideguner89-hash.github.io/floriva/">Canlı siteyi ziyaret et</a></p>

<p align="center">Çiçek ve bitki kataloğu, bakım rehberleri ve içerik yönetim platformu.</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-3E6553?style=flat-square" alt="React">
  <img src="https://img.shields.io/badge/Redux-3E6553?style=flat-square" alt="Redux">
  <img src="https://img.shields.io/badge/Bootstrap-3E6553?style=flat-square" alt="Bootstrap">
  <img src="https://img.shields.io/badge/Chart.js-3E6553?style=flat-square" alt="Chart.js">
</p>

## Proje hakkında

Floriva; ziyaretçilerin çiçek ve bitki kataloğunu keşfedebildiği, ürün ve bakım bilgilerine ulaşabildiği, sepet ve örnek sipariş akışını deneyimleyebildiği bir web uygulamasıdır. Yönetim paneli ürün, stok, sipariş, duyuru ve kurumsal içerik yönetimi sağlar. Uygulamada otomatik ürün slider’ı, duyuru modalı, PDF ve Word ekleri, Google Haritalar konum görünümü ile açık ve koyu tema bulunur.

## Sayılarla Floriva

- 51 otomatik test başarılı — son doğrulama
- 5 ekran görüntüsü
- 18 Pexels fotoğrafı

## Test Hesapları

| Rol | E-posta | Şifre |
| --- | --- | --- |
| Yönetici | `yonetici@floriva.example` | `FlorivaAdmin2026!` |
| Ziyaretçi | `ziyaretci@floriva.example` | `FlorivaKullanici2026!` |

Bu herkese açık örnek hesaplar uygulamayı denemek içindir.

## Teknik sınırlamalar

Gerçek ödeme veya bağış işlemi yapılmaz. Sunucu tarafı kimlik doğrulaması yoktur; hesaplar örnektir. Oturum ve uygulama verileri tarayıcıda (LocalStorage, IndexedDB ve SessionStorage) saklanır ve cihazlar arasında eşitlenmez. Tarayıcı verileri temizlenirse kayıtlar silinebilir.

## Uygulama özellikleri

- Filtrelenebilir ürün kataloğu, ürün detayları, otomatik ürün vitrini ve bakım rehberleri
- Sepet, sipariş onayı ve sipariş geçmişi
- Hakkımızda, misyon ve vizyon, birimler, duyurular ve iletişim sayfaları
- Yönetim panelinde genel bakış, ürün ve stok, duyuru, içerik ve sipariş yönetimi

## Ekran görüntüleri

| Ana sayfa | Ürün kataloğu |
| --- | --- |
| ![Floriva ana sayfası](./docs/screenshots/ana-sayfa.jpg) | ![Ürün kataloğu](./docs/screenshots/urun-katalogu.jpg) |

| Ürün detayı | Yönetim paneli |
| --- | --- |
| ![Ürün detay sayfası](./docs/screenshots/urun-detayi.jpg) | ![Yönetim paneli genel bakışı](./docs/screenshots/yonetim-paneli.jpg) |

### Mobil görünüm

![Floriva mobil ana sayfası](./docs/screenshots/mobil-ana-sayfa.jpg)

## Teknolojiler

| Teknoloji | Kullanım |
| --- | --- |
| React ve React Router | Arayüz bileşenleri ve gezinme |
| Redux | Katalog, içerik, sepet ve oturum durumu |
| Bootstrap ve Material UI | Duyarlı düzen ve arayüz bileşenleri |
| Chart.js | Stok ve sipariş grafikleri |
| LocalStorage, IndexedDB ve SessionStorage | Tarayıcıda uygulama verileri ve oturum |

## Sistem mimarisi ve iş akışı

### Sistem mimarisi

```mermaid
flowchart TD
    Arayuz["React · ziyaretçi ve yönetim ekranları"] <--> Durum["Redux"]
    Durum <--> Ticaret["LocalStorage · katalog, sepet, sipariş"]
    Durum <--> Icerik["IndexedDB · duyurular ve kurumsal içerik"]
    Durum <--> Oturum["SessionStorage · örnek oturum"]

    classDef default fill:#eaf3ec,stroke:#528663,color:#223b2e
    classDef vurgu fill:#3e6553,stroke:#3e6553,color:#ffffff
    class Durum vurgu
```

### Kullanıcı ve yönetici iş akışı

```mermaid
flowchart TD
    Katalog["Katalog ve ürün detayı"] --> Sepet["Sepet"]
    Sepet -->|Örnek müşteri oturumuyla| Onay["Sipariş onayı"]
    Onay -->|Stok yeterliyse| Kayit["Sipariş kaydı ve stok güncelleme"]
    Giris["Örnek yönetici girişi"] -->|Yönetici rolüyle| Panel["Yönetim paneli"]
    Panel --> Islem["Bölüm seç ve işlemi yap"]

    classDef default fill:#eaf3ec,stroke:#528663,color:#223b2e
    classDef vurgu fill:#3e6553,stroke:#3e6553,color:#ffffff
    class Kayit,Panel vurgu
```

## Kurulum ve çalıştırma

```bash
git clone https://github.com/ferideguner89-hash/floriva.git
cd floriva
npm install
npm start
```

Üretim derlemesi için `npm run build`, testler için `npm test -- --watchAll=false` komutunu kullanın.

## Yayın

Uygulama [GitHub Pages üzerinde yayındadır](https://ferideguner89-hash.github.io/floriva/). `main` dalına gönderilen değişiklikler GitHub Actions workflow'u ile derlenip dağıtılır.

## Şablon ve Kaynaklar

Floriva projesi için Gardenium responsive tasarımı başlangıç şablonu olarak seçilmiştir. Arayüz, kurumsal kimlik, sayfa içerikleri, ürün yönetimi, duyuru sistemi ve yönetim paneli proje gereksinimlerine göre yeniden geliştirilmiştir.

- **Seçilen şablon:** [Gardenium](https://github.com/ankitsimari/Gardenium)
- **Bitki fotoğrafları:** [Pexels](https://www.pexels.com/)

Başlangıçtaki kaynak uygulama aktarımı, ilişkili Bedimcode tasarım atfı ve doğrulanamayan yeniden dağıtım izinleri kaynak dokümantasyonunda açıklanmıştır.

[Kaynaklar ve lisanslar](./docs/UCUNCU-TARAF-LISANSLARI.md) · [Görsel kaynakları](./docs/GORSEL-KAYNAKLARI.md)
## Tasarım ve geliştirme

**Feride Güner** · Kocaeli Üniversitesi · Bilişim Sistemleri Mühendisliği · TBL303 Web Tasarımı
