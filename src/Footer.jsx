import { faFacebookF, faInstagram, faXTwitter, faYoutube } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export function Footer() {
    return (
        <>
            <div id="footer-container">
                <div id="footer-main">
                    <div id="footer-header">
                        <div className="footer-header-item">CONTACT US</div>
                        <div className="footer-header-item">SEARCH</div>
                        <div className="footer-header-item">ANNOUNCEMENT</div>
                        <div className="footer-header-item">LEGAL NOTICE</div>
                        <div className="footer-header-item">HELP</div>
                        <div className="footer-header-item" style={{ borderWidth: '0' }}>SITE MAP</div>
                    </div>

                    <div id="footer-item">
                        <div className="footer-item1">
                            <h5 id="footer-heading">TOP SECTIONS</h5>
                            <p id="footer-list">PRICE LIST</p>
                            <p id="footer-list">EBOOK</p>
                            <p id="footer-list">FIND A DEALER</p>
                            <p id="footer-list">TEST DRIVE</p>
                            <p id="footer-list">BROCHURE</p>
                            <p id="footer-list">EXCHANGE</p>
                        </div>
                        <div className="footer-item1">
                            <h5 id="footer-heading">QUICK LINKS</h5>
                            <p id="footer-list">ABOUT US</p>
                            <p id="footer-list">FEED BACK/QUERIES</p>
                            <h5 id="footer-heading">MORE</h5>
                            <p id="footer-list">HEALTH & SAFETY POLICY</p>
                        </div>
                        <div className="footer-item1">
                            <h5 id="footer-heading">MEDIA</h5>
                            <p id="footer-list">PRESS RELEASE</p>
                            <p id="footer-list">ARTICLES/REVIEWS</p>
                            <p id="footer-list">SPOKESPERSONS IMAGES</p>
                            <p id="footer-list">CUSTOMER STORIES</p>
                            <p id="footer-list">AWARDS</p>
                            <p id="footer-list">DREAM CAR CONTEST</p>
                        </div>
                        <div className="footer-item1 footer-item4">
                            <h5 id="footer-heading">FOLLOW TOYOTA</h5>
                            <div id="footer-item4-icon">
                                <FontAwesomeIcon icon={faXTwitter} />
                                <FontAwesomeIcon icon={faFacebookF} />
                                <FontAwesomeIcon icon={faYoutube} />
                                <FontAwesomeIcon icon={faInstagram} />
                            </div>
                        </div>

                        <div id="footer-last-main">
                            <div id="footer-last-item1">
                                <img src="./Icons/footer-logo.PNG" />
                                <p style={{ fontSize: '14px' }}>© 2000-2026 Toyota Kirloskar Motor. All Rights Reserved.</p>
                            </div>
                            <div id="footer-last-item2">
                                <img src="./Icons/footer-logo1.PNG" className="footer-last-img" />
                                <img src="./Icons/footer-logo2.PNG" className="footer-last-img" />
                                <img src="./Icons/footer-logo3.PNG" className="footer-last-img" />
                                <img src="./Icons/footer-logo4.PNG" className="footer-last-img" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}