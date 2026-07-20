import React, { useContext, useState } from 'react'
import './Navbar.css'
import { Link, useLocation } from "react-router-dom";

import logo from '../../assets/Frontend_Assets/logo.png'
import cart_icon from '../../assets/Frontend_Assets/cart_icon.png'
import { ShopContext } from '../../Context/ShopContext';





function Navbar() {
 

    const location = useLocation();
    const {getTotalCartItems}=useContext(ShopContext);

    const [menuOpen,setMenuOpen]=useState(false);

  
     

  return (
    <div className='navbar'>
        <div className="nav-logo">
            <img src={logo}  alt=""/>
            <p>SHOPPER</p>
        </div>


              {/* Hamburger */}
         <div
            className="hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            >
            ☰
         </div>
         
         <ul className={`nav-menu ${menuOpen ? "active" : ""}`}>
               <li>
                  <Link to="/" onClick={()=>setMenuOpen(false)}>Shop</Link>
                  {location.pathname === "/" && <hr />}
               </li>

               <li>
                  <Link to="/mens" onClick={()=>setMenuOpen(false)}>Mens</Link>
                  {location.pathname === "/mens" && <hr />}
               </li>

               <li>
                  <Link to="/womens" onClick={()=>setMenuOpen(false)}>Women</Link>
                  {location.pathname === "/womens" && <hr />}
               </li>

               <li>
                  <Link to="/kids" onClick={()=>setMenuOpen(false)}>Kids</Link>
                  {location.pathname === "/kids" && <hr />}
               </li>
       </ul>

         <div className="nav-login-cart">

            <button>
               <Link to="/login">Login</Link>
            </button>

            <Link to="/cart"> <img src={cart_icon} alt="" /></Link> 
            <div className="nav-cart-count">{getTotalCartItems()}</div>

         </div>
    </div>
  )
}

export default Navbar
