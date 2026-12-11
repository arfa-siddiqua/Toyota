import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars, faChevronDown, faLocationDot, faPhone } from '@fortawesome/free-solid-svg-icons'
import { useState } from 'react'
import { AllModels, Cars, mpv, suv } from './Data'
import { Link } from 'react-router-dom'

let icons = {
    logo: "./Icons/logo.svg",
    contact: "./Icons/contact-us.svg",
}

export let Nav = () => {
    let [nav, setNav] = useState(false);
    let [showproduct, setShowproduct] = useState(false);
    let [view, setView] = useState("all")

    return (
        <>
            <div id="header">

                <div id='lncontainer'>
                    <div id="logo">
                        <Link to={'/'}> <img src={icons.logo} /></Link>
                    </div>
                    <div id='nav'>
                        <div className='nav nav-item1' onMouseOver={() => { setShowproduct(true) }} onMouseLeave={() => setShowproduct(false)}>
                            <p className="nav-txt product">PRODUCTS<FontAwesomeIcon icon={faChevronDown} className='icon-dropdown' /></p>
                        </div>
                        <div className='nav nav-item2'><p className="nav-txt virtual"><Link to={'/virtual-showroom'} id='link'> VIRTUAL SHOWROOM </Link></p></div>
                        <div className='nav nav-item3'><p className="nav-txt service-txt"><Link to={'/'} id='link'>SERVICE</Link><FontAwesomeIcon icon={faChevronDown} className='icon-dropdown' /></p>
                            <div id='service-nav'>
                                <div className='service service-item1'>Service</div>
                                <div className='service service-item2'>Owner's Manual</div>
                                <div className='service service-item3'>Warrenty</div>
                                <div className='service service-item4'>Safety Recall</div>
                            </div>
                        </div>
                        <div className='nav nav-item4'><p className="nav-txt t-care"><Link to={'t-care'} id='link'>T-CARE</Link></p> </div>
                        <div className='nav nav-item5'><p className="nav-txt usedcars"><Link to={'used-cars'} id='link'>USED CARS</Link> </p> </div>
                        <div className='nav nav-item6'><p className="nav-txt mobility"><Link to={'mobility'} id='link'>MOBILITY</Link> </p> </div>
                        <div className='nav nav-item7'><p className="nav-txt buyonline">BUY ONLINE <FontAwesomeIcon icon={faChevronDown} className='icon-dropdown' /></p>
                            <div id='buy-nav'>
                                <div className='buy-item1'>Buy Accessories Online</div>
                            </div>
                        </div>
                        <div className='nav nav-item8'><p className="nav-txt toyota">TOYOTA IN INDIA <FontAwesomeIcon icon={faChevronDown} className='icon-dropdown' /></p></div>
                        <div className='nav nav-item9'><p className="nav-txt drum"><Link to={'drumtao'} id='link'> DRUM TAO INDIA TOUR</Link></p> </div>
                    </div>
                </div>

                <div id='contact'>
                    <img src={icons.contact} id='cnt' />
                </div>
            </div>

            <div id='product-nav' onMouseOver={() => setShowproduct(true)} onMouseLeave={() => setShowproduct(false)} style={{ display: showproduct ? 'block' : 'none' }}>
                <div id='product-header'>
                    <div id='product-main'>
                        <div className='product-items header1' onClick={() => setView("all")}>All Models</div>
                        <div className='product-items header2' onClick={() => setView("cars")}>Cars</div>
                        <div className='product-items header3' onClick={() => setView("mpv")}>MPV</div>
                        <div className='product-items header4' onClick={() => setView("suv")}>SUV</div>
                    </div>
                </div>

                <div id='product-car'>
                    {view === 'cars' ? Cars.map((val, index) => {
                        return (
                            <div id='car-main' style={{ opacity: showproduct ? '100%' : '0%', transition: 'all 10s' }}>
                                <div>
                                    <div id='car-div'><img src={val.car} id='car-img' /></div>
                                    <div id='car-txt'>{val.text}</div>
                                </div>
                            </div>
                        )
                    }) : view === 'mpv' ? mpv.map((val, index) => {
                        return (
                            <div id='car-main' style={{ opacity: showproduct ? '100%' : '0%', transition: 'all 10s' }}>
                                <div>
                                    <div id='car-div'><img src={val.car} id='car-img' /></div>
                                    <div id='car-txt'>{val.text}</div>
                                </div>
                            </div>
                        )
                    }) : view === 'suv' ?
                        suv.map((val, index) => {
                            return (
                                <div id='car-main' style={{ opacity: showproduct ? '100%' : '0%', transition: 'all 10s' }}>
                                    <div>
                                        <div id='car-div'><img src={val.car} id='car-img' /></div>
                                        <div id='car-txt'>{val.text}</div>
                                    </div>
                                </div>
                            )
                        }) : AllModels.map((val, index) => {
                            return (
                                <div id='car-main' style={{ opacity: showproduct ? '100%' : '0%', transition: 'all 10s' }}>
                                    <div>
                                        <div id='car-div'><img src={val.car} id='car-img' /></div>
                                        <div id='car-txt'>{val.text}</div>
                                    </div>
                                </div>
                            )
                        })}
                </div>
            </div>
            {/* ==========================================Medium-Small(screen)=====================================*/}

            <div id='header1'>
                <div id='main-bar'>
                    <div id='bar' onClick={() => setNav(!nav)}><FontAwesomeIcon icon={faBars} id='icon-bar' /></div>
                    <div id='logo1'><img src={icons.logo} id='logo-img' /></div>
                </div>
                <div id='main-location'>
                    <div id='location'><FontAwesomeIcon icon={faLocationDot} id='icon-location' /></div>
                    <div id='contact'><FontAwesomeIcon icon={faPhone} id='icon-cnt' /></div>
                </div>
            </div>

            <div id='header-dropdown' style={{ position: "absolute", top: nav ? "60px" : "-345px", transition: "all 2s" }}>
                <div className='dropdown drp-list1'>PRODUCTS <FontAwesomeIcon icon={faChevronDown} className='icon-dropdown' /></div>
                <div className='dropdown drp-list2'>VIRTUAL SHOWROOM</div>
                <div className='dropdown drp-list3'>SERVICE <FontAwesomeIcon icon={faChevronDown} className='icon-dropdown' /></div>
                <div className='dropdown drp-list4'>T-CARE</div>
                <div className='dropdown drp-list5'>USED CARS</div>
                <div className='dropdown drp-list6'>MOBILITY</div>
                <div className='dropdown drp-list7'>BUY ONLINE<FontAwesomeIcon icon={faChevronDown} className='icon-dropdown' /></div>
                <div className='dropdown drp-list8'>TOYOTA IN INDIA<FontAwesomeIcon icon={faChevronDown} className='icon-dropdown' /></div>
                <div className='dropdown drp-list9'>DRUM TAO INDIA TOUR</div>
            </div>
        </>
    )
}