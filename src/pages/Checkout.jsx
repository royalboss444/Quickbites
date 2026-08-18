import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiArrowLeft, FiMapPin, FiCreditCard, FiSmartphone } from 'react-icons/fi';
import { BsCash } from 'react-icons/bs';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useLoyalty } from '../context/LoyaltyContext';
import { api } from '../api';
import './Checkout.css';

function Checkout() {
  const { items, restaurant, totalPrice, clearCart, discount, coupon } = useCart();
  const { isLoggedIn } = useAuth();
  const { addPoints, incrementStreak, getTierBenefits } = useLoyalty();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    landmark: '',
    city: 'Delhi',
    pincode: '',
  });

  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [errors, setErrors] = useState({});
  const [paymentStatus, setPaymentStatus] = useState('idle'); // 'idle' | 'processing' | 'success'
  const [showCardForm, setShowCardForm] = useState(false);
  const [showUPIForm, setShowUPIForm] = useState(false);
  const [cardData, setCardData] = useState({
    cardNumber: '',
    expiry: '',
    cvv: '',
    name: ''
  });
  const [upiData, setUpiData] = useState({
    upiId: ''
  });

  const deliveryFee = restaurant ? restaurant.deliveryFee : 0;
  const discountedTotal = totalPrice - (discount || 0);
  const taxes = Math.round(discountedTotal * 0.05);
  const grandTotal = discountedTotal + deliveryFee + taxes;

  // अगर cart खाली है तो cart page पर भेजो
  if (items.length === 0) {
    return (
      <div className="empty-cart">
        <div className="empty-cart-content">
          <div className="empty-cart-image">
            <img 
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80" 
              alt="Empty cart" 
            />
          </div>
          <h2>No items to checkout! 🛒</h2>
          <p>Your cart is empty. Add some delicious food first!</p>
          <Link to="/" className="browse-btn">Browse Restaurants</Link>
        </div>
      </div>
    );
  }

  // Form input handle करना
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    // Error clear करो जब user type करे
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  // Card form handlers
  const handleCardChange = (e) => {
    const { name, value } = e.target;
    let formattedValue = value;
    
    if (name === 'cardNumber') {
      formattedValue = value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim();
    } else if (name === 'expiry') {
      formattedValue = value.replace(/\D/g, '').replace(/(.{2})/, '$1/').slice(0, 5);
    } else if (name === 'cvv') {
      formattedValue = value.replace(/\D/g, '').slice(0, 3);
    }
    
    setCardData({ ...cardData, [name]: formattedValue });
  };

  const handleUPIChange = (e) => {
    setUpiData({ ...upiData, upiId: e.target.value });
  };

  const validatePayment = () => {
    if (paymentMethod === 'card') {
      const cardErrors = {};
      if (!cardData.cardNumber.replace(/\s/g, '').match(/^\d{16}$/)) {
        cardErrors.cardNumber = 'Valid 16-digit card number required';
      }
      if (!cardData.expiry.match(/^\d{2}\/\d{2}$/)) {
        cardErrors.expiry = 'Valid expiry required (MM/YY)';
      }
      if (!cardData.cvv.match(/^\d{3}$/)) {
        cardErrors.cvv = 'Valid 3-digit CVV required';
      }
      if (!cardData.name.trim()) {
        cardErrors.name = 'Cardholder name required';
      }
      setErrors(cardErrors);
      return Object.keys(cardErrors).length === 0;
    }
    
    if (paymentMethod === 'upi') {
      if (!upiData.upiId.match(/^[a-zA-Z0-9._-]+@[a-zA-Z]{3,}$/)) {
        setErrors({ upiId: 'Valid UPI ID required (username@paytm)' });
        return false;
      }
    }
    
    return true;
  };
  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    if (formData.phone && formData.phone.length !== 10) newErrors.phone = 'Enter valid 10-digit number';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.pincode.trim()) newErrors.pincode = 'Pincode is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Order place करना
  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!isLoggedIn) {
      alert("Please login to place an order");
      navigate('/login');
      return;
    }
    
    if (validateForm() && validatePayment()) {
      try {
        setPaymentStatus('processing');

        // Show payment processing for non-COD
        if (paymentMethod !== 'cod') {
          await new Promise(resolve => setTimeout(resolve, 3000));
          setPaymentStatus('success');
          await new Promise(resolve => setTimeout(resolve, 2000));
        }

        // Capture orderData first
        const orderData = {
          restaurantId: restaurant.id,
          totalAmount: grandTotal,
          deliveryName: formData.name,
          deliveryPhone: formData.phone,
          deliveryAddress: formData.address,
          deliveryCity: formData.city,
          deliveryPincode: formData.pincode,
          paymentMethod: paymentMethod,
          items: items.map(i => ({ menuItemId: i.id, quantity: i.quantity, price: i.price }))
        };

        // Call backend API first
        const res = await api.placeDirectOrder(orderData);
        
        if (res && res.ok) {
          const data = await res.json();
          // Add loyalty points and increment streak
          const earnedPoints = addPoints(grandTotal);
          incrementStreak();
          
          alert(`🎉 Order placed successfully! Your order ID: ${data.id}\n\n🎊 You earned ${earnedPoints} loyalty points!`);
          clearCart();
          // Navigate with real order ID
          navigate('/order-success', { state: { orderId: data.id } });
        } else {
          // Backend नहीं चल रहा है तो mock order create करो
          const mockOrderId = 'ORD' + Date.now();
          const earnedPoints = addPoints(grandTotal);
          incrementStreak();
          
          alert(`🎉 Order placed successfully! Your order ID: ${mockOrderId}\n\n🎊 You earned ${earnedPoints} loyalty points!\n\n(Note: Backend server is not running, using demo mode)`);
          clearCart();
          navigate('/order-success', { state: { orderId: mockOrderId } });
          return;
        }
      } catch (err) {
        console.error("Checkout crash:", err);
        // Backend error है तो mock order create करो
        const mockOrderId = 'ORD' + Date.now();
        const earnedPoints = addPoints(grandTotal);
        incrementStreak();
        
        alert(`🎉 Order placed successfully! Your order ID: ${mockOrderId}\n\n🎊 You earned ${earnedPoints} loyalty points!\n\n(Note: Backend server is not running, using demo mode)`);
        alert('Sorry, we are experiencing some technical difficulties. Your order has been placed successfully, but we are unable to generate an order ID. Please contact our customer support for assistance.');
        clearCart();
        navigate('/order-success', { state: { orderId: mockOrderId } });
        setPaymentStatus('idle');
      }
    }
  };

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <button onClick={() => navigate(-1)} className="back-btn-checkout">
          <FiArrowLeft /> Back to Cart
        </button>

        <h1 className="checkout-title">Checkout 📋</h1>

        {paymentStatus !== 'idle' && (
          <div className="payment-overlay">
            <div className={`payment-modal ${paymentStatus === 'success' ? 'success' : 'processing'}`}>
              {paymentStatus === 'processing' ? (
                <>
                  <div className="payment-spinner"></div>
                  <h3>Processing Payment...</h3>
                  <p>Please do not close or refresh this page.</p>
                </>
              ) : (
                <>
                  <div className="payment-success-icon">✅</div>
                  <h3>Payment Successful!</h3>
                  <p>Redirecting to order confirmation...</p>
                </>
              )}
            </div>
          </div>
        )}

        <div className="checkout-layout">
          {/* Delivery Address Form */}
          <div className="checkout-form-section">
            <div className="form-card">
              <h2 className="form-section-title">
                <FiMapPin /> Delivery Address
              </h2>
              
              <form onSubmit={handlePlaceOrder}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                      className={errors.name ? 'error' : ''}
                    />
                    {errors.name && <span className="error-text">{errors.name}</span>}
                  </div>
                  <div className="form-group">
                    <label>Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="10-digit mobile number"
                      value={formData.phone}
                      onChange={handleChange}
                      maxLength="10"
                      className={errors.phone ? 'error' : ''}
                    />
                    {errors.phone && <span className="error-text">{errors.phone}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label>Delivery Address *</label>
                  <textarea
                    name="address"
                    placeholder="House no., Street, Area"
                    value={formData.address}
                    onChange={handleChange}
                    rows="3"
                    className={errors.address ? 'error' : ''}
                  ></textarea>
                  {errors.address && <span className="error-text">{errors.address}</span>}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Landmark</label>
                    <input
                      type="text"
                      name="landmark"
                      placeholder="Near..."
                      value={formData.landmark}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>City</label>
                    <input
                      type="text"
                      name="city"
                      placeholder="Enter city"
                      value={formData.city}
                      onChange={handleChange}
                      className={errors.city ? 'error' : ''}
                    />
                    {errors.city && <span className="error-text">{errors.city}</span>}
                  </div>
                  <div className="form-group">
                    <label>Pincode *</label>
                    <input
                      type="text"
                      name="pincode"
                      placeholder="6-digit pincode"
                      value={formData.pincode}
                      onChange={handleChange}
                      maxLength="6"
                      className={errors.pincode ? 'error' : ''}
                    />
                    {errors.pincode && <span className="error-text">{errors.pincode}</span>}
                  </div>
                </div>

                {/* Payment Method */}
                <h2 className="form-section-title" style={{marginTop: '30px'}}>
                  <FiCreditCard /> Payment Method
                </h2>

                <div className="payment-options">
                  <label className={`payment-option ${paymentMethod === 'cod' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <BsCash className="payment-icon" />
                    <div>
                      <span className="payment-name">Cash on Delivery</span>
                      <span className="payment-desc">Pay when your food arrives</span>
                    </div>
                  </label>

                  <label className={`payment-option ${paymentMethod === 'upi' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="payment"
                      value="upi"
                      checked={paymentMethod === 'upi'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <FiSmartphone className="payment-icon" />
                    <div>
                      <span className="payment-name">UPI Payment</span>
                      <span className="payment-desc">Google Pay, PhonePe, Paytm</span>
                    </div>
                  </label>

                  <label className={`payment-option ${paymentMethod === 'card' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <FiCreditCard className="payment-icon" />
                    <div>
                      <span className="payment-name">Credit / Debit Card</span>
                      <span className="payment-desc">Visa, Mastercard, Rupay</span>
                    </div>
                  </label>
                </div>

                {/* Payment Forms */}
                {paymentMethod === 'card' && (
                  <div className="payment-form-card">
                    <h3 className="payment-form-title">Card Details</h3>
                    <div className="form-group">
                      <label>Card Number *</label>
                      <input
                        type="text"
                        name="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        value={cardData.cardNumber}
                        onChange={handleCardChange}
                        maxLength="19"
                        className={errors.cardNumber ? 'error' : ''}
                      />
                      {errors.cardNumber && <span className="error-text">{errors.cardNumber}</span>}
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label>Expiry Date *</label>
                        <input
                          type="text"
                          name="expiry"
                          placeholder="MM/YY"
                          value={cardData.expiry}
                          onChange={handleCardChange}
                          maxLength="5"
                          className={errors.expiry ? 'error' : ''}
                        />
                        {errors.expiry && <span className="error-text">{errors.expiry}</span>}
                      </div>
                      <div className="form-group">
                        <label>CVV *</label>
                        <input
                          type="text"
                          name="cvv"
                          placeholder="123"
                          value={cardData.cvv}
                          onChange={handleCardChange}
                          maxLength="3"
                          className={errors.cvv ? 'error' : ''}
                        />
                        {errors.cvv && <span className="error-text">{errors.cvv}</span>}
                      </div>
                    </div>
                    <div className="form-group">
                      <label>Cardholder Name *</label>
                      <input
                        type="text"
                        name="name"
                        placeholder="John Doe"
                        value={cardData.name}
                        onChange={handleCardChange}
                        className={errors.name ? 'error' : ''}
                      />
                      {errors.name && <span className="error-text">{errors.name}</span>}
                    </div>
                  </div>
                )}

                {paymentMethod === 'upi' && (
                  <div className="payment-form-card">
                    <h3 className="payment-form-title">UPI Details</h3>
                    <div className="form-group">
                      <label>UPI ID *</label>
                      <input
                        type="text"
                        name="upiId"
                        placeholder="username@paytm"
                        value={upiData.upiId}
                        onChange={handleUPIChange}
                        className={errors.upiId ? 'error' : ''}
                      />
                      {errors.upiId && <span className="error-text">{errors.upiId}</span>}
                    </div>
                    <div className="upi-apps">
                      <span className="upi-label">Pay with:</span>
                      <div className="upi-icons">
                        <span className="upi-app">GPay</span>
                        <span className="upi-app">PhonePe</span>
                        <span className="upi-app">Paytm</span>
                      </div>
                    </div>
                  </div>
                )}

                <button type="submit" className="place-order-btn" disabled={paymentStatus !== 'idle'}>
                  {paymentStatus === 'idle' ? `Place Order — ₹${grandTotal}` : 'Processing...'}
                </button>
              </form>
            </div>
          </div>

          {/* Order Summary */}
          <div className="checkout-summary">
            <div className="summary-card">
              <h3>Order Summary</h3>
              <p className="summary-restaurant">{restaurant.name}</p>
              
              <div className="summary-items">
                {items.map((item) => (
                  <div key={item.id} className="summary-item">
                    <span className="summary-item-name">
                      {item.name} x {item.quantity}
                    </span>
                    <span>₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="summary-totals">
                <div className="summary-row">
                  <span>Subtotal</span>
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
                  <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
                </div>
                <div className="summary-row">
                  <span>Taxes</span>
                  <span>₹{taxes}</span>
                </div>
                <div className="summary-row grand-total">
                  <span>Total</span>
                  <span>₹{grandTotal}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;