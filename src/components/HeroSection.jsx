import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSearch, FiMapPin } from 'react-icons/fi';
import { MdDeliveryDining } from 'react-icons/md';
import './HeroSection.css';

function HeroSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${searchQuery}`);
    }
  };

  return (
    <section className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <div className="hero-badge">
          <MdDeliveryDining /> 30 मिनट में डिलीवरी
        </div>
        <h1 className="hero-title">
          Hungry? We've got you <span className="highlight">covered!</span>
        </h1>
        <p className="hero-subtitle">
          अपने पसंदीदा restaurants से खाना order करो और घर बैठे enjoy करो
        </p>
        
        {/* Search Box */}
        <form className="hero-search" onSubmit={handleSearch}>
          <div className="search-input-group">
            <FiMapPin className="location-icon" />
            <input 
              type="text" 
              placeholder="Delhi, India" 
              className="location-input"
              readOnly
            />
          </div>
          <div className="search-divider"></div>
          <div className="search-input-group">
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search for restaurant or cuisine..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
          <button type="submit" className="search-btn">
            Find Food
          </button>
        </form>

        {/* Stats */}
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-number">500+</span>
            <span className="stat-label">Restaurants</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-number">1000+</span>
            <span className="stat-label">Dishes</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-number">50K+</span>
            <span className="stat-label">Happy Customers</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;