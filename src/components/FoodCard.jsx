import React from 'react';
import { FiPlus, FiMinus, FiSettings } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import './FoodCard.css';
import '../styles/food-menu-animations.css';

function FoodCard({ item, restaurant, onCustomize }) {
  const { addItem, removeItem, getItemQuantity } = useCart();
  const quantity = getItemQuantity(item.id);

  // Fallback for veg representation since different data sources use 'veg' or 'is_veg'
  const isVeg = item.veg === true || item.is_veg === true;

  // Get category-specific class for colors
  const getCategoryClass = (category) => {
    switch(category?.toLowerCase()) {
      case 'burgers': return 'burger-card';
      case 'pizza': return 'pizza-card';
      case 'biryani': return 'biryani-card';
      case 'chinese': return 'chinese-card';
      case 'dosa': case 'idli': return 'south-indian-card';
      case 'rolls': case 'wraps': return 'rolls-card';
      default: return '';
    }
  };

  return (
    <div className={`food-card ${getCategoryClass(item.category)}`}>
      {item.bestseller && (
        <div className="bestseller-badge">
          ⭐ Bestseller
        </div>
      )}
      
      <div className="food-info">
        <h3 className="food-name" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span className={`veg-indicator ${isVeg ? 'veg' : 'non-veg'}`}></span>
          {item.name}
          {item.bestseller && <span className="category-tag" style={{background: 'linear-gradient(135deg, #ff6b6b, #ff8e53)'}}>Popular</span>}
        </h3>
        <p className="food-price">₹{item.price}</p>
        <p className="food-desc">{item.description}</p>
        {item.category && <span className="category-tag">{item.category}</span>}
      </div>

      <div className="food-action">
        <div className="food-img-wrapper">
          {item.image ? (
            <img 
              src={item.image} 
              alt={item.name} 
              className="food-image"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `https://picsum.photos/seed/${item.name}/200/150.jpg`;
              }}
              loading="lazy"
            />
          ) : (
            <div className="food-image">
              <div className="no-image-placeholder">
                <span className="placeholder-icon">🍽</span>
                <span className="placeholder-text">No Image</span>
              </div>
            </div>
          )}
        </div>

        <div className="cart-controls">
          {quantity === 0 ? (
            <div className="button-group">
              <button className="add-to-cart-btn" onClick={() => addItem(item, restaurant)}>
                ADD <span>+</span>
              </button>
              {onCustomize && (
                <button className="customize-btn" onClick={() => onCustomize(item)}>
                  <FiSettings />
                </button>
              )}
            </div>
          ) : (
            <div className="qty-selector">
              <button onClick={() => removeItem(item.id)}><FiMinus /></button>
              <span>{quantity}</span>
              <button onClick={() => addItem(item, restaurant)}><FiPlus /></button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default FoodCard;