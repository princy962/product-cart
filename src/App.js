import React, { useState } from "react";
import Header from "./components/header";
import "./App.css";

const App = () => {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const products = [
    { id: 1, name: "Wireless Mouse", price: 499, image: "/images/wirelessmouse.jpg" },
    { id: 2, name: "Mechanical Keyboard", price: 1899, image: "/images/keyboard.jpg" },
    { id: 3, name: "Gaming Headset", price: 999, image: "/images/headset.jpg" },
    { id: 4, name: "Smartwatch", price: 2499, image: "/images/smartwatch.jpg" },
    { id: 5, name: "Bluetooth Speaker", price: 1799, image: "/images/speaker.jpg" },
    { id: 6, name: "Laptop Stand", price: 699, image: "/images/stand.jpg" },
    { id: 7, name: "Webcam", price: 1299, image: "/images/webcam.jpg" },
    { id: 8, name: "Wireless Charger", price: 899, image: "/images/charger.jpg" },
    { id: 9, name: "LED Light Strip", price: 499, image: "/images/lights.jpg" },
    { id: 10, name: "Gaming Mouse Pad", price: 299, image: "/images/mousepad.jpg" },
    { id: 11, name: "External SSD", price: 4599, image: "/images/ssd.jpg" },
    { id: 12, name: "VR Headset", price: 7999, image: "/images/vrheadset.jpg" },
    { id: 13, name: "Portable Monitor", price: 5999, image: "/images/monitor.jpg" },
    { id: 14, name: "Power Bank", price: 999, image: "/images/powerbank.jpg" },
    { id: 15, name: "Smart Lamp", price: 699, image: "/images/led.jpg" },
    { id: 16, name: "Portable Projector", price: 8999, image: "/images/projector.jpg" }
  ];

  const updateCart = (product, change) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        const newQty = existing.quantity + change;
        if (newQty <= 0) return prev.filter((item) => item.id !== product.id);
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: newQty } : item
        );
      } else if (change > 0) {
        return [...prev, { ...product, quantity: change }];
      }
      return prev;
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="app">
      <Header
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setIsCartOpen(!isCartOpen)}
      />

      <div className="product-grid">
        {products.map((product) => {
          const quantity = cart.find((item) => item.id === product.id)?.quantity || 0;
          return (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>₹{product.price}</p>
              <div className="quantity-controls">
                <button onClick={() => updateCart(product, -1)}>-</button>
                <span>{quantity}</span>
                <button onClick={() => updateCart(product, 1)}>+</button>
              </div>
              <button className="add-btn" onClick={() => updateCart(product, 1)}>
                Add to Cart
              </button>
            </div>
          );
        })}
      </div>

      {/* --- Cart Panel --- */}
      {isCartOpen && (
        <div className="cart-panel">
          <h2>🛒 Your Cart</h2>
          {cart.length === 0 ? (
            <p>Cart is empty.</p>
          ) : (
            <>
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <span>
                    {item.name} x {item.quantity} = ₹{item.price * item.quantity}
                  </span>
                  <button className="delete-btn" onClick={() => removeFromCart(item.id)}>
                    🗑️
                  </button>
                </div>
              ))}
              <h3>Total: ₹{total}</h3>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default App;
