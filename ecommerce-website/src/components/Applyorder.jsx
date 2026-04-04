import React from 'react'

function Applyorder() {

    const done=(()=>{
        alert("Place the your order !")
    })
  return (
       <section>
        <div className="order">
  <h2 className="order-title">Place Your Order</h2>
  
  <form className="order-page" onSubmit={done}>
   
    <div className="form-group">
      <label htmlFor="name">Full Name</label>
      <input 
        type="text" 
        id="name"
        name="name"
        className="name" 
        placeholder="John Doe"
        required
      />
    </div>

    
    <div className="form-group">
      <label htmlFor="phone">Phone Number</label>
      <input 
        type="tel" 
        id="phone"
        name="phone"
        placeholder="+91 98765 43210"
        required
      />
    </div>

  
    <div className="form-group">
      <label htmlFor="email">Email Address</label>
      <input 
        type="email" 
        id="email"
        name="email"
        placeholder="john@example.com"
        required
      />
    </div>

   
    <div className="form-group">
      <label htmlFor="address">Delivery Address</label>
      <textarea 
        id="address"
        name="address"
        className="address" 
        placeholder="Enter your full address..."
        rows="3"
        required
      ></textarea>
    </div>

    {/* Payment Method */}
    <div className="form-group">
      <label htmlFor="payment">Payment Method</label>
      <select 
        id="payment"
        name="payment"
        className="sel"
        required
      >
        <option value="">Select Payment Method</option>
        <option value="cod">Cash on Delivery</option>
        <option value="card">Credit/Debit Card</option>
        <option value="upi">UPI</option>
        <option value="netbanking">Net Banking</option>
      </select>
    </div>

    {/* Submit Button */}
    <button type="submit" className="order-apply">
      Place Order
    </button>
  </form>
</div>
       </section>
  )
}

export default Applyorder