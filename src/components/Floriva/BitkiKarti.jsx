import { Link } from "react-router-dom";
import SepeteEkle from "./SepeteEkle";
import { tlFiyati } from "./urunSunumu";

export default function BitkiKarti({ urun }) {
  const yol = `/urun/${encodeURIComponent(urun.slug)}`;
  return (
    <article className="plant-card">
      <div className="plant-card__picture"><img src={urun.gorsel} alt="" /></div>
      <div className="plant-card__details">
        <div>
          <h3><Link to={yol} aria-label={`${urun.ad} ürününü incele`}>{urun.ad}</Link></h3>
          <span className="product__price">{tlFiyati(urun.fiyat)}</span>
        </div>
        <SepeteEkle urun={urun} compact />
      </div>
    </article>
  );
}
