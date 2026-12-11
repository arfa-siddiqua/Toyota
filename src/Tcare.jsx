import { useEffect, useState } from "react";
import { actionbar, T_care, tcare_Brand } from "./Data";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight, faXmark } from "@fortawesome/free-solid-svg-icons";
import { Footer } from "./Footer";

export function Tcare() {
    return (
        <>
            <Banner />
            <Actionbar />
            <Brand />
            <Footer />
        </>
    )
}

function Banner() {
    let [index, setIndex] = useState(0);

    useEffect(() => {
        let timer = setInterval(() => {
            setIndex((currentindex) => currentindex === T_care.length - 1 ? 0 : currentindex + 1)
        }, 6000)
        return (() => {
            clearInterval(timer)
        })
    }, [index])

    return (
        <>
            <div id="tcare-main">
                <div className="tcare-arw tcare-right" onClick={() => setIndex(index === T_care.length - 1 ? 0 : index + 1)}><FontAwesomeIcon icon={faChevronRight} style={{ fontWeight: 'lighter' }} /> </div>
                <div className="tcare-arw tcare-left"><FontAwesomeIcon icon={faChevronLeft} /> </div>
                <div id="tcare-sub" style={{
                    // transform: `translatex(${index * -1351}px)`, 
                    transform: `translatex(${index * -11.11}%)`,
                    transition: 'all 2s'
                }}>
                    {T_care.map((val, index) => {
                        return (
                            <div key={index} style={{ width: '100%', height: '100%' }}><img src={val.img} style={{ width: '100%', height: '100%' }} /></div>
                        )
                    })}
                </div>
            </div>
        </>
    )
}

export function Actionbar() {
    let [show, setShow] = useState(true)
    return (
        <>
            <div id="action-container">
                <div id="action-item" style={{ transform: show === true ? 'translate(56%,-10%) scale(0)' : 'translate(0%,0%) scale(1)', transition: 'all 0.5s' }}>
                    {actionbar.map((val, index) => {
                        return (
                            <div key={index} id="action-main">
                                <div id="action-sub">
                                    <img src={val.img} style={{ width: '50px' }} />
                                    <p style={{ fontSize: '16px', fontWeight: '300' }}>{val.txt}</p>
                                </div>
                            </div>
                        )
                    })}
                </div>

                <div id="action-bar" onClick={() => setShow(!show)}>
                    {show === true ? <img src="./Icons/menu-grid.svg" id="action-bar-icon" /> : <FontAwesomeIcon icon={faXmark} id="action-bar-icon" />}
                </div>
            </div>
        </>
    )
}

function Brand() {
    let [index, setIndex] = useState(0);
    let minusvalue;

    if (window.innerWidth <= 480) {
        minusvalue = 8
    } else if (window.innerWidth <= 768) {
        minusvalue = 7
    } else if (window.innerWidth <= 1024) {
        minusvalue = 6
    } else {
        minusvalue = 4
    }

    useEffect(() => {
        let timer = setInterval(() => {
            setIndex((currentindex) => currentindex === minusvalue ? 0 : currentindex + 1);
        }, 2000);
        return (() => {
            clearInterval(timer)
        })
    }, [index])

    return (
        <>
            <div id="tcare-brandContainer">
                <div id="tcare-brandMain">
                    <div id="tcare-brandSub" style={{ transform: `translateX(${index * -8.5}%)`, transition: 'all 1s' }} >
                        {tcare_Brand.map((val, index) => {
                            return (
                                <div id="tcare-brandItem" key={index}>
                                    <img src={val.img} style={{ width: '100%', height: '100%' }} />
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </>
    )
}