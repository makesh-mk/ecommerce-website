import React from 'react'
import Pagetitle from '../components/Pagetitle'

// Icon 
import email from "../assets/Icon/email.png";
import call from "../assets/Icon/phone.png";
import web from "../assets/Icon/web.png";
const Contact = () => {
  return (
    <section>
      <Pagetitle title={"Contact | E-commerce"}/>
      <div className='contect-img'>
          <div className='contact-head'>
            <h2>Contact Us :</h2>
            <p>Get in touch with us — our team is available 24/7 to serve you.</p>
          </div>
      </div>
      <div className='contact-main'>
        <h2>Get In Touch :</h2>
         <p>For any inquiries, support, or feedback, feel free to contact Quickcart. Our team is always ready to assist you with the best possible service.</p>
      </div>

     <div className='contect-fotter'>
            <h2></h2>
      <div className='contact-box'>
        <div className='child'>
           <img src={email} alt="" className='con-icon'/>
           <h2>Email</h2>
          <p>miniorder@gmail.com</p>
        </div>
        <div className='child'>
           <img src={call} alt="" className='con-icon'/>
          <h2>Phone</h2>
          <p>+9170******63</p>
        </div>
        <div className='child'>
           <img src={web} alt="" className='con-icon'/>
          <h2>Website</h2>
          <p>mini e-commerce.com</p>
        </div>
      </div>
     </div>
     
    </section>
  )
}

export default Contact