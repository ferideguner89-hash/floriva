import React from "react";

export default function Iletisim() {
  return (
    <div className="container py-5">
      <h1 className="mb-4">İletişim</h1>

      <p>
        Floriva ile ilgili soru, öneri ve görüşleriniz için bizimle
        iletişime geçebilirsiniz.
      </p>

      <div className="mt-4">
        <h3>İletişim Bilgileri</h3>
        <p><strong>Telefon:</strong> 0555 555 55 55</p>
        <p><strong>E-posta:</strong> info@floriva.com</p>
        <p><strong>Adres:</strong> İstanbul, Türkiye</p>
      </div>

      <div className="mt-5">
        <h3>Şikayet ve Öneri Formu</h3>

        <form>
          <div className="mb-3">
            <label className="form-label">Başlık</label>
            <input
              type="text"
              className="form-control"
              placeholder="Başlık giriniz"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">İçerik</label>
            <textarea
              className="form-control"
              rows="5"
              placeholder="Mesajınızı yazınız"
            ></textarea>
          </div>

          <button type="submit" className="btn btn-success">
            Gönder
          </button>
        </form>
      </div>

      <div className="mt-5">
        <h3>Konumumuz</h3>
        <p>Google Harita bu alana eklenecek.</p>
      </div>
    </div>
  );
}