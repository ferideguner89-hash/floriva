import React, { useState } from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { katalogKategorileri, katalogGorselleri } from "../../demoKatalog";
import { kataloguGuncelle } from "../../../../Redux/katalog";

const bosForm = {
  ad: "", aciklama: "", kategoriler: [], fiyat: "", stok: "0", gorselId: "",
  ozellikler: "", yayinda: true, oneCikan: false,
};

export default function ProductForm({ urun }) {
  const dispatch = useDispatch();
  const [form, setForm] = useState(() => urun ? {
    ...urun,
    ozellikler: Object.entries(urun.ozellikler).map(([ad, deger]) => `${ad}: ${deger}`).join("\n"),
  } : bosForm);
  const [hata, setHata] = useState("");
  const [bilgi, setBilgi] = useState("");

  function alan(ad, deger) {
    setForm((onceki) => ({ ...onceki, [ad]: deger }));
    setHata("");
    setBilgi("");
  }

  function kaydet(event) {
    event.preventDefault();
    setBilgi("");
    const ad = form.ad.trim();
    const aciklama = form.aciklama.trim();
    const fiyat = Number(form.fiyat);
    const stok = Number(form.stok);
    const satirlar = form.ozellikler.trim().split("\n").map((satir) => satir.trim()).filter(Boolean);
    if (!ad || !aciklama || !form.kategoriler.length || !form.gorselId || !satirlar.length) {
      setHata("Ürün adı, açıklama, kategori, özellikler ve görsel zorunludur.");
      return;
    }
    if (!Number.isFinite(fiyat) || fiyat <= 0) {
      setHata("Fiyat sıfırdan büyük bir sayı olmalıdır.");
      return;
    }
    if (Math.round(fiyat * 100) / 100 !== fiyat) {
      setHata("Fiyat en fazla iki ondalık basamak içermelidir.");
      return;
    }
    if (form.stok === "" || !Number.isSafeInteger(stok) || stok < 0) {
      setHata("Stok adedi sıfır veya pozitif bir tam sayı olmalıdır.");
      return;
    }
    const ozellikler = Object.fromEntries(satirlar.map((satir, index) => {
      const ayrac = satir.indexOf(":");
      if (ayrac > 0 && satir.slice(ayrac + 1).trim()) {
        return [satir.slice(0, ayrac).trim(), satir.slice(ayrac + 1).trim()];
      }
      return [`Özellik ${index + 1}`, satir];
    }));

    const guncel = {
      ad, aciklama, fiyat, stok, ozellikler, kategoriler: form.kategoriler,
      gorselId: form.gorselId, yayinda: form.yayinda, oneCikan: form.oneCikan,
      tur: ozellikler["Çiçek türü"] ?? ozellikler.Tür,
    };
    const hataMesaji = dispatch(kataloguGuncelle((liste) => {
      if (urun) {
        if (!liste.some(({ id }) => id === urun.id)) throw new Error("Ürün bulunamadı");
        return liste.map((item) => item.id === urun.id ? { ...item, ...guncel } : item);
      }
      const base = `urun-${window.crypto?.randomUUID?.() ?? Date.now().toString(36)}`;
      let id = base;
      let suffix = 1;
      const idler = new Set(liste.map((item) => item.id));
      while (idler.has(id)) id = `${base}-${suffix++}`;
      return [...liste, { ...guncel, id, slug: id }];
    }));

    if (hataMesaji) {
      setHata(hataMesaji);
      return;
    }
    setHata("");
    setBilgi(urun ? "Ürün güncellendi." : "Ürün kaydedildi.");
    if (!urun) setForm(bosForm);
  }

  const gorsel = katalogGorselleri.find(({ id }) => id === form.gorselId);

  return (
    <DIV className="mt-4">
      <h1>{urun ? "Ürün Düzenle" : "Ürün Ekle"}</h1>
      <form onSubmit={kaydet} noValidate>
        <label>Ürün Adı
          <input className="form-control" value={form.ad} onChange={(e) => alan("ad", e.target.value)} required />
        </label>
        <fieldset>
          <legend className="h6">Kategori</legend>
          {katalogKategorileri.map(({ id, ad }) => (
            <label key={id} className="d-flex gap-2 align-items-center">
              <input type="checkbox" checked={form.kategoriler.includes(id)}
                onChange={(e) => alan("kategoriler", e.target.checked
                  ? [...form.kategoriler, id] : form.kategoriler.filter((item) => item !== id))} />
              {ad}
            </label>
          ))}
        </fieldset>
        <label>Fiyat (TL)
          <input className="form-control" type="number" min="0.01" step="0.01" value={form.fiyat} onChange={(e) => alan("fiyat", e.target.value)} required />
        </label>
        <label>Açıklama
          <textarea className="form-control" value={form.aciklama} onChange={(e) => alan("aciklama", e.target.value)} required />
        </label>
        <label>Ürün Özellikleri
          <textarea className="form-control" value={form.ozellikler} onChange={(e) => alan("ozellikler", e.target.value)} required placeholder="Her satıra bir özellik yazın. Örnek: Renk: Beyaz" />
        </label>
        <label>Stok Adedi
          <input className="form-control" type="number" min="0" step="1" value={form.stok} onChange={(e) => alan("stok", e.target.value)} required />
        </label>
        <label>Ürün Görseli
          <select className="form-control" value={form.gorselId} onChange={(e) => alan("gorselId", e.target.value)} required>
            <option value="">Yerel görsel seçin</option>
            {katalogGorselleri.map(({ id, ad }) => <option key={id} value={id}>{ad}</option>)}
          </select>
        </label>
        {gorsel && <img src={gorsel.gorsel} width="96" height="96" className="object-fit-contain" alt="Seçilen ürün görseli" />}
        <label className="d-flex gap-2 align-items-center">
          <input type="checkbox" checked={form.yayinda} onChange={(e) => alan("yayinda", e.target.checked)} />
          Yayında
        </label>
        <label className="d-flex gap-2 align-items-center">
          <input type="checkbox" checked={form.oneCikan} onChange={(e) => alan("oneCikan", e.target.checked)} />
          Öne çıkan ürün
        </label>
        {hata && <p role="alert">{hata}</p>}
        {bilgi && <p role="status">{bilgi}</p>}
        <button type="submit">{urun ? "Kaydet" : "Ürünü Kaydet"}</button>
        {urun && <Link to="/admin" state={{ adminTab: "/AdminProductList" }}>Ürün Listesine Dön</Link>}
      </form>
    </DIV>
  );
}

const DIV = styled.div`
  max-width: 400px;
  margin: auto;
  form { display: flex; flex-direction: column; gap: 20px; align-items: center; }
  label, fieldset { width: 100%; }
  input:not([type="checkbox"]), select { min-height: 40px; width: 100%; }
  button {
    min-height: 35px; width: 50%;
    border: 1px solid var(--first-color); background: var(--first-color); color: white;
  }
  button:hover { background: white; color: var(--first-color); }
`;
