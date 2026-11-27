import * as React from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Button from "@mui/material/Button";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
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
  const profileRef = React.useRef(null);
  const { hash } = useLocation();
  const dispatch = useDispatch();

  const data = useSelector(state=>state.AuthReducer.loginUser);
  React.useEffect(() => {
    if (profilePage && data.role === "user") dispatch(ticaretiYenile());
  }, [profilePage, data.id, data.role, dispatch]);

  React.useLayoutEffect(() => {
    if (!profilePage) return;
    const profile = profileRef.current;
    const navbar = document.querySelector(".floriva-navbar");
    if (!navbar) return;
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

  const list = (
    <Box
      sx={{ width: 350, maxWidth: "100%" }}
      role="presentation"
    >
      <List>
        {[
          <h5 className="m-0">
            Ad: {data?.name}
          </h5>,
          <h5>E-posta: {data?.email} </h5>
        
        ].map((text, index) => (
          <ListItem key={index} disablePadding>
            <ListItemButton>
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      {!profilePage && data.role === "user" && (
        <Link className="ms-4" to="/user#siparislerim" onClick={() => setDrawerOpen(false)}>Siparişlerim</Link>
      )}
      <Cikis/>
    </Box>
  );
  if (profilePage) {
    return (
      <main className="container floriva-hesap" ref={profileRef}>
        <h1 className="h3">Hesabım</h1>
        {list}
        {data.role === "user" && <Siparislerim />}
      </main>
    );
  }

  return (
    <div>
      <Button
        className="btn btn-2 fw-bold  mx-lg-0"
        aria-label="Hesap menüsü"
        onClick={() => setDrawerOpen(true)}
      >
        <BiUserCircle className="fs-2" style={{color:"rgb(62,101,83)"}}/>
      </Button>
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        disableRestoreFocus={hash === "#siparislerim"}
      >
        {list}
      </Drawer>
    </div>
  );
}
