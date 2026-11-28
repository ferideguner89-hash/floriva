import React from "react";
import { Link } from "react-router-dom";
import FlorivaSayfa from "./FlorivaSayfa";
import { useSelector } from "react-redux";
import { katalogSonucu, katalogUrunleri } from "./demoKatalog";
import { tlFiyati } from "./urunSunumu";
import aranjman from "./img/saksibitkileri/sukulent-aranzmani.webp";

export default function SukulentKaktus() {
  const sukulentKaktusUrunleri = katalogSonucu(useSelector(katalogUrunleri), ["succulents"]);
  return (
    <FlorivaSayfa baslik="Sukulent & Kaktüsler" aciklama="Aydınlık yaşam alanlarına uygun sukulent ve kaktüs çeşitlerini keşfedin." gorsel={aranjman} alt="Farklı sukulentlerin aynı saksıda bir araya geldiği aranjman">
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
        {sukulentKaktusUrunleri.map((urun) => (
          <div className="col" key={urun.slug}>
            <article className="floriva-panel h-100 d-flex flex-column">
              <img className="floriva-sayfa__gorsel mb-3" src={urun.gorsel} alt={urun.ad} loading="lazy" />
              <h2 className="h5">{urun.ad}</h2>
              <p>{urun.aciklama}</p>
              <p className="fw-bold mt-auto">{tlFiyati(urun.fiyat)}</p>
              <Link className="button align-self-start" to={`/urun/${urun.slug}`}>Ürünü İncele</Link>
            </article>
          </div>
        ))}
      </div>
    </FlorivaSayfa>
  );
}
