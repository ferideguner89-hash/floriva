import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import "./FlorivaSayfa.css";

export default function FlorivaSayfa({ baslik, aciklama, gorsel, alt, children, className = "" }) {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <main className={`container py-5 floriva-sayfa ${className}`}>
      <header className="floriva-panel mb-4">
        <div className="row g-4 align-items-center">
          <div className={gorsel ? "col-md-7" : "col-12"}>
            <h1 className="mb-3">{baslik}</h1>
            <p className="mb-0">{aciklama}</p>
          </div>
          {gorsel && <div className="col-md-5"><img className="floriva-sayfa__gorsel" src={gorsel} alt={alt} /></div>}
        </div>
      </header>
      {children}
    </main>
  );
}

export function BilgiKartlari({ kartlar }) {
  return (
    <div className="row row-cols-1 row-cols-md-2 g-3">
      {kartlar.map(({ id, baslik, metin, ikon }, index) => (
        <div className="col" key={id ?? index}>
          <article id={id} className="floriva-panel h-100">
            <i className={`${ikon} floriva-sayfa__ikon`} aria-hidden="true" />
            <h2 className="h5 mt-3">{baslik}</h2>
            <p className="mb-0">{metin}</p>
          </article>
        </div>
      ))}
    </div>
  );
}
