import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';


function Applyitem({items,onClose}) {
   const navigate=useNavigate()
    const handle=(()=>{
        navigate("/Order");
    })

  return (

   <section>
     <div className="modal-overlay">
      <div className="modal-container">
       
        <div className="modal-header">
          <button className="close-btn" onClick={onClose}> × </button>
        </div>

              <div className="product-card">
      <div className="product-img-box">
        <img src={items.image} alt={items.name}  className='img'/>
      </div>

      <div className="product-info">
        <h3 className="product-title">{items.name}</h3>
        <p className="product-desc">{items.description}</p>

        <div className="rating">
          {items.rating} <span>({items.reviews} reviews)</span>
        </div>

        <p className="price">₹{items.price}</p>

        <div className="btn-group">
          <button className="cart-btn">View Product </button>
          <button className="buy-btn" onClick={()=>handle()}>Place the Order</button> 
        </div>
      </div>
    </div>
             </div>
              </div>
   </section>
  )
}

export default Applyitem