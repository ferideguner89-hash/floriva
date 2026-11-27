
import React from "react";
import { useNavigate } from "react-router-dom";

import { useSelector } from "react-redux";
import { katalogSonucu, katalogUrunleri } from "./demoKatalog";

export default function CicekBuketleri() {
  const navigate = useNavigate();
  const buketler = katalogSonucu(useSelector(katalogUrunleri), ["flowers"]);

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
            Çiçek Buketleri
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
            Sevginizi, mutluluğunuzu ve en özel anlarınızı
            Floriva'nın özenle hazırlanmış çiçek buketleriyle
            paylaşın. Her buket, sevdiklerinize unutulmaz
            bir gülümseme armağan etmek için tasarlandı.
          </p>
        </div>

        {/* Buket kartları */}
        <div className="row g-4">
          {buketler.map((buket) => (
            <div
              className="col-12 col-md-6 col-lg-3"
              key={buket.id}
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

                {/* Ürün görseli */}
                <div
                  style={{
                    position: "relative",
                    backgroundColor: "#f5f5f1",
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={buket.gorsel}
                    alt={buket.tur || buket.ad}
                    loading="lazy"
                    style={{
                      width: "100%",
                      height: "320px",
                      objectFit: "contain",
                      display: "block",
                    }}
                  />

                  {buket.etiket && (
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
                      {buket.etiket}
                    </span>
                  )}
                </div>

                {/* Ürün bilgileri */}
                <div className="card-body d-flex flex-column p-4">
                  <h4
                    style={{
                      color: "#263b30",
                      fontSize: "21px",
                      fontWeight: "600",
                      marginBottom: "8px",
                    }}
                  >
                    {buket.ad}
                  </h4>

                  <p
                    style={{
                      color: "#638b76",
                      fontSize: "13px",
                      fontWeight: "600",
                      marginBottom: "12px",
                    }}
                  >
                    {buket.tur}
                  </p>

                  <p
                    style={{
                      color: "#858585",
                      fontSize: "14px",
                      lineHeight: "1.7",
                      marginBottom: "20px",
                    }}
                  >
                    {buket.aciklama}
                  </p>

                  <div className="mt-auto">
                    <h4
                      style={{
                        color: "#396b55",
                        fontWeight: "700",
                        marginBottom: "18px",
                      }}
                    >
                      {buket.fiyat.toLocaleString("tr-TR")} TL
                    </h4>

                    <button
                      type="button"
                      onClick={() => navigate(`/urun/${buket.slug}`)}
                      className="w-100"
                      style={{
                        backgroundColor: "#396b55",
                        color: "#ffffff",
                        border: "none",
                        borderRadius: "10px",
                        padding: "13px",
                        fontWeight: "600",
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
