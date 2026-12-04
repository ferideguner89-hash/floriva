import React from "react";
import { useSelector } from "react-redux";
import { Bar } from "react-chartjs-2";
import { BarElement, CategoryScale, Chart as ChartJS, LinearScale, Tooltip } from "chart.js";
import FlorivaSayfa from "./FlorivaSayfa";
import { katalogKategorileri, katalogSonucu, katalogUrunleri } from "./demoKatalog";
import { kurumsalSayfa } from "../../Redux/kurumsalIcerik";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

const rehberAlanlari = [
  ["Sulama Rehberi", "bakimSulama"],
  ["Işık İhtiyacı", "bakimIsik"],
  ["Mevsimsel Bakım", "bakimMevsim"],
];

function Grafik({ baslik, etiketler, degerler }) {
  const stil = getComputedStyle(document.body);
  const yazi = stil.getPropertyValue("--title-color").trim() || "#24352d";
  const renk = stil.getPropertyValue("--first-color").trim() || "#4b8065";
  const data = {
    labels: etiketler,
    datasets: [{ data: degerler, backgroundColor: renk, borderRadius: 5, maxBarThickness: 38 }],
  };
  const options = {
    indexAxis: "y",
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { enabled: true } },
    scales: {
      x: { beginAtZero: true, ticks: { precision: 0, color: yazi }, grid: { color: `${yazi}22` } },
      y: { ticks: { color: yazi }, grid: { display: false } },
    },
  };
  return (
    <section className="floriva-panel h-100">
      <h2 className="h5">{baslik}</h2>
      <div style={{ position: "relative", height: "clamp(13rem, 30vw, 20rem)" }}>
        <Bar role="img" aria-label={baslik} data={data} options={options} />
      </div>
      <ul className="visually-hidden">
        {etiketler.map((etiket, index) => <li key={etiket}>{etiket}: {degerler[index]}</li>)}
      </ul>
    </section>
  );
}

export default function SayilarlaFloriva() {
  const urunler = useSelector(katalogUrunleri);
  const kategoriler = katalogKategorileri.map(({ id, ad }) => [ad, katalogSonucu(urunler, [id])]);
  const sulama = useSelector(kurumsalSayfa("bakimSulama"));
  const isik = useSelector(kurumsalSayfa("bakimIsik"));
  const mevsim = useSelector(kurumsalSayfa("bakimMevsim"));
  const rehberler = rehberAlanlari.map(([ad], index) => [ad, [sulama, isik, mevsim][index]]);
  const toplamUrun = katalogSonucu(urunler, []).length;
  const rehberSayisi = rehberler.filter(([, sayfa]) => sayfa).length;
  return (
    <FlorivaSayfa baslik="Sayılarla Floriva" aciklama={`Katalogda ${toplamUrun} yayındaki ürün ve ${rehberSayisi} bakım rehberi bulunuyor.`}>
      <div className="row g-3">
        <div className="col-lg-6"><Grafik baslik="Kategorilere göre ürün sayısı" etiketler={kategoriler.map(([ad]) => ad)} degerler={kategoriler.map(([, veri]) => veri.length)} /></div>
        <div className="col-lg-6"><Grafik baslik="Bakım rehberlerinin konu dağılımı" etiketler={rehberler.filter(([, sayfa]) => sayfa).map(([ad]) => ad)} degerler={rehberler.filter(([, sayfa]) => sayfa).map(() => 1)} /></div>
      </div>
      <p className="mt-3 mb-0">Birden fazla kategoriye ait ürünler genel toplamda bir kez sayılır.</p>
    </FlorivaSayfa>
  );
}
