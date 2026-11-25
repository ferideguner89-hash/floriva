import { Link, NavLink, useLocation } from "react-router-dom";
import React, { useEffect, useRef } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { useSelector } from "react-redux";
import User from "./KullaniciHesabi";
import { BsCartFill } from "react-icons/bs";
import { BiUserCircle } from "react-icons/bi";
import { sepetKayitlari } from "../../Redux/sepet";
import "./Navbar.css";

export default function Navbar() {
  const [dark, setDark] = React.useState(() => localStorage.getItem("selected-theme") === "dark");
  const menuRef = useRef(null);
  const toggleRef = useRef(null);
  const location = useLocation();

  const { isAuth, loginUser } = useSelector((state) => state.AuthReducer);
  const sepetteUrunVar = useSelector(sepetKayitlari).length > 0;

  useEffect(() => {
    document.body.classList.toggle("dark-theme", dark);
  }, [dark]);

  useEffect(() => {
    window.bootstrap?.Collapse.getInstance(menuRef.current)?.hide();
  }, [location.key]);

  function toggleTheme() {
    setDark(!dark);
    localStorage.setItem("selected-theme", dark ? "light" : "dark");
    localStorage.setItem("selected-icon", dark ? "ri-moon-line" : "ri-sun-line");
  }

  function closeWithEscape(event) {
    const menu = menuRef.current;
    if (event.key !== "Escape" || !menu.classList.contains("show") || menu.querySelector(".dropdown-menu.show")) return;
    const collapse = window.bootstrap?.Collapse.getInstance(menu);
    if (collapse) {
      event.preventDefault();
      collapse.hide();
      toggleRef.current.focus();
    }
  }

  const handleTop = () => {
    window.scrollTo(0, 0);
  };

  return (
    <div
      style={{
        display:
          location.pathname === "/admin" ||
          location.pathname.startsWith("/adminEditProduct/")
            ? "none"
            : "block",
      }}
    >
      <nav className="navbar navbar-expand-xl sticky-top whiteBg floriva-navbar" aria-label="Ana gezinme" onKeyDown={closeWithEscape}>
        <div className="container-fluid floriva-navbar__inner">

          {/* FLORIVA LOGO */}
          <Link
            onClick={handleTop}
            className="navbar-brand fw-bolder fs-2 nav__link"
            to="/"
          >
            <i className="ri-leaf-line nav__logo-icon"></i> Floriva
          </Link>

          {/* MOBİL HAMBURGER MENÜ */}
          <button
            className="navbar-toggler floriva-navbar__icon floriva-navbar__toggle"
            ref={toggleRef}
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarText"
            aria-controls="navbarText"
            aria-expanded="false"
            aria-label="Ana menü"
          >
            <GiHamburgerMenu
              className="fs-2"
              aria-hidden="true"
            />
          </button>

          <div className="collapse navbar-collapse floriva-navbar__collapse" id="navbarText" ref={menuRef}>

            {/* ANA MENÜ */}
            <ul className="navbar-nav floriva-navbar__links">

              {/* ANA SAYFA */}
              <li className="nav-item">
                <NavLink
                  onClick={handleTop}
                  className="nav-link fw-bold nav__link"
                  to="/"
                >
                  Ana Sayfa
                </NavLink>
              </li>

              {/* ÜRÜNLERİMİZ */}
              <li className="nav-item dropdown">
                <button
                  className="nav-link dropdown-toggle fw-bold nav__link"
                  type="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Ürünlerimiz
                </button>

                <ul className="dropdown-menu">
                  <li>
                    <NavLink className="dropdown-item" to="/saksi-bitkileri">
  Saksı Bitkileri
</NavLink>
                  </li>

                  <li>
                    <NavLink
                      className="dropdown-item"
                      to="/cicek-buketleri"
                    >
                      Çiçek Buketleri
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      className="dropdown-item"
                      to="/sukulent-kaktus"
                    >
                      Sukulent & Kaktüsler
                    </NavLink>
                  </li>
                </ul>
              </li>

              {/* BAKIM REHBERİ */}
              <li className="nav-item dropdown">
                <button
                  className="nav-link dropdown-toggle fw-bold nav__link"
                  type="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Bakım Rehberi
                </button>

                <ul className="dropdown-menu">
                  <li>
                    <NavLink
                      className="dropdown-item"
                      to="/sulama-rehberi"
                    >
                      Sulama Rehberi
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      className="dropdown-item"
                      to="/isik-ihtiyaci"
                    >
                      Işık İhtiyacı
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      className="dropdown-item"
                      to="/mevsimsel-bakim"
                    >
                      Mevsimsel Bakım
                    </NavLink>
                  </li>
                </ul>
              </li>

              {/* HAKKIMIZDA */}
              <li className="nav-item">
                <NavLink
                  onClick={handleTop}
                  className="nav-link fw-bold nav__link"
                  to="/about"
                >
                  Hakkımızda
                </NavLink>
              </li>

              {/* MİSYON VİZYON */}
              <li className="nav-item">
                <NavLink
                  onClick={handleTop}
                  className="nav-link fw-bold nav__link"
                  to="/mission-vision"
                >
                  Misyon & Vizyon
                </NavLink>
              </li>

              {/* BAĞIŞ */}
              <li className="nav-item">
                <NavLink
                  onClick={handleTop}
                  className="nav-link fw-bold nav__link"
                  to="/donation"
                >
                  Bağış Yap
                </NavLink>
              </li>

              {/* İLETİŞİM */}
              <li className="nav-item">
                <NavLink
                  onClick={handleTop}
                  className="nav-link fw-bold nav__link"
                  to="/contact"
                >
                  İletişim
                </NavLink>
              </li>

              <li className="nav-item dropdown">
                <button className="nav-link dropdown-toggle fw-bold nav__link" type="button"
                  data-bs-toggle="dropdown" aria-expanded="false">
                  Birimlerimiz
                </button>
                <ul className="dropdown-menu dropdown-menu-xl-end">
                  <li><Link className="dropdown-item" to="/birimler#cicek-tasarim">Çiçek Tasarım ve Aranjman</Link></li>
                  <li><Link className="dropdown-item" to="/birimler#bitki-danismanlik">Bitki Bakım ve Danışmanlık</Link></li>
                  <li><Link className="dropdown-item" to="/birimler#musteri-iliskileri">Müşteri İlişkileri</Link></li>
                </ul>
              </li>
            </ul>

            <div className="floriva-navbar__account">

              {isAuth && loginUser.role === "admin" ? (
                <Link to="/admin" aria-label="Yönetim Paneli" className="btn btn-2 fw-bold mx-lg-0">
                  <BiUserCircle className="fs-2" style={{ color: "rgb(62,101,83)" }} />
                </Link>
              ) : isAuth ? (
                <User />
              ) : (
                <Link
                  to="/loginPage"
                  className="fw-bold nav__link floriva-navbar__login"
                >
                  Giriş Yap
                </Link>
              )}

            </div>
          </div>

          {isAuth || sepetteUrunVar ? (
            <Link to="/cart" aria-label="Sepetim" className="nav__link floriva-navbar__icon floriva-navbar__cart">
              <BsCartFill className="fs-3" aria-hidden="true" />
            </Link>
          ) : null}

          <button
            className="floriva-navbar__icon floriva-navbar__theme change-theme"
            type="button"
            aria-label={dark ? "Açık temaya geç" : "Koyu temaya geç"}
            onClick={toggleTheme}
          >
            <i className={dark ? "ri-sun-line" : "ri-moon-line"} aria-hidden="true" />
          </button>

        </div>
      </nav>
    </div>
  );
}
