import React, { useEffect, useRef } from "react";
import { duyuruTarihi } from "./duyuruVerileri";
import { useDosyaUrl } from "./duyuruDosyalari";

function DuyuruEki({ ek }) {
  const url = useDosyaUrl(ek.blob, ek.url);
  const indir = ek.tur === "Word";
  return (
    <li>
      {url && (
        <a href={url} download={indir ? ek.ad : undefined} target={indir ? undefined : "_blank"} rel="noreferrer">
          {ek.ad} ({indir ? "Word, indir" : "PDF, yeni sekmede açılır"})
        </a>
      )}
    </li>
  );
}

export default function DuyuruModal({ duyuru, tetikleyici, onKapat }) {
  const dialogRef = useRef(null);
  const kapatRef = useRef(null);
  const arkaPlandaBasladi = useRef(false);
  const gorselUrl = useDosyaUrl(duyuru.gorsel?.blob, duyuru.gorsel?.kaynak);

  useEffect(() => {
    const dialog = dialogRef.current;
    const { style } = document.body;
    const oncekiOverflow = style.overflow;

    dialog.showModal();
    kapatRef.current.focus();
    style.overflow = "hidden";

    return () => {
      dialog.close();
      style.overflow = oncekiOverflow;
      tetikleyici.focus({ preventScroll: true });
    };
  }, [tetikleyici]);

  return (
    <dialog
      ref={dialogRef}
      className="floriva-duyuru-modal"
      aria-labelledby="floriva-duyuru-modal-baslik"
      onCancel={(event) => {
        event.preventDefault();
        onKapat();
      }}
      onPointerDown={(event) => {
        arkaPlandaBasladi.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (arkaPlandaBasladi.current && event.target === event.currentTarget) {
          onKapat();
        }
      }}
    >
      <div className="floriva-duyuru-modal__icerik">
        <div className="d-flex justify-content-between align-items-start gap-3">
          <h2 className="h4 mb-2" id="floriva-duyuru-modal-baslik">{duyuru.baslik}</h2>
          <button
            type="button"
            className="floriva-duyuru-modal__kapat"
            aria-label="Duyuruyu kapat"
            ref={kapatRef}
            onClick={onKapat}
          >
            <i className="ri-close-line" aria-hidden="true" />
          </button>
        </div>
        <time dateTime={duyuru.tarih}>{duyuruTarihi(duyuru.tarih)}</time>
        {gorselUrl && (
          <img
            className="floriva-duyuru-modal__gorsel"
            src={gorselUrl}
            alt={duyuru.gorsel.alt}
          />
        )}
        {duyuru.gorsel?.ad && <p className="small mb-0 text-break">{duyuru.gorsel.ad}</p>}
        <p className="mt-3 mb-0">{duyuru.icerik}</p>
        {duyuru.ekler.length > 0 && (
          <ul className="mt-3 mb-0 ps-3">
            {duyuru.ekler.map((ek) => (
              <DuyuruEki key={ek.tur} ek={ek} />
            ))}
          </ul>
        )}
      </div>
    </dialog>
  );
}
