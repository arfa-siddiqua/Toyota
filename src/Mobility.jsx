import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Actionbar } from "./Tcare";
import { Footer } from "./Footer";

export function Mobility() {
    return (
        <>
            <MoilityItem />
            <Actionbar />
            <Footer />
        </>
    )
}

function MoilityItem() {
    return (
        <>
            <div id="mobility-container">
                <div id="mobility-banner">
                    <img src="./Images/mobility-banner.webp" id="mob-img" />
                </div>

                <div id="mobility-main">
                    <div id="mobility-sub1">
                        <div id="mobility-sub1-item1"><img src="./Images/mobility-img1.webp" id="mob-img" /></div>
                        <div id="mobility-sub1-item2">
                            <div id="mob-sub1-containertxt">
                                <p id="mob-sub1-header">EMPLOYEE BENEFITS</p>
                                <p id="mob-sub1-txt">Explore the <span>Awesome</span> benefits on wide range of our product</p>
                                <FontAwesomeIcon icon={faArrowRight} id="mob-right-arr" style={{ left: '95%', bottom: '20%' }} />
                            </div>
                        </div>

                    </div>

                    <div id="mobility-sub2-container">
                        <div id="mobility-sub1" style={{ width: '50%' }}>
                            <div id="mobility-sub1-item2">
                                <div id="mob-sub1-containertxt">
                                    <p id="mob-sub1-header">KINTO ONE</p>
                                    <p id="mob-sub1-txt">Experience seamless & Smart Mobility for individuals</p>
                                    <FontAwesomeIcon icon={faArrowRight} id="mob-right-arr" />
                                </div>
                            </div>
                            <div id="mobility-sub1-item1"><img src="./Images/mobility-img2.webp" id="mob-img" /></div>
                        </div>

                        <div id="mobility-sub1" style={{ width: '50%' }}>
                            <div id="mobility-sub1-item2">
                                <div id="mob-sub1-containertxt">
                                    <p id="mob-sub1-header">TOYOTA SUBSCRIPTION</p>
                                    <p id="mob-sub1-txt">Explore the <span>Awesome</span> Toyota Experience without actual purchase </p>
                                    <FontAwesomeIcon icon={faArrowRight} id="mob-right-arr" />
                                </div>
                            </div>
                            <div id="mobility-sub1-item1"><img src="./Images/mobility-img3.webp" id="mob-img" /></div>
                        </div>
                    </div>

                    <div id="mobility-sub2-container" style={{ position: 'relative' }}>
                        <div id="mobility-sub1" style={{ width: '50%' }}>
                            <div id="mobility-sub1-item2">
                                <div id="mob-sub1-containertxt">
                                    <p id="mob-sub1-header">TOYOTA CORPORATE LEASING</p>
                                    <p id="mob-sub1-txt">Give your corporate commute,Toyota's <span>Awesome</span> touch</p>
                                    <FontAwesomeIcon icon={faArrowRight} id="mob-right-arr" />
                                </div>
                            </div>
                            <div id="mobility-sub1-item1"><img src="./Images/mobility-img4.webp" id="mob-img" /></div>
                        </div>

                        <div id="mobility-sub1" style={{ width: '50%' }}>
                            <div id="mobility-sub1-item2">
                                <div id="mob-sub1-containertxt">
                                    <p id="mob-sub1-header">CONVERSION SOLUTIONS</p>
                                    <p id="mob-sub1-txt">Customized your favorite Toyota to suit your unique requirement</p>
                                    <FontAwesomeIcon icon={faArrowRight} id="mob-right-arr" />
                                </div>
                            </div>
                            <div id="mobility-sub1-item1"><img src="./Images/mobility-img5.webp" id="mob-img" /></div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}