import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Footer() {
  const { pathname } = useLocation();
  if (pathname === "/admin" || pathname.startsWith("/adminEditProduct/")) return null;

  return (
    <footer className="footer section">
      <div className="footer__container container grid">
        <div className="footer__content">
          <Link to="/" className="footer__logo"><i className="ri-leaf-line footer__logo-icon" aria-hidden="true" /> Floriva</Link>
          <p className="footer__information">Çiçek ve bitki koleksiyonları ile evde bakım rehberleri bir arada.</p>
        </div>
        <div className="footer__content">
          <h2 className="footer__title">Floriva</h2>
          <ul className="footer__data">
            <li><Link className="footer__information" to="/about">Hakkımızda</Link></li>
            <li><Link className="footer__information" to="/birimler">Birimlerimiz</Link></li>
            <li><Link className="footer__information" to="/sayilarla-floriva">Sayılarla Floriva</Link></li>
          </ul>
        </div>
        <div className="footer__content">
          <h2 className="footer__title">Bize Ulaşın</h2>
          <ul className="footer__data">
            <li><Link className="footer__information" to="/contact">İletişim</Link></li>
            <li><Link className="footer__information" to="/duyurular">Duyurular ve Kampanyalar</Link></li>
          </ul>
        </div>
      </div>
      <div className="footer__copy">
        <p className="mb-1 fw-bold">© 2026 Floriva</p>
        <p className="mb-0">Web Tasarımı: [Ad Soyad]</p>
      </div>
    </footer>
  );
}
