import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { demoSiparisDurumuDegistir, izinliSiparisDurumlari, siparisDurumlari, siparisHesabiBiliniyor, siparisKayitlari } from "../../../../Redux/siparis";
import { yerelHesaplar } from "../../../../Redux/AuthRouter/demoSession";
import { SiparisDetayi, SiparisTarihi } from "../../Siparislerim";
import { tlFiyati } from "../../urunSunumu";

function DurumFormu({ siparis }) {
  const dispatch = useDispatch();
  const [sonraki, setSonraki] = useState("");
  const [hata, setHata] = useState("");
  const secenekler = izinliSiparisDurumlari(siparis.durum);
  if (!secenekler.length) return <span>Son durum</span>;

  return (
    <form className="d-flex flex-wrap gap-2" onSubmit={(event) => {
      event.preventDefault();
      setHata(dispatch(demoSiparisDurumuDegistir(siparis.id, sonraki)));
      setSonraki("");
    }}>
      <select className="form-select form-select-sm" aria-label="Yeni sipariş durumu" value={sonraki}
        onChange={(event) => { setSonraki(event.target.value); setHata(""); }}>
        <option value="">Durum seçin</option>
        {secenekler.map((durum) => <option key={durum} value={durum}>{siparisDurumlari[durum]}</option>)}
      </select>
      <button className="btn btn-sm btn-outline-success" type="submit" disabled={!sonraki}>Durumu Kaydet</button>
      {hata && <span role="alert">{hata}</span>}
    </form>
  );
}

export default function SiparisYonetimi() {
  const siparisler = useSelector(siparisKayitlari);
  const eslesmeyen = siparisler.filter((siparis) => !siparisHesabiBiliniyor(siparis)).length;
  return (
    <section>
      <h1>Sipariş Yönetimi</h1>
      <p>Yerel sipariş kayıtları · Ödeme ve gerçek gönderim yapılmaz.</p>
      <p>Siparişler Bekliyor → Hazırlanıyor → Kargoya Verildi → Teslim Edildi sırasını izler. İlk iki durumdan iptal edilebilir.</p>
      {eslesmeyen > 0 && <p role="status">{eslesmeyen} sipariş kayıtlı bir hesapla eşleşmiyor. Bu kayıtlar yalnızca yönetim ekranında görüntülenir.</p>}
      {!siparisler.length ? <p>Henüz sipariş kaydı yok.</p> : (
        <div className="table-responsive">
          <table className="table align-middle">
            <thead><tr>
              {["Sipariş Numarası", "Tarih", "Kullanıcı", "Ürünler", "Toplam (TL)", "Durum", "İşlem"].map((ad) =>
                <th key={ad} scope="col">{ad}</th>
              )}
            </tr></thead>
            <tbody>{siparisler.map((siparis) => (
              <tr key={siparis.id}>
                <th scope="row">{siparis.id}</th>
                <td><SiparisTarihi tarih={siparis.tarih} /></td>
                <td>{yerelHesaplar.find(({ id }) => id === siparis.kullaniciId)?.name ?? "Hesap eşleşmedi"}</td>
                <td>
                  {siparis.kalemler.map(({ ad, adet }) => `${ad} × ${adet}`).join(", ")}
                  <SiparisDetayi siparis={siparis} />
                </td>
                <td>{tlFiyati(siparis.toplam)}</td>
                <td>{siparisDurumlari[siparis.durum]}</td>
                <td><DurumFormu key={siparis.durum} siparis={siparis} /></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </section>
  );
}
