import bitkiler from "./img/about-cutout.webp";
import sulamaGorsel from "./img/saksibitkileri/beyaz-orkide.webp";
import isikGorsel from "./img/saksibitkileri/monstera.webp";
import mevsimGorsel from "./img/saksibitkileri/sukulent-aranzmani.webp";
import { florivaIletisim } from "./florivaIletisim";

export const kurumsalVarsayilanlar = {
  tanitim: {
    baslik: "Biz kimiz,\nneden Floriva?",
    aciklama: "Floriva, çiçek ve bitki alışverişini anlaşılır bakım bilgileriyle bir araya getirir.",
    gorsel: bitkiler,
    maddeler: [
      "Teslimat sürecini özenle planlıyoruz.",
      "Bitkileriniz için bakım rehberleri sunuyoruz.",
      "Satış sonrasında da bakım konusunda destek sunuyoruz.",
      "İade koşulları hakkında bilgi veriyoruz.",
    ],
  },
  hakkimizda: {
    baslik: "Hakkımızda",
    aciklama: "Çiçek ve bitki seçimini kolaylaştıran, bakımı anlaşılır kılan bir rehber.",
    gorsel: bitkiler,
    kartlar: [
      { baslik: "Floriva’nın hikâyesi", ikon: "ri-book-open-line", metin: "Floriva, çiçek seçerken başlayan merakı bitki bakımıyla buluşturur. Buketleri ve saksı bitkilerini tanıtırken evde bakımı kolaylaştıracak bilgiler sunuyoruz." },
      { baslik: "Doğaya ve bitkilere yaklaşımımız", ikon: "ri-leaf-line", metin: "Bitki seçiminde ışığa, yaşam alanının koşullarına ve ayırabileceğiniz bakım zamanına bakmanızı öneriyoruz." },
      { baslik: "Neler sunuyoruz?", ikon: "ri-plant-line", metin: "Çiçek buketleri, saksı bitkileri, sukulent ve kaktüsler ile sulama, ışık ve mevsimsel bakım rehberleri." },
      { baslik: "Kalite ve müşteri memnuniyeti", ikon: "ri-heart-line", metin: "Ürün bilgilerini açıkça sunmayı ve bitki seçimiyle ilgili sorulara anlaşılır yanıtlar vermeyi amaçlıyoruz." },
      { baslik: "Sürdürülebilirlik anlayışımız", ikon: "ri-recycle-line", metin: "Saksıları yeniden değerlendirmek, gereksiz ambalajı azaltmak ve suyu bitkinin ihtiyacına göre kullanmak yaklaşımımızın temelini oluşturuyor." },
    ],
  },
  misyon: {
    baslik: "Misyon & Vizyon",
    aciklama: "Bitkilerle yaşamanın bilgi, özen ve doğru seçimle başladığına inanıyoruz.",
    amaclar: [
      { baslik: "Misyonumuz", ikon: "ri-flag-line", metin: "Kaliteli çiçek ve bitki seçeneklerini tanıtırken doğru bakım bilgileriyle kullanıcıların bitkilerini sağlıklı yetiştirmelerine yardımcı olmak." },
      { baslik: "Vizyonumuz", ikon: "ri-eye-line", metin: "Doğayı yaşam alanlarına taşımak isteyenlerin güvenilir ürün bilgisi ve anlaşılır bakım önerileri için başvurabileceği bir platform olmak." },
    ],
    degerBasligi: "Temel değerlerimiz",
    degerler: [
      { baslik: "Doğaya saygı", ikon: "ri-leaf-line", metin: "Her bitkinin yetişme koşullarını ve çevresindeki canlılarla ilişkisini gözetiriz." },
      { baslik: "Sürdürülebilirlik", ikon: "ri-recycle-line", metin: "Yeniden kullanımı ve suyun ihtiyaca göre tüketilmesini teşvik ederiz." },
      { baslik: "Müşteri memnuniyeti", ikon: "ri-heart-line", metin: "Ürün ve bakım hakkında net bilgi verir, soru ve önerilere açık oluruz." },
      { baslik: "Bilgi paylaşımı", ikon: "ri-book-open-line", metin: "Bitki bakımını günlük hayatta uygulanabilecek adımlarla anlatırız." },
    ],
  },
  birimler: {
    baslik: "Birimlerimiz",
    aciklama: "Floriva’da çiçek tasarımı, bitki bakımı ve müşteri iletişimi üç çalışma alanında ele alınır.",
    kartlar: [
      { id: "cicek-tasarim", baslik: "Çiçek Tasarım ve Aranjman", ikon: "ri-flower-line", metin: "Özel günün türüne, renk tercihine ve mevsime göre buket seçenekleri geliştirir. Aranjman seçiminde çiçek türü ve bakım süresi hakkında bilgi sunar." },
      { id: "bitki-danismanlik", baslik: "Bitki Bakım ve Danışmanlık", ikon: "ri-plant-line", metin: "Işık ve sulama koşullarına göre bitki seçimini kolaylaştırır. Mevsimsel bakım, toprak nemi ve yerleşim konusunda rehberler hazırlar." },
      { id: "musteri-iliskileri", baslik: "Müşteri İlişkileri", ikon: "ri-chat-3-line", metin: "Ürün bilgileri ve bakım rehberleriyle ilgili soru, şikâyet ve öneriler için ayrılan iletişim alanıdır." },
    ],
  },
  bakimSulama: {
    baslik: "Sulama Rehberi",
    aciklama: "Bitkilerin sağlıklı gelişebilmesi için doğru sulama sıklığı ve yöntemleri önemlidir.",
    metin: "Farklı bitki türleri için temel sulama önerileri. Sulama sıklığı mevsime, toprak nemine, ışığa, sıcaklığa ve saksının yapısına bağlıdır. Sabit bir takvim yerine toprağın ve bitkinin durumunu izleyin.",
    gorsel: sulamaGorsel,
  },
  bakimIsik: {
    baslik: "Işık İhtiyacı",
    aciklama: "Her bitkinin ihtiyaç duyduğu ışık miktarı farklıdır. Doğru ışık koşulları sağlıklı gelişimi destekler.",
    metin: "Doğrudan güneş ışığı, dolaylı ışık ve düşük ışık koşullarına uygun bitkiler hakkında bilgiler. Konumu değerlendirirken ışığın gücüne ve gün boyunca ne kadar sürdüğüne bakın.",
    gorsel: isikGorsel,
  },
  bakimMevsim: {
    baslik: "Mevsimsel Bakım",
    aciklama: "Bitkilerin bakım ihtiyaçları mevsimlere göre değişebilir. Sulama, ışık ve gübreleme düzenini mevsime göre ayarlayın.",
    metin: "İlkbahar, yaz, sonbahar ve kış dönemlerinde bitkilerinize nasıl bakım yapabileceğinize dair temel bilgiler.",
    gorsel: mevsimGorsel,
  },
  iletisim: {
    baslik: "İletişim",
    aciklama: "Floriva ile ilgili soru, şikâyet ve önerilerinizi bir e-posta taslağında hazırlayın.",
  },
};

export function kurumsalFirma(iletisim) {
  return { ...florivaIletisim, ...iletisim.firma };
}
