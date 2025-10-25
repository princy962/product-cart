import React from "react";
import "./header.css";

const header = ({ cartCount, onCartClick }) => {
  return (
    <header className="header">
      <h1 className="logo">CyberMart</h1>
      <button className="cart-button" onClick={onCartClick}>
        🛒 Cart <span className="cart-count">{cartCount}</span>
      </button>
    </header>
  );
};

export default header;

