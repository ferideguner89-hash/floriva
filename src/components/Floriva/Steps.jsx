const adimlar = [
  ["Bitkinizi seçin", "Çeşitlerimiz arasından yaşam alanınıza uygun bitkiyi seçin."],
  ["Sipariş verin", "Siparişiniz onaylandıktan sonra ürününüz gönderime hazırlanır."],
  ["Teslim alın", "Bitkiniz belirttiğiniz adrese teslim edilir."],
];

export default function Steps() {
  return (
    <section className="purchase-guide section container">
      <h2 className="section__title">Bitkinize ulaşmanın üç adımı</h2>
      <ol>
        {adimlar.map(([baslik, aciklama]) => (
          <li key={baslik}><h3>{baslik}</h3><p>{aciklama}</p></li>
        ))}
      </ol>
    </section>
  );
}
