import React from "react";
import FlorivaGrafigi from "../Chart/FlorivaGrafigi";
import { useSelector } from "react-redux";
import { PiPlantBold } from "react-icons/pi";
import StockCard from "../StockCard";
import { katalogKategorileri, katalogUrunleri } from "../../demoKatalog";

const colors = ["#FC6183", "green", "#369BE0"];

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
      <div className="my-4 mt-4 d-flex flex-wrap gap-5 ms-3 justify-content-center">
        {kategoriler.map(({ ad, urun, stok }, index) => (
          <StockCard key={ad} text={ad} data={`${urun} ürün · ${stok} adet`} bg={colors[index]} comp={<PiPlantBold className="fs-2 text-white" />} />
        ))}
      </div>
      <div className="d-block m-auto ms-3">
        <div className="row g-4 mt-4">
          <div className="col-md-7"><div className="shadow p-4"><h3 className="h5">Kategoriye göre stok</h3><FlorivaGrafigi tur="cubuk" satirlar={kategoriler} olcum="stok" baslik="Stok adedi" renkler={colors} kenarRengi="black" /></div></div>
          <div className="col-md-5"><div className="shadow p-4"><h3 className="h5">Kategoriye göre ürün</h3><FlorivaGrafigi tur="pasta" satirlar={kategoriler} olcum="urun" baslik="Ürün sayısı" renkler={colors} kenarRengi="black" /></div></div>
        </div>
      </div>
    </section>
  );
}
