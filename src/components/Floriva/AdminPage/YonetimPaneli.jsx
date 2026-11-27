import React, { useState } from 'react';
import { FaBars, FaEdit, FaTh, FaThList } from "react-icons/fa";
import { useNavigate, useSearchParams } from 'react-router-dom';
import { MdCampaign } from "react-icons/md";
import {TbLogout2} from "react-icons/tb"
import styled from 'styled-components';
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
        <DIV data-expanded={isOpen}>
           <aside className="AdminSidebar">
               <div className="top_section">
                   {isOpen && <span className="logo">Yönetim</span>}
                   <button type="button" className="link bars" onClick={() => setIsOpen((acik) => !acik)} aria-label="Yönetim menüsü"
                     aria-expanded={isOpen} aria-controls="admin-menu">
                       <FaBars aria-hidden="true" />
                   </button>
               </div>
               <nav id="admin-menu" aria-label="Yönetim bölümleri">
               {
                   bolumler.map(({ id, ad, Ikon }) => (
                       <button type="button" key={id} className="link logout-link"
                         aria-label={ad} aria-pressed={etkinBolum.id === id} onClick={() => bolumuAc(id)}>
                        
                           <span className="icon" aria-hidden="true"><Ikon /></span>
                           {isOpen && <span className="link_text">{ad}</span>}
                       </button>
                   ))
               }
               </nav>
               <button type="button" className="link logout-link" onClick={handleLogout} aria-label="Çıkış Yap">
                   <span className="icon" aria-hidden="true"><TbLogout2/></span>
                   {isOpen && <span className="link_text">Çıkış Yap</span>}
               </button>
           </aside>
           <main><Ekran /></main>
        </DIV>
    );
}


const DIV=styled.div`

display: flex;
align-items: flex-start;
> main {
    min-width: 0;
    flex: 1;
    padding: clamp(8px, 3vw, 20px);
}
.AdminSidebar {
    position: sticky;
    top: 0;
    flex: 0 0 50px;
    max-height: 100dvh;
    overflow-y: auto;
    background-color: var(--first-color);
    color: #fff;
}
&[data-expanded="true"] .AdminSidebar {
    flex-basis: 200px;
}
.top_section {
    display: flex;
    align-items: center;
    justify-content: space-between;
}
.logo { padding-inline-start: 12px; font-weight: 700; }
.link {
    display: flex;
    align-items: center;
    min-height: 44px;
    gap: .75rem;
    padding: 8px 12px;
    color: white;
    border: 0;
    background: transparent;
}
.bars { width: 44px; justify-content: center; }
.logout-link {
    width: 100%;
    text-align: start;
}
.icon { display: inline-flex; flex: 0 0 20px; font-size: 20px; }
.link_text { overflow-wrap: anywhere; }
.link:is(:hover, [aria-pressed="true"]) {
    background: white;
    color: var(--first-color);
}
.link:focus-visible { outline: 2px solid currentColor; outline-offset: -3px; }
@media (max-width: 767.98px) {
    &[data-expanded="true"] { flex-direction: column; align-items: stretch; }
    &[data-expanded="true"] .AdminSidebar {
        position: static;
        flex-basis: auto;
        max-height: none;
    }
}
`
