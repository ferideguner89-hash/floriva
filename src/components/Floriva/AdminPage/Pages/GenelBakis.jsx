import React from "react";
import { useSelector } from "react-redux";
import { BsCartCheckFill, BsCashCoin } from "react-icons/bs";
import { FaBoxes, FaClock } from "react-icons/fa";
import FlorivaGrafigi from "../Chart/FlorivaGrafigi";
import DashCard from "../DashCard";
import { siparisKayitlari } from "../../../../Redux/siparis";
import { siparisIstatistikleri } from "../../../../Redux/siparisIstatistikleri";
import { katalogUrunleri } from "../../demoKatalog";
import { tlFiyati } from "../../urunSunumu";
import { kategoriStokOzeti } from "./StokYonetimi";

const kartRengi = "#3e6553";
const grafikRenkleri = ["#3e6553", "#528663", "#7da88b", "#a7c6ae", "#d0dfd4"];

export default function GenelBakis() {
  const urunler = useSelector(katalogUrunleri);
  const siparisler = useSelector(siparisKayitlari);
  const { siparisSayisi, bekleyen, toplam, durumlar, aylar } = siparisIstatistikleri(siparisler);
  const toplamStok = urunler.reduce((sum, urun) => sum + urun.stok, 0);
  const kategoriStoklari = kategoriStokOzeti(urunler);

  return (
    <section>
      <h1>Genel Bakış</h1>
      <div className="my-4 d-flex flex-wrap gap-3 justify-content-center">
        <DashCard text="Toplam Sipariş" data={siparisSayisi} bg={kartRengi} comp={<BsCartCheckFill className="fs-2 text-white" aria-hidden="true" />} />
        <DashCard text="Bekleyen Sipariş" data={bekleyen} bg={kartRengi} comp={<FaClock className="fs-2 text-white" aria-hidden="true" />} />
        <DashCard text="Sipariş Tutarı (İptal Hariç)" data={tlFiyati(toplam)} bg={kartRengi} comp={<BsCashCoin className="fs-2 text-white" aria-hidden="true" />} />
        <DashCard text="Toplam Stok Adedi" data={toplamStok} bg={kartRengi} comp={<FaBoxes className="fs-2 text-white" aria-hidden="true" />} />
      </div>
      <div className="row g-3">
        <div className="col-md-6">
          <section className="shadow rounded p-3 h-100">
            <h2 className="h5">Kategoriye Göre Stok</h2>
            <FlorivaGrafigi tur="cubuk" satirlar={kategoriStoklari} olcum="stok" baslik="Kategoriye göre stok adedi" renkler={grafikRenkleri} kenarRengi={kartRengi} />
          </section>
        </div>
        <div className="col-md-6">
          <section className="shadow rounded p-3 h-100">
            <h2 className="h5">Sipariş Durumları</h2>
            {!siparisSayisi && <p>Henüz sipariş kaydı yok.</p>}
            <FlorivaGrafigi tur="cubuk" satirlar={durumlar} baslik="Duruma göre sipariş sayısı" renkler={grafikRenkleri} kenarRengi={kartRengi} />
          </section>
        </div>
        {aylar.length > 0 && (
          <div className="col-12">
            <section className="shadow rounded p-3">
              <h2 className="h5">Aylık Sipariş Tutarı</h2>
              <FlorivaGrafigi tur="cizgi" satirlar={aylar} olcum="tutar" baslik="Aylık sipariş tutarı (TL, iptal hariç)" renkler={[kartRengi]} kenarRengi={kartRengi} />
            </section>
          </div>
        )}
      </div>
    </section>
  );
}
