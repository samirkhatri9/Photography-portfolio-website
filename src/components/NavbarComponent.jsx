import React from "react";
import { NavLink } from "react-router-dom";
import '../styles/navbar.css'

function Navbar(){
    return(
        <>
        <nav>
            <div id="website-name">
                <h1>Boundless Moments</h1>
            </div>
            <div id="nav-pages">
                <NavLink to={'/'} className={({ isActive }) => isActive ? "active" : ""}>Home</NavLink>
                <NavLink to={'/portfolio'} className={({ isActive }) => isActive ? "active" : ""}>Portfolio</NavLink>
                <NavLink to={'/experience'} className={({ isActive }) => isActive ? "active" : ""}>Experience</NavLink>
                <NavLink to={'/contact'} className={({ isActive }) => isActive ? "active" : ""}>Contact</NavLink>
            </div>
        </nav>
        </>
    )
}

export default Navbar