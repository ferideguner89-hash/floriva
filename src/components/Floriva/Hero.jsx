import React from "react";
import { Link } from "react-router-dom";
import HeroImg from "./img/home.png";

export default function Hero() {
  return (
    <section className="home" id="home">
      <div className="home__container container grid">
        <img src={HeroImg} alt="" className="home__img" />
        <div className="home__data">
          <h1 className="home__title">Güzel Bitkiler <br /> Keşfedin</h1>
          <p className="home__description">Yaşam alanınıza yeşil bir dokunuş katacak bitkiyi bulun.</p>
          <Link to="/products" className="button button--flex">
            Keşfet <i className="ri-arrow-right-down-line button__icon" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
