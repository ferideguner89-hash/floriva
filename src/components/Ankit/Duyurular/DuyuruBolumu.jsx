import React from "react";
import { Link } from "react-router-dom";
import DuyuruListesi from "./DuyuruListesi";
import { useSelector } from "react-redux";
import { duyuruListesi, enAzDuyuru } from "../../../Redux/duyurular";

export default function DuyuruBolumu() {
  const duyurular = useSelector(duyuruListesi);
  return (
    <section className="section container" aria-labelledby="duyuru-bolumu-baslik">
      <h2 className="section__title-center" id="duyuru-bolumu-baslik">
        Duyurular ve Kampanyalar
      </h2>
      <DuyuruListesi duyurular={duyurular.slice(0, enAzDuyuru)} />
      <div className="text-center mt-4">
        <Link className="button" to="/duyurular">Daha Fazla</Link>
      </div>
    </section>
  );
}
