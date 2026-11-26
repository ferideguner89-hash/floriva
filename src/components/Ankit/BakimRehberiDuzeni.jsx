import React from "react";
import "./BakimRehberi.css";

export default function BakimRehberiDuzeni({ baslik, gorsel, alt, giris, children }) {
  return (
    <main className="container floriva-bakim py-5">
      <header className="floriva-bakim__giris">
        <div className="row g-0 align-items-center">
          <div className="col-md-7 floriva-bakim__giris-metni">
            <h1 className="mb-3">{baslik}</h1>
            {giris}
          </div>
          <div className="col-md-5">
            <img className="floriva-bakim__gorsel" src={gorsel} alt={alt} />
          </div>
        </div>
      </header>
      {children}
    </main>
  );
}

export function BakimBolumu({ baslik, children }) {
  return (
    <section className="mt-5">
      <h2 className="section__title">{baslik}</h2>
      {children}
    </section>
  );
}

export function BakimKartlari({ kartlar, sutun = "row-cols-lg-3" }) {
  return (
    <div className={`row row-cols-1 row-cols-md-2 ${sutun} g-3`}>
      {kartlar.map(({ baslik, ikon, icerik }) => (
        <div className="col" key={baslik}>
          <article className="floriva-bakim__kart h-100">
            <h3 className="h5 d-flex align-items-center gap-2 mb-3">
              <i className={`floriva-bakim__ikon ${ikon}`} aria-hidden="true" />
              {baslik}
            </h3>
            {icerik}
          </article>
        </div>
      ))}
    </div>
  );
}
