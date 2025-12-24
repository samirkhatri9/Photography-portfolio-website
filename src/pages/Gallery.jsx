import React from "react";
import '../styles/gallery.css'
import Navbar from "../components/NavbarComponent";

function Gallery(){
    return(
        <>
          <div id="gallery-page">
        <Navbar/>
        <div id="gallery-body">

            <div id="gallery-hero">
                <h1>Gallery</h1>
                <h2>Browse our collection of high-resolution images showcasing our best work</h2>
            </div>

            <div id="gallery-filter">
                <div className="filter">Filter by category</div>
                    <label style={{color:"black", fontSize:"1.5rem"}}>
        Sort by: &nbsp;
        <select style={{color:"black"}}>
            <option value="default">Default</option>
            <option value="price-asc">Wedding</option>
            <option value="price-desc">Corporate</option>
            <option value="newest">Family</option>
            <option value="newest">Fashion</option>
            <option value="newest">Architecture</option>
            <option value="newest">Landscape</option>
        </select>
    </label>
            </div>

            <div id="gallery-images">
                <div id="image1">   </div>
                <div id="image3"></div>
                <div id="image2"></div>
            </div>
            
        </div>
    </div>
    
    </>
        
    )
}

export default Gallery;