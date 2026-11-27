import React, { useState } from 'react';
import {
    FaTh,
    FaBars,
    FaEdit,
    FaUserAlt,
    FaRegChartBar,
    FaCommentAlt,
    FaThList
}from "react-icons/fa";
import { useLocation, useNavigate } from 'react-router-dom';
import {MdCampaign, MdCrisisAlert} from "react-icons/md"
import {BiMessageAltAdd} from "react-icons/bi"
import {TbLogout2} from "react-icons/tb"
import styled from 'styled-components';
import GenelBakis from './Pages/GenelBakis';
import { useDispatch } from 'react-redux';
import StokYonetimi from './Pages/StokYonetimi';
import SatisIstatistikleri from './Pages/SatisIstatistikleri';
import { AdminUrunEkle } from './Pages/AdminUrunEkle';
import Yorumlar from './Pages/Yorumlar';
import { UrunListesi } from './Pages/UrunListesi';
import SiparisYonetimi from './Pages/SiparisYonetimi';
import KullaniciYonetimi from './Pages/KullaniciYonetimi';
import DuyuruYonetimi from './Pages/DuyuruYonetimi';
import IcerikYonetimi from './Pages/IcerikYonetimi';
import { BsClipboardCheck } from 'react-icons/bs';
import { logoutFunction } from '../../../Redux/AuthRouter/action';


const YonetimPaneli = () => {
    const { state } = useLocation();
    const [filter,setFilter] = useState(state?.adminTab === "/AdminProductList" ? "/AdminProductList" : "/main")
    const[isOpen ,setIsOpen] = useState(false);
    const toggle = () => setIsOpen (!isOpen);
    const navigate = useNavigate()
    const menuItem=[
        {
            path:"/main",
            name:"Genel Bakış",
            icon:<FaTh/>
        },
        {
            path:"/stocks",
            name:"Stok Yönetimi",
            icon:<FaRegChartBar/>
        },
        {
            path:"/sales",
            name:"Satış İstatistikleri",
            icon:<MdCrisisAlert/>
        },
        {
            path:"/AdminAbout",
            name:"Kullanıcılar",
            icon:<FaUserAlt/>
        },
        {
            path:"/review",
            name:"Yorumlar",
            icon:<FaCommentAlt/>
        },
        {
            path:"/AdminProduct",
            name:"Ürün Ekle",
            icon:<BiMessageAltAdd/>
        },
        {
            path:"/AdminProductList",
            name:"Ürün Listesi",
            icon:<FaThList/>
        },
        {
            path:"/AdminDuyurular",
            name:"Duyuru Yönetimi",
            icon:<MdCampaign/>
        },
        {
            path:"/AdminIcerik",
            name:"İçerik Yönetimi",
            icon:<FaEdit/>
        },
        {
            path:"/AdminOrders",
            name:"Sipariş Yönetimi",
            icon:<BsClipboardCheck/>
        }
    ]

    const handleSet = (e)=>{

        setFilter(e)
    }

    const dispatch = useDispatch()

    const handleLogout = () => {
        dispatch(logoutFunction);
        navigate("/", { replace: true });
    };

    const icerik = {
        "/main": <GenelBakis />,
        "/stocks": <StokYonetimi />,
        "/sales": <SatisIstatistikleri />,
        "/AdminAbout": <KullaniciYonetimi />,
        "/AdminProduct": <AdminUrunEkle />,
        "/review": <Yorumlar />,
        "/AdminProductList": <UrunListesi />,
        "/AdminOrders": <SiparisYonetimi />,
        "/AdminDuyurular": <DuyuruYonetimi />,
        "/AdminIcerik": <IcerikYonetimi />,
    };
    return (
        <DIV data-expanded={isOpen}>
           <aside className="AdminSidebar">
               <div className="top_section">
                   {isOpen && <span className="logo">Yönetim</span>}
                   <button type="button" className="link bars" onClick={toggle} aria-label="Yönetim menüsü"
                     aria-expanded={isOpen} aria-controls="admin-menu">
                       <FaBars aria-hidden="true" />
                   </button>
               </div>
               <nav id="admin-menu" aria-label="Yönetim bölümleri">
               {
                   menuItem.map((item)=>(
                       <button type="button" key={item.path} className="link logout-link"
                         aria-label={item.name} aria-pressed={filter === item.path} onClick={()=>handleSet(item.path)}>
                        
                           <span className="icon" aria-hidden="true">{item.icon}</span>
                           {isOpen && <span className="link_text">{item.name}</span>}
                       </button>
                   ))
               }
               <button type="button" className="link logout-link" onClick={handleLogout} aria-label="Çıkış Yap">
                   <span className="icon" aria-hidden="true"><TbLogout2/></span>
                   {isOpen && <span className="link_text">Çıkış Yap</span>}
               </button>

               </nav>
           </aside>
           <main>{icerik[filter]}</main>
        </DIV>
    );
};

export default YonetimPaneli;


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
