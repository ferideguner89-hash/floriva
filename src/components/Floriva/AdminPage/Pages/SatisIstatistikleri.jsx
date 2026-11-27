import React from "react";
import { useSelector } from "react-redux";
import RadarChart from "../Chart/RadarChart";
import LineChart from "../Chart/LineChart";
import PolarChart from "../Chart/PolarChart";
import { siparisKayitlari } from "../../../../Redux/siparis";
import { siparisIstatistikleri } from "../../../../Redux/siparisIstatistikleri";
import { katalogKategorileri } from "../../demoKatalog";
import { tlFiyati } from "../../urunSunumu";

function grafik(veri, label, alan = "adet") {
  return {
    labels: veri.map(({ ad }) => ad),
    datasets: [{
      label, data: veri.map((item) => item[alan]),
      backgroundColor: ["#FC6183", "#528663", "#FFCE54", "#369BE0", "#6FCCCC"],
      borderColor: "#6FCCCC", borderWidth: 2,
    }],
  };
}

export default function SatisIstatistikleri() {
  const siparisler = useSelector(siparisKayitlari);
  const { aylar, durumlar, urunler, kategoriler, toplam } = siparisIstatistikleri(siparisler);
  const kategoriVerisi = katalogKategorileri.map(({ id, ad }) => ({
    ad, adet: kategoriler.find((item) => item.id === id)?.adet ?? 0,
  }));
  const diger = kategoriler.filter(({ id }) => !katalogKategorileri.some((kategori) => kategori.id === id))
    .reduce((sum, { adet }) => sum + adet, 0);
  if (diger) kategoriVerisi.push({ ad: "Diğer", adet: diger });

  return (
    <section>
      <h1>Satış İstatistikleri</h1>
      <p>Yerel sipariş kayıtları · İptal edilenler tutar ve ürün adedi hesaplarına dahil edilmez.</p>
      <p>İptal edilmeyen siparişlerin toplam tutarı: <strong>{tlFiyati(toplam)}</strong></p>
      {!siparisler.length && <p>Henüz sipariş yok.</p>}
      <div className="row g-3">
        <div className="col-md-6"><section className="shadow rounded p-3 h-100">
          <h2 className="h5">Aylara Göre Sipariş Sayısı</h2>
          <LineChart chatData={grafik(aylar, "Sipariş sayısı")} />
        </section></div>
        <div className="col-md-6"><section className="shadow rounded p-3 h-100">
          <h2 className="h5">Aylara Göre Sipariş Tutarları</h2>
          <LineChart chatData={grafik(aylar, "Sipariş tutarı (TL)", "tutar")} />
        </section></div>
        <div className="col-md-6"><section className="shadow rounded p-3 h-100">
          <h2 className="h5">Sipariş Durumlarının Dağılımı</h2>
          <PolarChart chatData={grafik(durumlar, "Sipariş sayısı")} />
        </section></div>
        <div className="col-md-6"><section className="shadow rounded p-3 h-100">
          <h2 className="h5">Birincil Kategoriye Göre Ürün Adedi</h2>
          <RadarChart chatData={grafik(kategoriVerisi, "Ürün adedi")} />
        </section></div>
      </div>
      {aylar.length > 0 && (
        <div className="table-responsive mt-4">
          <table className="table">
            <caption>Aylık sipariş özeti</caption>
            <thead><tr><th scope="col">Ay</th><th scope="col">Sipariş Sayısı</th><th scope="col">Tutar</th></tr></thead>
            <tbody>{aylar.map(({ ad, adet, tutar }) => <tr key={ad}><th scope="row">{ad}</th><td>{adet}</td><td>{tlFiyati(tutar)}</td></tr>)}</tbody>
          </table>
        </div>
      )}
      <h2 className="h5 mt-4">En Çok Sipariş Edilen Ürünler</h2>
      {urunler.length ? (
        <ul className="list-group">
          {urunler.slice(0, 5).map(({ ad, adet }, index) => (
            <li key={index} className="list-group-item">{ad} · {adet} adet</li>
          ))}
        </ul>
      ) : <p>Sipariş edilen ürün adedi: 0</p>}
    </section>
  );
}
