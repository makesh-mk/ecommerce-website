import React from 'react';
import Pagetitle from '../components/Pagetitle';


const About = (props) => {
  return (
   <section>  
     <Pagetitle title={"About |E-commerce"}/>
    <div className='about-image-box'> 
    <div className='about-img'>    </div>
    </div>    

    <div className='about-main'>
      <h2>About:</h2>
      <p>Quickcart is your trusted online marketplace for smart shopping. Our goal is to provide a seamless shopping experience with a wide range of products, secure payments, and fast delivery, helping customers save time and money.</p>
    </div>
   </section>
  )
}

export default About