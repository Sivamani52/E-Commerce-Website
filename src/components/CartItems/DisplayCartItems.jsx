import React, { useContext } from 'react'
import './DisplayCartItems.css'
import { ShopContext } from '../../Context/ShopContext'
import remove_icon from '../../assets/Frontend_Assets/cart_cross_icon.png'

function DisplayCartItems() {

  const {all_product,cartItems,removeFromCart,getTotalAmount}=useContext(ShopContext);


  return (
    <div>
           <div className="cartitems">
               <div className="cartitems-format-main">
                   <p>products</p>
                   <p>Title</p>
                   <p>price</p>
                   <p>Quantity</p>
                   <p>Total</p>
                   <p>Remove</p>
               </div>

               <hr />
           </div>


             {all_product.map((e)=>
                {
                    if(cartItems[e.id]>0)
                    {
                        return (
                           <React.Fragment key={e.id}>
                                 <div className="cartitems-format">
                
                                      <img src={e.image} alt=""  className='cart-product-icon'/>
                                      <p>{e.name}</p>
                                      <p>${e.new_price}</p>
                                      <button className='cartitems-quantity'>{cartItems[e.id]}</button>
                                      <p>{e.new_price*cartItems[e.id]}</p>
                                      <img src={remove_icon} alt="" onClick={()=>removeFromCart(e.id)} />
                             
              
                                   </div>
                            </React.Fragment>
                        );
                    }

                    return null;
                })}


             <div className="cartitems-down">

                    <div className="cartitems-total">

                      <h1>Cart Totals</h1>

                      <div>
                        <div className="cartitems-total-item">
                          <p>Subtotal</p>
                          <p>{getTotalAmount()}</p>
                        </div>

                        <hr />

                        <div className="cartitems-total-item">
                          <p>Shipping Fee</p>
                          <p>Free</p>
                        </div>

                        <hr />

                        <div className="cartitems-total-item">
                          <h3>Total</h3>
                          <h3>₹{getTotalAmount()}</h3>
                        </div>

                      </div>

                      <button>PROCEED TO CHECKOUT</button>

                    </div>

                    <div className="cartitems-promocode">

                      <p>If you have a promo code, Enter it here</p>

                      <div className="cartitems-promobox">
                        <input
                          type="text"
                          placeholder="Promo Code"
                        />

                        <button>Submit</button>
                      </div>

                    </div>

                  </div>
                            
             
    </div>
  )
}

export default DisplayCartItems

