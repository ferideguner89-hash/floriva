import React, { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { duyuruListesi, duyuruyuKaydet, duyuruyuSil, enAzDuyuru } from "../../../../Redux/duyurular";
import { dosyaAlanlari, duyuruDosyasi } from "../../Duyurular/duyuruDosyalari";
import { duyuruTarihi } from "../../Duyurular/duyuruVerileri";
import "../../FlorivaSayfa.css";

function DuyuruFormu({ kayit, kaydet, iptal, bekliyor }) {
  const [dosyalar, setDosyalar] = useState(() => ({
    pdf: kayit?.ekler.find((ek) => ek.tur === "PDF"),
    word: kayit?.ekler.find((ek) => ek.tur === "Word"),
    resim: kayit?.gorsel,
  }));
  const [hatalar, setHatalar] = useState({});

  function dosyaSec(event, ayar) {
    const dosya = event.target.files[0];
    event.target.value = "";
    if (!dosya) return;
    try {
      const ek = duyuruDosyasi(dosya, ayar);
      setDosyalar((onceki) => ({ ...onceki, [ayar.alan]: ek }));
      setHatalar((onceki) => ({ ...onceki, [ayar.alan]: "" }));
    } catch (error) {
      setHatalar((onceki) => ({ ...onceki, [ayar.alan]: error.message }));
    }
  }

  function gonder(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const baslik = form.get("baslik").trim();
    const icerik = form.get("icerik").trim();
    if (!baslik || !icerik) {
      setHatalar((onceki) => ({ ...onceki, metin: "Başlık ve içerik boş olamaz." }));
      return;
    }
    if (dosyaAlanlari.some(({ alan }) => hatalar[alan])) return;
    const ozet = icerik.length > 140 ? icerik.slice(0, 139).trimEnd() + "…" : icerik;
    kaydet({
      baslik, icerik, ozet, tarih: form.get("tarih"),
      ikon: kayit?.ikon ?? "ri-megaphone-line",
      ekler: [dosyalar.pdf, dosyalar.word].filter(Boolean),
      gorsel: dosyalar.resim?.blob ? { ...dosyalar.resim, alt: baslik } : dosyalar.resim ?? null,
    });
  }

  return (
    <form className="floriva-panel mb-3" onSubmit={gonder}>
      <fieldset disabled={bekliyor}>
        <legend className="h5">{kayit ? "Duyuruyu düzenle" : "Yeni duyuru"}</legend>
        <label className="form-label" htmlFor="duyuru-baslik">Başlık</label>
        <input autoFocus className="form-control mb-3" id="duyuru-baslik" name="baslik" defaultValue={kayit?.baslik} maxLength={120} required />
        <label className="form-label" htmlFor="duyuru-icerik">İçerik</label>
        <textarea className="form-control mb-3" id="duyuru-icerik" name="icerik" defaultValue={kayit?.icerik} rows={5} maxLength={5000} required />
        <label className="form-label" htmlFor="duyuru-tarih">Tarih</label>
        <input className="form-control mb-3" id="duyuru-tarih" name="tarih" type="date" defaultValue={kayit?.tarih}
          min="0001-01-01" max="9999-12-31" required />
        {hatalar.metin && <p role="alert">{hatalar.metin}</p>}
        {dosyaAlanlari.map((ayar) => {
          const { alan, etiket, sinir, bicimler } = ayar;
          const dosya = dosyalar[alan];
          const uzantilar = Object.keys(bicimler).join(",");
          return (
            <div key={alan} className="mb-3">
              <label className="form-label" htmlFor={`duyuru-${alan}`}>{etiket}</label>
              <input className="form-control" type="file" id={`duyuru-${alan}`} accept={uzantilar}
                aria-describedby={`duyuru-${alan}-bilgi${hatalar[alan] ? ` duyuru-${alan}-hata` : ""}`}
                aria-invalid={Boolean(hatalar[alan])} onChange={(event) => dosyaSec(event, ayar)} />
              <small id={`duyuru-${alan}-bilgi`}>{Object.keys(bicimler).join(", ")} · En fazla {sinir} MB</small>
              {hatalar[alan] && <p id={`duyuru-${alan}-hata`} role="alert" className="mb-1">{hatalar[alan]}</p>}
              {(dosya || hatalar[alan]) && (
                <div className="d-flex flex-wrap align-items-center gap-2 mt-1">
                  {dosya && <span className="text-break">{dosya.ad ?? dosya.alt}</span>}
                  <button type="button" className="btn btn-sm btn-outline-secondary" onClick={(event) => {
                    event.currentTarget.closest("form").querySelector(`#duyuru-${alan}`).focus();
                    setDosyalar((onceki) => ({ ...onceki, [alan]: null }));
                    setHatalar((onceki) => ({ ...onceki, [alan]: "" }));
                  }}>{etiket}{dosya ? " kaldır" : " seçimini temizle"}</button>
                </div>
              )}
            </div>
          );
        })}
        <div className="d-flex flex-wrap gap-2">
          <button type="submit" className="button border-0">Duyuruyu Kaydet</button>
          <button type="button" className="btn btn-outline-secondary" onClick={iptal}>Vazgeç</button>
        </div>
      </fieldset>
    </form>
  );
}

export default function DuyuruYonetimi() {
  const duyurular = useSelector(duyuruListesi);
  const dispatch = useDispatch();
  const [form, setForm] = useState(null);
  const [bekliyor, setBekliyor] = useState(false);
  const [bildirim, setBildirim] = useState(null);
  const yeniDuyuruRef = useRef(null);

  function formuKapat() {
    setForm(null);
    yeniDuyuruRef.current?.focus();
  }

  async function uygula(islem, mesaj, bitir) {
    setBekliyor(true);
    setBildirim(null);
    try {
      await dispatch(islem);
      bitir?.();
      setBildirim({ mesaj });
    } catch (error) {
      setBildirim({
        hata: true,
        mesaj: error instanceof DOMException
          ? "Duyurular tarayıcıda kaydedilemedi. Depolama alanını ve tarayıcı ayarlarını kontrol edin."
          : error?.message ?? "Duyuru işlemi tamamlanamadı.",
      });
    } finally {
      setBekliyor(false);
    }
  }

  function sil(duyuru) {
    if (window.confirm(`“${duyuru.baslik}” duyurusu silinsin mi?`)) {
      uygula(duyuruyuSil(duyuru.id), "Duyuru silindi.", form?.kayit?.id === duyuru.id ? formuKapat : undefined);
    }
  }

  return (
    <section className="floriva-sayfa" aria-labelledby="duyuru-yonetimi-baslik">
      <h1 id="duyuru-yonetimi-baslik" className="h3">Duyuru Yönetimi</h1>
      <button ref={yeniDuyuruRef} type="button" className="button border-0 mb-3" aria-disabled={bekliyor}
        onClick={() => { if (!bekliyor) setForm({}); }}>Yeni Duyuru Ekle</button>
      <div role="status">{bildirim && !bildirim.hata && <p>{bildirim.mesaj}</p>}</div>
      {bildirim?.hata && <p role="alert">{bildirim.mesaj}</p>}
      {form && <DuyuruFormu key={form.kayit?.id ?? "yeni"} kayit={form.kayit} bekliyor={bekliyor}
        iptal={formuKapat}
        kaydet={(veri) => uygula(duyuruyuKaydet(veri, form.kayit?.id), "Duyuru kaydedildi.", formuKapat)} />}
      <p>Ana sayfada en az {enAzDuyuru} duyuru kalmalıdır.</p>
      <ul className="list-unstyled d-grid gap-2">
        {duyurular.map((duyuru) => (
          <li key={duyuru.id} className="floriva-panel d-flex flex-wrap justify-content-between align-items-start gap-2">
            <div className="text-break">
              <h2 className="h5 mb-1">{duyuru.baslik}</h2>
              <time dateTime={duyuru.tarih}>{duyuruTarihi(duyuru.tarih)}</time>
              {[...duyuru.ekler, duyuru.gorsel].filter((ek) => ek?.ad).map((ek) => (
                <div key={ek.tur ?? "resim"} className="small">{ek.ad}</div>
              ))}
            </div>
            <div className="d-flex flex-wrap gap-2">
              <button type="button" className="btn btn-sm btn-outline-success" disabled={bekliyor}
                aria-label={`Düzenle: ${duyuru.baslik}`} onClick={() => setForm({ kayit: duyuru })}>Düzenle</button>
              <button type="button" className="btn btn-sm btn-outline-danger" disabled={bekliyor || duyurular.length <= enAzDuyuru}
                aria-label={`Sil: ${duyuru.baslik}`} onClick={() => sil(duyuru)}>Sil</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
