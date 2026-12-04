import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaFacebookF, FaInstagram, FaPinterestP } from "react-icons/fa";
import { kurumsalSayfa } from "../../Redux/kurumsalIcerik";
import { kurumsalFirma } from "./kurumsalVarsayilanlar";

const sosyalIkonlar = { Facebook: FaFacebookF, Instagram: FaInstagram, Pinterest: FaPinterestP };

function guvenliSosyalUrl(deger) {
  try {
    const url = new URL(deger);
    return url.protocol === "https:" && Boolean(url.hostname) && !url.username && !url.password;
  } catch { return false; }
}

export default function Footer() {
  const iletisim = useSelector(kurumsalSayfa("iletisim"));
  const { demo, adres, demoHaritaKonumu, telefon, musteriIliskileriEposta, sosyalMedya, tasarimci } = kurumsalFirma(iletisim);
  const adresEtiketi = demo ? (adres === demoHaritaKonumu ? "Örnek konum" : "Örnek iletişim adresi") : "Adres";
  const hesaplar = sosyalMedya.filter(({ url }) => guvenliSosyalUrl(url));
  const tasarimciAdi = tasarimci && tasarimci !== "AD SOYAD" ? tasarimci : "Feride Güner";

  return (
    <footer className="floriva-footer section">
      <div className="floriva-footer__columns container">
        <div>
          <Link to="/" className="floriva-footer__brand"><i className="ri-leaf-line" aria-hidden="true" /> Floriva</Link>
          <p>Çiçek ve bitki koleksiyonları ile evde bakım rehberleri bir arada.</p>
          {hesaplar.length > 0 && (
            <>
              <h2 className="mt-3">Sosyal medya</h2>
              <ul className="floriva-footer__social mb-0">
                {hesaplar.map(({ ad, url }) => {
                  const Ikon = sosyalIkonlar[ad];
                  const icerik = <>{Ikon && <Ikon aria-hidden="true" />}{ad}</>;
                  return <li key={ad}>{url ? <a href={url} target="_blank" rel="noopener noreferrer">{icerik}</a> : <span>{icerik}</span>}</li>;
                })}
              </ul>
            </>
          )}
        </div>
        <div>
          <h2>Floriva</h2>
          <ul>
            <li><Link to="/about">Hakkımızda</Link></li>
            <li><Link to="/birimler">Birimlerimiz</Link></li>
            <li><Link to="/sayilarla-floriva">Sayılarla Floriva</Link></li>
          </ul>
        </div>
        <div>
          <h2>Bize Ulaşın</h2>
          <address>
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
          <ul>
            <li><Link to="/contact">İletişim</Link></li>
            <li><Link to="/duyurular">Duyurular ve Kampanyalar</Link></li>
          </ul>
        </div>
      </div>
      <div className="floriva-footer__signoff container">
        <p className="mb-1 fw-bold">© 2026 Floriva</p>
        <p className="mb-0">Tasarım ve Geliştirme: {tasarimciAdi}</p>
      </div>
    </footer>
  );
}
