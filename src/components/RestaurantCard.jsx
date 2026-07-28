import React from 'react';
import { Link } from 'react-router-dom';
import { FiStar, FiClock } from 'react-icons/fi';
import { MdDeliveryDining } from 'react-icons/md';
import './RestaurantCard.css';

function RestaurantCard({ restaurant }) {
  return (
    <Link to={`/restaurant/${restaurant.id}`} className="restaurant-card">
      <div className="restaurant-image-container">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="restaurant-image"
        />

        {restaurant.featured && (
          <span className="featured-badge">⭐ Featured</span>
        )}

        <div className="delivery-fee-badge">
          {restaurant.deliveryFee === 0
            ? 'FREE Delivery'
            : `₹${restaurant.deliveryFee} delivery`}
        </div>
      </div>

      <div className="restaurant-info">
        <h3 className="restaurant-name">{restaurant.name}</h3>
        <p className="restaurant-cuisine">{restaurant.cuisine}</p>

        <div className="restaurant-meta">
          <span className="restaurant-rating">
            <FiStar className="star-icon" />
            {restaurant.rating}
          </span>

          <span className="meta-dot">•</span>

          <span className="restaurant-time">
            <FiClock />
            {restaurant.deliveryTime}
          </span>

          <span className="meta-dot">•</span>

          <span className="restaurant-min-order">
            <MdDeliveryDining />
            ₹{restaurant.minOrder} min
          </span>
        </div>
      </div>
    </Link>
  );
}

export default RestaurantCard;