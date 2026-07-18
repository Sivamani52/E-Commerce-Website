import React, { useContext } from 'react'
import Breadcrum from '../components/Breadcrum/Breadcrum';
import ProductDisplay from '../components/ProductDisplay/ProductDisplay';
import DescriptionBox from '../components/DiscriptionBox/DescriptionBox';

import { useParams } from "react-router-dom";
import { ShopContext } from '../Context/ShopContext';
import RelatedProducts from '../components/RelatedProducts/RelatedProducts';



function Product() {
 
   const {all_product}=useContext(ShopContext);
   const {id}=useParams();
   const product=all_product.find((e)=>e.id===Number(id))

  return (
    <div >
       <Breadcrum product={product} />
       <ProductDisplay product={product} />
       <DescriptionBox/>
       <RelatedProducts />
    </div>
  )
}

export default Product
