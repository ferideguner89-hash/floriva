import React from "react";
import { useSelector } from "react-redux";
import { kurumsalSayfa } from "../../Redux/kurumsalIcerik";
import FlorivaSayfa, { BilgiKartlari } from "./FlorivaSayfa";
import { useDosyaUrl } from "./Duyurular/duyuruDosyalari";

export default function AboutSection() {
  const { baslik, aciklama, kartlar, gorsel, yuklenenGorsel } = useSelector(kurumsalSayfa("hakkimizda"));
  const kaynak = useDosyaUrl(yuklenenGorsel?.blob, gorsel) ?? gorsel;
  return (
    <FlorivaSayfa baslik={baslik} aciklama={aciklama} gorsel={kaynak} alt={yuklenenGorsel?.alt ?? "Floriva?n?n bitki koleksiyonundan bir saks? bitkisi"}>
      <BilgiKartlari kartlar={kartlar} />
    </FlorivaSayfa>
  );
}
