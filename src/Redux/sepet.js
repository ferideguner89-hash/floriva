import { ticaretAlaniOku, ticaretAlaniYaz, ticaretKaydedildi } from "./ticaretKaydi";

export const sepetStorageKey = "floriva.sepet.v1";
const guncellendi = "sepet/guncellendi";
const bosSepet = [];

export function sepetKayitlariniOku() {
  const data = ticaretAlaniOku("sepetler", sepetStorageKey);
  if (data === null) return {};
  if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("Sepet kaydı okunamadı");
  return Object.fromEntries(Object.entries(data).map(([hesap, satirlar]) => {
    if (!Array.isArray(satirlar)) throw new Error("Sepet kaydı okunamadı");
    return [hesap, satirlar.filter((satir) =>
      typeof satir?.id === "string" && Number.isSafeInteger(satir.adet) && satir.adet > 0
    )];
  }));
}

export function sepetleriOku() {
  try {
    return sepetKayitlariniOku();
  } catch {
    return {};
  }
}

export function sepetReducer(state = {}, action) {
  if (action.type === ticaretKaydedildi) return action.payload.sepetler;
  return action.type === guncellendi ? action.payload : state;
}

function sepetSahibi(state) {
  return state.AuthReducer.loginUser.id ?? "guest";
}

export const sepetKayitlari = (state) => state.SepetReducer[sepetSahibi(state)] ?? bosSepet;

export function sepetiDegistir(id, fark) {
  return (dispatch, getState) => {
    const state = getState();
    const hesap = sepetSahibi(state);
    try {
      const sepetler = sepetKayitlariniOku();
      const satirlar = sepetler[hesap] ?? bosSepet;
      const onceki = satirlar.find((satir) => satir.id === id)?.adet ?? 0;
      const adet = fark === null ? 0 : Math.max(0, onceki + fark);
      const urun = state.KatalogReducer.find((item) => item.id === id);
      if (adet > onceki) {
        if (!urun?.yayinda) return "Bu ürün artık satışa açık değil.";
        if (adet > urun.stok) return `Stok yetersiz. Bu üründen en fazla ${urun.stok} adet ekleyebilirsiniz.`;
      }
      if (adet === onceki) return "";

      const sonraki = adet === 0 ? satirlar.filter((satir) => satir.id !== id)
        : onceki ? satirlar.map((satir) => satir.id === id ? { id, adet } : satir)
        : [...satirlar, { id, adet }];
      const guncel = { ...sepetler, [hesap]: sonraki };
      ticaretAlaniYaz("sepetler", sepetStorageKey, guncel);
      dispatch({ type: guncellendi, payload: guncel });
      return "";
    } catch {
      return "Sepet güncellenemedi. Tarayıcınızın depolama ayarlarını kontrol edin.";
    }
  };
}

export function misafirSepetiniAktar(dispatch, getState) {
  const { loginUser } = getState().AuthReducer;
  if (loginUser.role !== "user") return "";
  try {
    const sepetler = sepetKayitlariniOku();
    if (!sepetler.guest?.length) return "";
    const adetler = new Map();
    for (const { id, adet } of [...(sepetler[loginUser.id] ?? []), ...sepetler.guest]) {
      adetler.set(id, (adetler.get(id) ?? 0) + adet);
    }
    const guncel = { ...sepetler, guest: [], [loginUser.id]: Array.from(adetler, ([id, adet]) => ({ id, adet })) };
    ticaretAlaniYaz("sepetler", sepetStorageKey, guncel);
    dispatch({ type: guncellendi, payload: guncel });
    return "";
  } catch {
    return "Ziyaretçi sepeti aktarılamadı. Kayıtlı ürünler korunuyor.";
  }
}

export const sepetleriYenile = () => ({ type: guncellendi, payload: sepetleriOku() });

export function sepetOzeti(kayitlar, urunler) {
  const satirlar = kayitlar.map((kayit) => {
    const urun = urunler.find(({ id }) => id === kayit.id);
    const uyari = !urun?.yayinda ? "Ürün silinmiş veya yayından kaldırılmış."
      : kayit.adet > urun.stok ? `Yetersiz stok. Mevcut stok: ${urun.stok} adet.` : "";
    const kurus = uyari ? 0 : Math.round(urun.fiyat * 100) * kayit.adet;
    return { ...kayit, urun, uyari, kurus };
  });
  const uygunSatirlar = satirlar.filter(({ uyari }) => !uyari);
  const toplam = uygunSatirlar.reduce((sum, { kurus }) => sum + kurus, 0) / 100;
  return { satirlar, uygunSatirlar, toplam };
}

