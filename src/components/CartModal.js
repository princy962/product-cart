import React from "react";
import "./CartModal.css";

function CartModal({ cartItems, onClose, onRemove }) {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Your Cart</h2>
        {cartItems.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            <ul>
              {cartItems.map((item) => (
                <li key={item.id}>
                  <span>{item.name}</span>
                  <span>${item.price.toFixed(2)}</span>
                  <button className="remove-btn" onClick={() => onRemove(item.id)}>
                    ✕
                  </button>
                </li>
              ))}
            </ul>
            <h3>Total: ${total.toFixed(2)}</h3>
          </>
        )}
        <button className="close-btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default CartModal;
