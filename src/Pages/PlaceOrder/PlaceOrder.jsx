import React from 'react'
import './PlaceOrder.css'
import { StoreContext } from '../../Context/StoreContext'
const PlaceOrder = () => {
  const {getTotalCartAmount}=React.useContext(StoreContext)
  return (
    <form className='placeorder'>
    <div className='placeorder-left'>
      <p className='title'> Delivery Information</p>
      <div className='multi-fields'>
        <input type='text' placeholder='First name' required/>
        <input type='text' placeholder='Last name' required/>
      </div>
      <input type='email' placeholder='Email' required/>
      <input type='text' placeholder='Street' required/>`
      <div className='multi-fields'>
        <input type='text' placeholder='City' required/>
        <input type='text' placeholder='State' required/>
      </div>
      <div className='multi-fields'>
        <input type='text' placeholder='Zip code' required/>
        <input type='text' placeholder='Country' required/>
      </div>
      <input type='text' placeholder='Phone number' required/>
    </div>
    <div className='placeorder-right'>
    <div className="cart-bottom-total">
          <h2>Total Amount:</h2>
          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <p>Delivery Fee</p>
              <p>${getTotalCartAmount()===0?0:2}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <b>Total</b>
              <b>${getTotalCartAmount()===0?0:getTotalCartAmount()+2}</b>
            </div>
          </div>
          <button>Proceed to Payment</button>
        </div>
    </div>
    </form>
  )
}

export default PlaceOrder