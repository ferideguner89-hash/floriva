import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { kurumsalSayfa } from "../../Redux/kurumsalIcerik";
import { useDosyaUrl } from "./Duyurular/duyuruDosyalari";

export default function AnaSayfaTanitim() {
  const { baslik, aciklama, maddeler, gorsel, yuklenenGorsel } = useSelector(kurumsalSayfa("tanitim"));
  const kaynak = useDosyaUrl(yuklenenGorsel?.blob, gorsel) ?? gorsel;
  return (
    <section className="about section container" id="about">
      <div className="about__container grid">
        <img src={kaynak} alt={yuklenenGorsel?.alt ?? ""} className="about__img" />
        <div className="about__data px-3">
          <h2 className="section__title about__title" style={{ whiteSpace: "pre-line" }}>{baslik}</h2>
          <p className="about__description">{aciklama}</p>
          <div className="about__details">
            {maddeler.map((metin, index) => (
              <p className="about__details-description" key={index}>
                <i className="ri-checkbox-fill about__details-icon" aria-hidden="true" />
                {metin}
              </p>
            ))}
          </div>
          <Link to="/products" className="button--link button--flex">
            Ürünleri İncele <i className="ri-arrow-right-down-line button__icon" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
