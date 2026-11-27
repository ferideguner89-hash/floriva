import React from "react";
import { useSelector } from "react-redux";
import { Link, Navigate, useParams } from "react-router-dom";
import { katalogUrunleri } from "../../demoKatalog";
import UrunFormu from "./UrunFormu";

export function EskiUrunDuzenlemeYolu() {
  const { id } = useParams();
  return <Navigate to={urunDuzenlemeYolu(id)} replace />;
}

export function urunDuzenlemeYolu(id) {
  return `/admin?bolum=urunler&islem=duzenle&urun=${encodeURIComponent(id)}`;
}

export function AdminUrunDuzenle({ urunId }) {
  const urun = useSelector(katalogUrunleri).find((item) => item.id === urunId);

  if (!urun) {
    return (
      <section>
        <h2>Ürün bulunamadı</h2>
        <Link to="/admin?bolum=urunler">Ürün Listesine Dön</Link>
      </section>
    );
  }

  return <UrunFormu key={urun.id} urun={urun} />;
}
