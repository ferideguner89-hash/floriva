import React from "react";
import { Link } from "react-router-dom";
import HeroImg from "./img/home-cutout.webp";

export default function Hero() {
  return (
    <section className="greenhouse" id="home">
      <div className="greenhouse__copy">
        <h1>Güzel Bitkiler Keşfedin</h1>
        <p>Yaşam alanınıza yeşil bir dokunuş katacak bitkiyi bulun.</p>
        <Link to="/products" className="button">Keşfet</Link>
      </div>
      <div className="greenhouse__display"><img src={HeroImg} width="820" height="820" alt="Beyaz saksıda Monstera" /></div>
    </section>
  );
}
