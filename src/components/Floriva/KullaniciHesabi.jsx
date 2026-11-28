import * as React from "react";
import Drawer from "@mui/material/Drawer";
import Button from "@mui/material/Button";
import { etkinDemoHesabi } from "../../Redux/AuthRouter/reducer";
import { useDispatch, useSelector } from 'react-redux';
import Cikis from "./Cikis"
import { BsPersonCircle } from "react-icons/bs";
import { Link, useLocation } from "react-router-dom";
import Siparislerim from "./Siparislerim";
import { ticaretiYenile } from "../../Redux/siparis";
import "./KullaniciHesabi.css";


export default function KullaniciHesabi({ profilePage = false }) {
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const drawerId = React.useId();
  const menuDugmesi = React.useRef(null);
  const odakKonumu = React.useRef(null);
  const profileRef = React.useRef(null);
  const { key: konum } = useLocation();
  const dispatch = useDispatch();

  const hesap = useSelector(etkinDemoHesabi);
  const hesapId = hesap?.id;
  const musteri = hesap?.role === "user";

  React.useLayoutEffect(() => {
    setDrawerOpen(false);
  }, [konum, hesapId]);
  React.useEffect(() => {
    if (profilePage && musteri) dispatch(ticaretiYenile());
  }, [profilePage, hesapId, musteri, dispatch]);

  React.useLayoutEffect(() => {
    if (!profilePage) return;
    const profile = profileRef.current;
    const navbar = document.querySelector(".floriva-navbar");
    if (!profile || !navbar) return;
    const toggle = navbar.querySelector(".floriva-navbar__toggle");

    function updateNavbarOffset() {
      // Keep the collapsed navigation height while the mobile menu is open.
      if (toggle?.getClientRects().length && navbar.querySelector(".floriva-navbar__collapse.show")) return;
      profile.style.setProperty("--hesap-navbar-height", `${navbar.offsetHeight}px`);
    }

    updateNavbarOffset();
    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(updateNavbarOffset) : null;
    observer?.observe(navbar);
    return () => observer?.disconnect();
  }, [profilePage]);

  if (!hesap) return null;

  const list = (
    <div className="account-summary">
      <dl aria-label="Hesap bilgileri">
        <dt>Ad</dt><dd>{hesap.name}</dd>
        <dt>E-posta</dt><dd>{hesap.email}</dd>
      </dl>
      {!profilePage && musteri && (
        <Link className="ms-4" to="/user#siparislerim" onClick={(event) => {
          if (event.button === 0 && !event.metaKey && !event.altKey && !event.ctrlKey && !event.shiftKey) {
            setDrawerOpen(false);
          }
        }}>Siparişlerim</Link>
      )}
      <Cikis />
    </div>
  );
  if (profilePage) {
    return (
      <main className="container floriva-hesap" ref={profileRef}>
        <h1 className="h3">Hesabım</h1>
        {list}
        {musteri && <Siparislerim />}
      </main>
    );
  }

  return (
    <div>
      <Button
        ref={menuDugmesi}
        className="floriva-navbar__icon"
        aria-label="Hesap menüsü"
        aria-expanded={drawerOpen}
        aria-controls={drawerOpen ? drawerId : undefined}
        aria-haspopup="dialog"
        onClick={() => {
          odakKonumu.current = null;
          setDrawerOpen(true);
        }}
      >
        <BsPersonCircle className="fs-4" aria-hidden="true"/>
      </Button>
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => {
          odakKonumu.current = konum;
          setDrawerOpen(false);
        }}
        SlideProps={{ onExited: () => {
          if (odakKonumu.current === konum) menuDugmesi.current?.focus({ preventScroll: true });
          odakKonumu.current = null;
        } }}
        PaperProps={{ id: drawerId, role: "dialog", "aria-modal": true, "aria-label": "Hesap menüsü" }}
      >
        {list}
      </Drawer>
    </div>
  );
}
