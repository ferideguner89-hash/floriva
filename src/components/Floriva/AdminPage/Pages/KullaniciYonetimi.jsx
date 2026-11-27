import React from "react";
import { useSelector } from "react-redux";
import { yerelHesaplar } from "../../../../Redux/AuthRouter/demoSession";
import { hesabaAitSiparisler, siparisHesabiBiliniyor, siparisKayitlari } from "../../../../Redux/siparis";
import { iptalDisiSiparisTutari } from "../../../../Redux/siparisIstatistikleri";
import { SiparisGecmisi, SiparisTarihi } from "../../Siparislerim";
import { tlFiyati } from "../../urunSunumu";

export default function KullaniciYonetimi() {
  const kayitlar = useSelector(siparisKayitlari);
  const eslesmeyen = kayitlar.filter((siparis) => !siparisHesabiBiliniyor(siparis)).length;
  return (
    <section>
      <h1>Kullanıcılar</h1>
      <p>Örnek hesaplar ve yerel sipariş geçmişi. İptal edilen siparişler tutara dahil edilmez.</p>
      {eslesmeyen > 0 && <p role="status">{eslesmeyen} kaydın hesabı doğrulanamadı. Bunları Sipariş Yönetimi ekranında inceleyebilirsiniz.</p>}
      {!yerelHesaplar.length ? <p>Kayıtlı hesap bulunmuyor.</p> : (
        <div className="table-responsive">
          <table className="table align-middle">
            <thead><tr>
              {["Hesap Adı", "E-posta", "Rol", "Sipariş Sayısı", "Toplam Tutar", "Son Sipariş", "Sipariş Geçmişi"].map((ad) =>
                <th key={ad} scope="col">{ad}</th>
              )}
            </tr></thead>
            <tbody>{yerelHesaplar.map((hesap) => {
              const siparisler = hesabaAitSiparisler(kayitlar, hesap.id);
              const sonSiparis = siparisler.reduce((son, siparis) =>
                Number.isFinite(Date.parse(siparis.tarih)) && (!son || Date.parse(siparis.tarih) > Date.parse(son.tarih))
                  ? siparis : son, null);
              return (
                <tr key={hesap.id}>
                  <th scope="row">{hesap.name}</th>
                  <td>{hesap.email}</td>
                  <td>{hesap.role === "admin" ? "Yönetici" : "Kullanıcı"}</td>
                  <td>{siparisler.length}</td>
                  <td>{tlFiyati(iptalDisiSiparisTutari(siparisler))}</td>
                  <td>{sonSiparis ? <SiparisTarihi tarih={sonSiparis.tarih} /> : "—"}</td>
                  <td>
                    <details>
                      <summary>Siparişleri İncele</summary>
                      <SiparisGecmisi siparisler={siparisler} />
                    </details>
                  </td>
                </tr>
              );
            })}</tbody>
          </table>
        </div>
      )}
    </section>
  );
}
