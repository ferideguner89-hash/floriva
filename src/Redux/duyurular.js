import { duyurular } from "../components/Floriva/Duyurular/duyuruVerileri";
import { duyuruDeposu } from "./duyuruDeposu";

const guncellendi = "duyurular/guncellendi";
export const enAzDuyuru = 5;

const sirala = (liste) => [...liste].sort((a, b) => b.tarih.localeCompare(a.tarih));
const baslangic = sirala(duyurular);

export function duyuruReducer(state = baslangic, action) {
  return action.type === guncellendi ? action.payload : state;
}

export const duyuruListesi = (state) => state.DuyuruReducer;

export const duyurulariYukle = () => async (dispatch, getState) => {
  try {
    const liste = await duyuruDeposu();
    if (liste && duyuruListesi(getState()) === baslangic) {
      dispatch({ type: guncellendi, payload: liste });
    }
  } catch {
    // The built-in announcements remain available if browser storage fails.
  }
};

export const duyuruyuKaydet = (duyuru, id) => duyuruyuDegistir((liste) => {
  if (id && !liste.some((kayit) => kayit.id === id)) {
    throw new Error("Düzenlenen duyuru artık mevcut değil.");
  }
  if (id) return liste.map((kayit) => kayit.id === id ? { ...duyuru, id } : kayit);

  const taban = `duyuru-${window.crypto?.randomUUID?.() ?? Date.now().toString(36)}`;
  const kullanilanIdler = new Set(liste.map((kayit) => kayit.id));
  let yeniId = taban;
  let ek = 1;
  while (kullanilanIdler.has(yeniId)) {
    yeniId = `${taban}-${ek}`;
    ek += 1;
  }
  return [{ ...duyuru, id: yeniId }, ...liste];
});

export const duyuruyuSil = (id) => duyuruyuDegistir((liste) => {
  const kalan = liste.filter((kayit) => kayit.id !== id);
  if (kalan.length < enAzDuyuru) throw new Error("Ana sayfada en az beş duyuru kalmalıdır.");
  return kalan;
});

function duyuruyuDegistir(degistir) {
  return async (dispatch) => {
    const liste = await duyuruDeposu((kayitli) => sirala(degistir(kayitli ?? baslangic)));
    dispatch({ type: guncellendi, payload: liste });
  };
}
