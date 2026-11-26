import { applyMiddleware, combineReducers, legacy_createStore } from "redux";
import { reducer as PlantReducer} from "./ProductRoute/Reducer";
import { authState, reducer as AuthReducer } from "./AuthRouter/reducer";
import { readDemoSession } from "./AuthRouter/demoSession";
import { katalogReducer as KatalogReducer, katalogStorageKey, kataloguOku, kataloguYenile } from "./katalog";
import { sepetReducer as SepetReducer, sepetStorageKey, sepetleriOku, sepetleriYenile } from "./sepet";
import { siparisReducer as SiparisReducer, siparisleriOku, ticaretiYenile } from "./siparis";
import { ticaretStorageKey } from "./ticaretKaydi";
import thunk from "redux-thunk";
import { duyuruReducer as DuyuruReducer, duyurulariYukle } from "./duyurular";
import { kurumsalReducer as KurumsalReducer, kurumsalIcerigiYukle } from "./kurumsalIcerik";

const rootRouter = combineReducers({PlantReducer,AuthReducer,KatalogReducer,SepetReducer,SiparisReducer,DuyuruReducer,KurumsalReducer})

export function createFlorivaStore() {
  const store = legacy_createStore(
    rootRouter,
    { AuthReducer: authState(readDemoSession()), KatalogReducer: kataloguOku(), SepetReducer: sepetleriOku(), SiparisReducer: siparisleriOku() },
    applyMiddleware(thunk)
  );
  store.dispatch(duyurulariYukle());
  store.dispatch(kurumsalIcerigiYukle());
  return store;
}

export const Store = createFlorivaStore();

window.addEventListener("storage", (event) => {
  if (event.key === katalogStorageKey || event.key === null) Store.dispatch(kataloguYenile());
  if (event.key === sepetStorageKey || event.key === null) Store.dispatch(sepetleriYenile());
  if (event.key === ticaretStorageKey || event.key === null) Store.dispatch(ticaretiYenile());
});

