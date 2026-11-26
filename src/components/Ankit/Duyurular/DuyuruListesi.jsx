import React, { useState } from "react";
import DuyuruModal from "./DuyuruModal";
import { duyuruTarihi } from "./duyuruVerileri";
import { useDosyaUrl } from "./duyuruDosyalari";
import "./Duyurular.css";

function DuyuruKartGorseli({ gorsel, ikon }) {
  const url = useDosyaUrl(gorsel?.blob, gorsel?.kaynak);
  return url ? <img src={url} alt="" loading="lazy" /> : <i className={ikon} aria-hidden="true" />;
}

export default function DuyuruListesi({ duyurular }) {
  const [secilen, setSecilen] = useState(null);

  return (
    <>
      <ul className="floriva-duyuru-listesi list-unstyled mb-0">
        {duyurular.map((duyuru) => (
          <li key={duyuru.id}>
            <button
              type="button"
              className="floriva-duyuru-karti w-100 h-100 text-start"
              aria-haspopup="dialog"
              aria-labelledby={`duyuru-baslik-${duyuru.id}`}
              onClick={(event) => setSecilen({ duyuru, tetikleyici: event.currentTarget })}
            >
              <span className="floriva-duyuru-karti__gorsel">
                <DuyuruKartGorseli gorsel={duyuru.gorsel} ikon={duyuru.ikon} />
              </span>
              <span className="floriva-duyuru-karti__metin">
                <time dateTime={duyuru.tarih}>{duyuruTarihi(duyuru.tarih)}</time>
                <strong id={`duyuru-baslik-${duyuru.id}`}>{duyuru.baslik}</strong>
                <span>{duyuru.ozet}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {secilen && (
        <DuyuruModal
          duyuru={secilen.duyuru}
          tetikleyici={secilen.tetikleyici}
          onKapat={() => setSecilen(null)}
        />
      )}
    </>
  );
}
