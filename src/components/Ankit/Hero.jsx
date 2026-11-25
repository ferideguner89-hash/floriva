import React, { useEffect } from 'react'
import HeroImg from "./img/home.png"
import {useNavigate} from "react-router-dom"
import { useDispatch, useSelector } from 'react-redux'
import { getDataFunction } from '../../Redux/ProductRoute/Action'

export default function Hero() {
    const navigate = useNavigate()

    const handleClick=()=>{
     navigate("/products")
    }

//     const all = useSelector((state) => state);
//     console.log(all.PlantReducer);

//     const dispatch = useDispatch()
//     useEffect(()=>{
// dispatch(getDataFunction(1))
//     },[])
  return (
    <div>
             <section className="home" id="home">
                <div className="home__container container grid">
                    <img src={HeroImg} alt="" className="home__img" />

                    <div className="home__data">
                        <h1 className="home__title">
                            {/* Plants will make <br/> your life better */}
                            Güzel Bitkiler <br/> Keşfedin
                        </h1>
                        <p className="home__description">
                        Yaşam alanınıza yeşil bir dokunuş katacak bitkiyi bulun.
                        </p>
                        <a onClick={handleClick} className="button button--flex">
                            Keşfet <i className="ri-arrow-right-down-line button__icon"></i>
                        </a>
                    </div>

                    <div className="home__social">
                        <span className="home__social-follow">Bizi Takip Edin</span>

                        <div className="home__social-links">
                            <a href="https://www.facebook.com/" target="_blank" className="home__social-link">
                                <i className="ri-facebook-fill"></i>
                            </a>
                            <a href="https://www.instagram.com/ank_krs/" target="_blank" className="home__social-link">
                                <i className="ri-instagram-line"></i>
                            </a>
                            <a href="https://www.linkedin.com/in/ankit-kumar-747786235/" target="_blank" className="home__social-link">
                                <i className="ri-linkedin-fill"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </section>
    </div>
  )
}
