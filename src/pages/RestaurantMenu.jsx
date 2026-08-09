import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiStar, FiClock, FiMapPin, FiArrowLeft, FiShoppingCart } from 'react-icons/fi';
import { restaurants } from '../data/restaurants';
import FoodCard from '../components/FoodCard';
import FoodCustomization from '../components/FoodCustomization';
import { useCart } from '../context/CartContext';
import './RestaurantMenu.css';

function RestaurantMenu() {
  const { id } = useParams();
  const restaurant = restaurants.find((r) => r.id === parseInt(id));
  const [activeCategory, setActiveCategory] = useState('All');
  const [vegOnly, setVegOnly] = useState(false);
  const [customizingItem, setCustomizingItem] = useState(null);
  const { totalItems, totalPrice, addItem } = useCart();

  if (!restaurant) {
    return (
      <div className="not-found">
        <h2>Restaurant not found! 😕</h2>
        <Link to="/" className="back-home-btn">Go Back Home</Link>
      </div>
    );
  }

  const menuCategories = ['All', ...new Set(restaurant.menu.map((item) => item.category))];

  const filteredMenu = restaurant.menu.filter((item) => {
    const categoryMatch = activeCategory === 'All' || item.category === activeCategory;
    const vegMatch = !vegOnly || item.veg;
    return categoryMatch && vegMatch;
  });

  const handleCustomizeItem = (item) => {
    setCustomizingItem(item);
  };

  const handleApplyCustomization = (customizedItem) => {
    addItem(customizedItem, restaurant);
    setCustomizingItem(null);
  };

  return (
    <div className="restaurant-menu-page">
      <div className="menu-header">
        <div className="menu-header-container">
          <Link to="/" className="back-btn">
            <FiArrowLeft /> Back
          </Link>

          <div className="menu-header-content">
            <div className="menu-header-info">
              <h1 className="menu-restaurant-name">{restaurant.name}</h1>
              <p className="menu-restaurant-cuisine">{restaurant.cuisine}</p>
              <p className="menu-restaurant-address">
                <FiMapPin /> {restaurant.address}
              </p>

              <div className="menu-header-meta">
                <span className="menu-rating">
                  <FiStar /> {restaurant.rating}
                </span>
                <span className="menu-time">
                  <FiClock /> {restaurant.deliveryTime}
                </span>
                <span className="menu-delivery-fee">
                  Delivery: ₹{restaurant.deliveryFee}
                </span>
              </div>
            </div>

            <div className="menu-header-image">
              <img src={restaurant.image} alt={restaurant.name} />
            </div>
          </div>
        </div>
      </div>

      <div className="menu-content">
        <div className="menu-container">
          <div className="menu-filters">
            <div className="veg-toggle">
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={vegOnly}
                  onChange={(e) => setVegOnly(e.target.checked)}
                />
                <span className="toggle-slider"></span>
              </label>
              <span className="toggle-label">Veg Only</span>
            </div>

            <div className="category-tabs">
              {menuCategories.map((category) => (
                <button
                  key={category}
                  className={`category-tab ${activeCategory === category ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="menu-items">
            <h2 className="menu-section-title">
              {activeCategory === 'All' ? 'Full Menu' : activeCategory}
              <span className="item-count">({filteredMenu.length} items)</span>
            </h2>

            {filteredMenu.length === 0 ? (
              <p className="no-items">No items found 😕</p>
            ) : (
              <div className="menu-items-grid">
                {filteredMenu.map((item) => (
                  <FoodCard 
                    key={item.id} 
                    item={item} 
                    restaurant={restaurant} 
                    onCustomize={handleCustomizeItem}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Customization Modal */}
      {customizingItem && (
        <div className="customization-modal-overlay">
          <div className="customization-modal">
            <button 
              className="close-customization-btn"
              onClick={() => setCustomizingItem(null)}
            >
              ×
            </button>
            <FoodCustomization 
              item={customizingItem}
              basePrice={customizingItem.price}
              onCustomize={handleApplyCustomization}
            />
          </div>
        </div>
      )}

      {totalItems > 0 && (
        <div className="cart-footer-bar">
          <div className="cart-footer-info">
            <span>{totalItems} item(s)</span>
            <span className="cart-footer-total">₹{totalPrice}</span>
          </div>
          <Link to="/cart" className="cart-footer-btn">
            <FiShoppingCart /> View Cart
          </Link>
        </div>
      )}
    </div>
  );
}

export default RestaurantMenu;