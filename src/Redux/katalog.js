import { baslangicKatalogu, urunGorseliniBagla } from "../components/Floriva/demoKatalog";
import { ticaretAlaniOku, ticaretAlaniYaz, ticaretKaydedildi } from "./ticaretKaydi";

export const katalogStorageKey = "floriva.katalog.v1";
const katalogKaydedildi = "katalog/kaydedildi";

export function katalogKayitlariniOku() {
  const data = ticaretAlaniOku("urunler", katalogStorageKey);
  if (data === null) return null;
  if (!Array.isArray(data) || data.some((urun) =>
    typeof urun?.id !== "string" || typeof urun.slug !== "string" ||
    !Array.isArray(urun.kategoriler) || !Number.isFinite(urun.fiyat) ||
    !Number.isSafeInteger(urun.stok) || !urun.ozellikler || typeof urun.yayinda !== "boolean"
  )) {
    throw new Error("Katalog kaydı okunamadı.");
  }
  return data;
}

function kayitlariYaz(urunler) {
  ticaretAlaniYaz("urunler", katalogStorageKey, urunler.map(({ gorsel, ...urun }) => urun));
}

const eskiBaslangic = JSON.stringify(baslangicKatalogu.map(({ gorsel, demoStokSurumu, ...urun }) => ({ ...urun, stok: 0 })));

export function kataloguOku() {
  try {
    const data = katalogKayitlariniOku();
    // Yalnızca önceki sürümün hiç değiştirilmemiş başlangıç kataloğuna demo stok eklenir.
    if (data && JSON.stringify(data) !== eskiBaslangic) return data.map(urunGorseliniBagla);
    kayitlariYaz(baslangicKatalogu);
  } catch {
    // Okunamayan bir kayıt korunur. Varsayılan katalog yalnızca görüntülenir.
  }
  return baslangicKatalogu;
}

export function katalogReducer(state = baslangicKatalogu, action) {
  if (action.type === ticaretKaydedildi) return action.payload.urunler.map(urunGorseliniBagla);
  return action.type === katalogKaydedildi ? action.payload : state;
}

export const kataloguYenile = () => ({ type: katalogKaydedildi, payload: kataloguOku() });

export function kataloguGuncelle(guncelle) {
  return (dispatch, getState) => {
    if (getState().AuthReducer.loginUser.role !== "admin") return "Bu işlem yönetici oturumu gerektirir.";
    try {
      // Son kalıcı veriyi kullanmak, diğer sekmede yapılmış önceki değişiklikleri korur.
      const urunler = guncelle(katalogKayitlariniOku() ?? baslangicKatalogu).map(urunGorseliniBagla);
      kayitlariYaz(urunler);
      dispatch({ type: katalogKaydedildi, payload: urunler });
      return "";
    } catch (error) {
      return error.name === "QuotaExceededError"
        ? "Tarayıcı depolama alanı dolu. Değişiklik kaydedilemedi."
        : "Katalog kaydedilemedi. Tarayıcı ayarlarını kontrol edip tekrar deneyin.";
    }
  };
}
