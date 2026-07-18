import React from "react";
import "./DescriptionBox.css";

function DescriptionBox() {
  return (
    <div className="descriptionbox">
      <div className="descriptionbox-navigator">
        <div className="descriptionbox-nav-box">Description</div>
        <div className="descriptionbox-nav-box fade">Reviews (122)</div>
      </div>

      <div className="descriptionbox-description">
        <p>
          Welcome to our online shopping store! This product is designed with
          premium quality materials to provide durability, comfort, and style.
          Whether you're shopping for everyday use or a special occasion, this
          product offers excellent value and performance.
        </p>

        <p>
          Our collection is carefully curated to ensure customer satisfaction.
          Browse through our wide range of products, compare features, and enjoy
          a seamless shopping experience with secure payments and fast delivery.
        </p>
      </div>
    </div>
  );
}

export default DescriptionBox;