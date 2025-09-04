import React, { useState } from "react";

const products = [
  {
    id: 1,
    title: "Laptop",
    price: "$999",
    inStock: true,
  },
];

const ProductCart = () => {
  const [cartProducts, setCartProducts] = useState(products);

  return (
    <div>
      <h1>Product Cart</h1>
      {cartProducts.map((product) => (
        <div key={product.id} style={{ padding: "10px", margin: "10px" }}>
          <h2>{product.title}</h2>
          <p>Price: {product.price}</p>
          <p>Status: {product.inStock ? "In Stock" : "Out of Stock"}</p>
          {/* <button
            onClick={() =>
              setCartProducts(cartProducts.filter((p) => p.id !== product.id))
            }
          >
            Remove from Cart
          </button> */}
        </div>
      ))}
    </div>
  );
};

export default ProductCart;
