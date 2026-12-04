import React from "react";
import { useSelector } from "react-redux";
import { kurumsalSayfa } from "../../Redux/kurumsalIcerik";
import { useDosyaUrl } from "./Duyurular/duyuruDosyalari";
import BakimRehberiDuzeni, { BakimBolumu, BakimKartlari } from "./BakimRehberiDuzeni";

const isikKartlari = [
  {
    baslik: "Doğrudan güneş",
    ikon: "ri-sun-line",
    icerik: "Güneş ışınları yapraklara doğrudan ulaşır. Işığa kademeli alıştırılmış çöl kaktüsleri ve aloe vera için güneş alan bir pencere uygundur.",
  },
  {
    baslik: "Aydınlık, dolaylı ışık",
    ikon: "ri-sun-cloudy-line",
    icerik: "Konum aydınlıktır, güneş ışınları yapraklara doğrudan vurmaz. Monstera, kauçuk bitkisi ve Phalaenopsis orkideleri için iyi bir başlangıçtır.",
  },
  {
    baslik: "Düşük ışık",
    ikon: "ri-cloud-line",
    icerik: "Gün ışığı daha zayıftır. Paşa kılıcı bu koşulu tolere edebilir. Barış çiçeği de düşük ışıkta yaşayabilir, ancak daha az çiçek açabilir. Penceresiz karanlık bir alan bitki yetiştirmek için yeterli değildir.",
  },
];

const belirtiler = [
  {
    baslik: "Işık yetersizse",
    ikon: "ri-plant-line",
    icerik: "Sürgünler ışığa doğru uzayabilir, yapraklar arasındaki boşluk artabilir ve çiçeklenme azalabilir. Bitkiyi birden yoğun güneşe çıkarmadan daha aydınlık bir noktaya alın.",
  },
  {
    baslik: "Işık fazla geliyorsa",
    ikon: "ri-sun-line",
    icerik: "Güneşe dönük yapraklarda soluk, kuru veya kahverengi yanık lekeleri oluşabilir. Öğle güneşinde tül kullanın veya bitkiyi pencereden biraz uzaklaştırın.",
  },
];

export default function IsikIhtiyaci() {
  const sayfa = useSelector(kurumsalSayfa("bakimIsik"));
  const gorsel = useDosyaUrl(sayfa.yuklenenGorsel?.blob, sayfa.gorsel) ?? sayfa.gorsel;
  return (
    <BakimRehberiDuzeni
      baslik={sayfa.baslik}
      gorsel={gorsel}
      alt="Yeşil, yarıklı yapraklarıyla saksıda Monstera"
      giris={
        <>
          <p>{sayfa.aciklama}</p>
          <p className="mb-0">{sayfa.metin}</p>
        </>
      }
    >
      <BakimBolumu baslik="Üç ışık koşulunu tanıyın">
        <p>Bitkiler büyümek için ihtiyaç duydukları enerjiyi ışıkla üretir. Bir konumu değerlendirirken hem ışığın gücüne hem gün boyunca ne kadar sürdüğüne bakın.</p>
        <div className="table-responsive floriva-bakim__kart">
          <table className="table floriva-bakim__tablo align-middle mb-0">
            <caption className="visually-hidden">İç mekânda ışık düzeyleri ve uygun bitkiler</caption>
            <thead>
              <tr><th scope="col">Işık koşulu</th><th scope="col">Açıklama ve bitki örnekleri</th></tr>
            </thead>
            <tbody>
              {isikKartlari.map(({ baslik, ikon, icerik }) => (
                <tr key={baslik}>
                  <th scope="row">
                    <i className={`floriva-bakim__ikon ${ikon} me-2`} aria-hidden="true" />
                    {baslik}
                  </th>
                  <td>{icerik}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </BakimBolumu>
      <BakimBolumu baslik="Yanlış ışığın belirtileri">
        <BakimKartlari kartlar={belirtiler} sutun="row-cols-lg-2" />
      </BakimBolumu>
      <BakimBolumu baslik="Evde doğru noktayı seçin">
        <ul className="floriva-bakim__ipuclari ps-5 mb-0">
          <li><strong>Doğu penceresi</strong> genellikle daha yumuşak sabah güneşi alır. Orkidenizi burada, sert güneş yapraklara vurmadan konumlandırabilirsiniz.</li>
          <li><strong>Güney ve batı pencereleri</strong> güçlü güneş alabilir. Kaktüs için aydınlık bir yer, Monstera içinse tül arkasında dolaylı ışık sağlayabilir.</li>
          <li><strong>Kuzeye bakan pencere veya odanın içi</strong> çoğunlukla daha az ışık alır. Bitkiyi yerleştirmeden önce dış gölgeyi, perdeyi ve günün farklı saatlerindeki ışığı gözlemleyin.</li>
        </ul>
      </BakimBolumu>
    </BakimRehberiDuzeni>
  );
}
