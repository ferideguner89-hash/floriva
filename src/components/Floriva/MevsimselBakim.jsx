import React from "react";
import BakimRehberiDuzeni, { BakimBolumu, BakimKartlari } from "./BakimRehberiDuzeni";
import sukulent from "./img/saksibitkileri/sukulent-aranzmani.webp";

const mevsimler = [
  {
    baslik: "İlkbahar",
    ikon: "ri-seedling-line",
    oneriler: {
      Sulama: "Yeni sürgünler çıktığında toprak daha hızlı kuruyabilir. Nemi daha sık kontrol edin.",
      Işık: "Günler uzadıkça bitkiyi daha güçlü ışığa kademeli alıştırın.",
      Sıcaklık: "Pencereyi havalandırmak için açarken bitkileri soğuk hava akımından koruyun.",
      Nem: "Kuru odalarda nemi ölçün ve tropik türlerin ihtiyacına göre ayarlayın.",
      Gübreleme: "Aktif büyüme başladığında bitki türüne ve ürün etiketine uygun gübrelemeye başlayın.",
    },
  },
  {
    baslik: "Yaz",
    ikon: "ri-sun-line",
    oneriler: {
      Sulama: "Sıcak günlerde toprak nemini daha sık kontrol edin. Bitkinin ihtiyacına göre sulayın ve suyu süzdürün.",
      Işık: "Hassas yaprakları yoğun öğle güneşinden tül perdeyle koruyun.",
      Sıcaklık: "Bitkileri aşırı ısınan cam yüzeylerden ve klimanın doğrudan hava akımından uzak tutun.",
      Nem: "Klimalı odalarda nem düşebilir. Nem seven bitkiler için oda nemini kontrol edin.",
      Gübreleme: "Büyümeye devam eden bitkileri etikete göre gübreleyin. Aşırı sıcak nedeniyle gelişim durmuşsa gübrelemeyi erteleyin.",
    },
  },
  {
    baslik: "Sonbahar",
    ikon: "ri-leaf-line",
    oneriler: {
      Sulama: "Toprak daha yavaş kuruyorsa sulamalar arasındaki süreyi uzatın.",
      Işık: "Günler kısaldığında bitkinin ihtiyacına göre daha aydınlık bir pencereye yaklaşın.",
      Sıcaklık: "Dışarıdaki hassas saksıları geceler soğumadan içeri alın. Yaprak altlarını zararlılar için kontrol edin.",
      Nem: "Isıtma başladığında oda nemini izleyin. İhtiyaç varsa nem seven türler için nemlendirici kullanın.",
      Gübreleme: "Büyüme yavaşladığında gübreleme sıklığını azaltın.",
    },
  },
  {
    baslik: "Kış",
    ikon: "ri-temp-cold-line",
    oneriler: {
      Sulama: "Gelişimi yavaşlayan bitkiler genellikle daha az su kullanır. Isıtılan odalarda ise nemi her sulamadan önce kontrol edin.",
      Işık: "Bitkiyi türüne uygun, aydınlık bir konuma alın. Yaprakların tozunu silerek ışık almasını kolaylaştırın.",
      Sıcaklık: "Saksıları cereyandan ve kaloriferden uzak tutun. Hassas yaprakların soğuk cama değmesini önleyin.",
      Nem: "Isıtıcılar havayı kurutabilir. Tropik türlerde oda nemini izleyin ve gerekirse ayarlayın.",
      Gübreleme: "Büyümesi duran bitkilerde gübrelemeye ara verin. Büyümeye devam eden türlerin ihtiyacını ayrı değerlendirin.",
    },
  },
];

const mevsimKartlari = mevsimler.map(({ baslik, ikon, oneriler }) => ({
  baslik,
  ikon,
  icerik: (
    <dl className="mb-0">
      {Object.entries(oneriler).map(([konu, oneri]) => (
        <React.Fragment key={konu}>
          <dt>{konu}</dt>
          <dd>{oneri}</dd>
        </React.Fragment>
      ))}
    </dl>
  ),
}));

export default function MevsimselBakim() {
  return (
    <BakimRehberiDuzeni
      baslik="Mevsimsel Bakım"
      gorsel={sukulent}
      alt="Aynı saksıda farklı yaprak biçimlerine sahip sukulentler"
      giris={
        <>
          <p>Bitkilerin bakım ihtiyaçları mevsimlere göre değişiklik gösterebilir. Sulama, ışık ve gübreleme düzenini mevsime uygun şekilde ayarlamak bitkilerin sağlıklı kalmasına yardımcı olur.</p>
          <p className="mb-0">Bu bölümde ilkbahar, yaz, sonbahar ve kış dönemlerinde bitkilerinize nasıl bakım yapmanız gerektiği hakkında temel bilgiler bulabilirsiniz.</p>
        </>
      }
    >
      <BakimBolumu baslik="Dört mevsim bakım">
        <BakimKartlari kartlar={mevsimKartlari} sutun="row-cols-lg-2" />
      </BakimBolumu>
      <BakimBolumu baslik="Mevsim geçişlerinde küçük ayarlamalar">
        <ul className="floriva-bakim__ipuclari ps-5 mb-0">
          <li>Bitkiyi yeni ışık ve sıcaklık koşullarına kademeli alıştırın. Dışarıdan içeri aldığınız saksıları bir süre diğer bitkilerden ayrı gözlemleyin.</li>
          <li>Kalorifer veya klima kullanımı başladığında saksının ne kadar sürede kuruduğunu yeniden kontrol edin.</li>
          <li>Bakım düzenini bitkinin türüne ve büyüme durumuna göre belirleyin. Aynı odadaki iki bitkinin ihtiyacı farklı olabilir.</li>
        </ul>
      </BakimBolumu>
    </BakimRehberiDuzeni>
  );
}
