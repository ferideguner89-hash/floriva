import { buketler } from "./buketler";
import { bitkiler } from "./saksiBitkisiVerileri";
import { sukulentKaktusUrunleri } from "./sukulentKaktusVerileri";
import { vitrinUrunleri } from "./vitrinUrunleri";

export const katalogKategorileri = [
  { id: "flowers", ad: "Çiçek Buketleri" },
  { id: "houseplants", ad: "Saksı Bitkileri" },
  { id: "succulents", ad: "Sukulent ve Kaktüsler" },
];

const urunler = new Map();
const yesilBitki = vitrinUrunleri.find((urun) => urun.slug === "yesil-bitki");

for (const [kategori, liste] of [
  ["flowers", buketler],
  ["houseplants", [...bitkiler, yesilBitki]],
  ["succulents", sukulentKaktusUrunleri],
]) {
  for (const urun of liste) {
    const kayit = urunler.get(urun.slug);
    if (kayit) kayit.kategoriler.push(kategori);
    else urunler.set(urun.slug, { ...urun, kategoriler: [kategori] });
  }
}

export const sayfaBoyutu = 6;
export const katalogGorselleri = [...urunler.values()].map(({ slug, ad, gorsel }) => ({ id: slug, ad, gorsel }));
const gorseller = new Map(katalogGorselleri.map(({ id, gorsel }) => [id, gorsel]));

export function urunGorseliniBagla(urun) {
  return { ...urun, gorsel: gorseller.get(urun.gorselId) ?? katalogGorselleri[0].gorsel };
}

export const baslangicKatalogu = [...urunler.values()].map((urun) => {
  const vitrinSirasi = vitrinUrunleri.findIndex((item) => item.slug === urun.slug);
  return {
    ...urun,
    id: urun.slug,
    gorselId: urun.slug,
    ozellikler: urun.ozellikler ?? { "Çiçek türü": urun.tur },
    stok: 8,
    demoStokSurumu: 1,
    yayinda: true,
    oneCikan: vitrinSirasi >= 0 || urun.kategoriler.includes("flowers"),
    vitrinSirasi: vitrinSirasi >= 0 ? vitrinSirasi : undefined,
  };
});

export const katalogUrunleri = (state) => state.KatalogReducer;

export function katalogSonucu(urunListesi, kategoriler, siralama) {
  const sonuc = urunListesi.filter(({ yayinda, kategoriler: urunKategorileri }) =>
    yayinda && (!kategoriler.length || urunKategorileri.some((kategori) => kategoriler.includes(kategori)))
  );

  if (siralama === "asc") sonuc.sort((a, b) => a.fiyat - b.fiyat);
  if (siralama === "desc") sonuc.sort((a, b) => b.fiyat - a.fiyat);
  return sonuc;
}
