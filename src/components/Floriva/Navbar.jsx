import { Link, NavLink, useLocation } from "react-router-dom";
import React, { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { BsCartFill, BsList, BsPersonCircle } from "react-icons/bs";
import KullaniciHesabi from "./KullaniciHesabi";
import { sepetKayitlari } from "../../Redux/sepet";
import "./Navbar.css";

const baglantilar = [
  { ad: "Ana Sayfa", yol: "/" },
  { ad: "Ürünlerimiz", id: "urunler", altMenu: [
    ["Tüm Ürünler", "/products"],
    ["Saksı Bitkileri", "/saksi-bitkileri"],
    ["Çiçek Buketleri", "/cicek-buketleri"],
    ["Sukulent & Kaktüsler", "/sukulent-kaktus"],
  ] },
  { ad: "Bakım Rehberi", id: "bakim", altMenu: [
    ["Sulama Rehberi", "/sulama-rehberi"],
    ["Işık İhtiyacı", "/isik-ihtiyaci"],
    ["Mevsimsel Bakım", "/mevsimsel-bakim"],
  ] },
  { ad: "Floriva", id: "kurumsal", altMenu: [
    ["Hakkımızda", "/about"],
    ["Misyon & Vizyon", "/mission-vision"],
    ["Sayılarla Floriva", "/sayilarla-floriva"],
    ["Duyurular ve Kampanyalar", "/duyurular"],
  ] },
  { ad: "Bağış Yap", yol: "/donation" },
  { ad: "İletişim", yol: "/contact" },
  { ad: "Birimlerimiz", id: "birimler", altMenu: [
    ["Çiçek Tasarım ve Aranjman", "/birimler#cicek-tasarim"],
    ["Bitki Bakım ve Danışmanlık", "/birimler#bitki-danismanlik"],
    ["Müşteri İlişkileri", "/birimler#musteri-iliskileri"],
  ] },
];

export default function Navbar({ gizli }) {
  const [dark, setDark] = useState(() => localStorage.getItem("selected-theme") === "dark");
  const [menuAcik, setMenuAcik] = useState(false);
  const [altMenu, setAltMenu] = useState(null);
  const navRef = useRef(null);
  const toggleRef = useRef(null);
  const altMenuDugmesi = useRef(null);
  const { key } = useLocation();
  const { isAuth, loginUser } = useSelector((state) => state.AuthReducer);
  const sepetteUrunVar = useSelector(sepetKayitlari).length > 0;

  useEffect(() => {
    document.body.classList.toggle("dark-theme", dark);
    localStorage.setItem("selected-theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    setMenuAcik(false);
    setAltMenu(null);
  }, [key]);

  useEffect(() => {
    if (!altMenu && !menuAcik) return;
    function disariTiklandi(event) {
      if (navRef.current?.contains(event.target)) return;
      setMenuAcik(false);
      setAltMenu(null);
    }
    document.addEventListener("pointerdown", disariTiklandi);
    return () => document.removeEventListener("pointerdown", disariTiklandi);
  }, [altMenu, menuAcik]);

  function escape(event) {
    if (event.key !== "Escape" || event.defaultPrevented) return;
    if (altMenu) {
      setAltMenu(null);
      altMenuDugmesi.current?.focus();
    } else if (menuAcik) {
      setMenuAcik(false);
      toggleRef.current.focus();
    } else return;
    event.preventDefault();
  }

  const usteGit = () => window.scrollTo(0, 0);

  if (gizli) return null;

  return (
    <header>
      <nav ref={navRef} className="floriva-navbar" aria-label="Ana gezinme" onKeyDown={escape}>
        <div className="floriva-navbar__inner">
          <Link onClick={usteGit} className="floriva-navbar__brand" to="/">
            <img src={process.env.PUBLIC_URL + "/floriva-icon.svg"} alt="" /> Floriva
          </Link>
          <button ref={toggleRef} type="button" className="floriva-navbar__icon floriva-navbar__toggle"
            aria-controls="navbarText" aria-expanded={menuAcik} aria-label="Ana menü"
            onClick={() => { setMenuAcik(!menuAcik); setAltMenu(null); }}>
            <BsList className="fs-2" aria-hidden="true" />
          </button>
          <div id="navbarText" className={`floriva-navbar__collapse${menuAcik ? " show" : ""}`}>
            <ul className="floriva-navbar__links">
              {baglantilar.map(({ ad, yol, id, altMenu: ogeler }) => {
                if (!ogeler) return (
                  <li key={yol}>
                    <NavLink className="floriva-navbar__link" to={yol} end={yol === "/"} onClick={usteGit}>{ad}</NavLink>
                  </li>
                );
                const acik = altMenu === id;
                return (
                  <li key={id} onBlur={(event) => {
                    if (acik && !event.currentTarget.contains(event.relatedTarget)) setAltMenu(null);
                  }}>
                    <button type="button" className="floriva-navbar__link dropdown-toggle"
                      aria-expanded={acik} aria-controls={`nav-${id}`}
                      onClick={(event) => { altMenuDugmesi.current = event.currentTarget; setAltMenu(acik ? null : id); }}>{ad}</button>
                    <ul id={`nav-${id}`} className="floriva-navbar__submenu" hidden={!acik}>
                      {ogeler.map(([etiket, adres]) => <li key={adres}><Link to={adres}>{etiket}</Link></li>)}
                    </ul>
                  </li>
                );
              })}
            </ul>
            <div className="floriva-navbar__account">
              {isAuth && loginUser.role === "admin" ? (
                <Link to="/admin" aria-label="Yönetim Paneli" className="floriva-navbar__admin">
                  <BsPersonCircle className="fs-2" aria-hidden="true" />
                </Link>
              ) : isAuth ? <KullaniciHesabi /> : (
                <Link to="/loginPage" className="floriva-navbar__login">Giriş Yap</Link>
              )}
            </div>
          </div>
          {(isAuth || sepetteUrunVar) && (
            <Link to="/cart" aria-label="Sepetim" className="floriva-navbar__icon floriva-navbar__cart">
              <BsCartFill className="fs-3" aria-hidden="true" />
            </Link>
          )}
          <button className="floriva-navbar__icon floriva-navbar__theme" type="button"
            aria-label={dark ? "Açık temaya geç" : "Koyu temaya geç"} onClick={() => setDark(!dark)}>
            <i className={dark ? "ri-sun-line" : "ri-moon-line"} aria-hidden="true" />
          </button>
        </div>
      </nav>
    </header>
  );
}
