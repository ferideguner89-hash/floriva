import React from "react";
import { Route, Routes } from "react-router-dom";

import Home from "../components/Ankit/Home";
import ProductSection from "../components/Ankit/ProductSection";
import AboutSection from "../components/Ankit/AboutSection";

import SaksiBitkileri from "../components/Ankit/SaksiBitkileri";
import CicekBuketleri from "../components/Ankit/CicekBuketleri";
import SukulentKaktus from "../components/Ankit/SukulentKaktus";

import SulamaRehberi from "../components/Ankit/SulamaRehberi";
import IsikIhtiyaci from "../components/Ankit/IsikIhtiyaci";
import MevsimselBakim from "../components/Ankit/MevsimselBakim";

import MisyonVizyon from "../components/Ankit/MisyonVizyon";
import Bagis from "../components/Ankit/Bagis";
import Iletisim from "../components/Ankit/Iletisim";

import AdminSidebar from "../components/Ankit/AdminPage/AdminSidebar";
import Login from "../components/Ankit/Login";
import Signup from "../components/Ankit/Signup";
import SingleProductPage from "../components/Ankit/SingleProductPage";
import User from "../components/Ankit/User";
import Cart from "../components/Ankit/Cart";

import PrivateRoute from "./PrivateRoute";

import Payment from "../components/Payment/Payment";

import { AdminEditProduct } from "../components/Ankit/AdminPage/Pages/AdminEditProduct";

export default function AllRoutes() {
  return (
    <div>
      <Routes>

        {/* ANA SAYFA */}
        <Route path="/" element={<Home />} />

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

        {/* KULLANICI */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/loginPage" element={<Login />} />
        <Route path="/user" element={<User />} />

        {/* SEPET */}
        <Route
          path="/cart"
          element={
            <PrivateRoute>
              <Cart />
            </PrivateRoute>
          }
        />

        {/* ÖDEME */}
        <Route path="/payment" element={<Payment />} />

        {/* ÜRÜN DETAY */}
        <Route path="/signlePage/:id" element={<SingleProductPage />} />

        {/* ADMIN */}
        <Route path="/admin" element={<AdminSidebar />} />
        <Route
          path="/adminEditProduct/:id"
          element={<AdminEditProduct />}
        />

      </Routes>
    </div>
  );
}