<h1 align="center">Floriva</h1>

<p align="center"><a href="https://ferideguner89-hash.github.io/floriva/">Canlı siteyi ziyaret et</a></p>

<p align="center">Çiçek ve bitki kataloğu, bakım rehberleri ve demo yönetim paneli.</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-3E6553?style=flat-square" alt="React">
  <img src="https://img.shields.io/badge/Redux-3E6553?style=flat-square" alt="Redux">
  <img src="https://img.shields.io/badge/Bootstrap-3E6553?style=flat-square" alt="Bootstrap">
  <img src="https://img.shields.io/badge/Chart.js-3E6553?style=flat-square" alt="Chart.js">
</p>

## Proje hakkında

Floriva, Kocaeli Üniversitesi Bilişim Sistemleri Mühendisliği Bölümünde TBL303 Web Tasarımı dersi için geliştirilen duyarlı bir web uygulamasıdır. Ziyaretçiler çiçek ve bitkileri inceleyebilir, bakım bilgilerine ulaşabilir ve demo sipariş oluşturabilir. Yönetim paneli ürün, stok ve içerik yönetimi sunar.

Uygulama eğitim ve tanıtım amaçlıdır; gerçek ödeme veya bağış işlemi yapılmaz.

## Demo giriş bilgileri

| Rol | E-posta | Şifre |
| --- | --- | --- |
| Yönetici | `yonetici@floriva.example` | `FlorivaAdmin2026!` |
| Ziyaretçi | `ziyaretci@floriva.example` | `FlorivaKullanici2026!` |

Bunlar herkese açık örnek hesaplardır. Oturum ve uygulama verileri tarayıcıda tutulur; farklı cihazlara aktarılmaz. Tarayıcı verisi temizlendiğinde demo kayıtları silinebilir.

## Ziyaretçi özellikleri

- Filtrelenebilir ürün kataloğu, ürün detayları ve otomatik ürün vitrini
- Demo müşteri hesabı, sepet, sipariş onayı ve sipariş geçmişi
- Hakkımızda, misyon ve vizyon, birimler, duyurular ve iletişim formu
- Sulama, ışık ve mevsimsel bakım rehberleri
- Bağış ağacı ve destek önizlemesi

## Yönetim paneli

| Bölüm | İşlev |
| --- | --- |
| Genel Bakış | Stok ve sipariş özetlerini kart ve grafiklerle gösterir. |
| Ürün Yönetimi | Ürünleri ekler, düzenler, listeler ve stok bilgilerini günceller. |
| Duyuru Yönetimi | Duyuru ekleme, düzenleme, silme ve dosya ekleme işlemlerini sağlar. |
| İçerik Yönetimi | Kurumsal sayfaların metin ve görsellerini düzenler. |
| Sipariş Yönetimi | Demo siparişleri listeler ve durumlarını günceller. |

## Ekran görüntüleri

| Ana sayfa | Ürün kataloğu |
| --- | --- |
| ![Floriva ana sayfası](./docs/screenshots/ana-sayfa.jpg) | ![Ürün kataloğu](./docs/screenshots/urun-katalogu.jpg) |

| Ürün detayı | Yönetim paneli |
| --- | --- |
| ![Ürün detay sayfası](./docs/screenshots/urun-detayi.jpg) | ![Yönetim paneli genel bakışı](./docs/screenshots/yonetim-paneli.jpg) |

### Mobil görünüm

![Floriva mobil ana sayfası](./docs/screenshots/mobil-ana-sayfa.jpg)

Diğer proje ekran görüntüleri [ekran görüntüleri klasöründe](./docs/screenshots/) bulunur.

## Teknolojiler

| Teknoloji | Kullanım |
| --- | --- |
| React ve React Router | Arayüz bileşenleri, gezinme ve yönetim rotaları |
| Redux | Katalog, içerik, sepet ve demo oturum durumu |
| Bootstrap ve Material UI | Duyarlı düzen ve arayüz bileşenleri |
| Chart.js | Stok ve sipariş grafiklerini oluşturma |
| LocalStorage, IndexedDB ve SessionStorage | Tarayıcıda uygulama verilerini ve demo oturumunu saklama |

## Sistem mimarisi ve iş akışı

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

## Kurulum ve çalıştırma

```bash
git clone https://github.com/ferideguner89-hash/floriva.git
cd floriva
npm install
npm start
```

Üretim derlemesi için `npm run build` komutunu kullanın. Testleri `npm test -- --watchAll=false` ile çalıştırabilirsiniz.

## GitHub Pages

Uygulama [GitHub Pages üzerinde yayımlanır](https://ferideguner89-hash.github.io/floriva/). `main` dalına gönderilen değişiklikler GitHub Actions workflow'u ile derlenir ve dağıtılır. Son yayın başarılıdır.

## Kaynaklar ve kullanım izinleri

Floriva'nın başlangıcında Ankit Kumar'ın [Gardenium](https://github.com/ankitsimari/Gardenium) kaynak uygulaması ve Git geçmişi projeye aktarıldı; başlangıçtaki kaynak sürüm `769f6ab` idi. [Gardenium commit geçmişi](https://github.com/ankitsimari/Gardenium/commits/master/) bu aktarımı ve katkıda bulunanları gösterir. Arayüzde ayrıca [Bedimcode Responsive Plants Website](https://github.com/bedimcode/responsive-plants-website) kaynak atfı korunur.

Kaynak depolarında incelenen README ve dosya listelerinde Gardenium veya Bedimcode şablonunun yeniden dağıtımına izin veren bir lisans kaydı doğrulanamadı. Bu atıflar gerçek geliştirme geçmişini belirtir; eski kaynak ve commit'lerin izin durumu değişmez. Güncel Floriva sayfa tasarımları proje için geliştirildi. [Üçüncü taraf kaynakları ve lisanslar](./docs/UCUNCU-TARAF-LISANSLARI.md) ve [MIT lisans taslağı](./docs/MIT-LISANS-TASLAGI.md) hakkında daha fazla bilgi içerir.

18 Pexels fotoğrafının kaynak ve lisans ayrıntıları [görsel kaynakları belgesindedir](./docs/GORSEL-KAYNAKLARI.md).

## Tasarım ve geliştirme

**Feride Güner** · Kocaeli Üniversitesi · Bilişim Sistemleri Mühendisliği · TBL303 Web Tasarımı
