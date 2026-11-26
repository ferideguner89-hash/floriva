import React from "react";
import { Link, Navigate, Route, Routes } from "react-router-dom";
import FlorivaSayfa from "../components/Ankit/FlorivaSayfa";

import Home from "../components/Ankit/AnaSayfa";
import Duyurular from "../components/Ankit/Duyurular/Duyurular";
import ProductSection from "../components/Ankit/UrunKatalogu";
import AboutSection from "../components/Ankit/Hakkimizda";

import SaksiBitkileri from "../components/Ankit/SaksiBitkileri";
import CicekBuketleri from "../components/Ankit/CicekBuketleri";
import SukulentKaktus from "../components/Ankit/SukulentKaktus";

import SulamaRehberi from "../components/Ankit/SulamaRehberi";
import IsikIhtiyaci from "../components/Ankit/IsikIhtiyaci";
import MevsimselBakim from "../components/Ankit/MevsimselBakim";

import MisyonVizyon from "../components/Ankit/MisyonVizyon";
import Bagis from "../components/Ankit/Bagis";
import Iletisim from "../components/Ankit/Iletisim";
import Birimlerimiz from "../components/Ankit/Birimlerimiz";
import SayilarlaFloriva from "../components/Ankit/SayilarlaFloriva";

import AdminSidebar from "../components/Ankit/AdminPage/YonetimPaneli";
import Login from "../components/Ankit/Giris";
import SingleProductPage from "../components/Ankit/UrunDetay";
import BuketDetay from "../components/Ankit/BuketDetay";
import User from "../components/Ankit/KullaniciHesabi";
import Cart from "../components/Ankit/Sepet";

import PrivateRoute from "./PrivateRoute";

import Payment from "../components/Payment/SiparisOzeti";

import { AdminEditProduct } from "../components/Ankit/AdminPage/Pages/AdminUrunDuzenle";

export default function AllRoutes() {
  return (
    <div>
      <Routes>

        {/* ANA SAYFA */}
        <Route path="/" element={<Home />} />
        <Route path="/duyurular" element={<Duyurular />} />

        {/* ÜRÜNLER */}
        <Route path="/products" element={<ProductSection />} />
        <Route path="/saksi-bitkileri" element={<SaksiBitkileri />} />
        <Route path="/cicek-buketleri" element={<CicekBuketleri />} />
        <Route path="/sukulent-kaktus" element={<SukulentKaktus />} />

        {/* BAKIM REHBERİ */}
        <Route path="/sulama-rehberi" element={<SulamaRehberi />} />
        <Route path="/isik-ihtiyaci" element={<IsikIhtiyaci />} />
        <Route path="/mevsimsel-bakim" element={<MevsimselBakim />} />

        {/* KURUMSAL SAYFALAR */}
        <Route path="/about" element={<AboutSection />} />
        <Route path="/mission-vision" element={<MisyonVizyon />} />
        <Route path="/donation" element={<Bagis />} />
        <Route path="/contact" element={<Iletisim />} />
        <Route path="/birimler" element={<Birimlerimiz />} />
        <Route path="/sayilarla-floriva" element={<SayilarlaFloriva />} />

        {/* KULLANICI */}
        <Route path="/signup" element={<Navigate to="/loginPage" replace />} />
        <Route path="/loginPage" element={<Login />} />
        <Route path="/user" element={<PrivateRoute role="user"><User profilePage /></PrivateRoute>} />

        {/* SEPET */}
        <Route path="/cart" element={<Cart />} />

        {/* ÖDEME */}
        <Route path="/payment" element={<Payment />} />

        {/* ÜRÜN DETAY */}
        <Route path="/signlePage/:id" element={<SingleProductPage />} />
        <Route path="/urun/:slug" element={<BuketDetay />} />

        {/* ADMIN */}
        <Route path="/admin" element={<PrivateRoute role="admin"><AdminSidebar /></PrivateRoute>} />
        <Route
          path="/adminEditProduct/:id"
          element={<PrivateRoute role="admin"><AdminEditProduct /></PrivateRoute>}
        />
        <Route path="*" element={
          <FlorivaSayfa baslik="404 · Sayfa bulunamadı" aciklama="Aradığınız sayfa taşınmış olabilir.">
            <Link className="button" to="/">Ana Sayfaya Dön</Link>
          </FlorivaSayfa>
        } />

      </Routes>
    </div>
  );
}
