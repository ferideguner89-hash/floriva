import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { kurumsalSayfa } from "../../Redux/kurumsalIcerik";
import FlorivaSayfa, { BilgiKartlari } from "./FlorivaSayfa";

export default function Birimlerimiz() {
  const { baslik, aciklama, kartlar } = useSelector(kurumsalSayfa("birimler"));
  const { hash } = useLocation();

  useEffect(() => {
    const hedef = document.getElementById(hash.slice(1));
    if (hedef) hedef.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [hash]);

  return (
    <FlorivaSayfa baslik={baslik} aciklama={aciklama}>
      <BilgiKartlari kartlar={kartlar} />
    </FlorivaSayfa>
  );
}
