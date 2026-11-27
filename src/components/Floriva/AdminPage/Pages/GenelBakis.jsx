import React from "react";
import { useSelector } from "react-redux";
import { AiOutlineEye } from "react-icons/ai";
import { BsCartCheckFill, BsCashCoin } from "react-icons/bs";
import { GoCodeReview } from "react-icons/go";
import { FaUsers, FaBoxes } from "react-icons/fa";
import LineChart from "../Chart/LineChart";
import DashCard from "../DashCard";
import PolarChart from "../Chart/PolarChart";
import { siparisKayitlari } from "../../../../Redux/siparis";
import { siparisIstatistikleri } from "../../../../Redux/siparisIstatistikleri";
import { katalogUrunleri } from "../../demoKatalog";
import { tlFiyati } from "../../urunSunumu";
import { yerelHesaplar } from "../../../../Redux/AuthRouter/demoSession";

const colors = ["#FFCE54", "#FC6183", "teal", "blue", "#528663"];
function grafik(veri, label) {
  return {
    labels: veri.map(({ ad }) => ad),
    datasets: [{ label, data: veri.map(({ adet }) => adet), backgroundColor: colors, borderColor: "#6FCCCC", borderWidth: 2 }],
  };
}

export default function GenelBakis() {
  const urunler = useSelector(katalogUrunleri);
  const siparisler = useSelector(siparisKayitlari);
  const { siparisSayisi, bekleyen, toplam, durumlar, aylar } = siparisIstatistikleri(siparisler);
  const stok = urunler.reduce((sum, urun) => sum + urun.stok, 0);

  return (
    <section>
      <h2>Genel Bakış</h2>
      <p>Yerel sipariş kayıtları · Genel tutara iptal edilen siparişler dahil edilmez.</p>
      <div className="mt-4 d-flex flex-wrap gap-3 ms-3 justify-content-center">
        <DashCard text="Toplam Ürün" data={urunler.length} bg={colors[0]} comp={<AiOutlineEye className="fs-2 text-white" />} />
        <DashCard text="Kayıtlı Hesap" data={yerelHesaplar.length} bg={colors[4]} comp={<FaUsers className="fs-2 text-white" />} />
        <DashCard text="Toplam Sipariş" data={siparisSayisi} bg={colors[1]} comp={<BsCartCheckFill className="fs-2 text-white" />} />
        <DashCard text="Bekleyen Sipariş" data={bekleyen} bg={colors[2]} comp={<GoCodeReview className="fs-2 text-white" />} />
        <DashCard text="İptal Dışı Sipariş Tutarı" data={tlFiyati(toplam)} bg={colors[3]} comp={<BsCashCoin className="fs-2 text-white" />} />
        <DashCard text="Toplam Stok Adedi" data={stok} bg={colors[2]} comp={<FaBoxes className="fs-2 text-white" />} />
      </div>
      {siparisSayisi > 0 ? (
        <div className="row g-3 mt-3 justify-content-center">
          <div className="col-md-4"><div className="shadow bg-white rounded p-4"><PolarChart chatData={grafik(durumlar, "Sipariş durumu")} /></div></div>
          {aylar.length > 0 && <div className="col-md-7"><div className="shadow bg-white rounded p-4"><LineChart chatData={grafik(aylar, "Aylara göre sipariş")} /></div></div>}
        </div>
      ) : <p className="mt-4">Henüz sipariş kaydı yok.</p>}
    </section>
  );
}
