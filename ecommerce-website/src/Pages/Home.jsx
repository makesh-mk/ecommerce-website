import React from 'react'
import { NavLink } from "react-router-dom";
import image1 from "../assets/watch.jpg";
import perfume from "../assets/Perfume-image/perfume-2.jpg";
import laptop from "../assets/laptop.jpg"
import image from "../assets/watch1.jpg";
import Pagetitle from '../components/Pagetitle';
function Home(props) {
  return (
    <section>
      <Pagetitle title={"Home | E-commerce"}/>
      <div className="home-section"> 
                <div className='home-main'>
                   <img src={props.walimage} alt="" className="wal-img"/> 
                  
                 <div className='home-sub'>
                <h2>Discover The Best deals on top products</h2>
                <p>Welcome to our perfume website, where expertly crafted fragrances come together to reflect elegance, quality, and individuality. Each scent is thoughtfully designed to create a lasting impression and elevate your everyday experience.</p>
                  
                  
                  <NavLink to="/Product">Shop now</NavLink>
                  <NavLink to="/About">Shop now</NavLink>
               
                
               </div>
                </div>            
    </div>
{/* Home page start */}
    <div className='home'>
       
        <div className='home-parent'>
          <div className='home-child'>
            <img src={image1} alt="" className='watch-img'/>
            <div className='sub-child'>
              <h2>Smart Leather Watch</h2>
              <p>Classic style meets modern technology.</p>
              <button className='child-btn'>Read more</button>
            </div>
          </div>

          <div className='home-child'>
            <img src={perfume} alt="" className='watch-img'/>
            <div className='sub-child'>
              <h2>Product Name</h2>
              <p>A bold and refreshing scent with cool aquatic notes.</p>
              <button className='child-btn'>Read more</button>
            </div>
          </div>

          <div className='home-child'>
            <img src={image} alt="" className='watch-img'/>
            <div className='sub-child'>
              <h2>Minimal Watch</h2>
              <p>Elegant design with premium finish.</p>
              <button className='child-btn'>Read more</button>
            </div>
          </div>

          <div className='home-child'>
            <img src={laptop} alt="" className='watch-img'/>
            <div className='sub-child'>
              <h2>MacBook Pro</h2>
              <p>Powerful performance for developers & creators.</p>
              <button className='child-btn'>Read more</button>
            </div>
          </div>
        </div>
    </div>
    </section>
  )
}

export default Home