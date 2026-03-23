
import React from "react";

function MenuItem({ image, name, price, addToCart, placeOrder }) {
  return (
    <div className="menuItem">
      <div 
        className="menuImage"
        style={{ backgroundImage: `url(${image})` }}
      />
      <h3>{name}</h3>  
      <p className="price">${price.toFixed(2)}</p>

      <button 
        className="addBtn"
        onClick={() => addToCart({ name, price })}
      >
        Add to Cart
      </button>

      <button 
        className="addBtn"
        onClick={placeOrder}
      >
        Place Order
      </button>
    </div>
  );
}

export default MenuItem;