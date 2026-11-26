import { useEffect, useState } from "react";

const belgeSiniri = 10;
const gorselSiniri = 5;

export const dosyaAlanlari = [
  { alan: "pdf", etiket: "PDF dosyası", tur: "PDF", sinir: belgeSiniri, bicimler: { ".pdf": "application/pdf" } },
  { alan: "word", etiket: "Word dosyası", tur: "Word", sinir: belgeSiniri, bicimler: {
    ".doc": "application/msword",
    ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  } },
  { alan: "resim", etiket: "Resim", sinir: gorselSiniri, bicimler: {
    ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
    ".webp": "image/webp", ".gif": "image/gif",
  } },
];

export function duyuruDosyasi(dosya, { etiket, tur, sinir, bicimler }) {
  const uzanti = dosya.name.slice(dosya.name.lastIndexOf(".")).toLowerCase();
  const mime = bicimler[uzanti];
  if (!mime || (dosya.type && dosya.type !== "application/octet-stream" && dosya.type !== mime)) {
    throw new Error(`${etiket} için izin verilen biçimler: ${Object.keys(bicimler).join(", ")}.`);
  }
  if (!dosya.size || dosya.size > sinir * 1024 * 1024) {
    throw new Error(`${etiket} boş olamaz ve ${sinir} MB sınırını aşamaz.`);
  }
  return { ad: dosya.name, tur, blob: dosya.slice(0, dosya.size, mime) };
}

export function useDosyaUrl(blob, kaynak) {
  const [adres, setAdres] = useState(null);
  useEffect(() => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    setAdres({ blob, url });
    return () => URL.revokeObjectURL(url);
  }, [blob]);
  return blob ? (adres?.blob === blob ? adres.url : undefined) : kaynak;
}
