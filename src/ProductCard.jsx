import React from "react";

const ProductCard = ({ name, price, image, inStock, isFeatured }) => {
  const isPremium = price > 100;

  return (
    <div className={`product-card ${!inStock ? "out" : ""}`}>
      {image && <img src={image} alt={name} />}

      <div>
        {!inStock && <span className="badge out">Out of Stock</span>}
        {isFeatured && <span className="badge featured">Featured</span>}
      </div>

      <h3>{name}</h3>
      <p className="price">${price}</p>

      {isPremium && <p className="premium">Premium Product</p>}
    </div>
  );
};

export default ProductCard;
