import { useEffect, useState } from "react"
import { action, awesome, Data1, discover, press, ToyotaImg } from "./Data"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { Footer } from "./Footer";

export function Home() {
    return (
        <>
            <Customer />
            <HeroSlider />
            <Actionbar />
            <ToyotaRange />
            <Awesome />
            <Press />
            <Toyota />
            <Footer />
        </>
    )
}

function Customer() {
    return (
        <>
            <div id="customer-Bulletin">
                <div id="customer-main">
                    <p id="customer-txt">Customer Bulletin</p>
                    <div id="customer-btn">KNOW MORE</div>
                </div>
            </div>
        </>
    )
}

function HeroSlider() {
    let [index, setIndex] = useState(0);

    useEffect(() => {
        let timer = setInterval(() => {
            setIndex((currentindex) => currentindex === Data1.length - 1 ? 0 : currentindex + 1)
        }, 10000);

        return (() => {
            clearInterval(timer)
        })
    }, [index])

    return (
        <>
            <div id="slider-container">

                <div id="right-btn" onClick={() => setIndex(index === Data1.length - 1 ? 0 : index + 1)}><FontAwesomeIcon icon={faChevronRight} className="icon-arrow right" /></div>
                <div id="left-btn" onClick={() => setIndex(index === 0 ? 0 : index - 1)}><FontAwesomeIcon icon={faChevronLeft} className="icon-arrow left" /></div>

                <div id="slider-main" style={{transform: `translateX(${index * -10}%)`, transition: "all 2s" }}  >
                    {Data1.map((val, index) => {
                        return (
                            <div className="slider" key={index} style={{width:'100vw'}}>
                                <img src={val.banner} id='banner' />
                            </div>
                        )
                    })}
                </div>

            </div>
        </>
    )
}

function Actionbar() {
    return (
        <>
            <div id="actionbar-container">
                <div id="actionbar-main">
                    {action.map((val, index) => {
                        return (
                            <div id="actionbar-item1" key={index}>
                                <div id="action-icon"><img src={val.img} id="action-img" /></div>
                                <p id="action-txt">{val.txt}</p>
                            </div>
                        )
                    })}
                </div>
            </div>
        </>
    )
}

function ToyotaRange() {
    return (
        <>
            <div id="banner">
                <img src="./Images/toyota-banner.webp" style={{ width: '100%' }} />
            </div>

            <div id="discover-container">
                <div id="discover-header">Discover the Toyota range</div>
                <div id="discover-main">
                    {discover.map((val, index) => {
                        return (
                            <div id="discover-car" key={index}>
                                <div id="discover-product"><img src={val.img} id="discover-productimg" style={{ width: '100%', height: '100%' }} /></div>
                                <div id="discover-item"><p id="discover-txt" style={{ fontWeight: 'bold' }}>{val.txt}</p>
                                    <p id="discover-price">{val.price}</p></div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </>
    )
}

function Awesome() {
    let [index, setIndex] = useState(0);
    let minusvalue;

    if (window.innerWidth <= 480) {
        minusvalue = 1
    } else if (window.innerWidth <= 768) {
        minusvalue = 2
    } else {
        minusvalue = 4
    }

    useEffect(() => {
        let timer = setInterval(() => {
            setIndex((currentindex) => currentindex === awesome.length - minusvalue ? 0 : currentindex + 1)
        }, 6000)

        return (() => {
            clearInterval(timer)
        })
    }, [index])

    return (
        <>
            <div id="awesome-container">
                <div className="awesome-arrbox right-icon" onClick={() => setIndex(index === awesome.length - minusvalue ? 0 : index + 1)}><FontAwesomeIcon icon={faChevronRight} className="awesome-arrow" /></div>
                <div className="awesome-arrbox left-icon" onClick={() => setIndex(index === 0 ? 0 : index - 1)}><FontAwesomeIcon icon={faChevronLeft} className="awesome-arrow" /></div>

                <div id="awesome-header">What's Awesome</div>
                <div id="awesome-main">
                    <div id="awesome-sub" style={{ transform: `translatex(${index * -10}%)`, transition: 'all 0.1s' }}>
                        {awesome.map((val, index) => {
                            return (
                                <div id="awesome-item" key={index}>
                                    <div id="awesome-item1"><img src={val.img} style={{ width: '100%', height: '100%' }} /></div>
                                    <div id="awesome-item2">
                                        <p id="awesome-txt">{val.txt}</p>
                                        <div id="awesome-btn">KNOW MORE</div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </>
    )
}

function Press() {
    let [index, setIndex] = useState(0);

    let minusvalue;

    if (innerWidth <= 1024) {
        minusvalue = 1
    }
    else {
        minusvalue = 2
    }

    useEffect(() => {
        let timer = setInterval(() => {
            setIndex((currentindex) => currentindex === press.length - minusvalue ? 0 : currentindex + 1)
        }, 6000)
        return (() => {
            clearInterval(timer);
        })
    }, [index])
    return (
        <>
            <div id="press-container">
                <div id="press-main">

                    <div className="awesome-arrbox press-right" onClick={() => setIndex(index === press.length - minusvalue ? 0 : index + 1)}><FontAwesomeIcon icon={faChevronRight} /></div>
                    <div className="awesome-arrbox press-left" onClick={() => setIndex(index === 0 ? 0 : index - 1)}><FontAwesomeIcon icon={faChevronLeft} /></div>

                    <div id="press-item1">
                        <h2 id="press-header">Press Release</h2>
                        <p>check out latest news</p>
                    </div>

                    <div id="press-item2">
                        <div id="press-sub" style={{ transform: `translatex(${index * -25}%)`, transition: 'all 0.5s' }}>
                            {press.map((val, index) => {
                                return (
                                    <div id="press-slider" key={index}>
                                        <div id="press-slider1">
                                            <p id="press-date">{val.date}</p>
                                            <h4 id="press-month">{val.month} <br />{val.year}</h4>
                                        </div>
                                        <div id="press-slider2">
                                            <h3 id="press-header1">{val.header}</h3>
                                            <p id="press-txt">{val.txt}</p>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

function Toyota() {
    let [index, setIndex] = useState(0);

    let minusvalue;
    if (innerWidth <= 768) {
        minusvalue = 1
    } else if (innerWidth <= 1024) {
        minusvalue = 2
    } else {
        minusvalue = 4
    }
    useEffect(() => {
        let timer = setInterval(() => {
            setIndex((currentindex) => currentindex === ToyotaImg.length - minusvalue ? 0 : index + 1)
        }, 6000)
        return (() => {
            clearInterval(timer)
        })
    }, [index])
    return (
        <>
            <div id="toyota-container">
                <div className="awesome-arrbox toyota-right" onClick={() => setIndex(index === ToyotaImg.length - minusvalue ? 0 : index + 1)}><FontAwesomeIcon icon={faChevronRight} /></div>
                <div className="awesome-arrbox toyota-left" onClick={() => setIndex(index === 0 ? 0 : index - 1)}><FontAwesomeIcon icon={faChevronLeft} /></div>

                <div id="toyota-header"><p>More from Toyota</p></div>
                <div id="toyota-main">
                    <div id="toyota-sub" style={{ transform: `translateX(${index * -10}%)`, transition: 'all 0.5s' }}>
                        {ToyotaImg.map((val, index) => {
                            return (
                                <div id="toyota-item1" key={index}><img src={val.img} style={{ width: '100%', height: '100%' }} /></div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </>
    )
}