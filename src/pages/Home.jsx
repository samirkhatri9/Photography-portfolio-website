import React from "react";
import Navbar from "../components/NavbarComponent";
import { NavLink } from "react-router-dom";
import '../styles/homePage.css'
function Home(){
   return(
    <>
    <div id="home-page">
    <Navbar/>
    <div id="main">
        <div id="hero-header">
            <h1>Boundless Moments</h1>
        </div>
        <div id="hero-text">
            <h2>Capturing Life's Story Through the Lens </h2>
        </div>
        <div id="button-div">
            <NavLink to={'/portfolio'}>View Our Work
            <div id="arrow-container"></div>
            </NavLink>
        </div>

    </div>
    </div>
    </>
    )
}

export default Home