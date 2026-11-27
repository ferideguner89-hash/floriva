import React from "react";
import { Link, Navigate, Route, Routes, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import FlorivaSayfa from "../components/Floriva/FlorivaSayfa";

import AnaSayfa from "../components/Floriva/AnaSayfa";
import Duyurular from "../components/Floriva/Duyurular/Duyurular";
import UrunKatalogu from "../components/Floriva/UrunKatalogu";
import Hakkimizda from "../components/Floriva/Hakkimizda";

import SaksiBitkileri from "../components/Floriva/SaksiBitkileri";
import CicekBuketleri from "../components/Floriva/CicekBuketleri";
import SukulentKaktus from "../components/Floriva/SukulentKaktus";

import SulamaRehberi from "../components/Floriva/SulamaRehberi";
import IsikIhtiyaci from "../components/Floriva/IsikIhtiyaci";
import MevsimselBakim from "../components/Floriva/MevsimselBakim";

import MisyonVizyon from "../components/Floriva/MisyonVizyon";
import Bagis from "../components/Floriva/Bagis";
import Iletisim from "../components/Floriva/Iletisim";
import Birimlerimiz from "../components/Floriva/Birimlerimiz";
import SayilarlaFloriva from "../components/Floriva/SayilarlaFloriva";

import YonetimPaneli from "../components/Floriva/AdminPage/YonetimPaneli";
import Giris from "../components/Floriva/Giris";
import BuketDetay from "../components/Floriva/BuketDetay";
import { katalogUrunleri } from "../components/Floriva/demoKatalog";
import KullaniciHesabi from "../components/Floriva/KullaniciHesabi";
import Sepet from "../components/Floriva/Sepet";

import PrivateRoute from "./PrivateRoute";

import SiparisOzeti from "../components/Payment/SiparisOzeti";

import { EskiUrunDuzenlemeYolu } from "../components/Floriva/AdminPage/Pages/AdminUrunDuzenle";

function EskiUrunYolu() {
  const { id } = useParams();
  const urun = useSelector(katalogUrunleri).find((kayit) => kayit.yayinda && (kayit.id === id || kayit.slug === id));
  return <Navigate replace to={urun ? `/urun/${encodeURIComponent(urun.slug)}` : "/products"} />;
}

export default function AllRoutes() {
  return (
    <div>
      <Routes>

        {/* ANA SAYFA */}
        <Route path="/" element={<AnaSayfa />} />
        <Route path="/duyurular" element={<Duyurular />} />

        {/* ÜRÜNLER */}
        <Route path="/products" element={<UrunKatalogu />} />
        <Route path="/saksi-bitkileri" element={<SaksiBitkileri />} />
        <Route path="/cicek-buketleri" element={<CicekBuketleri />} />
        <Route path="/sukulent-kaktus" element={<SukulentKaktus />} />

        {/* BAKIM REHBERİ */}
        <Route path="/sulama-rehberi" element={<SulamaRehberi />} />
        <Route path="/isik-ihtiyaci" element={<IsikIhtiyaci />} />
        <Route path="/mevsimsel-bakim" element={<MevsimselBakim />} />

        {/* KURUMSAL SAYFALAR */}
        <Route path="/about" element={<Hakkimizda />} />
        <Route path="/mission-vision" element={<MisyonVizyon />} />
        <Route path="/donation" element={<Bagis />} />
        <Route path="/contact" element={<Iletisim />} />
        <Route path="/birimler" element={<Birimlerimiz />} />
        <Route path="/sayilarla-floriva" element={<SayilarlaFloriva />} />

        {/* KULLANICI */}
        <Route path="/signup" element={<Navigate to="/loginPage" replace />} />
        <Route path="/loginPage" element={<Giris />} />
        <Route path="/user" element={<PrivateRoute role="user"><KullaniciHesabi profilePage /></PrivateRoute>} />

        {/* SEPET */}
        <Route path="/cart" element={<Sepet />} />

        {/* ÖDEME */}
        <Route path="/payment" element={<SiparisOzeti />} />

        {/* ÜRÜN DETAY */}
        <Route path="/signlePage/:id" element={<EskiUrunYolu />} />
        <Route path="/urun/:slug" element={<BuketDetay />} />

        {/* ADMIN */}
        <Route path="/admin" element={<PrivateRoute role="admin"><YonetimPaneli /></PrivateRoute>} />
        <Route
          path="/adminEditProduct/:id"
          element={<PrivateRoute role="admin"><EskiUrunDuzenlemeYolu /></PrivateRoute>}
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
