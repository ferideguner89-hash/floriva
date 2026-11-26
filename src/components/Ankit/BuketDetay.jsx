import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { katalogKategorileri, katalogUrunleri } from "./demoKatalog";
import { tlFiyati } from "./urunSunumu";
import SepeteEkle from "./SepeteEkle";

const kategoriYollari = {
  flowers: "/cicek-buketleri", houseplants: "/saksi-bitkileri", succulents: "/sukulent-kaktus",
};

export default function BuketDetay() {
  const { slug } = useParams();
  const urun = useSelector(katalogUrunleri).find((item) => item.slug === slug && item.yayinda);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!urun) {
    return (
      <main className="section container mt-5">
        <h1 className="section__title">Ürün bulunamadı veya yayında değil</h1>
        <Link className="button" to="/products">Ürün Kataloğu</Link>
      </main>
    );
  }

  const [kategoriId] = urun.kategoriler;
  const kategori = katalogKategorileri.find(({ id }) => id === kategoriId)?.ad;
  const kategoriYolu = kategoriYollari[kategoriId] ?? "/products";
  const ozellikler = urun.ozellikler;
  const buket = kategoriId === "flowers";
  const sukulent = urun.kategoriler.includes("succulents");
  const bakim = buket
    ? "Çiçekleri temiz bir vazoya yerleştirin. Su altında kalan yaprakları çıkarın ve vazoyu ısı kaynaklarından uzak tutun."
    : sukulent
      ? "Toprağın kurumasını bekleyin ve sulama sonrası suyu süzdürün. Bitkiyi daha güçlü ışığa kademeli alıştırın."
      : "Toprak nemini sulamadan önce kontrol edin. Bitkiyi ani sıcaklık değişimlerinden koruyun.";

  return (
    <main className="section container mt-5">
      <div className="row g-4 align-items-center">
        <div className="col-md-6 text-center">
          <img className="img-fluid" src={urun.gorsel} alt={urun.tur ?? urun.ad} />
        </div>
        <div className="col-md-6">
          <h1 className="section__title">{urun.ad}</h1>
          <p className="mb-3">{urun.aciklama}</p>
          <h2 className="h5">Ürün Özellikleri</h2>
          <dl className="mb-3">
            {Object.entries(ozellikler).map(([baslik, deger]) => (
              <React.Fragment key={baslik}>
                <dt>{baslik}</dt>
                <dd>{deger}</dd>
              </React.Fragment>
            ))}
            <dt>Kategori</dt>
            <dd>{kategori}</dd>
          </dl>
          <h2 className="h5">Bakım bilgileri</h2>
          <p className="mb-2">{bakim}</p>
          {!buket && <Link className="d-inline-block mb-3 text-decoration-underline" to="/sulama-rehberi">Sulama Rehberi</Link>}
          <p className="fw-bold mb-3">{tlFiyati(urun.fiyat)}</p>
          <div className="d-flex flex-wrap align-items-start gap-2">
            <div><SepeteEkle urun={urun} /></div>
            <Link className="button" to={kategoriYolu}>{kategori}</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
