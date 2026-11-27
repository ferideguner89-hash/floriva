import React from "react";
import styled from "styled-components";
import bitkiSeckisi from "./img/capsule/bitki-seckisi.svg";
import surdurulebilirlik from "./img/capsule/surdurulebilirlik.svg";
import yerelUretim from "./img/capsule/yerel-uretim.svg";
import bakimRehberi from "./img/capsule/bakim-rehberi.svg";
import uygunFiyat from "./img/capsule/uygun-fiyat.svg";
import teslimat from "./img/capsule/teslimat.svg";
import bitkiSagligi from "./img/capsule/bitki-sagligi.svg";
import hediye from "./img/capsule/hediye.svg";
import bitkiseverBulusmalari from "./img/capsule/bitkisever-bulusmalari.svg";
import seffafTedarik from "./img/capsule/seffaf-tedarik.svg";

const kartlar = [
  { sinif: "card-left", baslik: "Geniş bitki seçkisi", aciklama: "Farklı türlerde çiçekler ve bitkiler.", gorsel: bitkiSeckisi },
  { sinif: "card-top", baslik: "Çevreye duyarlı uygulamalar", aciklama: "Daha yeşil bir gelecek için sürdürülebilir uygulamalar.", gorsel: surdurulebilirlik },
  { sinif: "card-right", baslik: "Yerelde yetiştirilen bitkiler", aciklama: "Özenle yetiştirilen bitkilerle yerel üretime destek.", gorsel: yerelUretim },
  { sinif: "card-right", baslik: "Çevrimiçi bakım rehberi", aciklama: "Bitkilerinizin sağlıklı gelişimi için bakım önerileri.", gorsel: bakimRehberi },
  { sinif: "card-left", baslik: "Uygun fiyatlar", aciklama: "Farklı bütçelere uygun ürün seçenekleri.", gorsel: uygunFiyat },
  { sinif: "card-top", baslik: "Kargo ve teslimat", aciklama: "Özenli paketleme ve teslimat.", gorsel: teslimat },
  { sinif: "card-bottom", baslik: "Sağlıklı bitkiler", aciklama: "Bitki sağlığına ve ürün kalitesine özen.", gorsel: bitkiSagligi },
  { sinif: "card-left", baslik: "Hediye seçenekleri", aciklama: "Özel günlere uygun hediye ve paketleme seçenekleri.", gorsel: hediye },
  { sinif: "card-bottom", baslik: "Bitkisever buluşmaları", aciklama: "Bitkiseverleri bir araya getiren etkinlikler.", gorsel: bitkiseverBulusmalari },
  { sinif: "card-right", baslik: "Şeffaf tedarik", aciklama: "Ürünlerin kökeni ve kullanılan malzemeler hakkında açık bilgi.", gorsel: seffafTedarik },
];

export default function Capsule() {
  return (
    <DIV>
      <h2 className="section__title-center">Floriva’yı <br /> farklı kılanlar</h2>
      <div className="container mt-5 mb-5 pt-lg-5">
        {kartlar.map(({ sinif, baslik, aciklama, gorsel }) => (
          <div key={baslik} className={`${sinif} border`}>
            <div className="card-image">
              <img src={gorsel} alt="" loading="lazy" />
            </div>
            <div className="card-text">
              <h5 className="fw-bold">{baslik}</h5>
              <p>{aciklama}</p>
            </div>
          </div>
        ))}
      </div>
    </DIV>
  );
}

const DIV = styled.div`

    body {
	 margin: 23px;
}

 * {
	 box-sizing: border-box;
}
 .container {
	 width: 100%;
	 display: grid;
	 grid-template-columns: repeat(auto-fit, minmax(200px, 200px));
	 grid-auto-rows: 200px;
	 grid-auto-flow: row dense;
	 grid-gap: 23px;
	 justify-content: center;

}
 .card-top, .card-right, .card-bottom, .card-left {
	 display: flex;
	 flex-wrap: nowrap;
	 height: 100%;
	 width: 100%;
	 border-radius: 95.2380952381px;
	 box-shadow: 0px 3px 9px 1px rgba(0, 10, 20, 0.2);
   /* border: 1px solid white; */
}
 .card-top {
	 flex-direction: column;
	 grid-column: auto / span 1;
	 grid-row: auto / span 2;
}
 .card-right {
	 flex-direction: row-reverse;
	 grid-column: auto / span 2;
	 grid-row: auto / span 1;
}
 .card-bottom {
	 flex-direction: column-reverse;
	 grid-column: auto / span 1;
	 grid-row: auto / span 2;
}
 .card-left {
	 flex-direction: row;
	 grid-column: auto / span 2;
	 grid-row: auto / span 1;
}
 .card-image {
	 display: flex;
}
 .card-top .card-image, .card-bottom .card-image {
	 height: 50%;
	 width: 100%;
}
 .card-left .card-image, .card-right .card-image {
	 height: 100%;
	 width: 50%;
}
 .card-image img {
	 width: 100%;
	 object-fit: cover;
}
 .card-top img {
	 border-radius: 95.2380952381px 95.2380952381px 0 0;
}
 .card-right img {
	 border-radius: 0 95.2380952381px 95.2380952381px 0;
}
 .card-bottom img {
	 border-radius: 0 0 95.2380952381px 95.2380952381px;
}
 .card-left img {
	 border-radius: 95.2380952381px 0 0 95.2380952381px;
}
 .card-text {
	 align-self: center;
	 padding: 23px;
}
 .card-top .card-text {
	 height: auto;
	 width: auto;
	 padding-bottom: 36.8px;
}
 .card-right .card-text {
	 height: auto;
	 width: 50%;
	 padding-left: 36.8px;
}
 .card-bottom .card-text {
	 height: auto;
	 width: auto;
	 padding-top: 36.8px;
}
 .card-left .card-text {
	 height: auto;
	 width: 50%;
	 padding-right: 36.8px;
}
 .card-text p {
	 margin: 0;
	 line-height: 1.35em;
	 /* color: #345; */
}
 @media (max-width: 500px) {
	 .card-top {
		 flex-direction: row;
		 grid-column: auto / span 2;
		 grid-row: auto / span 1;
	}
	 .card-bottom {
		 flex-direction: row-reverse;
		 grid-column: auto / span 2;
		 grid-row: auto / span 1;
	}
	 .card-top .card-image, .card-bottom .card-image {
		 height: 100%;
		 width: 50%;
	}
	 .card-top img {
		 border-radius: 95.2380952381px 0 0 95.2380952381px;
	}
	 .card-bottom img {
		 border-radius: 0 95.2380952381px 95.2380952381px 0;
	}
	 .card-top .card-text {
		 height: auto;
		 width: 50%;
		 padding-right: 36.8px;
	}
	 .card-bottom .card-text {
		 height: auto;
		 width: 50%;
		 padding-left: 36.8px;
	}
}
 @media (max-width: 400px) {
	 .card-image {
		 width: 38% !important;
	}
	 .card-text {
		 width: 62% !important;
	}
}
 
`