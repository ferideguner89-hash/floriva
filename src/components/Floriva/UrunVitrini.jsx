import React from 'react'
import { useSelector } from 'react-redux'
import { katalogUrunleri } from './demoKatalog'
import BitkiKarti from "./BitkiKarti";

export default function UrunVitrini() {
  const vitrinUrunleri = useSelector(katalogUrunleri)
    .filter((urun) => urun.yayinda && urun.oneCikan && !urun.kategoriler.includes("flowers"))
    .sort((a, b) => (a.vitrinSirasi ?? Infinity) - (b.vitrinSirasi ?? Infinity))

  return (
    <section className="product section container" id="products">
        <h2 className="section__title-center">Ürünlerimizi Keşfedin</h2>
        <p className="text-center">
          Özenle seçilmiş çiçek ve bitkilerimizi keşfedin.
        </p>

        <div className="plant-grid">
          {vitrinUrunleri.map((urun) => (
            <BitkiKarti key={urun.slug} urun={urun} />
          ))}
        </div>
      </section>
  )
}
