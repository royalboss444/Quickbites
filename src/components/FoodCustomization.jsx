import React, { useState } from 'react';
import { FiPlus, FiMinus, FiCheck } from 'react-icons/fi';
import './FoodCustomization.css';

const FoodCustomization = ({ item, onCustomize, basePrice }) => {
  const [customizations, setCustomizations] = useState({
    size: 'medium',
    spice: 'medium',
    extras: [],
    specialInstructions: ''
  });

  const [price, setPrice] = useState(basePrice);

  const sizeOptions = [
    { name: 'small', label: 'Small', priceModifier: -0.8 },
    { name: 'medium', label: 'Medium', priceModifier: 0 },
    { name: 'large', label: 'Large', priceModifier: 1.2 },
    { name: 'xlarge', label: 'X-Large', priceModifier: 1.5 }
  ];

  const spiceOptions = [
    { name: 'mild', label: 'Mild 🌶️', priceModifier: 0 },
    { name: 'medium', label: 'Medium 🌶️🌶️', priceModifier: 0 },
    { name: 'hot', label: 'Hot 🌶️🌶️🌶️', priceModifier: 0.1 },
    { name: 'extraHot', label: 'Extra Hot 🔥🔥', priceModifier: 0.15 }
  ];

  const extraOptions = [
    { name: 'extraCheese', label: 'Extra Cheese', price: 30 },
    { name: 'extraSauce', label: 'Extra Sauce', price: 20 },
    { name: 'doubleMeat', label: 'Double Meat', price: 80 },
    { name: 'extraVeggies', label: 'Extra Veggies', price: 25 },
    { name: 'noOnions', label: 'No Onions', price: 0 },
    { name: 'noGarlic', label: 'No Garlic', price: 0 },
    { name: 'glutenFree', label: 'Gluten Free', price: 40 },
    { name: 'vegan', label: 'Vegan Option', price: 35 }
  ];

  const calculatePrice = () => {
    const sizeModifier = sizeOptions.find(s => s.name === customizations.size)?.priceModifier || 0;
    const spiceModifier = spiceOptions.find(s => s.name === customizations.spice)?.priceModifier || 0;
    const extrasPrice = customizations.extras.reduce((total, extraName) => {
      const extra = extraOptions.find(e => e.name === extraName);
      return total + (extra?.price || 0);
    }, 0);

    const newPrice = Math.round((basePrice * (1 + sizeModifier + spiceModifier)) + extrasPrice);
    setPrice(newPrice);
  };

  React.useEffect(() => {
    calculatePrice();
  }, [customizations]);

  const handleSizeChange = (size) => {
    setCustomizations(prev => ({ ...prev, size }));
  };

  const handleSpiceChange = (spice) => {
    setCustomizations(prev => ({ ...prev, spice }));
  };

  const handleExtraToggle = (extraName) => {
    setCustomizations(prev => ({
      ...prev,
      extras: prev.extras.includes(extraName)
        ? prev.extras.filter(e => e !== extraName)
        : [...prev.extras, extraName]
    }));
  };

  const handleInstructionsChange = (e) => {
    setCustomizations(prev => ({ ...prev, specialInstructions: e.target.value }));
  };

  const handleApplyCustomization = () => {
    onCustomize({
      ...item,
      customizations,
      customPrice: price
    });
  };

  return (
    <div className="food-customization">
      <div className="customization-header">
        <h3>Customize Your {item.name}</h3>
        <div className="price-display">
          <span className="price-label">Total Price:</span>
          <span className="price-value">₹{price}</span>
        </div>
      </div>

      {/* Size Selection */}
      <div className="customization-section">
        <h4>📏 Choose Size</h4>
        <div className="options-grid">
          {sizeOptions.map(size => (
            <button
              key={size.name}
              className={`option-btn ${customizations.size === size.name ? 'selected' : ''}`}
              onClick={() => handleSizeChange(size.name)}
            >
              <span className="option-label">{size.label}</span>
              {size.priceModifier !== 0 && (
                <span className="price-modifier">
                  {size.priceModifier > 0 ? '+' : ''}{Math.round(size.priceModifier * 100)}%
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Spice Level */}
      <div className="customization-section">
        <h4>🌶️ Spice Level</h4>
        <div className="options-grid">
          {spiceOptions.map(spice => (
            <button
              key={spice.name}
              className={`option-btn ${customizations.spice === spice.name ? 'selected' : ''}`}
              onClick={() => handleSpiceChange(spice.name)}
            >
              <span className="option-label">{spice.label}</span>
              {spice.priceModifier > 0 && (
                <span className="price-modifier">+₹{Math.round(basePrice * spice.priceModifier)}</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Extra Options */}
      <div className="customization-section">
        <h4>➕ Extra Options</h4>
        <div className="extras-grid">
          {extraOptions.map(extra => (
            <button
              key={extra.name}
              className={`extra-option ${customizations.extras.includes(extra.name) ? 'selected' : ''}`}
              onClick={() => handleExtraToggle(extra.name)}
            >
              <div className="extra-checkbox">
                {customizations.extras.includes(extra.name) && <FiCheck />}
              </div>
              <span className="extra-label">{extra.label}</span>
              {extra.price > 0 && (
                <span className="extra-price">+₹{extra.price}</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Special Instructions */}
      <div className="customization-section">
        <h4>📝 Special Instructions</h4>
        <textarea
          className="special-instructions"
          placeholder="Any special requests? (e.g., extra napkins, cutlery, etc.)"
          value={customizations.specialInstructions}
          onChange={handleInstructionsChange}
          rows={3}
          maxLength={200}
        />
        <div className="char-count">
          {customizations.specialInstructions.length}/200
        </div>
      </div>

      {/* Apply Button */}
      <div className="customization-actions">
        <button className="apply-customization-btn" onClick={handleApplyCustomization}>
          <FiCheck />
          Apply Customization
        </button>
        <div className="customization-summary">
          <span className="summary-text">Customized {item.name}</span>
          <span className="summary-price">₹{price}</span>
        </div>
      </div>
    </div>
  );
};

export default FoodCustomization;
