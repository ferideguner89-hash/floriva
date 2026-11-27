import React, { useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { demoTeslimatlar, hesabaAitSiparisler, siparisDurumlari, siparisKayitlari } from "../../Redux/siparis";
import { tlFiyati } from "./urunSunumu";

const tarihBicimi = new Intl.DateTimeFormat("tr-TR", { dateStyle: "medium", timeStyle: "short" });

export function SiparisTarihi({ tarih }) {
  if (!Number.isFinite(Date.parse(tarih))) return <span>Tarih bulunamadı</span>;
  return <time dateTime={tarih}>{tarihBicimi.format(new Date(tarih))}</time>;
}

export function SiparisDetayi({ siparis }) {
  return (
    <details>
      <summary>Sipariş Detayı</summary>
      <p className="my-2">Örnek teslimat: {demoTeslimatlar[siparis.teslimat]}</p>
      <ul className="list-group my-2">
        {siparis.kalemler.map(({ urunId, ad, adet, birimFiyat, araToplam }) => (
          <li key={urunId} className="list-group-item">
            <strong>{ad}</strong> · {adet} adet × {tlFiyati(birimFiyat)} · {tlFiyati(araToplam)}
          </li>
        ))}
      </ul>
    </details>
  );
}

export function SiparisGecmisi({ siparisler }) {
  if (!siparisler.length) return <p>Henüz sipariş kaydı yok.</p>;
  return siparisler.map((siparis) => (
    <article className="border rounded p-3 mb-3" key={siparis.id}>
      <h3 className="h6">Sipariş {siparis.id}</h3>
      <p><SiparisTarihi tarih={siparis.tarih} /> · {siparisDurumlari[siparis.durum]} · {tlFiyati(siparis.toplam)}</p>
      <p>{siparis.kalemler.map(({ ad, adet }) => `${ad} × ${adet}`).join(", ")}</p>
      <SiparisDetayi siparis={siparis} />
    </article>
  ));
}

export default function Siparislerim() {
  const { isAuth, loginUser } = useSelector((state) => state.AuthReducer);
  const kayitlar = useSelector(siparisKayitlari);
  const siparisler = hesabaAitSiparisler(kayitlar, isAuth && loginUser.role === "user" ? loginUser.id : null);
  const { hash, key } = useLocation();
  const baslik = useRef(null);
  useEffect(() => {
    if (hash !== "#siparislerim" || !baslik.current) return;
    baslik.current.scrollIntoView?.();
    baslik.current.focus({ preventScroll: true });
  }, [hash, key]);

  return (
    <section id="siparislerim" className="floriva-hesap__siparisler">
      <h2 className="h4 floriva-hesap__siparis-basligi" ref={baslik} tabIndex={-1}>Siparişlerim</h2>
      <p>Yerel sipariş kayıtları · Ödeme ve gerçek teslimat yapılmaz.</p>
      <SiparisGecmisi siparisler={siparisler} />
    </section>
  );
}
