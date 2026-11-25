import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import FlorivaSayfa, { BilgiKartlari } from "./FlorivaSayfa";

const birimler = [
  { id: "cicek-tasarim", baslik: "Çiçek Tasarım ve Aranjman", ikon: "ri-flower-line", metin: "Özel günün türüne, renk tercihine ve mevsime göre buket seçenekleri geliştirir. Aranjman seçiminde çiçek türü ve bakım süresi hakkında bilgi sunar." },
  { id: "bitki-danismanlik", baslik: "Bitki Bakım ve Danışmanlık", ikon: "ri-plant-line", metin: "Işık ve sulama koşullarına göre bitki seçimini kolaylaştırır. Mevsimsel bakım, toprak nemi ve yerleşim konusunda rehberler hazırlar." },
  { id: "musteri-iliskileri", baslik: "Müşteri İlişkileri", ikon: "ri-chat-3-line", metin: "Ürün bilgileri ve bakım rehberleriyle ilgili soru, şikâyet ve öneriler için ayrılan iletişim alanıdır." },
];

export default function Birimlerimiz() {
  const { hash } = useLocation();

  useEffect(() => {
    const hedef = document.getElementById(hash.slice(1));
    if (hedef) hedef.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [hash]);

  return (
    <FlorivaSayfa baslik="Birimlerimiz" aciklama="Floriva’da çiçek tasarımı, bitki bakımı ve müşteri iletişimi üç çalışma alanında ele alınır.">
      <BilgiKartlari kartlar={birimler} />
    </FlorivaSayfa>
  );
}
