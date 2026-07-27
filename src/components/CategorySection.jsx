import React from 'react';
import { useNavigate } from 'react-router-dom';
import { categories } from '../data/restaurants';
import './CategorySection.css';

function CategorySection() {
  const navigate = useNavigate();

  const handleCategoryClick = (categoryName) => {
    navigate(`/search?q=${categoryName}`);
  };

  return (
    <section className="category-section">
      <div className="section-container">
        <h2 className="section-title">What's on your mind? 🤔</h2>
        <p className="section-subtitle">Browse by category</p>
        
        <div className="category-grid">
          {categories.map((category) => (
            <div
              key={category.id}
              className="category-card"
              onClick={() => handleCategoryClick(category.name)}
            >
              <div className="category-emoji">{category.emoji}</div>
              <span className="category-name">{category.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CategorySection;