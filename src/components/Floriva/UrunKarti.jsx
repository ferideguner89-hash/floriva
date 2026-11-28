import React from "react";
import { useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { katalogKategorileri, katalogSonucu, katalogUrunleri, sayfaBoyutu } from "./demoKatalog";
import BitkiKarti from "./BitkiKarti";

export default function UrunKarti() {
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
    <div className="catalog-layout">
      <div className="container">
        <h1>Ürün kataloğu</h1>
        <div className="d-lg-none">
          <div className="d-flex flex-wrap gap-2 mb-3">
            <select
              aria-label="Kategori filtresi"
              value={category.length > 1 ? "multiple" : category[0] || ""}
              onChange={(event) => filtreleriGuncelle(event.target.value ? [event.target.value] : [], order)}
              className="px-2 option"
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
            >
              <option value="">Fiyat</option>
              <option value="asc">Artan</option>
              <option value="desc">Azalan</option>
            </select>
          </div>
        </div>

        <div className="catalog-columns">
          <aside className="catalog-filters d-none d-lg-block" aria-label="Katalog filtreleri">
            <div>
              <fieldset>
                <legend>Kategori</legend>
                {katalogKategorileri.map(({ id, ad }) => (
                  <span className="catalog-choice" key={id}>
                    <input
                      id={`katalog-${id}`}
                      type="checkbox"
                                            checked={category.includes(id)}
                      onChange={(event) => filtreleriGuncelle(
                        event.target.checked ? [...category, id] : category.filter((item) => item !== id),
                        order
                      )}
                    />
                    <label htmlFor={`katalog-${id}`}>{ad}</label>
                  </span>
                ))}
              </fieldset>
              <fieldset>
                <legend>Fiyat</legend>
                {[["asc", "Artan"], ["desc", "Azalan"]].map(([value, label]) => (
                  <React.Fragment key={value}>
                    <input
                      className="form-check-input me-2"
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
              </fieldset>
            </div>
          </aside>
          <div className="catalog-results">
            <div>
              <section className="product" id="products">
                <p className="mt-3 mb-0">Gösterilen fiyatlar örnektir.</p>
                {data.length === 0 ? (
                  <p role="status" className="mt-4">Seçilen kategorilerde ürün bulunamadı.</p>
                ) : (
                  <div className="plant-grid">
                    {data.map((urun) => (
                      <BitkiKarti key={urun.slug} urun={urun} />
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
    </div>
  );
}
