import React from 'react'
import { Link } from 'react-router-dom'
import { tlFiyati } from './urunSunumu'
import { useSelector } from 'react-redux'
import { katalogUrunleri } from './demoKatalog'
import SepeteEkle from './SepeteEkle'

export default function UrunVitrini() {
  const vitrinUrunleri = useSelector(katalogUrunleri)
    .filter((urun) => urun.yayinda && urun.oneCikan && !urun.kategoriler.includes("flowers"))
    .sort((a, b) => (a.vitrinSirasi ?? Infinity) - (b.vitrinSirasi ?? Infinity))

  return (
    <div>
      <section className="product section container" id="products">
        <h2 className="section__title-center">Ürünlerimizi <br /> Keşfedin</h2>
        <p className="product__description">
          Özenle seçilmiş çiçek ve bitkilerimizi keşfedin.
        </p>

        <div className="product__container grid">
          {vitrinUrunleri.map((urun) => (
            <article className="product__card" key={urun.slug}>
              <div className="product__circle"></div>
              <img src={urun.gorsel} alt="" className="product__img" />
              <h3 className="product__title">
                <Link to={`/urun/${urun.slug}`} aria-label={`${urun.ad} ürününü incele`} style={{ color: "inherit" }}>{urun.ad}</Link>
              </h3>
              <span className="product__price">{tlFiyati(urun.fiyat)}</span>

              <SepeteEkle urun={urun} compact />
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
