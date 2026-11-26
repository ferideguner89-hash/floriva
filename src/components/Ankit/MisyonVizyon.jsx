import React from "react";
import { useSelector } from "react-redux";
import { kurumsalSayfa } from "../../Redux/kurumsalIcerik";
import FlorivaSayfa, { BilgiKartlari } from "./FlorivaSayfa";

export default function MisyonVizyon() {
  const { baslik, aciklama, amaclar, degerBasligi, degerler } = useSelector(kurumsalSayfa("misyon"));
  return (
    <FlorivaSayfa baslik={baslik} aciklama={aciklama}>
      <BilgiKartlari kartlar={amaclar} />
      <section className="mt-4">
        <h2 className="h4 mb-3">{degerBasligi}</h2>
        <BilgiKartlari kartlar={degerler} />
      </section>
    </FlorivaSayfa>
  );
}
