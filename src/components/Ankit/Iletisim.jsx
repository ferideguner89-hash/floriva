import React, { useState } from "react";
import FlorivaSayfa from "./FlorivaSayfa";

const ornekKonum = "Kocaeli Üniversitesi Umuttepe Kampüsü, Kocaeli";
const konumSorgusu = encodeURIComponent(ornekKonum);

export default function Iletisim() {
  const [taslak, setTaslak] = useState("");
  const [hata, setHata] = useState("");

  function hazirla(event) {
    event.preventDefault();
    const alanlar = new FormData(event.currentTarget);
    const baslik = alanlar.get("baslik").trim();
    const mesaj = alanlar.get("mesaj").trim();
    if (!baslik || !mesaj) {
      setHata("Başlık ve mesaj alanlarını doldurun.");
      setTaslak("");
      return;
    }
    setHata("");
    setTaslak(`mailto:?subject=${encodeURIComponent(baslik)}&body=${encodeURIComponent(mesaj)}`);
  }

  return (
    <FlorivaSayfa baslik="İletişim" aciklama="Floriva ile ilgili soru, şikâyet ve önerilerinizi bir e-posta taslağında hazırlayın.">
      <div className="row g-3">
        <div className="col-lg-5">
          <section className="floriva-panel h-100">
            <h2 className="h4">İletişim bilgileri</h2>
            <dl className="mb-0">
              <dt>Adres</dt><dd>İşletme adresi tanımlanmadı.</dd>
              <dt>Telefon</dt><dd>Telefon numarası tanımlanmadı.</dd>
              <dt>E-posta</dt><dd>Kurumsal e-posta adresi tanımlanmadı.</dd>
            </dl>
          </section>
        </div>
        <div className="col-lg-7">
          <section className="floriva-panel h-100">
            <h2 className="h4">Şikâyet ve öneri formu</h2>
            <form onSubmit={hazirla} onChange={() => { setTaslak(""); setHata(""); }}>
              <label className="form-label" htmlFor="iletisim-baslik">Başlık</label>
              <input className="form-control mb-3" id="iletisim-baslik" name="baslik" required maxLength={120} />
              <label className="form-label" htmlFor="iletisim-mesaj">Mesaj</label>
              <textarea className="form-control mb-3" id="iletisim-mesaj" name="mesaj" rows={5} required maxLength={1500} />
              <p>E-posta uygulamanızda alıcıyı ekleyip gönderimi kendiniz tamamlayabilirsiniz.</p>
              <button type="submit" className="button border-0">E-posta Taslağı Hazırla</button>
            </form>
            {hata && <p className="mt-3 mb-0" role="alert">{hata}</p>}
            <div role="status">
              {taslak && <p className="mt-3 mb-0">Taslak hazır. <a href={taslak}>E-posta uygulamasını aç</a></p>}
            </div>
          </section>
        </div>
      </div>
      <section className="floriva-panel mt-3">
        <h2 className="h4">Örnek konum</h2>
        <p>Üniversite kampüsü harita entegrasyonunu göstermek için kullanılıyor.</p>
        <iframe className="floriva-harita" title="Örnek Google Haritası, Kocaeli Üniversitesi Umuttepe Kampüsü"
          loading="lazy" src={`https://maps.google.com/maps?q=${konumSorgusu}&output=embed`} />
        <a href={`https://www.google.com/maps/search/?api=1&query=${konumSorgusu}`} target="_blank" rel="noreferrer">Örnek konumu Google Haritalar’da aç</a>
      </section>
    </FlorivaSayfa>
  );
}
