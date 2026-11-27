import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaFacebookF, FaInstagram, FaPinterestP } from "react-icons/fa";
import { kurumsalSayfa } from "../../Redux/kurumsalIcerik";
import { kurumsalFirma } from "./kurumsalVarsayilanlar";

const sosyalIkonlar = { Facebook: FaFacebookF, Instagram: FaInstagram, Pinterest: FaPinterestP };

export default function Footer() {
  const iletisim = useSelector(kurumsalSayfa("iletisim"));
  const { demo, adres, demoHaritaKonumu, telefon, musteriIliskileriEposta, sosyalMedya, tasarimci } = kurumsalFirma(iletisim);
  const adresEtiketi = demo ? (adres === demoHaritaKonumu ? "Örnek konum" : "Örnek iletişim adresi") : "Adres";
  const hesaplar = sosyalMedya.filter(({ url }) => demo || url);
  const tasarimciAdi = tasarimci && tasarimci !== "AD SOYAD" ? tasarimci : "Feride Güner";

  return (
    <footer className="footer section">
      <div className="footer__container container grid">
        <div className="footer__content">
          <Link to="/" className="footer__logo"><i className="ri-leaf-line footer__logo-icon" aria-hidden="true" /> Floriva</Link>
          <p className="footer__information">Çiçek ve bitki koleksiyonları ile evde bakım rehberleri bir arada.</p>
          {hesaplar.length > 0 && (
            <>
              <h2 className="footer__title mt-3">Sosyal medya</h2>
              <ul className="footer__social list-unstyled mb-0">
                {hesaplar.map(({ ad, url }) => {
                  const Ikon = sosyalIkonlar[ad];
                  const icerik = <>{Ikon && <Ikon aria-hidden="true" />}{ad}</>;
                  return <li key={ad}>{url ? <a href={url}>{icerik}</a> : <span>{icerik}</span>}</li>;
                })}
              </ul>
            </>
          )}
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
          <address className="footer__information footer__address">
            <dl className="mb-0">
              <dt>{adresEtiketi}</dt>
              <dd>{adres}</dd>
              {telefon && <>
                <dt>Telefon</dt>
                <dd>{demo ? telefon : <a href={`tel:${telefon.replace(/[\s()-]/g, "")}`}>{telefon}</a>}</dd>
              </>}
              {musteriIliskileriEposta && <>
                <dt>E-posta</dt>
                <dd>{demo ? musteriIliskileriEposta : <a href={`mailto:${musteriIliskileriEposta}`}>{musteriIliskileriEposta}</a>}</dd>
              </>}
            </dl>
          </address>
          <ul className="footer__data">
            <li><Link className="footer__information" to="/contact">İletişim</Link></li>
            <li><Link className="footer__information" to="/duyurular">Duyurular ve Kampanyalar</Link></li>
          </ul>
        </div>
      </div>
      <div className="footer__copy">
        <p className="mb-1 fw-bold">© 2026 Floriva</p>
        {demo && <p className="mb-1">Floriva bir eğitim projesidir. Konum ve iletişim bilgileri örnek amaçlıdır.</p>}
        <p className="mb-0">Tasarım ve Geliştirme: {tasarimciAdi}</p>
      </div>
    </footer>
  );
}
