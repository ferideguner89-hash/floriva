import React from "react";
import FlorivaGrafigi from "../Chart/FlorivaGrafigi";
import { useSelector } from "react-redux";
import { PiPlantBold } from "react-icons/pi";
import DashCard from "../DashCard";
import { katalogKategorileri, katalogUrunleri } from "../../demoKatalog";

const colors = ["#3e6553", "#73a07e", "#a4bc9b"];

export function kategoriStokOzeti(urunler) {
  return katalogKategorileri.map(({ id, ad }) => {
    const kayitlar = urunler.filter(({ kategoriler }) => kategoriler.includes(id));
    return { ad, urun: kayitlar.length, stok: kayitlar.reduce((toplam, item) => toplam + item.stok, 0) };
  });
}

export default function StokYonetimi() {
  const urunler = useSelector(katalogUrunleri);
  const kategoriler = kategoriStokOzeti(urunler);
  const toplamStok = urunler.reduce((toplam, urun) => toplam + urun.stok, 0);

  return (
    <section>
      <h2>Stok Yönetimi</h2>
      <p>{urunler.length} farklı ürün · Toplam stok: {toplamStok} adet</p>
      <p>Bir ürün birden fazla kategoriye aitse her ilgili grafikte görünür. Genel toplamda bir kez sayılır.</p>
      <div className="admin-metrics">
        {kategoriler.map(({ ad, urun, stok }) => (
          <DashCard key={ad} text={ad} data={`${urun} ürün · ${stok} adet`} comp={<PiPlantBold />} />
        ))}
      </div>
      <div className="d-block m-auto ms-3">
        <div className="row g-4 mt-4">
          <div className="col-md-7"><div className="admin-chart"><h3 className="h5">Kategoriye göre stok</h3><FlorivaGrafigi tur="cubuk" satirlar={kategoriler} olcum="stok" baslik="Stok adedi" renkler={colors} kenarRengi="black" /></div></div>
          <div className="col-md-5"><div className="admin-chart"><h3 className="h5">Kategoriye göre ürün</h3><FlorivaGrafigi tur="pasta" satirlar={kategoriler} olcum="urun" baslik="Ürün sayısı" renkler={colors} kenarRengi="black" /></div></div>
        </div>
      </div>
    </section>
  );
}
