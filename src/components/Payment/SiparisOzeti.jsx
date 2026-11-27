import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useSearchParams } from "react-router-dom";
import { misafirSepetiniAktar, sepetKayitlari, sepetOzeti } from "../../Redux/sepet";
import { demoSiparisOlustur, demoTeslimatlar, sepetImzasi } from "../../Redux/siparis";
import { katalogUrunleri } from "../Floriva/demoKatalog";
import { tlFiyati } from "../Floriva/urunSunumu";

export default function SiparisOzeti() {
  const kayitlar = useSelector(sepetKayitlari);
  const urunler = useSelector(katalogUrunleri);
  const { isAuth, loginUser } = useSelector((state) => state.AuthReducer);
  const dispatch = useDispatch();
  const [params, setParams] = useSearchParams();
  const aktarim = params.get("ziyaretci") === "1" && loginUser.role === "user";
  const [teslimat, setTeslimat] = useState("");
  const [onayImzasi, setOnayImzasi] = useState(null);
  const [hata, setHata] = useState("");
  const [siparis, setSiparis] = useState(null);
  const { satirlar, uygunSatirlar, toplam } = sepetOzeti(kayitlar, urunler);
  const imza = sepetImzasi(uygunSatirlar);
  const onay = onayImzasi === imza;
  const stokSorunu = satirlar.some(({ urun, adet }) => urun?.yayinda && urun.stok < adet);

  useEffect(() => {
    if (!aktarim) return;
    setHata(dispatch(misafirSepetiniAktar));
    setParams({}, { replace: true });
  }, [aktarim, dispatch, setParams]);

  function olustur(event) {
    event.preventDefault();
    if (siparis || aktarim) return;
    const sonuc = dispatch(demoSiparisOlustur(teslimat, onay, imza));
    setHata(sonuc.hata ?? "");
    setOnayImzasi(null);
    if (sonuc.siparis) setSiparis(sonuc.siparis);
  }

  return (
    <main className="container my-5 py-4">
      <h1>Sipariş Özeti</h1>
      <p>Bu sipariş akışı bir simülasyondur. Ödeme alınmaz ve gönderim yapılmaz.</p>
      {hata && <p role="alert">{hata}</p>}
      {siparis ? (
        <section role="status" className="my-4">
          <h2 className="h5">Sipariş kaydı oluşturuldu</h2>
          <p>Sipariş numarası: <strong>{siparis.id}</strong></p>
          <Link className="button" to="/user#siparislerim">Siparişlerime Git</Link>
        </section>
      ) : (
        <>
          {uygunSatirlar.length ? (
            <>
              <div className="table-responsive">
                <table className="table align-middle">
                  <thead><tr><th scope="col">Ürün</th><th scope="col">Birim Fiyat</th><th scope="col">Adet</th><th scope="col">Ara Toplam</th></tr></thead>
                  <tbody>{uygunSatirlar.map(({ id, urun, adet, kurus }) => (
                    <tr key={id}>
                      <th scope="row"><img src={urun.gorsel} alt="" width="54" height="54" className="object-fit-contain me-2" />{urun.ad}</th>
                      <td>{tlFiyati(urun.fiyat)}</td><td>{adet}</td><td>{tlFiyati(kurus / 100)}</td>
                    </tr>
                  ))}</tbody>
                </table>
              </div>
              <p className="fw-bold">Genel Toplam: {tlFiyati(toplam)}</p>
            </>
          ) : <p>Sepetinizde önizlemeye uygun ürün bulunmuyor.</p>}
          {satirlar.length > uygunSatirlar.length && (
            <ul className="ps-4">
              {satirlar.filter(({ uyari }) => uyari).map(({ id, urun, uyari }) =>
                <li key={id}>{urun?.ad ?? "Kaldırılmış ürün"}: {uyari}</li>
              )}
            </ul>
          )}
          {stokSorunu && <p role="status">Stok yetersiz. Sipariş vermeden önce sepetinizdeki adetleri düzeltin.</p>}
          {!isAuth && kayitlar.length > 0 && <p><Link to="/loginPage?next=checkout">Giriş Yap ve Devam Et</Link> · Sepetinizdeki ürünler girişten sonra korunur.</p>}
          {isAuth && loginUser.role !== "user" && <p>Sipariş oluşturmak için müşteri hesabıyla giriş yapın.</p>}
          {loginUser.role === "user" && uygunSatirlar.length > 0 && (
            <form onSubmit={olustur} className="border rounded p-3 my-3">
              <h2 className="h5">Örnek Teslimat Bilgileri</h2>
              <label htmlFor="demo-teslimat" className="form-label">Örnek teslimat noktası</label>
              <select id="demo-teslimat" className="form-select mb-3" value={teslimat} onChange={(event) => setTeslimat(event.target.value)} required>
                <option value="">Teslimat noktası seçin</option>
                {Object.entries(demoTeslimatlar).map(([id, ad]) => <option key={id} value={id}>{ad}</option>)}
              </select>
              <label className="d-flex gap-2 mb-3">
                <input type="checkbox" checked={onay} onChange={(event) => setOnayImzasi(event.target.checked ? imza : null)} />
                Sipariş içeriğini onaylıyorum.
              </label>
              <button type="submit" className="button border-0" disabled={!teslimat || !onay || stokSorunu || aktarim}>
                Siparişi Oluştur
              </button>
            </form>
          )}
        </>
      )}
      <Link className="button mt-2" to="/cart">Sepetime Dön</Link>
    </main>
  );
}
