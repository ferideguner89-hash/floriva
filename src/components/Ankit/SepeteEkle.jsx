import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { sepetiDegistir, sepetKayitlari } from "../../Redux/sepet";

export default function SepeteEkle({ urun, compact = false }) {
  const dispatch = useDispatch();
  const sepettekiAdet = useSelector(sepetKayitlari).find(({ id }) => id === urun.id)?.adet ?? 0;
  const [mesaj, setMesaj] = useState("");
  const [eklendi, setEklendi] = useState(false);
  const uyari = urun.stok === 0 ? "Stokta yok."
    : sepettekiAdet >= urun.stok ? "Sepetiniz stok sınırına ulaştı." : "";

  function ekle() {
    const hata = dispatch(sepetiDegistir(urun.id, 1));
    setEklendi(!hata);
    setMesaj(hata || `${urun.ad} sepete eklendi.`);
  }

  return (
    <>
      <button
        type="button"
        className={compact ? "button--flex product__button" : "button button--flex border-0"}
        disabled={Boolean(uyari)}
        title={compact ? uyari || mesaj || "Sepete Ekle" : undefined}
        aria-label={compact ? `${urun.ad} sepete ekle` : undefined}
        onClick={ekle}
      >
        <i className={compact && eklendi ? "ri-check-line" : "ri-shopping-bag-line"} aria-hidden="true" />
        {!compact && "Sepete Ekle"}
      </button>
      <span role="status" className={compact ? "visually-hidden" : "d-block mt-2"}>
        {mesaj}{!compact && mesaj && uyari ? " " : ""}{!compact && uyari}
      </span>
      {!compact && eklendi && <Link to="/cart" className="d-inline-block text-decoration-underline mt-2">Sepetimi Gör</Link>}
    </>
  );
}
