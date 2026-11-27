import React, { useState } from "react";
import styled from "styled-components";
import { AiFillDelete, AiOutlineMinusCircle, AiOutlinePlusCircle } from "react-icons/ai";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { sepetiDegistir, sepetKayitlari, sepetOzeti } from "../../Redux/sepet";
import { katalogUrunleri } from "./demoKatalog";
import { tlFiyati } from "./urunSunumu";

export default function Sepet() {
  const kayitlar = useSelector(sepetKayitlari);
  const urunler = useSelector(katalogUrunleri);
  const { satirlar, uygunSatirlar, toplam } = sepetOzeti(kayitlar, urunler);
  const dispatch = useDispatch();
  const [bildirim, setBildirim] = useState("");

  function degistir(id, fark) {
    setBildirim(dispatch(sepetiDegistir(id, fark)));
  }

  return (
    <DIV className="container mt-5 pt-5 pb-5">
      <h1 className="h3">Alışveriş Sepeti</h1>
      {!satirlar.length ? (
        <section className="sepet-bos mt-4 p-4 text-center">
          <i className="ri-shopping-bag-line fs-2" aria-hidden="true" />
          <h2 className="h4">Sepetiniz boş</h2>
          <Link className="button mt-2" to="/products">Alışverişe Dön</Link>
        </section>
      ) : (
        <div className="row g-4">
          <div className="col-lg-9">
            <p className="mb-2">{satirlar.reduce((sum, { adet }) => sum + adet, 0)} ürün</p>
            {bildirim && <p role="alert">{bildirim}</p>}
            <div className="table-responsive">
              <table className="table align-middle headerTable">
                <thead className="sepet-baslik"><tr>
                  <th scope="col">Görsel</th><th scope="col">Ürün</th><th scope="col">Birim Fiyat</th>
                  <th scope="col">Adet</th><th scope="col">Ara Toplam</th><th scope="col">İşlem</th>
                </tr></thead>
                <tbody>
                  {satirlar.map(({ id, adet, urun, uyari, kurus }) => {
                    const ad = urun?.ad ?? "Kaldırılmış ürün";
                    return (
                      <tr key={id}>
                        <td>{urun ? <img src={urun.gorsel} alt="" /> : "—"}</td>
                        <th scope="row">
                          {urun?.yayinda ? <Link to={`/urun/${urun.slug}`}>{ad}</Link> : ad}
                          {uyari && <small className="d-block mt-1" role="status">{uyari}</small>}
                        </th>
                        <td>{urun ? tlFiyati(urun.fiyat) : "—"}</td>
                        <td>
                          <div className="d-inline-flex align-items-center gap-1">
                            <button type="button" className="btn btn-sm btn-outline-success" disabled={adet <= 1}
                              aria-label={`${ad} adedini azalt`} onClick={() => degistir(id, -1)}><AiOutlineMinusCircle aria-hidden="true" /></button>
                            <span aria-label="Sepetteki adet">{adet}</span>
                            <button type="button" className="btn btn-sm btn-outline-success" disabled={!urun?.yayinda || adet >= urun.stok}
                              title={urun?.yayinda && adet >= urun.stok ? "Stok sınırına ulaşıldı" : undefined}
                              aria-label={`${ad} adedini artır`} onClick={() => degistir(id, 1)}><AiOutlinePlusCircle aria-hidden="true" /></button>
                          </div>
                        </td>
                        <td>{uyari ? "—" : tlFiyati(kurus / 100)}</td>
                        <td><button type="button" className="btn btn-sm btn-outline-success" aria-label={`${ad} sepetten kaldır`}
                          onClick={() => degistir(id, null)}><AiFillDelete aria-hidden="true" /></button></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <Link to="/products" className="button mt-2">Alışverişe Dön</Link>
          </div>
          <aside className="col-lg-3">
            <div className="sepet-bos p-3">
              <h2 className="h5">Sipariş Özeti</h2>
              <p aria-live="polite" className="fw-bold">Genel Toplam: {tlFiyati(toplam)}</p>
              {uygunSatirlar.length < satirlar.length && <p>Uyarısı olan ürünler toplama ve sipariş özetine dahil edilmez.</p>}
              {uygunSatirlar.length > 0 && <Link className="button" to="/payment">Sipariş Özeti</Link>}
            </div>
          </aside>
        </div>
      )}
    </DIV>
  );
}

const DIV = styled.main`
  .headerTable {
    --bs-table-color: var(--text-color);
    --bs-table-bg: transparent;
  }
  .headerTable th, .headerTable td { text-align: center; padding: 10px; }
  .headerTable a { color: var(--title-color); text-decoration: underline; }
  .headerTable img { width: 64px; min-width: 45px; height: 64px; object-fit: contain; }
  .sepet-baslik { --bs-table-bg: var(--first-color); --bs-table-color: white; }
  .sepet-bos {
    border: 1px solid var(--first-color-light);
    border-radius: 12px;
    background: var(--container-color);
  }
`;
