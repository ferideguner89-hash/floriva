import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from './Hero'
import About from './AnaSayfaTanitim'
import Steps from './Steps'
import Product from './UrunVitrini'
import UrunSlider from './UrunSlider'
import DuyuruBolumu from './Duyurular/DuyuruBolumu'
import Capsule from './Capsule'


export default function Home() {
  const { hash } = useLocation()
  useEffect(() => {
    if (hash === '#products') document.getElementById('products')?.scrollIntoView()
  }, [hash])

  return (
    <div>

        <Hero/>
        <About/>
        <Steps/>
        <UrunSlider/>
        <Product/>
        <DuyuruBolumu/>
        <Capsule/>
    </div>
  )
}
