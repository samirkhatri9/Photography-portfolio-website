import React from "react";
import Navbar from "../components/NavbarComponent";
import '../styles/portfolio.css'

function Portfolio(){
   return(
    <>
    <div id="portfolio-page">
        <Navbar/>
        <div id="portfolio-body">

            <div id="portfolio-hero">
                <h1>Our Portfolio</h1>
                <h2>Explore our diverse collection of photography projects, from intimate wedding to breathtaking landscapes.</h2>
            </div>

            <div id="portfolio-buttons">
                <div className="button-options black-button">All</div>
                <div className="button-options">Wedding</div>
                <div className="button-options">Corporate</div>
                <div className="button-options">Landscape</div>
                <div className="button-options">Family</div>
                <div className="button-options">Fashion</div>
                <div className="button-options">Architecture</div>
            </div>

            <div id="portfolio-images">
                <div id="image1">   </div>
                <div id="image3"></div>
                <div id="image2"></div>
            </div>
            
        </div>
    </div>
    
    </>
    )
}

export default Portfolio