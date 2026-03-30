import React from "react";

function ProductCard(props) {
  // ✅ Props Destructuring
  const {
    title = "Product Name",
    price = "$0",
    description = "No description available",
    image = "https://via.placeholder.com/150",
    children,
  } = props;

  return (
    <div className="product-card">
      <img src={image} alt="product" className="product-image" />

      <h2 className="product-title">{title}</h2>

      <p className="product-price">{price}</p>

      <p className="product-description">{description}</p>

      {/* ✅ Children Props */}
      <button className="product-button">
        {children || "Buy Now"}
      </button>
    </div>
  );
}

export default ProductCard;