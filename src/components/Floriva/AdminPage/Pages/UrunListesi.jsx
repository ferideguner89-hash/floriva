import React, { useState } from "react";
import styled from "styled-components";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { MdDeleteForever } from "react-icons/md";
import { AiFillEdit } from "react-icons/ai";
import Swal from "sweetalert2";
import { katalogKategorileri, katalogUrunleri } from "../../demoKatalog";
import { tlFiyati } from "../../urunSunumu";
import { kataloguGuncelle } from "../../../../Redux/katalog";
import { urunDuzenlemeYolu } from "./AdminUrunDuzenle";

export function UrunListesi() {
  const dispatch = useDispatch();
  const urunler = useSelector(katalogUrunleri);
  const [hata, setHata] = useState("");

  async function sil(urun) {
    const { isConfirmed } = await Swal.fire({
      title: "Ürün silinsin mi?",
      text: `${urun.ad} katalogdan kaldırılacak.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sil",
      cancelButtonText: "İptal",
      confirmButtonColor: "#b02a37",
    });
    if (isConfirmed) setHata(dispatch(kataloguGuncelle((liste) => liste.filter(({ id }) => id !== urun.id))));
  }

  function yayinDegistir(id) {
    setHata(dispatch(kataloguGuncelle((liste) => liste.map((urun) =>
      urun.id === id ? { ...urun, yayinda: !urun.yayinda } : urun
    ))));
  }

  return (
    <section>
      <h2>Ürün Listesi</h2>
      {hata && <p role="alert">{hata}</p>}
      <DIV>
        <div className="outerDiv table-responsive">
          <table className="headerTable">
            <thead><tr>
              {["Ürün Görseli", "Ürün Adı", "Kategori", "Fiyat (TL)", "Stok Adedi", "Yayın Durumu", "İşlemler"].map((ad) =>
                <th scope="col" key={ad}>{ad}</th>
              )}
            </tr></thead>
            <tbody>
              {urunler.map((urun) => (
                <tr className="shadow" key={urun.id}>
                  <td><img className="item-image" src={urun.gorsel} alt="" /></td>
                  <th scope="row">{urun.ad}</th>
                  <td>{katalogKategorileri.filter(({ id }) => urun.kategoriler.includes(id)).map(({ ad }) => ad).join(", ")}</td>
                  <td>{tlFiyati(urun.fiyat)}</td>
                  <td>{urun.stok}</td>
                  <td>{urun.yayinda ? "Yayında" : "Yayında değil"}</td>
                  <td>
                    <div className="d-flex flex-wrap justify-content-center gap-2">
                      <Link className="editBtn d-inline-block" to={urunDuzenlemeYolu(urun.id)} aria-label={`${urun.ad} ürününü düzenle`} title="Düzenle"><AiFillEdit className="my-1 fs-4" /></Link>
                      <button type="button" className="deleteBtn" onClick={() => sil(urun)} aria-label={`${urun.ad} ürününü sil`} title="Sil"><MdDeleteForever className="my-1 fs-4" /></button>
                      <button type="button" className="btn btn-sm btn-outline-success" onClick={() => yayinDegistir(urun.id)}>
                        {urun.yayinda ? "Yayından Kaldır" : "Yayımla"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {!urunler.length && <tr><td colSpan={7}>Katalogda ürün yok.</td></tr>}
            </tbody>
          </table>
        </div>
      </DIV>
    </section>
  );
}

const DIV=styled.div`
    .outerDiv{
  width: 100%;
}

  display: flex;
  margin-top: 25px;
  img {
    width: 20%;
    border-radius: 10px;
  }

  .headerTable {
  width: 75%;
  border-collapse: collapse;
  margin-left: 20px;
}

.headerTable th, .headerTable td {
  text-align: center;
  padding: 10px;
  border: none; 
}

.item-image {
  width: 50px;
  border-radius: 10px;
}
.headerTable tr {
 margin: 5px;
 
  
}


.pay {
  background-color: white;
  color: #dc3545;
  border: 1px solid #dc3545;
}
.plusMin{
  border:none;

  border-radius: 4px;
}

.deleteBtn{
  border:none;
  background-color:#dc3545;
  color: white;
  border-radius: 3px;
  width: 50px;
}
.editBtn{
  border:none;
  background-color:green;
  color: white;
  border-radius: 3px;
  width: 40px;
}
`
