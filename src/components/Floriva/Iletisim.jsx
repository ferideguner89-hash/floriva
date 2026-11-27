import React, { useState } from "react";
import { useSelector } from "react-redux";
import { kurumsalSayfa } from "../../Redux/kurumsalIcerik";
import FlorivaSayfa from "./FlorivaSayfa";
import { kurumsalFirma } from "./kurumsalVarsayilanlar";

export default function Iletisim() {
  const sayfa = useSelector(kurumsalSayfa("iletisim"));
  const { demo, adres, demoHaritaKonumu, telefon, musteriIliskileriEposta } = kurumsalFirma(sayfa);
  const haritaKonumu = demo ? demoHaritaKonumu : adres;
  const konumSorgusu = encodeURIComponent(haritaKonumu);
  const alici = encodeURIComponent(musteriIliskileriEposta).replace("%40", "@");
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
    setTaslak(`mailto:${alici}?subject=${encodeURIComponent(baslik)}&body=${encodeURIComponent(mesaj)}`);
  }

  return (
    <FlorivaSayfa baslik={sayfa.baslik} aciklama={sayfa.aciklama}>
      <div className="row g-3">
        <div className="col-lg-5">
          <section className="floriva-panel h-100">
            <h2 className="h4">İletişim bilgileri</h2>
            <dl className="mb-0 text-break floriva-iletisim__bilgiler">
              <dt>{demo ? (adres === haritaKonumu ? "Örnek konum" : "Örnek iletişim adresi") : "Adres"}</dt><dd>{adres}</dd>
              <dt>Telefon</dt><dd>{telefon || "Henüz eklenmedi"}</dd>
              <dt>Müşteri ilişkileri e-postası</dt><dd>{musteriIliskileriEposta || "Henüz eklenmedi"}</dd>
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
              <p>{alici ? "Taslağı e-posta uygulamanızda açabilirsiniz." : "Alıcıyı e-posta uygulamanızda ekleyebilirsiniz."}</p>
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
        <h2 className="h4">{demo ? "Haritada örnek konum" : "Floriva konumu"}</h2>
        {adres !== haritaKonumu && <p>{haritaKonumu}</p>}
        <iframe className="floriva-harita" title={`${demo ? "Örnek konum" : "Floriva konumu"} · ${haritaKonumu}`}
          loading="lazy" src={`https://maps.google.com/maps?q=${konumSorgusu}&output=embed`} />
        <a href={`https://www.google.com/maps/search/?api=1&query=${konumSorgusu}`} target="_blank" rel="noopener noreferrer">
          Konumu Google Haritalar’da aç (yeni sekme)
        </a>
      </section>
    </FlorivaSayfa>
  );
}
