import beyazOrkide from "./img/saksibitkileri/beyaz-orkide.webp";
import monstera from "./img/saksibitkileri/monstera.webp";
import barisCicegi from "./img/saksibitkileri/baris-cicegi.webp";
import pasaKilici from "./img/saksibitkileri/pasa-kilici.webp";
import kaucukBitkisi from "./img/saksibitkileri/kaucuk-bitkisi.webp";
import sukulentAranjmani from "./img/saksibitkileri/sukulent-aranzmani.webp";

export const bitkiler = [
  {
    id: 1,
    slug: "beyaz-orkide",
    ad: "Beyaz Orkide",
    fiyat: 649,
    aciklama: "Zarafeti ve şıklığı yaşam alanlarınıza taşıyın.",
    gorsel: beyazOrkide,
    etiket: "Çok Satan",
    ozellikler: {
      "Çiçek rengi": "Beyaz",
      "Işık ihtiyacı": "Aydınlık, dolaylı ışık",
      Sulama: "Yetiştirme ortamı kurumaya yaklaştığında",
    },
  },
  {
    id: 2,
    slug: "monstera",
    ad: "Monstera",
    fiyat: 899,
    aciklama: "Tropikal güzelliği evinizin her köşesinde hissedin.",
    gorsel: monstera,
    etiket: "Popüler",
    ozellikler: { "Yaprak biçimi": "Geniş, olgunlaştıkça yarıklı" },
  },
  {
    id: 3,
    slug: "baris-cicegi",
    ad: "Barış Çiçeği",
    fiyat: 449,
    aciklama: "Zarif beyaz çiçekleriyle evinize huzur katın.",
    gorsel: barisCicegi,
    etiket: "",
    ozellikler: { "Görünüm": "Beyaz çiçek örtüsü ve yeşil yapraklar" },
  },
  {
    id: 4,
    slug: "pasa-kilici",
    ad: "Paşa Kılıcı",
    fiyat: 399,
    aciklama: "Dayanıklı yapısıyla kolay bakım sunan bir bitki.",
    gorsel: pasaKilici,
    etiket: "Kolay Bakım",
    ozellikler: { "Yaprak biçimi": "Dik ve kılıç biçimli" },
  },
  {
    id: 5,
    slug: "kaucuk-bitkisi",
    ad: "Kauçuk Bitkisi",
    fiyat: 749,
    aciklama: "Parlak yapraklarıyla yaşam alanlarınıza doğal şıklık katar.",
    gorsel: kaucukBitkisi,
    etiket: "Yeni",
    ozellikler: { "Yaprak görünümü": "Geniş ve parlak" },
  },
  {
    id: 6,
    slug: "sukulent-aranjmani",
    ad: "Sukulent Aranjmanı",
    fiyat: 349,
    aciklama: "Birbirinden güzel sukulentlerle hazırlanmış özel aranjman.",
    gorsel: sukulentAranjmani,
    etiket: "Özel Seçim",
    ozellikler: { Aranjman: "Birden fazla sukulent" },
  },
];
