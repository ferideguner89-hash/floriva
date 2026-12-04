import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { kurumsalHazir, kurumsalSayfa, kurumsalSayfayiKaydet } from "../../../../Redux/kurumsalIcerik";
import { dosyaAlanlari, duyuruDosyasi, useDosyaUrl } from "../../Duyurular/duyuruDosyalari";
import { kurumsalFirma } from "../../kurumsalVarsayilanlar";
import { florivaIletisim } from "../../florivaIletisim";
import "../../FlorivaSayfa.css";

const sayfalar = {
  tanitim: "Ana Sayfa Tanıtımı",
  hakkimizda: "Hakkımızda",
  misyon: "Misyon ve Vizyon",
  birimler: "Birimlerimiz",
  iletisim: "İletişim Bilgileri",
  bakimSulama: "Sulama Rehberi",
  bakimIsik: "Işık İhtiyacı",
  bakimMevsim: "Mevsimsel Bakım",
};

const kartGruplari = { kartlar: "Bilgi kartları", amaclar: "Misyon ve vizyon", degerler: "Temel değerler" };
const firmaAlanlari = [
  { ad: "adres", etiket: "Firma adresi" },
  { ad: "telefon", etiket: "Telefon", tip: "tel", gerekli: false },
  { ad: "musteriIliskileriEposta", etiket: "Müşteri ilişkileri e-postası", tip: "email", gerekli: false },
  { ad: "demoHaritaKonumu", etiket: "Demo harita konumu" },
  { ad: "instagramUrl", etiket: "Instagram URL", tip: "url", gerekli: false },
  { ad: "facebookUrl", etiket: "Facebook URL", tip: "url", gerekli: false },
  { ad: "pinterestUrl", etiket: "Pinterest URL", tip: "url", gerekli: false },
];
const resimAyari = dosyaAlanlari.find(({ alan }) => alan === "resim");

function MetinAlani({ ad, etiket, deger, uzun, tip = "text", gerekli = true }) {
  const ortak = { name: ad, defaultValue: deger, required: gerekli, className: "form-control" };
  return (
    <label className="d-block mb-3">
      <span className="form-label d-block">{etiket}</span>
      {uzun ? <textarea {...ortak} rows={3} maxLength={3000} /> : <input {...ortak} type={tip} maxLength={250} />}
    </label>
  );
}

