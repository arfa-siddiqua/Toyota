import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars, faChevronDown, faLocationDot, faPhone } from '@fortawesome/free-solid-svg-icons'
import { useEffect, useState } from 'react'
import { AllModels, Cars, mpv, suv } from './Data'
import { Link } from 'react-router-dom'

let icons = {
    logo: "./Icons/logo.svg",
    contact: "./Icons/contact-us.svg",
}

export let Nav = () => {
    let [nav, setNav] = useState(false);
    let [showproduct, setShowproduct] = useState(false);
    let [view, setView] = useState("all");

    let [smproduct, setSmproduct] = useState(false)
    let [smservice, setSmservice] = useState(false)
    let [smbuy, setSmbuy] = useState(false)
    let [smtoyota, setSmtoyota] = useState(false)
    let [width, setwidth] = useState("");

    useEffect(() => {
        let handleResize = () => setwidth(window.innerWidth)
        window.addEventListener('resize', handleResize);
        return (() => {
            window.removeEventListener('resize', handleResize)
        })
    }, [])

    let productFont = {
        fontSize: "12px",
        width: "100%",
        fontWeight: 'bolder'
    }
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
                        <div className='nav nav-item8'><p className="nav-txt toyota">TOYOTA IN INDIA <FontAwesomeIcon icon={faChevronDown} className='icon-dropdown' /></p>
                            <div id='toyota-nav'>
                                <div className='toyota-items toyota-item1'>About Us</div>
                                <div className='toyota-items toyota-item2'>Happier Paths Together</div>
                                <div className='toyota-items toyota-item3'>Environment</div>
                                <div className='toyota-items toyota-item4'>Plant Visit</div>
                                <div className='toyota-items toyota-item4'>Become a Dealer</div>
                            </div>
                        </div>
                        <div className='nav nav-item9'><p className="nav-txt drum"><Link to={'drumtao'} id='link'> DRUM TAO INDIA TOUR</Link></p> </div>
                    </div>
                </div>

                <div id='contact'>
                    <Link to={'/contact-us'} id='link'><img src={icons.contact} id='cnt' /></Link>
                </div>
            </div>

            <div id='product-nav' onMouseOver={() => setShowproduct(true)} onMouseLeave={() => setShowproduct(false)} style={{ display: window.innerWidth >=1024 && showproduct ? 'block' : 'none' }}>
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
                    <div id='contact'><Link to={'/contact-us'} id='link'><FontAwesomeIcon icon={faPhone} id='icon-cnt' /></Link></div>
                </div>
            </div>

            <div id='header-dropdown' style={{ position: "absolute", top: nav ? "60px" : "-345px", transition: "all 2s" }}>

                <div className='dropdown drp-list1' onClick={() => setSmproduct(!smproduct)}>PRODUCTS <FontAwesomeIcon icon={faChevronDown} className='icon-dropdown' /></div>


                <div id='product-nav' onClick={() => setShowproduct(!showproduct)} style={{ position: 'static', height: 'auto', width: '90%', overflow: 'visible', display: !smproduct ? 'none' : 'block'}}>
                    <div id='product-header'>
                        <div id='product-main' style={{ width: width <= 768 ? '65%' : '60%' }} >
                            <div className='product-items header1' style={productFont} onClick={() => setView("all")}>All Models</div>
                            <div className='product-items header2' style={productFont} onClick={() => setView("cars")}>Cars</div>
                            <div className='product-items header3' style={productFont} onClick={() => setView("mpv")}>MPV</div>
                            <div className='product-items header4' style={productFont} onClick={() => setView("suv")}>SUV</div>
                        </div>
                    </div>

                    <div id='product-car'
                        // style={{border:'solid red',gap:'23%'}}
                        style={{
                            // border: 'solid red',
                            gridTemplateColumns: width <= 768 ? "1fr 1fr" : "1fr 1fr 1fr",
                        }}
                    >
                        {view === 'cars' ? Cars.map((val, index) => {
                            return (
                                <div id='car-main'
                                // style={{width:'160%'}}
                                >
                                    <div>
                                        <div id='car-div'><img src={val.car} id='car-img' /></div>
                                        <div id='car-txt'>{val.text}</div>
                                    </div>
                                </div>
                            )
                        }) : view === 'mpv' ? mpv.map((val, index) => {
                            return (
                                <div id='car-main'>
                                    <div>
                                        <div id='car-div'><img src={val.car} id='car-img' /></div>
                                        <div id='car-txt'>{val.text}</div>
                                    </div>
                                </div>
                            )
                        }) : view === 'suv' ?
                            suv.map((val, index) => {
                                return (
                                    <div id='car-main'>
                                        <div>
                                            <div id='car-div'><img src={val.car} id='car-img' /></div>
                                            <div id='car-txt'>{val.text}</div>
                                        </div>
                                    </div>
                                )
                            }) : AllModels.map((val, index) => {
                                return (
                                    <div id='car-main'>
                                        <div>
                                            <div id='car-div'><img src={val.car} id='car-img' /></div>
                                            <div id='car-txt'>{val.text}</div>
                                        </div>
                                    </div>
                                )
                            })}
                    </div>
                </div>

                <div className='dropdown drp-list2'><Link to={'/virtual-showroom'} id='link'>VIRTUAL SHOWROOM</Link></div>
                <div className='dropdown drp-list3' style={{ height: !smservice ? '11%' : 'auto', overflow: 'hidden' }} onClick={() => setSmservice(!smservice)}><Link to={'/'} id='link'>SERVICE </Link> <FontAwesomeIcon icon={faChevronDown} className='icon-dropdown' />
                    <div id='service-nav' style={{ position: 'static', opacity: '1', visibility: 'visible', transform: !smservice ? 'translateX(600%)' : 'translateX(0%)', transition: 'all 1s', color: 'rgb(71, 71, 71)' }}>
                        <div className='service service-item1'>Service</div>
                        <div className='service service-item2'>Owner's Manual</div>
                        <div className='service service-item3'>Warrenty</div>
                        <div className='service service-item4'>Safety Recall</div>
                    </div>
                </div>
                <div className='dropdown drp-list4'><Link to={'t-care'} id='link'>T-CARE</Link></div>
                <div className='dropdown drp-list5'><Link to={'used-cars'} id='link'>USED CARS</Link></div>
                <div className='dropdown drp-list6'><Link to={'mobility'} id='link'>MOBILITY</Link></div>
                <div className='dropdown drp-list7' style={{ height: !smbuy ? '11%' : 'auto', overflow: 'hidden' }} onClick={() => setSmbuy(!smbuy)}>BUY ONLINE<FontAwesomeIcon icon={faChevronDown} className='icon-dropdown' />
                    <div id='buy-nav' style={{ position: 'static', opacity: '1', visibility: 'visible', width: '35%', padding: '0', marginTop: '1%', transform: !smbuy ? 'translateX(295%)' : 'translateX(0%)', transition: 'all 1s', color: 'rgb(71, 71, 71)' }}>
                        <div className='buy-item1' style={{ padding: '0' }}>Buy Accessories Online</div>
                    </div>
                </div>
                <div className='dropdown drp-list8' onClick={() => setSmtoyota(!smtoyota)} style={{ height: !smtoyota ? '11%' : 'auto', overflow: 'hidden' }}>TOYOTA IN INDIA<FontAwesomeIcon icon={faChevronDown} className='icon-dropdown' />
                    <div id='toyota-nav' style={{ position: 'static', opacity: '1', padding: '0', color: 'rgb(71, 71, 71)', transform: smtoyota ? 'translateX(0%)' : 'translateX(600%)', transition: 'all 1s' }}>
                        <div className='toyota-items toyota-item1'>About Us</div>
                        <div className='toyota-items toyota-item2'>Happier Paths Together</div>
                        <div className='toyota-items toyota-item3'>Environment</div>
                        <div className='toyota-items toyota-item4'>Plant Visit</div>
                        <div className='toyota-items toyota-item4'>Become a Dealer</div>
                    </div>
                </div>
                <div className='dropdown drp-list9'><Link to={'drumtao'} id='link'>DRUM TAO INDIA TOUR</Link></div>
            </div>
        </>
    )
}