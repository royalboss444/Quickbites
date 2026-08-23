import React, { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { FiSearch, FiArrowLeft } from 'react-icons/fi';
import { restaurants } from '../data/restaurants';
import RestaurantCard from '../components/RestaurantCard';
import FoodCard from '../components/FoodCard';
import FoodCustomization from '../components/FoodCustomization';
import { useCart } from '../context/CartContext';
import './SearchResults.css';
import './RestaurantMenu.css'; // Reusing modal styles

function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const [customizingItem, setCustomizingItem] = useState(null);
  const { addItem } = useCart();

  // Search logic - find matching restaurants AND items
  const { filteredRestaurants, matchingItems } = useMemo(() => {
    if (!query.trim()) return { filteredRestaurants: restaurants, matchingItems: [] };
    
    const lowerQuery = query.toLowerCase();
    const items = [];
    
    // 1. Find all matching items across all restaurants
    restaurants.forEach(restaurant => {
       restaurant.menu.forEach(item => {
         const matchesName = item.name.toLowerCase().includes(lowerQuery);
         const matchesCategory = item.category.toLowerCase().includes(lowerQuery) || 
                                (lowerQuery === 'drinks' && item.category.toLowerCase() === 'beverages');
         
         if (matchesName || matchesCategory) {
           items.push({ ...item, restaurant });
         }
       });
    });

    // 2. Find matching restaurants
    const filteredRes = restaurants.filter(restaurant =>
      restaurant.name.toLowerCase().includes(lowerQuery) ||
      restaurant.cuisine.toLowerCase().includes(lowerQuery) ||
      items.some(item => item.restaurant.id === restaurant.id)
    );

    return { filteredRestaurants: filteredRes, matchingItems: items };
  }, [query]);

  const handleCustomizeItem = (item) => {
    setCustomizingItem(item);
  };

  const handleApplyCustomization = (customizedItem) => {
    addItem(customizedItem, customizingItem.restaurant);
    setCustomizingItem(null);
  };

  return (
    <div className="search-page">
      <div className="search-container">
        <Link to="/" className="search-back">
          <FiArrowLeft /> Back to Home
        </Link>

        <div className="search-header">
          <FiSearch className="search-header-icon" />
          <div>
            <h1>
              {query ? `Results for "${query}"` : 'All Restaurants'}
            </h1>
            <p>{filteredRestaurants.length} restaurant(s) found</p>
          </div>
        </div>

        {matchingItems.length > 0 && (
          <section className="matching-items-section" style={{ marginBottom: '40px' }}>
            <h2 className="section-subtitle" style={{ fontSize: '1.5rem', color: 'var(--text-main)', marginBottom: '20px' }}>
              🍽️ Dishes matching "{query}"
            </h2>
            <div className="menu-items-grid">
              {matchingItems.map((item) => (
                <FoodCard 
                  key={`${item.restaurant.id}-${item.id}`} 
                  item={item} 
                  restaurant={item.restaurant}
                  onCustomize={handleCustomizeItem}
                />
              ))}
            </div>
          </section>
        )}

        {filteredRestaurants.length === 0 && matchingItems.length === 0 ? (
          <div className="no-results">
            <h2>No results found 😕</h2>
            <p>Try searching for something else</p>
            <Link to="/" className="browse-btn">Browse All</Link>
          </div>
        ) : (
          <div className="restaurants-list-section">
            <h2 className="section-subtitle" style={{ fontSize: '1.5rem', color: 'var(--text-main)', marginBottom: '20px' }}>
              🏪 Restaurants {query && `serving "${query}"`}
            </h2>
            <div className="search-results-grid">
              {filteredRestaurants.map((restaurant) => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
          </div>
        )}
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
    </div>
  );
}

export default SearchResults;