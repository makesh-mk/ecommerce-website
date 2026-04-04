import React from 'react'
// icon
import insta from "../assets/Icon/insta.png";
import share from "../assets/Icon/share.png";
import linked from "../assets/Icon/linkedin.png";
import whtsapp from "../assets/Icon/wtsapp.png";
import phone from "../assets/Icon/phone.png";
import Fb from "../assets/Icon/Fb.png";

function Footer(props) {
  return (
   <section className='footer-full'>
    <div className='footer-main'>
         <div className='fot-box'>
        <h2>About Us :</h2>
        <p>About Us</p>
        <p>Privacy Policy</p>
    </div>

     <div className='fot-box'> 
        <h2>Customer Service :</h2>
        <p>Contact Us</p>
        <p>Shipping & returns</p>
    </div>

     <div className='fot-box'>
        <h2>Quick Links :</h2>
        <p>Privacy Policy</p>
        <p>Terms & Conditions</p>
    </div>

    <div className='fotter-icon'>   
         <a href=''><img src={Fb} alt="" className='fot-icon Fb'/></a>
         <a href=''><img src={share} alt="" className='fot-icon share'/></a>
         <a href=''><img src={linked} alt="" className='fot-icon Link'/></a>
         <a href=''><img src={insta} alt="" className='fot-icon insta'/></a>
         <a href=''><img src={whtsapp} alt="" className='fot-icon call'/></a>
         <a href=''><img src={phone} alt="" className='fot-icon call'/></a>
         
       </div>
    </div>
    <hr />
    <p className='foot-para'>© 2026 | Developed by Makesh ❤️</p>
   </section>
  )
}

export default Footer