import { Link, NavLink, useLocation } from "react-router-dom";
import React, { useEffect, useRef, useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { useSelector } from "react-redux";
import { BsCartFill } from "react-icons/bs";
import { BiUserCircle } from "react-icons/bi";
import KullaniciHesabi from "./KullaniciHesabi";
import { sepetKayitlari } from "../../Redux/sepet";
import "./Navbar.css";

const baglantilar = [
  { ad: "Ana Sayfa", yol: "/" },
  { ad: "Ürünlerimiz", id: "urunler", altMenu: [
    ["Saksı Bitkileri", "/saksi-bitkileri"],
    ["Çiçek Buketleri", "/cicek-buketleri"],
    ["Sukulent & Kaktüsler", "/sukulent-kaktus"],
  ] },
  { ad: "Bakım Rehberi", id: "bakim", altMenu: [
    ["Sulama Rehberi", "/sulama-rehberi"],
    ["Işık İhtiyacı", "/isik-ihtiyaci"],
    ["Mevsimsel Bakım", "/mevsimsel-bakim"],
  ] },
  { ad: "Hakkımızda", yol: "/about" },
  { ad: "Misyon & Vizyon", yol: "/mission-vision" },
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
    <header className="sticky-top whiteBg">
      <nav ref={navRef} className="navbar navbar-expand-xl floriva-navbar" aria-label="Ana gezinme" onKeyDown={escape}>
        <div className="container-fluid floriva-navbar__inner">
          <Link onClick={usteGit} className="navbar-brand fw-bolder fs-2 nav__link" to="/">
            <i className="ri-leaf-line nav__logo-icon" aria-hidden="true" /> Floriva
          </Link>
          <button ref={toggleRef} type="button" className="navbar-toggler floriva-navbar__icon floriva-navbar__toggle"
            aria-controls="navbarText" aria-expanded={menuAcik} aria-label="Ana menü"
            onClick={() => { setMenuAcik(!menuAcik); setAltMenu(null); }}>
            <GiHamburgerMenu className="fs-2" aria-hidden="true" />
          </button>
          <div id="navbarText" className={`collapse navbar-collapse floriva-navbar__collapse${menuAcik ? " show" : ""}`}>
            <ul className="navbar-nav floriva-navbar__links">
              {baglantilar.map(({ ad, yol, id, altMenu: ogeler }) => {
                if (!ogeler) return (
                  <li className="nav-item" key={yol}>
                    <NavLink className="nav-link fw-bold nav__link" to={yol} end={yol === "/"} onClick={usteGit}>{ad}</NavLink>
                  </li>
                );
                const acik = altMenu === id;
                return (
                  <li key={id} className="nav-item dropdown" onBlur={(event) => {
                    if (acik && !event.currentTarget.contains(event.relatedTarget)) setAltMenu(null);
                  }}>
                    <button type="button" className="nav-link dropdown-toggle fw-bold nav__link"
                      aria-expanded={acik} aria-controls={`nav-${id}`}
                      onClick={(event) => { altMenuDugmesi.current = event.currentTarget; setAltMenu(acik ? null : id); }}>{ad}</button>
                    <ul id={`nav-${id}`} className={`dropdown-menu dropdown-menu-xl-end${acik ? " show" : ""}`} hidden={!acik}>
                      {ogeler.map(([etiket, adres]) => <li key={adres}><Link className="dropdown-item" to={adres}>{etiket}</Link></li>)}
                    </ul>
                  </li>
                );
              })}
            </ul>
            <div className="floriva-navbar__account">
              {isAuth && loginUser.role === "admin" ? (
                <Link to="/admin" aria-label="Yönetim Paneli" className="btn floriva-navbar__admin">
                  <BiUserCircle className="fs-2" aria-hidden="true" />
                </Link>
              ) : isAuth ? <KullaniciHesabi /> : (
                <Link to="/loginPage" className="fw-bold nav__link floriva-navbar__login">Giriş Yap</Link>
              )}
            </div>
          </div>
          {(isAuth || sepetteUrunVar) && (
            <Link to="/cart" aria-label="Sepetim" className="nav__link floriva-navbar__icon floriva-navbar__cart">
              <BsCartFill className="fs-3" aria-hidden="true" />
            </Link>
          )}
          <button className="floriva-navbar__icon floriva-navbar__theme change-theme" type="button"
            aria-label={dark ? "Açık temaya geç" : "Koyu temaya geç"} onClick={() => setDark(!dark)}>
            <i className={dark ? "ri-sun-line" : "ri-moon-line"} aria-hidden="true" />
          </button>
        </div>
      </nav>
    </header>
  );
}
