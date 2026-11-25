import React, { useEffect } from 'react'
import aboutImg from "./img/about.png"
import {useNavigate} from "react-router-dom";
import { useDispatch } from 'react-redux';



export default function About() {
   
   const navigate = useNavigate();
   
   const handleClick=()=>{
    navigate("/products")
   }
   

  return (
    <div>
             <section className="about section container" id="about">
                <div className="about__container grid">
                    <img src={aboutImg} alt="" className="about__img"  />

                    <div className="about__data px-3" >
                        <h2 className="section__title about__title ">
                            Biz kimiz, <br/> neden Floriva?
                        </h2>

                        <p className="about__description">
                            Floriva, çiçek ve bitki alışverişini anlaşılır bakım bilgileriyle bir araya getirir.
                        </p>

                        <div className="about__details">
                            <p className="about__details-description">
                                <i className="ri-checkbox-fill about__details-icon"></i>
                                Teslimat sürecini özenle planlıyoruz.
                            </p>
                            <p className="about__details-description">
                                <i className="ri-checkbox-fill about__details-icon"></i>
                                Bitkileriniz için bakım rehberleri sunuyoruz.
                            </p>
                            <p className="about__details-description">
                                <i className="ri-checkbox-fill about__details-icon"></i>
                                Satış sonrasında da bakım konusunda destek sunuyoruz.
                            </p>
                            <p className="about__details-description">
                                <i className="ri-checkbox-fill about__details-icon"></i>
                                İade koşulları hakkında bilgi veriyoruz.
                            </p>
                        </div>

                        <a onClick={handleClick} className="button--link button--flex">
                            Ürünleri İncele <i className="ri-arrow-right-down-line button__icon"></i>
                        </a>
                    </div>
                </div>
            </section>
    </div>
  )
}
