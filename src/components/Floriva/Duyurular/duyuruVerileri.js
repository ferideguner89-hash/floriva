import lale from "../img/cicekbuketleri/lale.webp";
import sukulent from "../img/saksibitkileri/sukulent-aranzmani.webp";

// ekler öğeleri: { ad: "Bakım rehberi", tur: "PDF" veya "Word", url: "…" }
export const duyurular = [
  {
    id: "sonbahar-buketleri",
    baslik: "Sonbahar buketlerinde hafta sonu fırsatı",
    ozet: "Seçili buketlerde hafta sonuna özel yüzde 10 indirim.",
    icerik: "21–22 Kasım tarihlerinde seçili buketler yüzde 10 indirimli. Kampanya stoklarla sınırlıdır ve diğer indirimlerle birleştirilemez.",
    tarih: "2026-11-20",
    gorsel: { kaynak: lale, alt: "Pembe lalelerden oluşan buket" },
    ikon: "ri-price-tag-3-line",
    ekler: [],
  },
  {
    id: "kis-bakimi",
    baslik: "Bitkilerinizi kışa hazırlayın",
    ozet: "Soğuk aylarda ışık ve sulama düzenini yeniden gözden geçirin.",
    icerik: "Bitkilerinizi soğuk hava akımından ve kaloriferin doğrudan sıcaklığından uzak tutun. Sulama sıklığını belirlemek için takvimin yanı sıra bitkinizin türünü ve toprağın nemini de dikkate alın.",
    tarih: "2026-11-18",
    gorsel: null,
    ikon: "ri-temp-cold-line",
    ekler: [],
  },
  {
    id: "sukulent-koleksiyonu",
    baslik: "Sukulent aranjmanları koleksiyona eklendi",
    ozet: "Küçük alanlara uygun sukulent aranjmanlarını keşfedin.",
    icerik: "Farklı yaprak biçimlerine sahip sukulentleri bir araya getiren aranjmanlarımız Saksı Bitkileri koleksiyonunda yerini aldı. Aranjmanları doğal ışık alan bir masa veya raf için değerlendirebilirsiniz.",
    tarih: "2026-11-15",
    gorsel: { kaynak: sukulent, alt: "Farklı sukulentlerin bir araya getirildiği aranjman" },
    ikon: "ri-plant-line",
    ekler: [],
  },
  {
    id: "ogretmenler-gunu",
    baslik: "Öğretmenler Günü için hediye notu",
    ozet: "Buketinizin yanına kişisel bir teşekkür notu ekleyin.",
    icerik: "24 Kasım için hazırlanan buketlere ücretsiz hediye notu eklenebilir. Yoğunluk nedeniyle teslimat planını önceden oluşturmanızı öneriyoruz.",
    tarih: "2026-11-12",
    gorsel: null,
    ikon: "ri-gift-line",
    ekler: [],
  },
  {
    id: "saksida-drenaj",
    baslik: "Saksı seçiminde drenaja dikkat",
    ozet: "Sulama sonrası fazla suyun saksıdan çıkabildiğini kontrol edin.",
    icerik: "Drenaj delikli bir iç saksı, fazla suyun süzülmesine yardımcı olur. Dekoratif bir dış saksı kullanıyorsanız sulamadan sonra tabanda biriken suyu boşaltın.",
    tarih: "2026-11-08",
    gorsel: null,
    ikon: "ri-drop-line",
    ekler: [],
  },
  {
    id: "buket-bakimi",
    baslik: "Buketiniz için ilk gün bakım önerileri",
    ozet: "Temiz vazo ve taze suyla buketinizi karşılayın.",
    icerik: "Çiçekleri temiz bir vazoya yerleştirin ve su seviyesinin altında kalan yaprakları çıkarın. Vazoyu doğrudan güneşten ve ısı kaynaklarından uzak tutun, suyu düzenli olarak yenileyin.",
    tarih: "2026-11-04",
    gorsel: null,
    ikon: "ri-leaf-line",
    ekler: [],
  },
];

const tarihBicimi = new Intl.DateTimeFormat("tr-TR", {
  dateStyle: "long",
  timeZone: "UTC",
});

export function duyuruTarihi(tarih) {
  return tarihBicimi.format(new Date(tarih));
}
