import React, { useEffect } from "react";
import ReviewCard from './ReviewCard';
import AOS from "aos"
import 'aos/dist/aos.css'

export default function Yorumlar() {
    const reviews = [
        {
          title: "Rajesh Kumar",
          message: "Ürün beklentilerimi karşıladı."
        },
        {
          title: "Sneha Sharma",
          message: "Sorularıma hızlı ve açıklayıcı yanıt aldım."
        },
        {
          title: "Amit Patel",
          message: "Ürünün kalitesinden memnun kalmadım."
        },
        {
          title: "Priya Singh",
          message: "Hizmetten memnun kaldım, tavsiye ederim."
        },
        {
          title: "Neha Mehta",
          message: "Ürünün kalitesini beğendim."
        },
        {
          title: "Vikram Reddy",
          message: "Ürün beklediğimden erken teslim edildi."
        },
        {
          title: "Sanjay Gupta",
          message: "Destek ekibi sorunumu çözmeme yardımcı oldu."
        },
        {
          title: "Anita Joshi",
          message: "Aldığım hizmetten memnun kaldım."
        },
        {
          title: "Rahul Sharma",
          message: "Kaliteli bir ürün arayanlara tavsiye ederim."
        },
        {
          title: "Meera Iyer",
          message: "Ürün beklediğimden iyi çıktı."
        },
        {
          title: "Kiran Menon",
          message: "Ekip sorularıma özenle yanıt verdi."
        },
        {
          title: "Rajiv Khanna",
          message: "Fiyatına göre iyi bir ürün."
        },
        {
          title: "Pooja Desai",
          message: "Ürün tam ihtiyacıma uygundu."
        },
        {
          title: "Deepak Nair",
          message: "Kullanımı kolay ve anlaşılır."
        },
        {
          title: "Sarika Verma",
          message: "Ürün kalitesinden çok memnunum."
        },
        {
          title: "Manish Choudhary",
          message: "Ürün, kullanım alanım için iyi bir seçim oldu."
        }
        // You can continue adding more reviews with first names and last names as titles
      ];
      
      useEffect(()=>{
        AOS.init({duration:2000})
        },[])
  return (
    <section>
      <h1>Yorumlar</h1>
      <p>Aşağıdaki yorumlar örnek içeriktir.</p>
    <div className='d-flex flex-wrap justify-content-center' data-aos="fade-left">
{reviews.map((e)=>(
    <ReviewCard key={e.title} {...e}/>
))}
    </div>
    </section>
  )
}
