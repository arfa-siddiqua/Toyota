import { useEffect, useState } from "react";
import { Footer } from "./Footer";

export function Showroom() {
    let [show, setShow] = useState(true)

    useEffect(() => {
        let timer = setTimeout(() => {
            setShow(false)
        }, 2000)
        return (() => {
            clearTimeout(timer)
        })
    }, [])

    return (
        <>
            <div id="showroom-main">
                {show === true ? <div id="showroom-loader">TOYOTA</div> : <div id="showroom-sub"><img src="./Images/showroom1.PNG" style={{ width: '100%', height: '100%' }} /></div>}
                {/* <img src="./Icons/footer-logo.PNG" />*/}
            </div>

            <Footer />
        </>
    )
}