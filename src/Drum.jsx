import { Footer } from "./Footer";
import { Actionbar } from "./Tcare";

export function DrumTao() {
    return (
        <>
            <DrumBanner />
            <Actionbar />
            <Footer />
        </>
    )
}

function DrumBanner() {
    return (
        <>
            <div id="drum-container1"><img src="./Images/drum-banner1.webp" style={{ width: '100%', height: '100%' }} /></div>
            <div id="drum-container2"><img src="./Images/drum-banner2.webp" style={{ width: '100%', height: '100%' }} /></div>

            <div id="drum-container3">
                <div id="drum-item">
                    <div id="drum-img1" style={{ height: '50%' }}>
                        <img src="./Images/drum-banner3.webp" style={{
                            width: '100%',
                            height: '100%'
                        }} />
                    </div>

                    <div id="drum-img4" style={{ height: '50%' }} >
                        <img src="./Images/drum-banner33.jpg" style={{
                            width: '100%',
                            height: '100%'
                        }} />
                    </div>
                </div>

                <div id="drum-img2" style={{ height: '100%' }}>
                    <img src="./Images/drum-ban.jpg" style={{
                        width: '100%',
                        height: '100%'
                    }} />
                </div>
                <div id="drum-img3">
                    <img src="./Images/drum-banner34.webp" style={{
                        width: '100%',
                        height: '100%'
                    }} />
                </div>

                <div id="drum3-txt-main">
                    <div id="drum3-txt-sub">
                        <h2 id="drum3-header">DRUM TAO</h2>
                        <p id="drum3-txt">Founded in 1993 in Oita, Japan, DRUM TAO set out to create the world's most spectacular Taiko drum performance. Blending powerful Taiko rhythms with Japanese flute, harp, and shamisen, they craft a one-of-a-kind modern “Japanese Entertainment.” With original music, staging, and costumes, DRUM TAO has captivated over 10 million spectators worldwide, delivering performances that are as dynamic as they are unforgettable.</p>
                    </div>
                </div>
            </div>


            <div id="drum-container4" >
                <img src="./Images/drum-banner4.webp" style={{ width: '100%', height: '100%' }} />
            </div>
        </>
    )
}