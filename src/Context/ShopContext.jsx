import React, { createContext, useState } from "react";


import all_product from "../assets/Frontend_Assets/all_product";

export const ShopContext = createContext(null);

const getDefaultCart=()=>
{ 
    let cart={}

       all_product.forEach((item)=>
       {
            cart[item.id]=0;
       })
      
    
    return cart;
     
}

function ShopContextProvider(props) {


   const [cartItems,setCartItems]=useState(getDefaultCart())


   const addToCart=(itemId)=>
   {
      setCartItems((prev)=>({...prev,[itemId]:prev[itemId]+1}))
      console.log(cartItems);
      
   }
   const removeFromCart=(itemId)=>
   {
      setCartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}))
      console.log(cartItems);
      
   }

   const getTotalCartItems=()=>
   {
      let totalItems=0;
      for(const item in cartItems)
      {
          if(cartItems[item]>0)
          {
            totalItems+=cartItems[item];
          }
      }
 
       return totalItems;

   }

   const getTotalAmount=()=>
   {
      let totalAmoumt=0;

       for(const item in cartItems)
       {
            if(cartItems[item]>0)
            {
               let itemInfo=all_product.find((e)=> e.id===Number(item))
 
               totalAmoumt+=itemInfo.new_price*cartItems[item];

            }
       }

       return totalAmoumt;
       
   }

    

  const contextValue = {
    all_product,cartItems,addToCart,removeFromCart,getTotalAmount,getTotalCartItems
  };

  

  return (
    <ShopContext.Provider value={contextValue}>
      {props.children}
    </ShopContext.Provider>
  );
}

export default ShopContextProvider;