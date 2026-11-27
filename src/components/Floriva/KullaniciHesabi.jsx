import * as React from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Button from "@mui/material/Button";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import { etkinDemoHesabi } from "../../Redux/AuthRouter/reducer";
import ListItemText from "@mui/material/ListItemText";
import { useDispatch, useSelector } from 'react-redux';
import Cikis from "./Cikis"
import {BiUserCircle} from "react-icons/bi"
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
    const toggle = navbar.querySelector(".navbar-toggler");

    function updateNavbarOffset() {
      // An expanded mobile menu overlays the page without shifting its content.
      if (toggle?.getClientRects().length && navbar.querySelector(".navbar-collapse:is(.show, .collapsing)")) return;
      profile.style.setProperty("--hesap-navbar-height", `${navbar.offsetHeight}px`);
    }

    updateNavbarOffset();
    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(updateNavbarOffset) : null;
    observer?.observe(navbar);
    return () => observer?.disconnect();
  }, [profilePage]);

  if (!hesap) return null;

  const list = (
    <Box sx={{ width: 350, maxWidth: "100%" }}>
      <List aria-label="Hesap bilgileri">
        <ListItem sx={{ px: 2, py: 1 }}>
          <ListItemText primary={<h5 className="m-0">Ad: {hesap.name}</h5>} disableTypography />
        </ListItem>
        <ListItem sx={{ px: 2, py: 1 }}>
          <ListItemText primary={<h5>E-posta: {hesap.email}</h5>} disableTypography />
        </ListItem>
      </List>
      {!profilePage && musteri && (
        <Link className="ms-4" to="/user#siparislerim" onClick={(event) => {
          if (event.button === 0 && !event.metaKey && !event.altKey && !event.ctrlKey && !event.shiftKey) {
            setDrawerOpen(false);
          }
        }}>Siparişlerim</Link>
      )}
      <Cikis />
    </Box>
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
        className="btn btn-2 fw-bold  mx-lg-0"
        aria-label="Hesap menüsü"
        aria-expanded={drawerOpen}
        aria-controls={drawerOpen ? drawerId : undefined}
        aria-haspopup="dialog"
        onClick={() => {
          odakKonumu.current = null;
          setDrawerOpen(true);
        }}
      >
        <BiUserCircle className="fs-2" style={{color:"rgb(62,101,83)"}}/>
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
