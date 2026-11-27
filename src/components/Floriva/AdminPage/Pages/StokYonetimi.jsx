import React from "react";
import { useSelector } from "react-redux";
import { PiPlantBold } from "react-icons/pi";
import BarChart from "../Chart/BarChart";
import PieChart from "../Chart/PieChart";
import StockCard from "../StockCard";
import { katalogKategorileri, katalogUrunleri } from "../../demoKatalog";

const colors = ["#FC6183", "green", "#369BE0"];

export default function StokYonetimi() {
  const urunler = useSelector(katalogUrunleri);
  const kategoriler = katalogKategorileri.map(({ id, ad }) => {
    const kayitlar = urunler.filter(({ kategoriler }) => kategoriler.includes(id));
    return { ad, urun: kayitlar.length, stok: kayitlar.reduce((toplam, item) => toplam + item.stok, 0) };
  });
  const toplamStok = urunler.reduce((toplam, urun) => toplam + urun.stok, 0);
  function grafik(alan, baslik) {
    return {
      labels: kategoriler.map(({ ad }) => ad),
      datasets: [{
        label: baslik,
        data: kategoriler.map((kategori) => kategori[alan]),
        backgroundColor: colors,
        borderColor: "black",
        borderWidth: 2,
      }],
    };
  }

  return (
    <section>
      <h1>Stok Yönetimi</h1>
      <p>{urunler.length} farklı ürün · Toplam stok: {toplamStok} adet</p>
      <p>Bir ürün birden fazla kategoriye aitse her ilgili grafikte görünür. Genel toplamda bir kez sayılır.</p>
      <div className="my-4 mt-4 d-flex flex-wrap gap-5 ms-3 justify-content-center">
        {kategoriler.map(({ ad, urun, stok }, index) => (
          <StockCard key={ad} text={ad} data={`${urun} ürün · ${stok} adet`} bg={colors[index]} comp={<PiPlantBold className="fs-2 text-white" />} />
        ))}
      </div>
      <div className="d-block m-auto ms-3">
        <div className="row g-4 mt-4">
          <div className="col-md-7"><div className="shadow p-4"><h2 className="h5">Kategoriye göre stok</h2><BarChart chatData={grafik("stok", "Stok adedi")} /></div></div>
          <div className="col-md-5"><div className="shadow p-4"><h2 className="h5">Kategoriye göre ürün</h2><PieChart chatData={grafik("urun", "Ürün sayısı")} /></div></div>
        </div>
      </div>
    </section>
  );
}
