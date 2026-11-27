import React from "react";
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { katalogUrunleri } from "../../demoKatalog";
import UrunFormu from "./UrunFormu";

export function AdminUrunDuzenle() {
  const { id } = useParams();
  const urun = useSelector(katalogUrunleri).find((item) => item.id === id);

  if (!urun) {
    return (
      <main className="container py-5">
        <h1>Ürün bulunamadı</h1>
        <Link to="/admin" state={{ adminTab: "/AdminProductList" }}>Ürün Listesine Dön</Link>
      </main>
    );
  }

  return <UrunFormu key={urun.id} urun={urun} />;
}
