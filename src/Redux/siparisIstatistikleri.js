import { siparisDurumlari } from "./siparis";

export function iptalDisiSiparisTutari(siparisler) {
  return siparisler.reduce((sum, { durum, toplam }) =>
    durum === "iptal" ? sum : sum + Math.round(toplam * 100), 0) / 100;
}

export function siparisIstatistikleri(siparisler) {
  const siparisSayisi = siparisler.length;
  const durumlar = Object.entries(siparisDurumlari).map(([id, ad]) => ({
    ad, adet: siparisler.filter(({ durum }) => durum === id).length,
  }));
  const bekleyen = siparisler.filter(({ durum }) => durum === "bekliyor").length;
  const aktif = siparisler.filter(({ durum }) => durum !== "iptal");
  const toplam = iptalDisiSiparisTutari(siparisler);
  const aylar = new Map();
  const urunler = new Map();
  const kategoriler = new Map();

  for (const siparis of siparisler) {
    if (!Number.isFinite(Date.parse(siparis.tarih))) continue;
    const ay = new Date(siparis.tarih).toISOString().slice(0, 7);
    const aylik = aylar.get(ay) ?? { adet: 0, kurus: 0 };
    aylik.adet += 1;
    if (siparis.durum !== "iptal") aylik.kurus += Math.round(siparis.toplam * 100);
    aylar.set(ay, aylik);
  }
  for (const siparis of aktif) {
    for (const { urunId, ad, adet, kategoriler: urunKategorileri } of siparis.kalemler) {
      const onceki = urunler.get(urunId);
      urunler.set(urunId, { ad: onceki?.ad ?? ad, adet: (onceki?.adet ?? 0) + adet });
      const kategori = urunKategorileri?.[0] ?? "diger";
      kategoriler.set(kategori, (kategoriler.get(kategori) ?? 0) + adet);
    }
  }
  const ayBicimi = new Intl.DateTimeFormat("tr-TR", { month: "short", year: "numeric", timeZone: "UTC" });
  return {
    siparisSayisi, bekleyen, toplam, durumlar,
    aylar: [...aylar].sort(([a], [b]) => a.localeCompare(b)).map(([ay, { adet, kurus }]) => ({
      ad: ayBicimi.format(new Date(`${ay}-01T00:00:00Z`)), adet, tutar: kurus / 100,
    })),
    urunler: [...urunler.values()].sort((a, b) => b.adet - a.adet),
    kategoriler: [...kategoriler].map(([id, adet]) => ({ id, adet })),
  };
}
