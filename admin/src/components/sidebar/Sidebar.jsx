import React from "react";
import "./Sidebar.css";

import { Link } from "react-router-dom";

import add_product_icon from "../../assets/Admin_Assets/Product_Cart.svg";
import list_product_icon from "../../assets/Admin_Assets/Product_list_icon.svg";

function Sidebar() {
  return (
    <div className="sidebar" style={{textDecoration:"none"}}>
      <Link to="/addproduct">
        <div className="sidebar-item">
          <img src={add_product_icon} alt="Add product" />
          <p>Add Product</p>
        </div>
      </Link>

      <Link to="/listproducts" style={{textDecoration:"none"}}>
        <div className="sidebar-item">
          <img src={list_product_icon} alt="Product list" />
          <p>Product List</p>
        </div>
      </Link>
    </div>
  );
}

export default Sidebar;