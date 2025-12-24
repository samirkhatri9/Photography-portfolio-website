import React from "react";
import Navbar from "../components/NavbarComponent";
import "../styles/contact.css"

function Contact(){
    return(
        <>
        <div id="contact-page">
            <Navbar/>
            <div id="contact-body">
                <div id="contact-hero">
                    <h1>Get In Touch</h1>
                    <h2>Have a product in mind or want to book a session? We'd love to hear from you</h2>
                 </div>
                 <div id="main-body">
                    <div id="mid-left" className="mid">
                        <form id="contact-form">
                            <h2>Send us a message</h2>

                            <label htmlFor="name">Full Name *</label>
                             <input type="text" id="name" name="name" placeholder="  Enter your name" />

                             <label htmlFor="email">Email *</label>
                            <input type="email" name="email" placeholder="  Write your email address" />

                            <label htmlFor="phone-number">Phone number *</label>
                            <input type="text" name="phone-number" placeholder="  Write your Phone number " />

                            <label htmlFor="message">Message *</label>
                            <input type="text" id="message-inp" name="phone-number" placeholder="  Write your message here... " />

                            <button type="submit">Send</button>
                        </form>
                    </div>
                    <div id="mid-right" className="mid">
                        <h1>Contact information</h1>
                        <div id="contact-details">
                            <div className="detail">
                                <div className="logo-container">
                                <img id="mail-logo" />

                                </div>
                            </div>
                        </div>
                    </div>
                </div>    
            </div>        
        </div>
        </>
    )
}

export default Contact