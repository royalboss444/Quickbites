import React from 'react';
import { FiPlus, FiMinus, FiTrash2 } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import './CartItem.css';

function CartItem({ item }) {
  const { addItem, removeItem, deleteItem, restaurant } = useCart();

  return (
    <div className="cart-item">
      {/* Veg/Non-veg indicator */}
      <div className={`cart-item-type ${item.veg ? 'veg' : 'non-veg'}`}>
        <span></span>
      </div>

      {/* Item details */}
      <div className="cart-item-details">
        <h4 className="cart-item-name">{item.name}</h4>
        <p className="cart-item-price">₹{item.price}</p>
      </div>

      {/* Quantity controls */}
      <div className="cart-item-quantity">
        <button onClick={() => removeItem(item.id)} className="cart-qty-btn">
          <FiMinus />
        </button>
        <span className="cart-qty-num">{item.quantity}</span>
        <button onClick={() => addItem(item, restaurant)} className="cart-qty-btn">
          <FiPlus />
        </button>
      </div>

      {/* Total */}
      <div className="cart-item-total">
        ₹{item.price * item.quantity}
      </div>

      {/* Delete */}
      <button className="cart-item-delete" onClick={() => deleteItem(item.id)}>
        <FiTrash2 />
      </button>
    </div>
  );
}

export default CartItem;