function SayfaFormu({ id, sayfa, kaydet, vazgec, bekliyor }) {
  const [gorsel, setGorsel] = useState(sayfa.yuklenenGorsel);
  const [gorselHatasi, setGorselHatasi] = useState("");
  const [hata, setHata] = useState("");
  const kaynak = useDosyaUrl(gorsel?.blob, sayfa.gorsel) ?? sayfa.gorsel;
  const gruplar = Object.entries(kartGruplari).filter(([alan]) => sayfa[alan]);
  const firmaTemeli = id === "iletisim" ? kurumsalFirma(sayfa) : null;
  const firma = firmaTemeli && {
    ...firmaTemeli,
    instagramUrl: firmaTemeli.sosyalMedya.find(({ ad }) => ad === "Instagram")?.url ?? "",
    facebookUrl: firmaTemeli.sosyalMedya.find(({ ad }) => ad === "Facebook")?.url ?? "",
    pinterestUrl: firmaTemeli.sosyalMedya.find(({ ad }) => ad === "Pinterest")?.url ?? "",
  };
  const gorunenFirmaAlanlari = firmaAlanlari.filter(({ ad }) => ad !== "demoHaritaKonumu" || firma?.demo);

  function gorselSec(event) {
    const dosya = event.target.files[0];
    event.target.value = "";
    if (!dosya) return;
    try {
      const { ad, blob } = duyuruDosyasi(dosya, resimAyari);
      setGorsel({ ad, blob });
      setGorselHatasi("");
    } catch (error) {
      setGorselHatasi(error.message);
    }
  }

  function gonder(event) {
    event.preventDefault();
    if (gorselHatasi) return;
    const alanlar = new FormData(event.currentTarget);
    const metin = (ad) => alanlar.get(ad).trim();
    const bos = [...alanlar.entries()].some(([ad, deger]) =>
      event.currentTarget.elements.namedItem(ad).required && !deger.trim()
    );
    if (bos) {
      setHata("Zorunlu alanlara metin girin.");
      return;
    }
    if (firma && ["instagramUrl", "facebookUrl", "pinterestUrl"].some((ad) => {
      const deger = metin(ad);
      if (!deger) return false;
      try {
        const url = new URL(deger);
        return url.protocol !== "https:" || !url.hostname || url.username || url.password;
      } catch { return true; }
    })) {
      setHata("Sosyal medya bağlantıları güvenli bir https:// adresi olmalıdır.");
      return;
    }
    setHata("");
    const veri = { baslik: metin("baslik"), aciklama: metin("aciklama") };
    if (sayfa.metin !== undefined) veri.metin = metin("metin");
    if (sayfa.maddeler) veri.maddeler = sayfa.maddeler.map((_, index) => metin(`madde-${index}`));
    if (sayfa.degerBasligi) veri.degerBasligi = metin("degerBasligi");
    gruplar.forEach(([alan]) => {
      veri[alan] = sayfa[alan].map((kart, index) => ({
        ...kart, baslik: metin(`${alan}-${index}-baslik`), metin: metin(`${alan}-${index}-metin`),
      }));
    });
    if (gorsel) veri.yuklenenGorsel = { ...gorsel, alt: metin("gorsel-alt") };
    if (firma) {
      const sosyalUrlAlanlari = { instagramUrl: "Instagram", facebookUrl: "Facebook", pinterestUrl: "Pinterest" };
      veri.firma = Object.fromEntries(gorunenFirmaAlanlari.filter(({ ad }) => !sosyalUrlAlanlari[ad]).map(({ ad }) => [ad, metin(ad)])
        .filter(([ad, deger]) => deger !== florivaIletisim[ad]));
      veri.firma.sosyalMedya = firmaTemeli.sosyalMedya.map(({ ad }) => ({ ad, url: metin(Object.keys(sosyalUrlAlanlari).find((alan) => sosyalUrlAlanlari[alan] === ad)) }));
    }
    kaydet(veri);
  }

  return (
    <form className="floriva-panel mt-3" onSubmit={gonder}>
      <fieldset disabled={bekliyor}>
        <legend className="h5 mb-3">{sayfalar[id]}</legend>
        <MetinAlani ad="baslik" etiket="Başlık" deger={sayfa.baslik} uzun={id === "tanitim"} />
        <MetinAlani ad="aciklama" etiket="Açıklama" deger={sayfa.aciklama} uzun />
        {sayfa.metin !== undefined && <MetinAlani ad="metin" etiket="Metin" deger={sayfa.metin} uzun />}
        {sayfa.maddeler?.map((madde, index) => (
          <MetinAlani key={index} ad={`madde-${index}`} etiket={`Tanıtım maddesi ${index + 1}`} deger={madde} />
        ))}
        {sayfa.degerBasligi && <MetinAlani ad="degerBasligi" etiket="Değerler bölümü başlığı" deger={sayfa.degerBasligi} />}
        {gruplar.map(([alan, etiket]) => (
          <fieldset className="mt-3" key={alan}>
            <legend className="h6">{etiket}</legend>
            {sayfa[alan].map((kart, index) => (
              <div className="border rounded p-3 mb-2" key={kart.id ?? index}>
                <MetinAlani ad={`${alan}-${index}-baslik`} etiket={`Kart ${index + 1} başlığı`} deger={kart.baslik} />
                <MetinAlani ad={`${alan}-${index}-metin`} etiket={`Kart ${index + 1} metni`} deger={kart.metin} uzun />
              </div>
            ))}
          </fieldset>
        ))}
        {firma && gorunenFirmaAlanlari.map(({ ad, etiket, tip, gerekli }) => (
          <MetinAlani key={ad} ad={ad} etiket={etiket} tip={tip} gerekli={gerekli} deger={firma[ad]} />
        ))}
        {sayfa.gorsel && (
          <div className="mb-3">
            <img src={kaynak} alt="Sayfa görseli önizlemesi" className="img-fluid rounded mb-2" style={{ maxHeight: "10rem" }} />
            <label htmlFor="kurumsal-gorsel" className="form-label d-block">Görsel yükle</label>
            <input id="kurumsal-gorsel" className="form-control" type="file" accept={Object.keys(resimAyari.bicimler).join(",")}
              aria-describedby="kurumsal-gorsel-bilgi" aria-invalid={Boolean(gorselHatasi)} onChange={gorselSec} />
            <small id="kurumsal-gorsel-bilgi">PNG, JPEG, WebP veya GIF · En fazla {resimAyari.sinir} MB</small>
            {gorselHatasi && <p role="alert">{gorselHatasi}</p>}
            {gorsel && (
              <>
                <p className="text-break mt-2 mb-1">{gorsel.ad}</p>
                <MetinAlani ad="gorsel-alt" etiket="Görsel alternatif metni" deger={gorsel.alt ?? sayfa.baslik.replace(/\n/g, " ")} />
              </>
            )}
            {(gorsel || gorselHatasi) && <button type="button" className="btn btn-sm btn-outline-secondary mt-2"
              onClick={() => { setGorsel(undefined); setGorselHatasi(""); }}>Varsayılan görseli kullan</button>}
          </div>
        )}
        {hata && <p role="alert">{hata}</p>}
        <div className="d-flex flex-wrap gap-2">
          <button className="button border-0" type="submit">Kaydet</button>
          <button className="btn btn-outline-secondary" type="button" onClick={vazgec}>Vazgeç</button>
        </div>
      </fieldset>
    </form>
  );
}

