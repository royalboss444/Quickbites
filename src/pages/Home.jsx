import React from 'react';
import HeroSection from '../components/HeroSection';
import CategorySection from '../components/CategorySection';
import RestaurantCard from '../components/RestaurantCard';
import { restaurants, offers } from '../data/restaurants';
import './Home.css';

function Home() {
  const featuredRestaurants = restaurants.filter((r) => r.featured);

  return (
    <div className="home">
      <HeroSection />
      <CategorySection />

      <section className="offers-section">
        <div className="section-container">
          <h2 className="section-title">🎁 Best Offers for You</h2>
          <p className="section-subtitle">Apply these codes and save more</p>

          <div className="offers-grid">
            {offers.map((offer) => (
              <div className="offer-card" key={offer.id}>
                <div className="offer-left">
                  <span className="offer-discount">{offer.discount}</span>
                </div>
                <div className="offer-right">
                  <p className="offer-desc">{offer.description}</p>
                  <div className="offer-code-box">
                    Code: <span>{offer.code}</span>
                  </div>
                  <p className="offer-min-order">Min Order ₹{offer.minOrder}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="restaurants-section">
        <div className="section-container">
          <h2 className="section-title">⭐ Featured Restaurants</h2>
          <p className="section-subtitle">Top premium picks for you</p>

          <div className="restaurants-grid">
            {featuredRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        </div>
      </section>

      <section className="restaurants-section">
        <div className="section-container">
          <h2 className="section-title">🍽️ All Restaurants</h2>
          <p className="section-subtitle">Explore all restaurants near you</p>

          <div className="restaurants-grid">
            {restaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;