import React from "react";
import { useSelector } from "react-redux";
import { kurumsalSayfa } from "../../Redux/kurumsalIcerik";
import { useDosyaUrl } from "./Duyurular/duyuruDosyalari";
import BakimRehberiDuzeni, { BakimBolumu, BakimKartlari } from "./BakimRehberiDuzeni";

const sulamaKartlari = [
  {
    baslik: "Orkide (Phalaenopsis)",
    ikon: "ri-plant-line",
    icerik: "Kabuklu yetiştirme ortamı kurumaya yaklaşınca oda sıcaklığında suyla sulayın. Suyu tamamen süzdürün ve yaprakların birleştiği yerde su bırakmayın.",
  },
  {
    baslik: "Sukulent",
    ikon: "ri-leaf-line",
    icerik: "Toprak tamamen kuruduğunda sulayın. Suyun saksı deliklerinden akmasını bekleyin ve bir sonraki sulamaya kadar toprağın yeniden kurumasına izin verin.",
  },
  {
    baslik: "Kaktüs",
    ikon: "ri-sun-line",
    icerik: "Çöl kaktüslerinde toprak tamamen kuruyunca sulayın. Daha az ışık alan serin kış koşullarında arayı uzatın. Yılbaşı kaktüsü gibi tropik türlerin ihtiyacı farklıdır.",
  },
  {
    baslik: "Aloe vera",
    ikon: "ri-drop-line",
    icerik: "Su depolayan yaprakları sayesinde toprağın iyice kurumasını tolere eder. Drenajlı bir saksı kullanın ve sulamadan sonra tabakta kalan suyu boşaltın.",
  },
  {
    baslik: "Monstera ve kauçuk bitkisi",
    ikon: "ri-plant-line",
    icerik: "Toprağın üst birkaç santimi kuruduğunda alt katmanın nemini de kontrol edin. Toprak hâlâ çok ıslaksa sulamayı erteleyin.",
  },
  {
    baslik: "Barış çiçeği",
    ikon: "ri-leaf-line",
    icerik: "Toprağın yüzeyi kurumaya başladığında kontrol edin. Köklerin bulunduğu ortamı hafif nemli tutun ve saksının suda beklemesini önleyin.",
  },
];

const belirtiler = [
  {
    baslik: "Fazla sulama",
    ikon: "ri-error-warning-line",
    icerik: "Toprak uzun süre ıslak kalıyorsa, yapraklar sararıyor veya bitki ıslak toprakta soluyorsa kökler zarar görüyor olabilir. Yumuşak ve koyulaşmış kökler çürümeye işaret edebilir.",
  },
  {
    baslik: "Susuzluk",
    ikon: "ri-drop-line",
    icerik: "Kuru toprakla birlikte yaprakların sarkması, kenarların kuruyup gevrekleşmesi veya sukulent yapraklarının buruşması susuzluk belirtisi olabilir. Sulamadan önce toprağı kontrol edin.",
  },
];

export default function SulamaRehberi() {
  const sayfa = useSelector(kurumsalSayfa("bakimSulama"));
  const gorsel = useDosyaUrl(sayfa.yuklenenGorsel?.blob, sayfa.gorsel) ?? sayfa.gorsel;
  return (
    <BakimRehberiDuzeni
      baslik={sayfa.baslik}
      gorsel={gorsel}
      alt="Saksıda beyaz orkide"
      giris={
        <>
          <p>{sayfa.aciklama}</p>
          <p className="mb-0">{sayfa.metin}</p>
        </>
      }
    >
      <BakimBolumu baslik="Bitkinize göre sulama">
        <p>Sulama sıklığı mevsime, toprak nemine, ışığa, sıcaklığa ve saksının yapısına bağlıdır. Sıcak ve aydınlık bir odada toprak daha çabuk kuruyabilir. Sabit bir takvim yerine toprağın ve bitkinin durumunu izleyin.</p>
        <BakimKartlari kartlar={sulamaKartlari} />
      </BakimBolumu>
      <BakimBolumu baslik="Bitkiniz ne anlatıyor?">
        <BakimKartlari kartlar={belirtiler} sutun="row-cols-lg-2" />
      </BakimBolumu>
      <BakimBolumu baslik="Pratik sulama ipuçları">
        <ul className="floriva-bakim__ipuclari ps-5 mb-0">
          <li>Parmağınızla toprağın üst katmanını kontrol edin. Gerekirse saksıyı kaldırıp ağırlığını da karşılaştırın.</li>
          <li>Suyu toprağa yavaşça verin. Drenaj deliklerinden akan suyu saksı tabağında biriktirmeyin.</li>
          <li>Solgunluk hem susuzlukta hem kökler uzun süre ıslak kaldığında görülebilir. Önce toprağın nemini kontrol edin.</li>
        </ul>
      </BakimBolumu>
    </BakimRehberiDuzeni>
  );
}
