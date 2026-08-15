import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiArrowLeft, FiTrash2 } from 'react-icons/fi';
import { MdDeliveryDining } from 'react-icons/md';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import './CartPage.css';

function CartPage() {
  const { items, restaurant, totalItems, totalPrice, clearCart, coupon, applyCoupon, removeCoupon, discount } = useCart();
  const [couponInput, setCouponInput] = React.useState('');
  const navigate = useNavigate();

  // Delivery fee calculation
  const deliveryFee = restaurant ? restaurant.deliveryFee : 0;
  const discountedTotal = totalPrice - (discount || 0);
  const taxes = Math.round(discountedTotal * 0.05); // 5% tax
  const grandTotal = discountedTotal + deliveryFee + taxes;
  
  const handleApplyCoupon = () => {
    if (applyCoupon(couponInput)) {
      setCouponInput('');
    } else {
      alert('Invalid coupon code!');
    }
  };

  // अगर cart खाली है
  if (items.length === 0) {
    return (
      <div className="empty-cart">
        <div className="empty-cart-content">
          <FiShoppingCart className="empty-cart-icon" />
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything to your cart yet.</p>
          <Link to="/" className="browse-btn">Browse Restaurants</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-container">
        {/* Header */}
        <div className="cart-header">
          <button onClick={() => navigate(-1)} className="back-btn-cart">
            <FiArrowLeft /> Back
          </button>
          <h1>Your Cart 🛒</h1>
          <button className="clear-cart-btn" onClick={clearCart}>
            <FiTrash2 /> Clear All
          </button>
        </div>

        <div className="cart-layout">
          {/* Cart Items */}
          <div className="cart-items-section">
            {/* Restaurant Info */}
            <div className="cart-restaurant-info">
              <MdDeliveryDining className="cart-restaurant-icon" />
              <div>
                <h3>{restaurant.name}</h3>
                <p>{restaurant.address}</p>
              </div>
            </div>

            {/* Items List */}
            <div className="cart-items-list">
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>

            {/* Coupon */}
            <div className="cart-coupon">
              {coupon ? (
                <div className="applied-coupon" style={{ display: 'flex', justifyContent: 'space-between', width: '100%', padding: '10px', background: 'rgba(46, 204, 113, 0.1)', color: '#2ecc71', borderRadius: '4px' }}>
                  <span>Coupon <strong>{coupon}</strong> applied!</span>
                  <button onClick={removeCoupon} style={{ background: 'transparent', border: 'none', color: '#e74c3c', cursor: 'pointer' }}>Remove</button>
                </div>
              ) : (
                <>
                  <input type="text" placeholder="Enter coupon code" value={couponInput} onChange={e => setCouponInput(e.target.value)} />
                  <button onClick={handleApplyCoupon}>Apply</button>
                </>
              )}
            </div>
          </div>

          {/* Bill Summary */}
          <div className="cart-summary">
            <h3 className="summary-title">Bill Details</h3>
            
            <div className="summary-row">
              <span>Item Total ({totalItems} items)</span>
              <span>₹{totalPrice}</span>
            </div>
            
            {discount > 0 && (
              <div className="summary-row discount" style={{ color: '#2ecc71' }}>
                <span>Discount ({coupon})</span>
                <span>-₹{discount}</span>
              </div>
            )}
            
            <div className="summary-row">
              <span>Delivery Fee</span>
              <span className={deliveryFee === 0 ? 'free' : ''}>
                {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
              </span>
            </div>
            
            <div className="summary-row">
              <span>GST & Taxes</span>
              <span>₹{taxes}</span>
            </div>
            
            <div className="summary-row total">
              <span>Grand Total</span>
              <span>₹{grandTotal}</span>
            </div>

            <Link to="/checkout" className="checkout-btn">
              Proceed to Checkout — ₹{grandTotal}
            </Link>

            <p className="cart-note">
              💡 Tip: Use code <strong>QUICK50</strong> to get 50% off on your first order!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;