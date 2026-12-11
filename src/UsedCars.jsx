import { Footer } from "./Footer"
import { Actionbar } from "./Tcare"

export function UsedCars() {
    return (
        <>
            <UsedBanner />
            <Actionbar />
            <ToyotaTrust />
            <Footer />
        </>
    )
}

function UsedBanner() {
    return (
        <>
            <div id="used-banner-container">
                <div id="used-banner-main">
                    <img src="./Images/used_bg.webp" style={{ width: '100%', height: '100%' }} />
                </div>

                <div id="used-banner-abt">
                    <img src="./Images/used_logo.webp" style={{ padding: '5% 20% 10% 20%' }} />
                    <p id="used-banner-txt">Toyota U Trust</p>
                </div>
            </div>
        </>
    )
}

function ToyotaTrust() {
    return (
        <>
            <div id="used-trust-container">
                <div id="used-trust-main">
                    <p id="used-trust-header">TOYOTA U TRUST</p>

                    <p className="used-trust-txt">Toyota Kirloskar Motors in India started the Toyota U Trust Program in 2007. Our main aim is to provide the used car buyer and sellers an experience at par with New Car buyer.</p>
                    <p className="used-trust-txt">Toyota U Trust is set to facilitate Sales, Purchase & Exchange of Toyota and Non Toyota Cars. It allows potential customers an opportunity to exchange their old cars of any make for a brand new Toyota or a competitively priced used Toyota car.</p>
                    <p className="used-trust-txt">Used car segment in the country is largely unorganized and with Toyota U Trust we want to ensure our customers gets necessary choice, convenience and transparency when they buy or sell a used car.</p>
                    <p className="used-trust-txt">Each car is purchased at fair price and will go through extensive inspection and refurbishment process so that customers get the best quality cars.</p>
                    <p className="used-trust-txt">When customer purchase Toyota used car at Toyota U Trust they are eligible to obtain certification and warranty offer backed by Toyota. Along with upto 2 Years/30,000 km warranty offer customer can get upto three labour free services at any Toyota dealerships.</p>
                </div>
            </div>

            <div id="used-trut-container1">
                <div id="used-trust-main1">
                    <p id="used-trust-header1">TOYOTA U TRUST</p>

                    <div id="user-trust-sub">
                        <div className="user-trust-items trust-item1">
                            <div className="used-row1">
                                <div className="used-row-imgdv" style={{ padding: '0% 2%' }}><img src="./Icons/user-icon1.webp" className="used-row-img" /></div>
                                <div>Legendary Toyota Quality</div>
                            </div>
                            <div className="used-row2">
                                <div className='used-row-imgdv' style={{ padding: '0% 2%' }}><img src="./Icons/user-icon2.webp" className="used-row-img" /></div>
                                <div>Up to 2 years / 30,000 Km Warranty*</div>
                            </div>
                        </div>
                        <div className="user-trust-items trust-item2">
                            <div className="used-row1">
                                <div className='used-row-imgdv' style={{ padding: '0% 2%' }}><img src="./Icons/user-icon3.webp" className="used-row-img" /></div>
                                <div>203 Point Inspection</div>
                            </div>
                            <div className="used-row2">
                                <div className='used-row-imgdv' style={{ padding: '0% 2%' }}><img src="./Icons/user-icon4.webp" className="used-row-img" /></div>
                                <div>Warranty available across Toyota dealer network*</div>
                            </div>
                        </div>
                        <div className="user-trust-items trust-item3">
                            <div className="used-row1">
                                <div className='used-row-imgdv' style={{ padding: '0% 2%' }}><img src="./Icons/user-icon5.webp" className="used-row-img" /></div>
                                <div>Quality Certification by Toyota</div>
                            </div>
                            <div className="used-row2">
                                <div className='used-row-imgdv' style={{ padding: '0% 2%' }}><img src="./Icons/user-icon6.webp" className="used-row-img" /></div>
                                <div>
                                    Up to 3 free services*</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}