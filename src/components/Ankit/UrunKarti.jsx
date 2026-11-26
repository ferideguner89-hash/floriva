import React from "react";
import styled from "styled-components";
import { Link, useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { katalogKategorileri, katalogSonucu, katalogUrunleri, sayfaBoyutu } from "./demoKatalog";
import { tlFiyati } from "./urunSunumu";
import SepeteEkle from "./SepeteEkle";

export default function ProductCard() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urunler = useSelector(katalogUrunleri);
  const category = searchParams.getAll("category").filter((id) =>
    katalogKategorileri.some((kategori) => kategori.id === id)
  );
  const order = searchParams.get("order") === "inc" ? "asc" : searchParams.get("order") || "";
  const sonuc = katalogSonucu(urunler, category, order);
  const totalPage = Math.ceil(sonuc.length / sayfaBoyutu);
  const requestedPage = Number(searchParams.get("page"));
  const page = Number.isInteger(requestedPage)
    ? Math.min(Math.max(1, totalPage), Math.max(1, requestedPage))
    : 1;
  const data = sonuc.slice((page - 1) * sayfaBoyutu, page * sayfaBoyutu);

  function filtreleriGuncelle(kategoriler, siralama) {
    const sonraki = new URLSearchParams(searchParams);
    sonraki.delete("category");
    sonraki.delete("order");
    sonraki.delete("page");
    kategoriler.forEach((id) => sonraki.append("category", id));
    if (siralama) sonraki.set("order", siralama);
    setSearchParams(sonraki);
  }

  function sayfayaGit(sira) {
    const sonraki = new URLSearchParams(searchParams);
    if (sira === 1) sonraki.delete("page");
    else sonraki.set("page", String(sira));
    setSearchParams(sonraki);
    window.scrollTo(0, 0);
  }

  return (
    <DIV>
      <div className="container mt-5 pt-2">
        <div className="d-lg-none">
          <div className="mt-5 d-flex justify-content-center flex-wrap gap-3">
            <select
              aria-label="Kategori filtresi"
              value={category.length > 1 ? "multiple" : category[0] || ""}
              onChange={(event) => filtreleriGuncelle(event.target.value ? [event.target.value] : [], order)}
              className="px-2 option"
              style={{ height: "40px", background: "transparent" }}
            >
              <option value="">Tüm kategoriler</option>
              {category.length > 1 && <option value="multiple" disabled>Birden fazla kategori</option>}
              {katalogKategorileri.map(({ id, ad }) => <option key={id} value={id}>{ad}</option>)}
            </select>
            <select
              aria-label="Fiyat sıralaması"
              value={order}
              onChange={(event) => filtreleriGuncelle(category, event.target.value)}
              className="px-2 option"
              style={{ height: "40px", background: "transparent" }}
            >
              <option value="">Fiyat</option>
              <option value="asc">Artan</option>
              <option value="desc">Azalan</option>
            </select>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-2 d-none d-lg-grid mt-5 filter_part">
            <div>
              <div>
                <h3 className="mt-5 pt-5 ">Kategori</h3>
                {katalogKategorileri.map(({ id, ad }, index) => (
                  <span className={`d-flex p-0 m-0 ${index === 0 ? "mt-4" : ""}`} key={id}>
                    <input
                      id={`katalog-${id}`}
                      type="checkbox"
                      className="p-0 m-0"
                      checked={category.includes(id)}
                      onChange={(event) => filtreleriGuncelle(
                        event.target.checked ? [...category, id] : category.filter((item) => item !== id),
                        order
                      )}
                    />
                    <label className="p-0 m-0 ms-3" htmlFor={`katalog-${id}`}>{ad}</label>
                  </span>
                ))}
              </div>
              <div>
                <h3 className="mt-5 ">Fiyat</h3>
                {[["asc", "Artan"], ["desc", "Azalan"]].map(([value, label]) => (
                  <React.Fragment key={value}>
                    <input
                      className="form-check-input bg me-2"
                      id={`sort-${value}`}
                      data-testid={`sort-${value}`}
                      type="radio"
                      name="sort"
                      checked={order === value}
                      onChange={() => filtreleriGuncelle(category, value)}
                    />
                    <label htmlFor={`sort-${value}`}>{label}</label>
                    <br />
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
          <div className="col-lg-9">
            <div>
              <section className="product" id="products">
                <p className="mt-3 mb-0">Gösterilen fiyatlar örnektir.</p>
                {data.length === 0 ? (
                  <p role="status" className="mt-4">Seçilen kategorilerde ürün bulunamadı.</p>
                ) : (
                  <div className="product__container grid">
                    {data.map((urun) => (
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
                )}
              </section>
            </div>
            {totalPage > 1 && (
              <div className="d-flex justify-content-center" role="group" aria-label="Katalog sayfaları">
                <button type="button" disabled={page === 1} className="pageBtn rounded" onClick={() => sayfayaGit(page - 1)}>
                  Önceki
                </button>
                {Array.from({ length: totalPage }, (_, index) => index + 1).map((sira) => (
                  <button
                    type="button"
                    className="rounded"
                    style={{
                      backgroundColor: page === sira ? "rgb(62,101,83)" : "transparent",
                      padding: "5px 10px",
                      border: page === sira ? "1px solid rgb(62,101,83)" : "1px solid gray",
                      margin: "2px",
                      color: page === sira ? "white" : null,
                    }}
                    key={sira}
                    aria-current={page === sira ? "page" : undefined}
                    onClick={() => sayfayaGit(sira)}
                  >
                    {sira}
                  </button>
                ))}
                <button type="button" disabled={page === totalPage} className="pageBtn rounded px-2" onClick={() => sayfayaGit(page + 1)}>
                  Sonraki
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </DIV>
  );
}

const DIV = styled.div`
  .filter_part {
    /* position: fixed; */
    top: 80px;
  }

  .option {
    color: var(--first-color);
    border: 1px solid var(--first-color);
  }
  .col-md-10 {
    margin-left: 220px;
  }

  .product__description {
    text-align: center;
  }

  .product__container {
    padding: 3rem 0;
    grid-template-columns: repeat(2, 1fr);
    gap: 2.5rem 3rem;
  }

  .product__card {
    display: grid;
    position: relative;
  }

  .product__img {
    position: relative;
    /* width: 100px; */
    height: 220px;
    justify-self: center;
    margin-bottom: var(--mb-0-75);
    transition: 0.3s;
  }

  .product__title,
  .product__price {
    font-size: var(--small-font-size);
    font-weight: var(--font-semi-bold);
    color: var(--title-color);
  }

  .product__title {
    margin-bottom: 0.25rem;
  }

  .product__button {
    position: absolute;
    right: 0;
    bottom: 0;
    background-color: var(--first-color);
    color: #fff;
    padding: 0.25rem;
    border-radius: 0.35rem;
    font-size: 1.15rem;
  }

  .product__button:hover {
    background-color: var(--first-color-alt);
  }

  .product__circle {
    width: 90px;
    height: 90px;
    background-color: var(--first-color-lighten);
    border-radius: 50%;
    position: absolute;
    top: 18%;
    left: 5%;
  }

  .product__card:hover .product__img {
    transform: translateY(-0.5rem);
  }

  @media screen and (max-width: 320px) {
    .product__container {
      grid-template-columns: 0.6fr;
      justify-content: center;
    }
    .col-md-10 {
      margin-left: 0px;
    }
  }

  @media screen and (min-width: 576px) {
    .product__description {
      padding: 0 4rem;
    }
    .product__container {
      grid-template-columns: repeat(2, 170px);
      justify-content: center;
      column-gap: 5rem;
    }
    .col-md-10 {
      margin-left: 0px;
    }
  }

  /* For large devices */
  @media screen and (min-width: 992px) {
    .product__description {
      padding: 0 16rem;
    }
    .product__container {
      padding: 4rem 0;
      grid-template-columns: repeat(3, 185px);
      gap: 4rem 6rem;
    }
    .product__img {
      width: 160px;
    }
    .product__circle {
      width: 110px;
      height: 110px;
    }
    .product__title,
    .product__price {
      font-size: var(--normal-font-size);
    }
    .col-md-10 {
      margin-left: 150px;
    }
  }
`;
