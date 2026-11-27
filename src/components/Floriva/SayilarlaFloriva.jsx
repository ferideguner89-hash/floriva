import React from "react";
import FlorivaSayfa from "./FlorivaSayfa";
import { useSelector } from "react-redux";
import { katalogKategorileri, katalogSonucu, katalogUrunleri } from "./demoKatalog";

const rehberler = ["Sulama", "Işık", "Mevsimsel bakım"];

function Grafik({ baslik, etiketler, degerler, birim }) {
  const olcek = Math.max(1, ...degerler);
  return (
    <section className="floriva-panel h-100">
      <h2 className="h5">{baslik}</h2>
      <dl className="floriva-grafik mb-0 mt-3">
        {etiketler.map((etiket, index) => (
          <div key={etiket} className="floriva-grafik__satir">
            <dt>{etiket}</dt>
            <dd className="mb-0">{degerler[index]} {birim}</dd>
            <span aria-hidden="true" className="floriva-grafik__zemin">
              <span className="floriva-grafik__cubuk" style={{ width: `${degerler[index] / olcek * 100}%` }} />
            </span>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default function SayilarlaFloriva() {
  const urunler = useSelector(katalogUrunleri);
  const kategoriler = katalogKategorileri.map(({ id, ad }) => [ad, katalogSonucu(urunler, [id])]);
  const urunSayisi = katalogSonucu(urunler, []).length;
  return (
    <FlorivaSayfa baslik="Sayılarla Floriva" aciklama={`Kategori sayfalarında ${urunSayisi} farklı ürün ve ${rehberler.length} bakım rehberi var.`}>
      <div className="row g-3">
        <div className="col-lg-6"><Grafik baslik="Kategorilere göre ürün sayısı" etiketler={kategoriler.map(([ad]) => ad)} degerler={kategoriler.map(([, veri]) => veri.length)} birim="ürün" /></div>
        <div className="col-lg-6"><Grafik baslik="Bakım rehberlerinin konu dağılımı" etiketler={rehberler} degerler={rehberler.map(() => 1)} birim="rehber" /></div>
      </div>
      <p className="mt-3 mb-0">Birden fazla kategoriye ait ürünler genel toplamda bir kez sayılır.</p>
    </FlorivaSayfa>
  );
}
