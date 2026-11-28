import React from "react";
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
  { baslik: "Geniş bitki seçkisi", aciklama: "Farklı türlerde çiçekler ve bitkiler.", gorsel: bitkiSeckisi },
  { baslik: "Çevreye duyarlı uygulamalar", aciklama: "Daha yeşil bir gelecek için sürdürülebilir uygulamalar.", gorsel: surdurulebilirlik },
  { baslik: "Yerelde yetiştirilen bitkiler", aciklama: "Özenle yetiştirilen bitkilerle yerel üretime destek.", gorsel: yerelUretim },
  { baslik: "Çevrimiçi bakım rehberi", aciklama: "Bitkilerinizin sağlıklı gelişimi için bakım önerileri.", gorsel: bakimRehberi },
  { baslik: "Uygun fiyatlar", aciklama: "Farklı bütçelere uygun ürün seçenekleri.", gorsel: uygunFiyat },
  { baslik: "Kargo ve teslimat", aciklama: "Özenli paketleme ve teslimat.", gorsel: teslimat },
  { baslik: "Sağlıklı bitkiler", aciklama: "Bitki sağlığına ve ürün kalitesine özen.", gorsel: bitkiSagligi },
  { baslik: "Hediye seçenekleri", aciklama: "Özel günlere uygun hediye ve paketleme seçenekleri.", gorsel: hediye },
  { baslik: "Bitkisever buluşmaları", aciklama: "Bitkiseverleri bir araya getiren etkinlikler.", gorsel: bitkiseverBulusmalari },
  { baslik: "Şeffaf tedarik", aciklama: "Ürünlerin kökeni ve kullanılan malzemeler hakkında açık bilgi.", gorsel: seffafTedarik },
];

export default function Capsule() {
  return (
    <section className="floriva-benefits section container">
      <h2 className="section__title">Floriva’yı farklı kılanlar</h2>
      <div className="floriva-benefits__list">
        {kartlar.map(({ baslik, aciklama, gorsel }) => (
          <article key={baslik}>
            <img src={gorsel} alt="" loading="lazy" />
            <div><h3>{baslik}</h3><p>{aciklama}</p></div>
          </article>
        ))}
      </div>
    </section>
  );
}
