import React from 'react'

export default function Steps() {
  return (
    <div>
          <section className="steps section container">
                <div className="steps__bg">
                    <h2 className="section__title-center steps__title" >
                        Bitkinize ulaşmanın <br/> üç adımı
                    </h2>

                    <div className="steps__container grid">
                        <div className="steps__card" >
                            <div className="steps__card-number">01</div>
                            <h3 className="steps__card-title">Bitkinizi seçin</h3>
                            <p className="steps__card-description">
                                Çeşitlerimiz arasından yaşam alanınıza uygun bitkiyi seçin.
                            </p>
                        </div>

                        <div className="steps__card" >
                            <div className="steps__card-number">02</div>
                            <h3 className="steps__card-title">Sipariş verin</h3>
                            <p className="steps__card-description">
                                Siparişiniz onaylandıktan sonra ürününüz gönderime hazırlanır.
                            </p>
                        </div>

                        <div className="steps__card" >
                            <div className="steps__card-number">03</div>
                            <h3 className="steps__card-title">Teslim alın</h3>
                            <p className="steps__card-description">
                                Bitkiniz belirttiğiniz adrese teslim edilir.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
    </div>
  )
}
