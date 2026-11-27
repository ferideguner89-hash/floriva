import React from "react";
import { Bar, Line, Pie, PolarArea, Radar } from "react-chartjs-2";
import "chart.js/auto";

const grafikTurleri = {
  cubuk: Bar,
  cizgi: Line,
  pasta: Pie,
  kutupsal: PolarArea,
  radar: Radar,
};

export default function FlorivaGrafigi({ tur, satirlar, olcum = "adet", baslik, renkler, kenarRengi = "#6FCCCC" }) {
  const Grafik = grafikTurleri[tur];
  const veri = {
    labels: satirlar.map(({ ad }) => ad),
    datasets: [{
      label: baslik,
      data: satirlar.map((satir) => satir[olcum]),
      backgroundColor: renkler,
      borderColor: kenarRengi,
      borderWidth: 2,
    }],
  };

  return (
    <div>
      <Grafik data={veri} role="img" aria-label={baslik} />
    </div>
  );
}
