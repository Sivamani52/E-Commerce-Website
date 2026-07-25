import React, { useEffect, useState } from "react";
import "./ListProduct.css";
import cross_icon from "../../assets/Admin_Assets/cross_icon.png";

function ListProduct() {

  const [allproducts, setallproducts] = useState([]);


  // Fetch all products
  const fetchInfo = async () => {

    try {

      const response = await fetch(
        "http://localhost:4000/listproducts"
      );

      const data = await response.json();

      setallproducts(data);

    }
    catch (err) {

      console.log("Error fetching products:", err);

    }

  };


  // Remove product
  const remove_product = async (id) => {

    try {

      const response = await fetch(
        "http://localhost:4000/removeproduct",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            id: id
          })
        }
      );

      const data = await response.json();

      if (data.success) {

        alert("Product removed successfully");

        // Fetch updated product list
        fetchInfo();

      }
      else {

        alert("Failed to remove product");

      }

    }
    catch (err) {

      console.log("Error removing product:", err);

    }

  };


  // Fetch products when component loads
  useEffect(() => {

    fetchInfo();

  }, []);


  return (

    <div>

      {/* Header */}

     <div className="list-product-header">
          <p>Title</p>
          <p>Image</p>
          <p>Old Price</p>
          <p>New Price</p>
          <p>Category</p>
          <p>Remove</p>
      </div>

      <hr />


      {/* All Products */}

      <div className="allProducts">

        {allproducts.map((product) => {

          return (

            <div
              className="list-product-item"
              key={product.id}
            >
              {/* Product Name */}

              <p>
                {product.name}
              </p>


               {/* Product Image */}

              <img
                src={product.image}
                alt={product.name}
                className="list-product-image"
              />


              {/* Old Price */}

              <p>
                ₹{product.old_price}
              </p>


              {/* New Price */}

              <p>
                ₹{product.new_price}
              </p>


              {/* Category */}

              <p>
                {product.category}
              </p>


              {/* Remove Product */}

              <img
                onClick={() => remove_product(product.id)}
                className="list-product-remove"
                src={cross_icon}
                alt="Remove product"
              />

            </div>

          );

        })}

      </div>

    </div>

  );
}

export default ListProduct;