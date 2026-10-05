import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import React, { useEffect, useRef } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { useSelector } from "react-redux";
import User from "./User";
import { BsCartFill } from "react-icons/bs";

export default function Navbar() {
  const [currentTheme, setCurrentTheme] = React.useState("dark");

  const themeButtonRef = useRef(null);

  const darkTheme = "dark-theme";
  const iconTheme = "ri-sun-line";

  const navigate = useNavigate();
  const location = useLocation();

  const selectedTheme = localStorage.getItem("selected-theme");
  const selectedIcon = localStorage.getItem("selected-icon");

  const [currentIcon, setCurrentIcon] = React.useState(getCurrentIcon());

  const isAuth = useSelector((state) => state.AuthReducer.isAuth);

  useEffect(() => {
    if (selectedTheme) {
      setCurrentTheme(selectedTheme);
      setCurrentIcon(selectedIcon);
    }
  }, []);

  function getCurrentTheme() {
    return currentTheme === "dark" ? "dark" : "light";
  }

  function getCurrentIcon() {
    return themeButtonRef.current &&
      themeButtonRef.current.classList.contains(iconTheme)
      ? "ri-moon-line"
      : "ri-sun-line";
  }

  function toggleTheme() {
    document.body.classList.toggle(darkTheme);
    themeButtonRef.current.classList.toggle(iconTheme);

    setCurrentTheme(getCurrentTheme());
    setCurrentIcon(getCurrentIcon());

    localStorage.setItem("selected-theme", getCurrentTheme());
    localStorage.setItem("selected-icon", getCurrentIcon());
  }

  const handleTop = () => {
    window.scrollTo(0, 0);
  };

  const handleLoginNavigation = () => {
    navigate("/loginPage");
  };

  const handleCartNavigation = () => {
    navigate("/cart");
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
      <nav className="navbar navbar-expand-lg sticky-top whiteBg">
        <div className="container text-black text-center text-md-start">

          {/* FLORIVA LOGO */}
          <Link
            onClick={handleTop}
            className="navbar-brand fw-bolder fs-2 nav__link"
            to="/"
          >
            <i className="ri-leaf-line nav__logo-icon"></i> Floriva
          </Link>

          {/* MOBİL TEMA BUTONU */}
          <div
            className="nav__btns d-lg-none"
            style={{ position: "relative", right: "-45px" }}
          >
            <i
              className={`ri-moon-line change-theme ${currentIcon}`}
              id="theme-button"
              ref={themeButtonRef}
              onClick={toggleTheme}
            ></i>
          </div>

          {/* MOBİL HAMBURGER MENÜ */}
          <button
            style={{ position: "relative" }}
            className="border-0 d-lg-none bg-transparent pe-3"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarText"
            aria-controls="navbarText"
            aria-expanded="false"
            aria-label="Menüyü aç"
          >
            <GiHamburgerMenu
              className="fs-1"
              style={{ color: "rgb(62,101,83)" }}
            />
          </button>

          <div className="collapse navbar-collapse" id="navbarText">

            {/* ANA MENÜ */}
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 ps-4 ps-lg-0">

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
                <a
                  className="nav-link dropdown-toggle fw-bold nav__link"
                  href="#urunler"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Ürünlerimiz
                </a>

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
                <a
                  className="nav-link dropdown-toggle fw-bold nav__link"
                  href="#bakim"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Bakım Rehberi
                </a>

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

            </ul>

            {/* SAĞ TARAF - GİRİŞ / SEPET */}
            <div className="d-flex flex-column flex-lg-row">

              {isAuth ? (
                <User />
              ) : (
                <a
                  onClick={handleLoginNavigation}
                  style={{ cursor: "pointer" }}
                  className="fw-bold nav__link px-4 m-3 m-lg-0 mx-lg-3"
                >
                  Giriş
                </a>
              )}

              {isAuth ? (
                <a
                  onClick={handleCartNavigation}
                  className="nav__link mt-1 me-3"
                >
                  <BsCartFill
                    className="fs-3"
                    style={{
                      cursor: "pointer",
                      color: "rgb(62,101,83)",
                    }}
                  />
                </a>
              ) : null}

              {/* MASAÜSTÜ TEMA BUTONU */}
              <div className="nav__btns d-none d-lg-flex">
                <i
                  className={`ri-moon-line change-theme ${currentIcon}`}
                  id="theme-button"
                  ref={themeButtonRef}
                  onClick={toggleTheme}
                ></i>
              </div>

            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}