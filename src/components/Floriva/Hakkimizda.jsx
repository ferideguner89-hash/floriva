import React from "react";
import { useSelector } from "react-redux";
import { kurumsalSayfa } from "../../Redux/kurumsalIcerik";
import FlorivaSayfa, { BilgiKartlari } from "./FlorivaSayfa";
import { useDosyaUrl } from "./Duyurular/duyuruDosyalari";

export default function Hakkimizda() {
  const { baslik, aciklama, kartlar, gorsel, yuklenenGorsel } = useSelector(kurumsalSayfa("hakkimizda"));
  const kaynak = useDosyaUrl(yuklenenGorsel?.blob, gorsel) ?? gorsel;
  return (
    <FlorivaSayfa className="floriva-about" baslik={baslik} aciklama={aciklama} gorsel={kaynak} alt={yuklenenGorsel?.alt ?? "Floriva koleksiyonundan üç saksı kaktüsü"}>
      <BilgiKartlari kartlar={kartlar} />
    </FlorivaSayfa>
  );
}
