import React, { useContext, useState } from 'react'
import './PlaceOrder.css'
import { StoreContext } from '../../context/StoreContext'

const PlaceOrder = () => {

  const {getTotalCartAmount} = useContext(StoreContext)
  return (
    <>
      <form action="" className="place-order">
        <div className="place-order-left">
          <p className="title">Dilavery Information</p>
          <div className="multi-fields">
            <input type="text" placeholder='First name' />
            <input type="text" placeholder='Last name'/>
          </div>
          <input type="email" placeholder='Email address' />
          <input type="text" placeholder='street'/>
          <div className="multi-fields">
            <input type="text" placeholder='City' />
            <input type="text" placeholder='state'/>
          </div>
          <div className="multi-fields">
            <input type="text" placeholder='Zip code' />
            <input type="text" placeholder='Country'/>
          </div>
          <input type="text" placeholder='Phone' />
        </div>
        <div className="place-order-rigth">
        <div className="cart-total">
          <h2>Cart Totals</h2>
          <div className="">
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
          <button>PROCEET TO PAYMENT</button>
        </div>
          </div>
      </form>
    </>
  )
}

export default PlaceOrder
