import React from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AdminUrunDuzenle } from "./AdminUrunDuzenle";
import StokYonetimi from "./StokYonetimi";
import UrunFormu from "./UrunFormu";
import { UrunListesi } from "./UrunListesi";

const bolumler = [
  { id: "liste", ad: "Ürün Listesi", url: "/admin?bolum=urunler" },
  { id: "ekle", ad: "Ürün Ekle", url: "/admin?bolum=urunler&islem=ekle" },
  { id: "stok", ad: "Stok Yönetimi", url: "/admin?bolum=urunler&islem=stok" },
];

export default function UrunYonetimi() {
  const [parametreler] = useSearchParams();
  const islem = parametreler.get("islem");
  const etkinBolum = bolumler.find(({ id }) => id === islem) ?? bolumler[0];

  let icerik = <UrunListesi />;
  if (islem === "duzenle") icerik = <AdminUrunDuzenle urunId={parametreler.get("urun")} />;
  if (islem === "ekle") icerik = <UrunFormu />;
  if (islem === "stok") icerik = <StokYonetimi />;

  return (
    <section>
      <h1>Ürün Yönetimi</h1>
      <nav className="d-flex flex-wrap gap-2 my-3" aria-label="Ürün işlemleri">
        {bolumler.map(({ id, ad, url }) => (
          <Link key={id} to={url} aria-current={etkinBolum.id === id ? "page" : undefined}
            className={etkinBolum.id === id ? "btn btn-success" : "btn btn-outline-success"}>
            {ad}
          </Link>
        ))}
      </nav>
      {icerik}
    </section>
  );
}
