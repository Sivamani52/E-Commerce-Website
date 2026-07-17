import React, { useState } from 'react'
import './Navbar.css'
import { Link, useLocation } from "react-router-dom";

import logo from '../../assets/Frontend_Assets/logo.png'
import cart_icon from '../../assets/Frontend_Assets/cart_icon.png'





function Navbar() {
 

    const location = useLocation();

     

  return (
    <div className='navbar'>
        <div className="nav-logo">
            <img src={logo}  alt=""/>
            <p>SHOPPER</p>
        </div>
         
         <ul className="nav-menu">
               <li>
                  <Link to="/">Shop</Link>
                  {location.pathname === "/" && <hr />}
               </li>

               <li>
                  <Link to="/mens">Mens</Link>
                  {location.pathname === "/mens" && <hr />}
               </li>

               <li>
                  <Link to="/womens">Women</Link>
                  {location.pathname === "/womens" && <hr />}
               </li>

               <li>
                  <Link to="/kids">Kids</Link>
                  {location.pathname === "/kids" && <hr />}
               </li>
       </ul>

         <div className="nav-login-cart">

            <button>
               <Link to="/login">Login</Link>
            </button>

            <Link to="/cart"> <img src={cart_icon} alt="" /></Link> 
            <div className="nav-cart-count">0</div>

         </div>
    </div>
  )
}

export default Navbar
