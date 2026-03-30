import React from "react";
import ProductCard from "./components/ProductCard";

function App() {
  return (
    <>
      <h1 style={{ textAlign: "center" }}>My Products</h1>

      <div className="product-container">
        
        <ProductCard
          title="Laptop"
          price="$800"
          description="High performance laptop for coding and gaming."
          image="https://www-file.honor.com/content/dam/honor/common/product-list/laptops/plp-banner/global/magicbook-x16-2025-pc.png"
        >
          Buy Now
        </ProductCard>

        <ProductCard
          title="Smartphone"
          price="$500"
          description="Latest smartphone with amazing camera."
          image="https://d1iv6qgcmtzm6l.cloudfront.net/products/lg_zs1lTYgXFqZ7KRk7OexOvACxjVPLq5VAMjZsX7eB.jpg"
        >
          Order Now
        </ProductCard>

        <ProductCard
          title="Headphones"
          price="$120"
          description="Noise cancelling wireless headphones."
          image="https://static.webx.pk/files/19643/Images/sony-ult-wear-black-headphones-price-in-pakistan-2-19643-0-240624090654806.jpg"
        >
          Shop Now
        </ProductCard>

      </div>
    </>
  );
}

export default App;