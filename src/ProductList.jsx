import React from "react";
import ProductCard from "./ProductCard";

const ProductList = ({ items }) => {
  if (!items.length) {
    return <p>No products available at the moment.</p>;
  }

  return (
    <div className="card-grid">
      {items.map((product) => (
        <ProductCard key={product.id} {...product} />
      ))}
    </div>
  );
};

export default ProductList;