export default function IcerikYonetimi() {
  const dispatch = useDispatch();
  const [id, setId] = useState("tanitim");
  const sayfa = useSelector(kurumsalSayfa(id));
  const hazir = useSelector(kurumsalHazir);
  const [surum, setSurum] = useState(0);
  const [bekliyor, setBekliyor] = useState(false);
  const [bildirim, setBildirim] = useState(null);

  function taslagiSifirla() {
    setSurum((deger) => deger + 1);
    setBildirim(null);
  }

  async function kaydet(veri) {
    setBekliyor(true);
    setBildirim(null);
    try {
      await dispatch(kurumsalSayfayiKaydet(id, veri));
      setSurum((deger) => deger + 1);
      setBildirim({ metin: veri ? "Sayfa içeriği kaydedildi." : "Varsayılan içerik geri yüklendi." });
    } catch {
      setBildirim({ hata: true, metin: "İçerik kaydedilemedi. Tarayıcı depolama ayarlarını kontrol edin." });
    } finally {
      setBekliyor(false);
    }
  }

  return (
    <section className="floriva-sayfa" aria-labelledby="icerik-yonetimi-baslik">
      <h1 id="icerik-yonetimi-baslik" className="h3">İçerik Yönetimi</h1>
      <label className="form-label" htmlFor="kurumsal-sayfa">Düzenlenecek sayfa</label>
      <select className="form-select mb-3" id="kurumsal-sayfa" value={id} disabled={bekliyor}
        onChange={(event) => { setId(event.target.value); setBildirim(null); }}>
        {Object.entries(sayfalar).map(([deger, ad]) => <option key={deger} value={deger}>{ad}</option>)}
      </select>
      <button type="button" className="btn btn-outline-secondary" disabled={bekliyor || !hazir}
        onClick={() => { if (window.confirm(`“${sayfalar[id]}” sayfasının varsayılan içeriği geri yüklensin mi?`)) kaydet(null); }}>
        Varsayılan içeriğe dön
      </button>
      <div role="status" className="mt-2">{!hazir ? "İçerik yükleniyor…" : !bildirim?.hata && bildirim?.metin}</div>
      {bildirim?.hata && <p role="alert">{bildirim.metin}</p>}
      {hazir && <SayfaFormu key={`${id}-${surum}`} id={id} sayfa={sayfa} bekliyor={bekliyor} kaydet={kaydet} vazgec={taslagiSifirla} />}
    </section>
  );
}
