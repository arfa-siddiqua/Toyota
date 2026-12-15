import { Footer } from "./Footer";
import { Actionbar } from "./Tcare";

export function ContactUs() {
    return (
        <>
            <div id="contact-container">
                <div id="contact-main">
                    <img src="./Images/contactus.PNG" id="contact-img1" />
                    <p>Your complete satisfaction is of primary importance to us. Should you ever have questions or comments about your Toyota vehicle, we suggest you follow these steps so your concerns can be addressed as quickly and efficiently as possible.</p>
                </div>

                <div id="contact-main1">

                    <div id="contact-sub1">
                        <div className="contact-sub1-items cnt-s1-item1">
                            <div><img src="./Icons/contact-icon1.webp" /></div>
                            <div>
                                <p style={{ fontSize: "22px" }}>Talk to Toyota</p>
                                <p style={{ color: "grey" }}>24x7 Call us for enquiry/ feedback at</p>
                                <p style={{ color: 'grey' }}><b style={{ color: 'black', fontSize: '20px' }}>1800 309 0001</b> (Toll Free Number)</p>
                                <p style={{ fontWeight: 'bold', fontSize: '20px' }}>080 4505 9000</p>
                                <p style={{ color: 'rgb(214, 1, 1)', fontWeight: 'bold' }}><b style={{ color: 'black', fontSize: '14px' }}>Write to us at</b> voc@toyota-kirloskar.co.in</p>
                            </div>
                        </div>
                        <div className="contact-sub1-items cnt-s1-item2">
                            <div><img src="./Icons/contact-icon2.webp" /></div>
                            <div>
                                <p style={{ fontSize: "22px" }}>Feedback/ Queries</p>
                                <p style={{ color: "grey" }}>Express your grievances and feedback to us</p>
                                <p style={{ color: 'rgb(214, 1, 1)', fontWeight: 'bold' }}>SUBMIT YOUR FEEDBACK</p>
                            </div>
                        </div>
                    </div>
                    <br />
                    <div id="contact-sub2">
                        <div className="contact-sub1-items cnt-s1-item1">
                            <div><img src="./Icons/contact-icon3.webp" /></div>
                            <div>
                                <p style={{ fontSize: "22px" }}>24x7 Roadside Assistance</p>
                                <p style={{ color: 'grey' }}><b style={{ color: 'black', fontSize: '20px' }}>1800 102 5001 </b> (Toll Free Number)</p>
                                <p style={{ fontWeight: 'bold', fontSize: '20px' }}>0124 235 5001</p>
                            </div>
                        </div>
                        <div className="contact-sub1-items cnt-s1-item2">
                            <div><img src="./Icons/contact-icon4.webp" /></div>
                            <div>
                                <p style={{ fontSize: "22px" }}>Other Touch Points</p>
                                <p>Become a Dealer</p>
                                <p>Careers</p>
                                <p>Testimonials</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            <Actionbar />
            <Footer />
        </>
    )
}