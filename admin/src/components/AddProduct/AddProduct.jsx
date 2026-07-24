import React, { useState } from "react";
import "./AddProduct.css";
import upload_area from '../../assets/Admin_Assets/upload_area.svg'


function AddProduct() {

     const [image,setImage]=useState(false);

     const [productDetails,SetProductDetaills]=useState({
         name:"",
         old_price:"",
         new_price:"",
         image:"",
         category:"women"
     });



     const imageHandler=(e)=>
     {
        setImage(e.target.files[0]);
     }

     const chnageHandler=(e)=>
     {
         SetProductDetaills({...productDetails,[e.target.name]:e.target.value});
     }

     const Add_Product=async ()=>{
        // console.log(productDetails);

        try{

              if(!image)
              {
                  alert('Please select the Image');
                  return;
              }


              const formData=new FormData();
              formData.append('product',image);


              // backed route upload 
               const UploadResponse= await fetch('http://localhost:4000/upload',
                  {
                     method:"POST",
                     body:formData
                  })

                const uploadData=await UploadResponse.json();

                if(!uploadData.success)
                {
                    alert("Image upload failed"); 
                    return;
                }

                const image_url=uploadData.image_url;

                const actucal_product={
                  ...productDetails,
                  image:image_url
                }


                const addproduct=await fetch("http://localhost:4000/addproduct",{
                     method:"POST",
                     headers: { "Content-Type": "application/json" },
                     body:JSON.stringify(actucal_product)
                })


                const addProductData=await addproduct.json();

               if (addProductData.success) 
                  { 
                    alert("Product Added Successfully"); 
                    console.log("Product Added:",actucal_product); 
                  } 

               else {
                 alert("Failed to add product"); 
               }
              

        }
        catch(err)
        {
          console.log("Error adding product:", err); 
          alert("Something went wrong");
        }

         

     }


  return (
    <div className="add-product">
      <h1>Add Product</h1>

      <div className="add-product-form">

        {/* Product Name */}
        <div className="form-group">
          <label>Product Name</label>
          <input
            type="text"
            value={productDetails.name}
            onChange={chnageHandler}
            name="name"
            placeholder="Enter product name"
          />
        </div>

        {/* New Price */}
        <div className="form-group">
          <label>Old_Price</label>
          <input
            type="number"
             value={productDetails.old_price}
            onChange={chnageHandler}
            name="old_price"
            placeholder="Enter new price"
          />
        </div>

        {/* Old Price */}
        <div className="form-group">
          <label>New_Price</label>
          <input
            type="number"
             value={productDetails.new_price}
            onChange={chnageHandler}
            name="new_price"
            placeholder="Enter old price"
          />
        </div>

        {/* Category */}
        <div className="form-group">
          <label>Category</label>
          <select
           name="category"
            value={productDetails.category}
            onChange={chnageHandler}
           >
                <option value="">Select Category</option>
                <option value="men">Men</option>
                <option value="women">Women</option>
                <option value="kids">Kids</option>

          </select>
        </div>


        {/* Product Image */}
        <div className="form-group">
            <label>Product Image</label>

            <label htmlFor="file-input" className="upload-area">
                <img src={image ? URL.createObjectURL(image):upload_area} alt="Upload product" />
            </label>

            <input
                onChange={imageHandler}
                id="file-input"
                type="file"
                name="image"
                accept="image/*"
            />
        </div>


        {/* Add Product Button */}
        <button className="add-product-btn" onClick={Add_Product}>
          Add Product
        </button>

      </div>
    </div>
  );
}

export default AddProduct;