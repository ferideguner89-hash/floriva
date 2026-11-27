import React, { useEffect } from "react";
import DuyuruListesi from "./DuyuruListesi";
import { useSelector } from "react-redux";
import { duyuruListesi } from "../../../Redux/duyurular";

export default function Duyurular() {
  const duyurular = useSelector(duyuruListesi);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="section container mt-5 pb-5">
      <h1 className="section__title-center">Duyurular ve Kampanyalar</h1>
      <DuyuruListesi duyurular={duyurular} />
    </main>
  );
}
