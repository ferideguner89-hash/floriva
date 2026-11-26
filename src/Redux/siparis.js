import { katalogKayitlariniOku } from "./katalog";
import { sepetKayitlariniOku, sepetOzeti } from "./sepet";
import { ticaretKaydedildi, ticaretOku, ticaretYaz } from "./ticaretKaydi";
import { yerelHesaplar } from "./AuthRouter/demoSession";

export const siparisDurumlari = {
  bekliyor: "Bekliyor",
  hazirlaniyor: "Hazırlanıyor",
  kargoda: "Kargoya Verildi",
  teslim: "Teslim Edildi",
  iptal: "İptal Edildi",
};

const gecisler = {
  bekliyor: ["hazirlaniyor", "iptal"],
  hazirlaniyor: ["kargoda", "iptal"],
  kargoda: ["teslim"],
  teslim: [],
  iptal: [],
};

export const demoTeslimatlar = {
  okul: "Örnek Kampüs Teslim Noktası",
  magaza: "Örnek Mağaza Teslim Noktası",
};

export const izinliSiparisDurumlari = (durum) => gecisler[durum] ?? [];
export const siparisKayitlari = (state) => state.SiparisReducer;

export function hesabaAitSiparisler(siparisler, kullaniciId) {
  if (typeof kullaniciId !== "string" || !kullaniciId) return [];
  return siparisler.filter((item) => item.kullaniciId === kullaniciId);
}

export function siparisHesabiBiliniyor(siparis) {
  return yerelHesaplar.some(({ id }) => id === siparis.kullaniciId);
}

export function siparisleriOku() {
  try {
    return ticaretOku()?.siparisler ?? [];
  } catch {
    return [];
  }
}

export function siparisReducer(state = [], action) {
  if (action.type === "siparis/yuklendi") return action.payload;
  return action.type === ticaretKaydedildi ? action.payload.siparisler : state;
}

export const sepetImzasi = (satirlar) => JSON.stringify(satirlar.map(({ id, adet, kurus }) => [id, adet, kurus]));

function kaydet(dispatch, kayit) {
  ticaretYaz(kayit);
  dispatch({ type: ticaretKaydedildi, payload: kayit });
}

export const ticaretiYenile = () => (dispatch) => {
  try {
    const kayit = ticaretOku();
    if (kayit) dispatch({ type: ticaretKaydedildi, payload: kayit });
    else dispatch({ type: "siparis/yuklendi", payload: [] });
  } catch {
    // Geçersiz dış değişiklik ekrandaki son okunabilir verinin üzerine yazılmaz.
  }
};

export function demoSiparisOlustur(teslimat, onay, imza) {
  return (dispatch, getState) => {
    const { loginUser, isAuth } = getState().AuthReducer;
    if (!isAuth || loginUser.role !== "user") return { hata: "Müşteri hesabıyla giriş yapın." };
    if (!onay || !Object.prototype.hasOwnProperty.call(demoTeslimatlar, teslimat)) {
      return { hata: "Örnek teslimat noktasını seçin ve siparişi onaylayın." };
    }

    try {
      const urunler = katalogKayitlariniOku() ?? [];
      const sepetler = sepetKayitlariniOku();
      const siparisler = ticaretOku()?.siparisler ?? [];
      const { satirlar, uygunSatirlar, toplam } = sepetOzeti(sepetler[loginUser.id] ?? [], urunler);
      if (satirlar.some(({ urun, adet }) => urun?.yayinda && urun.stok < adet)) {
        return { hata: "Stok yetersiz. Sepetteki adetleri düzeltip yeniden deneyin." };
      }
      if (!uygunSatirlar.length) return { hata: "Sepette siparişe uygun ürün yok." };
      if (sepetImzasi(uygunSatirlar) !== imza) {
        return { hata: "Sepet veya fiyatlar değişti. Güncel özeti inceleyip tekrar onaylayın." };
      }

      const tarih = new Date().toISOString();
      const taban = `FL-${window.crypto?.randomUUID?.() ?? Date.now().toString(36)}`.toUpperCase();
      let id = taban;
      let sira = 1;
      const mevcutNumaralar = new Set(siparisler.map((siparis) => siparis.id));
      while (mevcutNumaralar.has(id)) id = `${taban}-${sira++}`;

      const kalemler = uygunSatirlar.map(({ urun, adet, kurus }) => ({
        urunId: urun.id, ad: urun.ad, birimFiyat: urun.fiyat, adet,
        araToplam: kurus / 100, kategoriler: urun.kategoriler,
      }));
      const siparis = {
        id, tarih, kullaniciId: loginUser.id, kullaniciAdi: loginUser.name,
        teslimat, kalemler, toplam, durum: "bekliyor",
      };
      const adetler = new Map(kalemler.map(({ urunId, adet }) => [urunId, adet]));
      kaydet(dispatch, {
        urunler: urunler.map((urun) => adetler.has(urun.id) ? { ...urun, stok: urun.stok - adetler.get(urun.id) } : urun),
        sepetler: { ...sepetler, [loginUser.id]: [] },
        siparisler: [siparis, ...siparisler],
      });
      return { siparis };
    } catch {
      return { hata: "Sipariş kaydı oluşturulamadı. Sepetiniz korunuyor." };
    }
  };
}

export function demoSiparisDurumuDegistir(id, durum) {
  return (dispatch, getState) => {
    const { loginUser, isAuth } = getState().AuthReducer;
    if (!isAuth || loginUser.role !== "admin") return "Bu işlem yönetici oturumu gerektirir.";

    try {
      const kayit = ticaretOku();
      const siparis = kayit?.siparisler.find((item) => item.id === id);
      if (!siparis || !izinliSiparisDurumlari(siparis.durum).includes(durum)) {
        return "Bu sipariş için seçilen durum geçişine izin verilmiyor.";
      }
      const iadeler = new Map(durum === "iptal" ? siparis.kalemler.map(({ urunId, adet }) => [urunId, adet]) : []);
      kaydet(dispatch, {
        ...kayit,
        urunler: kayit.urunler.map((urun) => iadeler.has(urun.id) ? { ...urun, stok: urun.stok + iadeler.get(urun.id) } : urun),
        siparisler: kayit.siparisler.map((item) => item.id === id ? { ...item, durum } : item),
      });
      return "";
    } catch {
      return "Sipariş durumu kaydedilemedi.";
    }
  };
}
