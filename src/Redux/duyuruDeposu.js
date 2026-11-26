const tablo = "icerik";
export function duyuruDeposu(degistir) {
  return icerikDeposu("duyurular", degistir);
}

// Store each feature under a separate key and commit the text and Blobs together.
export function icerikDeposu(kayit, degistir) {
  if (!window.indexedDB) {
    return degistir
      ? Promise.reject(new Error("Tarayıcı içerik depolamasına izin vermiyor."))
      : Promise.resolve(undefined);
  }

  return new Promise((resolve, reject) => {
    const acilis = window.indexedDB.open("floriva-duyurular", 1);
    acilis.onupgradeneeded = () => acilis.result.createObjectStore(tablo);
    acilis.onerror = () => reject(acilis.error);
    acilis.onsuccess = () => {
      const db = acilis.result;
      const islem = db.transaction(tablo, degistir ? "readwrite" : "readonly");
      const depo = islem.objectStore(tablo);
      const okuma = depo.get(kayit);
      let sonuc;
      let hata;

      okuma.onsuccess = () => {
        try {
          sonuc = degistir ? degistir(okuma.result) : okuma.result;
          if (degistir) depo.put(sonuc, kayit);
        } catch (error) {
          hata = error;
          islem.abort();
        }
      };
      islem.oncomplete = () => {
        db.close();
        resolve(sonuc);
      };
      islem.onabort = () => {
        db.close();
        reject(hata ?? islem.error);
      };
    };
  });
}
