import React, { useState } from "react";
import FlorivaSayfa, { BilgiKartlari } from "./FlorivaSayfa";
import BagisAgaci from "./BagisAgaci";
import { tlFiyati } from "./urunSunumu";

const secenekler = [50, 100, 250, 500];
const katkilar = [
  { baslik: "Ağaçlandırma nasıl desteklenir?", ikon: "ri-plant-line", metin: "Ağaçlandırma; bölgeye uygun türlerin seçimi, fidanların bakımı ve gelişimlerinin izlenmesiyle uzun vadede etkili olur." },
  { baslik: "Bir katkı neye ayrılabilir?", ikon: "ri-earth-line", metin: "Gerçek bir ağaçlandırma programında destek, fidan, sulama, bakım veya çevre eğitimi masraflarına ayrılabilir. Sonuçlar programın koşullarına göre değişir." },
];

export default function Bagis() {
  const [secim, setSecim] = useState(100);
  const [ozelTutar, setOzelTutar] = useState("");
  const [onizleme, setOnizleme] = useState(null);
  const tutar = secim === "ozel" ? Number(ozelTutar) : secim;

  return (
    <FlorivaSayfa baslik="Bir Fidan, Bir Gelecek" aciklama="Doğaya destek yollarını keşfedin. Seçtiğiniz tutarın ağaç önizlemesindeki etkisini görün.">
      <div className="row g-3 mb-4">
        <div className="col-lg-7"><div className="floriva-panel h-100"><BagisAgaci tutar={tutar} /></div></div>
        <div className="col-lg-5">
          <div className="floriva-panel h-100">
            <h2 className="h4">Destek Tutarı</h2>
            <form onSubmit={(event) => {
              event.preventDefault();
              if (Number.isFinite(tutar) && tutar > 0) setOnizleme(tutar);
            }}>
              <fieldset className="mb-3">
                <legend className="h6">Tutar seçin</legend>
                {[...secenekler, "ozel"].map((deger) => (
                  <label key={deger} className="d-inline-flex align-items-center gap-2 me-3 mb-2">
                    <input type="radio" name="bagis-tutari" checked={secim === deger}
                      onChange={() => { setSecim(deger); setOnizleme(null); }} />
                    {deger === "ozel" ? "Özel tutar" : tlFiyati(deger)}
                  </label>
                ))}
              </fieldset>
              {secim === "ozel" && (
                <div className="mb-3">
                  <label className="form-label" htmlFor="bagis-ozel">Özel tutar (TL)</label>
                  <input id="bagis-ozel" className="form-control" type="number" required min="1" step="0.01" value={ozelTutar}
                    onChange={(event) => { setOzelTutar(event.target.value); setOnizleme(null); }} />
                </div>
              )}
              <button className="button border-0" type="submit">Desteğimi Görüntüle</button>
              <p className="small mt-2 mb-0">Bu sayfadaki destek işlemleri örnek amaçlıdır; ödeme alınmaz.</p>
              <div role="status">
                {onizleme !== null && <p className="mt-3 mb-0">Destek önizlemeniz: {tlFiyati(onizleme)}.</p>}
              </div>
            </form>
          </div>
        </div>
      </div>
      <BilgiKartlari kartlar={katkilar} />
    </FlorivaSayfa>
  );
}
