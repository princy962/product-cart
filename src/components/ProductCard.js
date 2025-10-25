import React, { useState, useRef } from "react";

const ProductCard = ({ product, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);
  const imageRef = useRef(null);

  const increaseQty = () => setQuantity(prev => prev + 1);
  const decreaseQty = () => {
    if (quantity > 1) setQuantity(prev => prev - 1);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 text-center hover:scale-105 transition-transform">
      <img
        ref={imageRef}
        src={product.image}
        alt={product.name}
        className="h-40 w-full object-cover rounded-lg mb-3"
      />
      <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
      <p className="text-blue-600 font-bold text-lg">₹{product.price}</p>

      <div className="flex items-center justify-center my-2 gap-2">
        <button
          onClick={decreaseQty}
          className="bg-gray-200 px-2 py-1 rounded-md hover:bg-gray-300"
        >
          -
        </button>
        <span className="text-md font-medium">{quantity}</span>
        <button
          onClick={increaseQty}
          className="bg-gray-200 px-2 py-1 rounded-md hover:bg-gray-300"
        >
          +
        </button>
      </div>

      <button
        onClick={() => onAddToCart(product, quantity, imageRef.current)}
        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 mt-2"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;

