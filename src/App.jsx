import React from "react";
import Navbar from "./Navbar.jsx";
import ProductList from "./ProductList.jsx";
import products from "./productss.js";

export default function App() {
  return (
    
    <div className="p-6 max-w-4xl mx-auto">
       <Navbar />
      <h1 className="text-2xl font-bold mb-6">Product Catalog</h1>
      <ProductList items={products} />
       
    </div>
  );
}
