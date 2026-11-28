import React, { useState } from 'react';
import { FaBars, FaEdit, FaTh, FaThList } from "react-icons/fa";
import { useNavigate, useSearchParams } from 'react-router-dom';
import { MdCampaign } from "react-icons/md";
import {TbLogout2} from "react-icons/tb"
import "./Admin.css";
import GenelBakis from './Pages/GenelBakis';
import UrunYonetimi from './Pages/UrunYonetimi';
import { useDispatch } from 'react-redux';
import SiparisYonetimi from './Pages/SiparisYonetimi';
import DuyuruYonetimi from './Pages/DuyuruYonetimi';
import IcerikYonetimi from './Pages/IcerikYonetimi';
import { BsClipboardCheck } from 'react-icons/bs';
import { demoOturumunuKapat } from '../../../Redux/AuthRouter/action';


const bolumler = [
    { id: "genel-bakis", ad: "Genel Bakış", Ikon: FaTh, Ekran: GenelBakis },
    { id: "urunler", ad: "Ürün Yönetimi", Ikon: FaThList, Ekran: UrunYonetimi },
    { id: "duyurular", ad: "Duyuru Yönetimi", Ikon: MdCampaign, Ekran: DuyuruYonetimi },
    { id: "icerik", ad: "İçerik Yönetimi", Ikon: FaEdit, Ekran: IcerikYonetimi },
    { id: "siparisler", ad: "Sipariş Yönetimi", Ikon: BsClipboardCheck, Ekran: SiparisYonetimi },
];

export default function YonetimPaneli() {
    const [parametreler, setParametreler] = useSearchParams();
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const etkinBolum = bolumler.find(({ id }) => id === parametreler.get("bolum")) ?? bolumler[0];
    const { Ekran } = etkinBolum;

    function bolumuAc(id) {
        if (id === etkinBolum.id) return;
        const sonraki = new URLSearchParams(parametreler);
        if (id === bolumler[0].id) sonraki.delete("bolum");
        else sonraki.set("bolum", id);
        sonraki.delete("islem");
        sonraki.delete("urun");
        setParametreler(sonraki);
    }

    function handleLogout() {
        dispatch(demoOturumunuKapat());
        navigate("/", { replace: true });
    }

    return (
        <div className="admin-workspace" data-expanded={isOpen}>
           <aside className="AdminSidebar">
               <div className="admin-menu-heading">
                   {isOpen && <span>Yönetim</span>}
                   <button type="button" className="admin-menu-button bars" onClick={() => setIsOpen((acik) => !acik)} aria-label="Yönetim menüsü"
                     aria-expanded={isOpen} aria-controls="admin-menu">
                       <FaBars aria-hidden="true" />
                   </button>
               </div>
               <nav id="admin-menu" aria-label="Yönetim bölümleri">
               {
                   bolumler.map(({ id, ad, Ikon }) => (
                       <button type="button" key={id} className="admin-menu-button"
                         aria-label={ad} aria-pressed={etkinBolum.id === id} onClick={() => bolumuAc(id)}>
                        
                           <span aria-hidden="true"><Ikon /></span>
                           {isOpen && <span>{ad}</span>}
                       </button>
                   ))
               }
               </nav>
               <button type="button" className="admin-menu-button" onClick={handleLogout} aria-label="Çıkış Yap">
                   <span className="icon" aria-hidden="true"><TbLogout2/></span>
                   {isOpen && <span className="link_text">Çıkış Yap</span>}
               </button>
           </aside>
           <main><Ekran /></main>
        </div>
    );
}
