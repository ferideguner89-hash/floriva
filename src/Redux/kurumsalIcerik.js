import { icerikDeposu } from "./duyuruDeposu";
import { kurumsalVarsayilanlar } from "../components/Floriva/kurumsalVarsayilanlar";

const anahtar = "kurumsal-sayfalar";
const guncellendi = "kurumsalIcerik/guncellendi";

export function kurumsalReducer(state = { hazir: false, sayfalar: kurumsalVarsayilanlar }, action) {
  if (action.type !== guncellendi) return state;
  const sayfalar = { ...kurumsalVarsayilanlar };
  Object.keys(kurumsalVarsayilanlar).forEach((id) => {
    const kayit = action.payload?.[id];
    if (kayit) sayfalar[id] = { ...kurumsalVarsayilanlar[id], ...kayit };
  });
  return { hazir: true, sayfalar };
}

export const kurumsalHazir = (state) => state.KurumsalReducer.hazir;
export const kurumsalSayfa = (id) => (state) => state.KurumsalReducer.sayfalar[id];

export const kurumsalIcerigiYukle = () => async (dispatch) => {
  let kayitlar;
  try {
    kayitlar = await icerikDeposu(anahtar);
  } catch {
    // Keep the built-in pages readable if browser storage is unavailable.
  }
  dispatch({ type: guncellendi, payload: kayitlar });
};

export const kurumsalSayfayiKaydet = (id, veri) => async (dispatch) => {
  const kayitlar = await icerikDeposu(anahtar, (mevcut) => {
    const sonraki = { ...mevcut };
    if (veri) sonraki[id] = veri;
    else delete sonraki[id];
    return sonraki;
  });
  dispatch({ type: guncellendi, payload: kayitlar });
};
