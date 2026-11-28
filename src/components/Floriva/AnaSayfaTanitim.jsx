import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { kurumsalSayfa } from "../../Redux/kurumsalIcerik";
import { useDosyaUrl } from "./Duyurular/duyuruDosyalari";

export default function AnaSayfaTanitim() {
  const { baslik, aciklama, maddeler, gorsel, yuklenenGorsel } = useSelector(kurumsalSayfa("tanitim"));
  const kaynak = useDosyaUrl(yuklenenGorsel?.blob, gorsel) ?? gorsel;
  return (
    <section className="section container" id="about">
      <div className="story-panel">
        <img src={kaynak} alt={yuklenenGorsel?.alt ?? ""} />
        <div>
          <h2 className="section__title" style={{ whiteSpace: "pre-line" }}>{baslik}</h2>
          <p>{aciklama}</p>
          <ul>
            {maddeler.map((metin, index) => (
              <li key={index}>{metin}</li>
            ))}
          </ul>
          <Link to="/products" className="button--link button--flex">
            Ürünleri İncele
          </Link>
        </div>
      </div>
    </section>
  );
}
