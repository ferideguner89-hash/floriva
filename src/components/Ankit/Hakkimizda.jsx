import React from "react";
import FlorivaSayfa, { BilgiKartlari } from "./FlorivaSayfa";
import bitkiler from "./img/about.png";

const kartlar = [
  { baslik: "Floriva’nın hikâyesi", ikon: "ri-book-open-line", metin: "Floriva, çiçek seçerken başlayan merakı bitki bakımıyla buluşturur. Buketleri ve saksı bitkilerini tanıtırken evde bakımı kolaylaştıracak bilgiler sunuyoruz." },
  { baslik: "Doğaya ve bitkilere yaklaşımımız", ikon: "ri-leaf-line", metin: "Bitki seçiminde ışığa, yaşam alanının koşullarına ve ayırabileceğiniz bakım zamanına bakmanızı öneriyoruz." },
  { baslik: "Neler sunuyoruz?", ikon: "ri-plant-line", metin: "Çiçek buketleri, saksı bitkileri, sukulent ve kaktüsler ile sulama, ışık ve mevsimsel bakım rehberleri." },
  { baslik: "Kalite ve müşteri memnuniyeti", ikon: "ri-heart-line", metin: "Ürün bilgilerini açıkça sunmayı ve bitki seçimiyle ilgili sorulara anlaşılır yanıtlar vermeyi amaçlıyoruz." },
  { baslik: "Sürdürülebilirlik anlayışımız", ikon: "ri-recycle-line", metin: "Saksıları yeniden değerlendirmek, gereksiz ambalajı azaltmak ve suyu bitkinin ihtiyacına göre kullanmak yaklaşımımızın temelini oluşturuyor." },
];

export default function AboutSection() {
  return (
    <FlorivaSayfa baslik="Hakkımızda" aciklama="Çiçek ve bitki seçimini kolaylaştıran, bakımı anlaşılır kılan bir rehber." gorsel={bitkiler} alt="Floriva’nın bitki koleksiyonundan bir saksı bitkisi">
      <BilgiKartlari kartlar={kartlar} />
    </FlorivaSayfa>
  );
}
