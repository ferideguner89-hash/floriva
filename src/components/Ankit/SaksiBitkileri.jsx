
import React from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { katalogSonucu, katalogUrunleri } from "./demoKatalog";

export default function SaksiBitkileri() {
  const navigate = useNavigate();
  const bitkiler = katalogSonucu(useSelector(katalogUrunleri), ["houseplants"]);

  return (
    <main
      style={{
        paddingTop: "140px",
        paddingBottom: "90px",
        minHeight: "100vh",
        backgroundColor: "#fcfcfa",
      }}
    >
      <div className="container">

        {/* Sayfa başlığı */}
        <div className="text-center mb-5">
          <p
            style={{
              color: "#638b76",
              letterSpacing: "3px",
              fontWeight: "600",
              fontSize: "13px",
              marginBottom: "12px",
            }}
          >
            FLORIVA KOLEKSİYONU
          </p>

          <h1
            style={{
              color: "#284b3c",
              fontWeight: "700",
              fontSize: "clamp(30px, 4vw, 44px)",
              marginBottom: "18px",
            }}
          >
            Saksı Bitkileri
          </h1>

          <p
            style={{
              color: "#777",
              maxWidth: "650px",
              margin: "0 auto",
              lineHeight: "1.8",
              fontSize: "16px",
            }}
          >
            Doğanın huzurunu yaşam alanlarınıza taşıyın.
            Floriva'nın özenle seçilmiş saksı bitkileriyle
            evinize yeşil bir dokunuş katın.
          </p>
        </div>

        {/* Ürünlerin listelendiği bölüm */}
        <div className="row g-4">
          {bitkiler.map((bitki) => (
            <div
              className="col-12 col-md-6 col-lg-4"
              key={bitki.id}
            >
              <div
                className="card h-100 border-0"
                style={{
                  borderRadius: "18px",
                  overflow: "hidden",
                  boxShadow: "0 6px 24px rgba(0,0,0,0.07)",
                  backgroundColor: "#ffffff",
                }}
              >

                {/* Bitki görseli */}
                <div
                  style={{
                    position: "relative",
                    backgroundColor: "#f5f5f1",
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={bitki.gorsel}
                    alt={bitki.ad}
                    loading="lazy"
                    style={{
                      width: "100%",
                      height: "320px",
                      objectFit: "contain",
                      display: "block",
                    }}
                  />

                  {/* Ürün etiketi */}
                  {bitki.etiket && (
                    <span
                      style={{
                        position: "absolute",
                        top: "16px",
                        left: "16px",
                        backgroundColor: "#396b55",
                        color: "#ffffff",
                        padding: "7px 14px",
                        borderRadius: "20px",
                        fontSize: "12px",
                        fontWeight: "600",
                      }}
                    >
                      {bitki.etiket}
                    </span>
                  )}
                </div>

                {/* Ürün açıklaması ve fiyat */}
                <div className="card-body d-flex flex-column p-4">
                  <h4
                    style={{
                      color: "#263b30",
                      fontSize: "21px",
                      fontWeight: "600",
                      marginBottom: "12px",
                    }}
                  >
                    {bitki.ad}
                  </h4>

                  <p
                    style={{
                      color: "#858585",
                      fontSize: "14px",
                      lineHeight: "1.7",
                      marginBottom: "20px",
                    }}
                  >
                    {bitki.aciklama}
                  </p>

                  <div className="mt-auto">
                    <h4
                      style={{
                        color: "#396b55",
                        fontWeight: "700",
                        marginBottom: "18px",
                      }}
                    >
                      {bitki.fiyat.toLocaleString("tr-TR")} TL
                    </h4>

                    <button
                      type="button"
                      onClick={() => navigate(`/urun/${bitki.slug}`)}
                      className="w-100"
                      style={{
                        backgroundColor: "#396b55",
                        color: "#ffffff",
                        border: "none",
                        borderRadius: "10px",
                        padding: "13px",
                        fontWeight: "600",
                        opacity: 0.6,
                        cursor: "pointer",
                      }}
                    >
                      Ürünü İncele
                    </button>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
