import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from './Hero'
import AnaSayfaTanitim from './AnaSayfaTanitim'
import Steps from './Steps'
import UrunVitrini from './UrunVitrini'
import UrunSlider from './UrunSlider'
import DuyuruBolumu from './Duyurular/DuyuruBolumu'
import Capsule from './Capsule'


export default function AnaSayfa() {
  const { hash } = useLocation()
  useEffect(() => {
    if (hash === '#products') document.getElementById('products')?.scrollIntoView()
  }, [hash])

  return (
    <div>

        <Hero/>
        <AnaSayfaTanitim/>
        <Steps/>
        <UrunSlider/>
        <UrunVitrini/>
        <DuyuruBolumu/>
        <Capsule/>
    </div>
  )
}
