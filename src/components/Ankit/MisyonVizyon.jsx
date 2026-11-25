import React from "react";
import FlorivaSayfa, { BilgiKartlari } from "./FlorivaSayfa";

const amaclar = [
  { baslik: "Misyonumuz", ikon: "ri-flag-line", metin: "Kaliteli çiçek ve bitki seçeneklerini tanıtırken doğru bakım bilgileriyle kullanıcıların bitkilerini sağlıklı yetiştirmelerine yardımcı olmak." },
  { baslik: "Vizyonumuz", ikon: "ri-eye-line", metin: "Doğayı yaşam alanlarına taşımak isteyenlerin güvenilir ürün bilgisi ve anlaşılır bakım önerileri için başvurabileceği bir platform olmak." },
];
const degerler = [
  { baslik: "Doğaya saygı", ikon: "ri-leaf-line", metin: "Her bitkinin yetişme koşullarını ve çevresindeki canlılarla ilişkisini gözetiriz." },
  { baslik: "Sürdürülebilirlik", ikon: "ri-recycle-line", metin: "Yeniden kullanımı ve suyun ihtiyaca göre tüketilmesini teşvik ederiz." },
  { baslik: "Müşteri memnuniyeti", ikon: "ri-heart-line", metin: "Ürün ve bakım hakkında net bilgi verir, soru ve önerilere açık oluruz." },
  { baslik: "Bilgi paylaşımı", ikon: "ri-book-open-line", metin: "Bitki bakımını günlük hayatta uygulanabilecek adımlarla anlatırız." },
];

export default function MisyonVizyon() {
  return (
    <FlorivaSayfa baslik="Misyon & Vizyon" aciklama="Bitkilerle yaşamanın bilgi, özen ve doğru seçimle başladığına inanıyoruz.">
      <BilgiKartlari kartlar={amaclar} />
      <section className="mt-4">
        <h2 className="h4 mb-3">Temel değerlerimiz</h2>
        <BilgiKartlari kartlar={degerler} />
      </section>
    </FlorivaSayfa>
  );
}
