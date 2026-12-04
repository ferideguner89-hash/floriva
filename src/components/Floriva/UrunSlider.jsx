import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { katalogSonucu, katalogUrunleri } from "./demoKatalog";
import "./UrunSlider.css";

const gecisSuresi = 5000;

export default function UrunSlider() {
  const katalog = katalogSonucu(useSelector(katalogUrunleri), []);
  const buketler = katalog.filter((urun) => urun.kategoriler.includes("flowers"));
  const secili = buketler.filter((urun) => urun.oneCikan);
  const yedek = [...buketler.filter((urun) => !urun.oneCikan), ...katalog.filter((urun) => !urun.kategoriler.includes("flowers"))];
  const slaytlar = [...secili, ...yedek.slice(0, Math.max(0, 3 - secili.length))];
  const toplam = slaytlar.length;
  const [sira, setSira] = useState(0);
  const [fareUzerinde, setFareUzerinde] = useState(false);
  const [odakIceride, setOdakIceride] = useState(false);
  const beklet = fareUzerinde || odakIceride;
  const gecerliSira = toplam ? sira % toplam : 0;
  const buket = slaytlar[gecerliSira];
  const [hareketAzalt, setHareketAzalt] = useState(() => window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false);

  useEffect(() => {
    const tercih = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const guncelle = (event) => setHareketAzalt(event.matches);
    tercih?.addEventListener?.("change", guncelle);
    return () => tercih?.removeEventListener?.("change", guncelle);
  }, []);

  useEffect(() => {
    if (beklet || hareketAzalt || toplam < 2) return;

    const zamanlayici = window.setTimeout(() => {
      setSira((onceki) => (onceki + 1) % toplam);
    }, gecisSuresi);

    return () => window.clearTimeout(zamanlayici);
  }, [sira, beklet, hareketAzalt, toplam]);

  function urunDegistir(adim) {
    setSira((onceki) => (onceki + adim + toplam) % toplam);
  }

  if (!buket) return null;

  return (
    <section className="section container floriva-slider" aria-labelledby="floriva-slider-baslik">
      <h2 className="section__title-center" id="floriva-slider-baslik">
        {slaytlar.every((urun) => urun.kategoriler.includes("flowers")) ? "Öne Çıkan Buketler" : "Öne Çıkan Ürünler"}
      </h2>
      <div
        className="floriva-slider__card"
        onMouseEnter={() => setFareUzerinde(true)}
        onMouseLeave={() => setFareUzerinde(false)}
        onFocus={() => setOdakIceride(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOdakIceride(false);
        }}
      >
        <div className="row g-0 align-items-center" aria-live={beklet || hareketAzalt ? "polite" : "off"}>
          <div className="col-md-6 floriva-slider__media">
            <Link to={`/urun/${buket.slug}`} aria-label={`${buket.ad} ürün detayını aç`}>
              <img className="floriva-slider__image" src={buket.gorsel} alt={buket.ad} />
            </Link>
          </div>
          <div className="col-md-6 floriva-slider__content">
            <p className="mb-2">{buket.tur}</p>
            <h3 className="mb-3"><Link className="floriva-slider__title-link" to={`/urun/${buket.slug}`}>{buket.ad}</Link></h3>
            <p className="mb-3">{buket.aciklama}</p>
            <p className="fw-bold mb-3">{buket.fiyat.toLocaleString("tr-TR")} TL</p>
            <Link className="button button--flex" to={`/urun/${buket.slug}`}>
              Ürünü İncele <i className="ri-arrow-right-line button__icon" aria-hidden="true" />
            </Link>
          </div>
        </div>
        {toplam > 1 && <div className="floriva-slider__controls">
          <button type="button" className="button" onClick={() => urunDegistir(-1)}>
            <i className="ri-arrow-left-line" aria-hidden="true" /> Önceki
          </button>
          <span>{gecerliSira + 1} / {toplam}</span>
          <button type="button" className="button" onClick={() => urunDegistir(1)}>
            Sonraki <i className="ri-arrow-right-line" aria-hidden="true" />
          </button>
        </div>}
      </div>
    </section>
  );
}
