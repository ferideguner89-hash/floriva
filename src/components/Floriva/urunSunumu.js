const fiyatBicimi = new Intl.NumberFormat("tr-TR", {
  maximumFractionDigits: 2,
});

export function tlFiyati(tutar) {
  if (tutar == null || tutar === "" || !Number.isFinite(Number(tutar))) return "";
  return `${fiyatBicimi.format(tutar)} TL`;
}

const kategoriAdlari = {
  flowers: "Çiçekler",
  seeds: "Tohumlar",
  medicinal: "Tıbbi bitkiler",
  vegetable: "Sebzeler",
  herbs: "Aromatik otlar",
};

export function kategoriAdi(kategori) {
  return Object.prototype.hasOwnProperty.call(kategoriAdlari, kategori) ? kategoriAdlari[kategori] : kategori;
}

const urunAdlari = {
  "cacti plant": "Kaktüs",
  "cactus plant": "Saksı Kaktüsü",
  "aloe vera plant": "Aloe Vera",
  "succulent plant": "Sukulent",
  "green plant": "Yeşil Bitki",
};

export function urunAdi(baslik) {
  const anahtar = baslik?.trim().toLowerCase();
  return Object.prototype.hasOwnProperty.call(urunAdlari, anahtar) ? urunAdlari[anahtar] : baslik;
}
