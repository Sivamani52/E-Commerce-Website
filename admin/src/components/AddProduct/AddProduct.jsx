import React, { useState } from "react";
import "./AddProduct.css";
import upload_area from '../../assets/Admin_Assets/upload_area.svg'


function AddProduct() {

     const [image,setImage]=useState(false);

     const imageHandler=(e)=>
     {
        setImage(e.target.files[0]);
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
            name="name"
            placeholder="Enter product name"
          />
        </div>

        {/* New Price */}
        <div className="form-group">
          <label>Price</label>
          <input
            type="number"
            name="old_price"
            placeholder="Enter new price"
          />
        </div>

        {/* Old Price */}
        <div className="form-group">
          <label>Offer</label>
          <input
            type="number"
            name="new_price"
            placeholder="Enter old price"
          />
        </div>

        {/* Category */}
        <div className="form-group">
          <label>Category</label>
          <select name="category">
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
        <button className="add-product-btn">
          Add Product
        </button>

      </div>
    </div>
  );
}

export default AddProduct;