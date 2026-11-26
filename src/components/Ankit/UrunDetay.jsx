import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { tlFiyati, urunAdi } from "./urunSunumu";

async function eskiUrunuBul(id, signal) {
  let page = 1;
  let totalPages = 1;
  do {
    const { data } = await axios.get("https://plant-api-opjp.onrender.com/plants/", {
      params: { page, limit: 6 },
      signal,
      timeout: 5000,
    });
    if (!Array.isArray(data?.plants)) throw new Error("Geçersiz katalog yanıtı");
    const urun = data.plants.find((item) => String(item._id) === id);
    if (urun) return urun;
    totalPages = Number(data.totalPages) || 1;
    page += 1;
  } while (page <= totalPages);
  return null;
}

export default function SingleProductPage() {
  const { id } = useParams();
  const cached = useSelector((state) =>
    state.PlantReducer.plants.find((item) => String(item._id) === id)
  );
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (cached) return;
    const controller = new AbortController();
    eskiUrunuBul(id, controller.signal)
      .then((urun) => {
        if (!controller.signal.aborted) setResult({ id, urun });
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult({ id, error: true });
      });
    return () => controller.abort();
  }, [id, cached]);

  const data = cached ?? (result?.id === id ? result.urun : null);
  if (!data) {
    return (
      <main className="container mt-5 pt-5">
        {result?.id !== id ? (
          <p role="status">Ürün bilgileri yükleniyor…</p>
        ) : (
          <>
            <h1 className="h4">{result.error ? "Eski kataloğa ulaşılamıyor" : "Ürün bulunamadı"}</h1>
            <Link to="/products" className="button">Ürün Kataloğuna Git</Link>
          </>
        )}
      </main>
    );
  }

  const fiyat = data.currency === "TRY" ? tlFiyati(data.price) : "";


  return (
    <div>
      <div className="container mt-5 pt-5">
        <div className="row mt-lg-5">
          <div className="col-md-6">
            <img src={data.image} className="w-75" alt={urunAdi(data.title)} />
          </div>
          <div className="col-md-6">
            <h2 className="my-4">{urunAdi(data.title)}</h2>
            <h5 className="my-4 text-danger">{data.rating}</h5>
            <p className="my-4">{data.description}</p>
            {fiyat ? (
              <>
                <h4 className="my-4">{fiyat}</h4>
                <h5 className="my-4">Vergiler dahil</h5>
                <Link to="/products" className="button">Ürün Kataloğuna Git</Link>
              </>
            ) : (
              <>
                <p>Eski katalog bu ürün için doğrulanabilir bir TL fiyatı sağlamıyor.</p>
                <Link to="/products" className="button">Ürün Kataloğuna Git</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
