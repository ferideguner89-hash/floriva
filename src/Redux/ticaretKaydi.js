export const ticaretStorageKey = "floriva.ticaret.v1";
export const ticaretKaydedildi = "ticaret/kaydedildi";

export function ticaretOku() {
  const kayit = JSON.parse(window.localStorage.getItem(ticaretStorageKey));
  if (kayit !== null && (!Array.isArray(kayit.urunler) || !Array.isArray(kayit.siparisler) ||
    !kayit.sepetler || typeof kayit.sepetler !== "object" || Array.isArray(kayit.sepetler))) {
    throw new Error("Demo ticaret kaydı okunamadı.");
  }
  return kayit;
}

export function ticaretAlaniOku(alan, eskiAnahtar) {
  const kayit = ticaretOku();
  return kayit ? kayit[alan] : JSON.parse(window.localStorage.getItem(eskiAnahtar));
}

export function ticaretYaz(kayit) {
  window.localStorage.setItem(ticaretStorageKey, JSON.stringify(kayit));
}

export function ticaretAlaniYaz(alan, eskiAnahtar, veri) {
  const kayit = ticaretOku();
  if (kayit) ticaretYaz({ ...kayit, [alan]: veri });
  else window.localStorage.setItem(eskiAnahtar, JSON.stringify(veri));
}
