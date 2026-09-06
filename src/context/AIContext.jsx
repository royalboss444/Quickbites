import React, { createContext, useContext, useState, useEffect } from 'react';

const AIContext = createContext();

export const useAI = () => useContext(AIContext);

export const AIProvider = ({ children }) => {
  const [userPreferences, setUserPreferences] = useState(() => {
    const savedPreferences = localStorage.getItem('userPreferences');
    return savedPreferences ? JSON.parse(savedPreferences) : {
      favoriteCuisines: [],
      dietaryRestrictions: [],
      spiceLevel: 'medium',
      priceRange: 'medium',
      preferredMealTimes: [],
      allergies: [],
      dislikedIngredients: [],
      favoriteRestaurants: [],
      orderFrequency: 'occasional'
    };
  });

  const [recommendations, setRecommendations] = useState([]);
  const [learningData, setLearningData] = useState(() => {
    const savedLearningData = localStorage.getItem('learningData');
    return savedLearningData ? JSON.parse(savedLearningData) : [];
  });

  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    localStorage.setItem('userPreferences', JSON.stringify(userPreferences));
    localStorage.setItem('learningData', JSON.stringify(learningData));
  }, [userPreferences, learningData]);

  // Track user behavior for learning
  const trackUserBehavior = (action, data) => {
    const behavior = {
      id: Date.now().toString(),
      action, // 'view', 'order', 'search', 'like', 'dislike'
      data,
      timestamp: new Date().toISOString(),
      sessionId: getSessionId()
    };

    setLearningData(prev => [...prev.slice(-1000), behavior]); // Keep last 1000 actions
    updateUserPreferences(behavior);
  };

  const getSessionId = () => {
    let sessionId = sessionStorage.getItem('sessionId');
    if (!sessionId) {
      sessionId = Date.now().toString();
      sessionStorage.setItem('sessionId', sessionId);
    }
    return sessionId;
  };

  const updateUserPreferences = (behavior) => {
    const { action, data } = behavior;

    switch (action) {
      case 'order':
        updateOrderPreferences(data);
        break;
      case 'view':
        updateViewPreferences(data);
        break;
      case 'search':
        updateSearchPreferences(data);
        break;
      case 'like':
        updateLikePreferences(data);
        break;
      case 'dislike':
        updateDislikePreferences(data);
        break;
    }
  };

  const updateOrderPreferences = (orderData) => {
    setUserPreferences(prev => {
      const updated = { ...prev };

      // Update favorite cuisines based on orders
      if (orderData.restaurant?.cuisine) {
        const cuisine = orderData.restaurant.cuisine;
        if (!updated.favoriteCuisines.includes(cuisine)) {
          updated.favoriteCuisines = [...updated.favoriteCuisines, cuisine];
        }
      }

      // Update favorite restaurants
      if (orderData.restaurantId) {
        if (!updated.favoriteRestaurants.includes(orderData.restaurantId)) {
          updated.favoriteRestaurants = [...updated.favoriteRestaurants, orderData.restaurantId];
        }
      }

      // Update order frequency
      const userOrders = learningData.filter(b => b.action === 'order');
      if (userOrders.length > 10) {
        updated.orderFrequency = 'frequent';
      } else if (userOrders.length > 5) {
        updated.orderFrequency = 'regular';
      }

      // Analyze price range from orders
      const orderAmounts = userOrders.map(o => o.data.totalAmount || 0);
      if (orderAmounts.length > 0) {
        const avgOrder = orderAmounts.reduce((a, b) => a + b, 0) / orderAmounts.length;
        if (avgOrder < 300) {
          updated.priceRange = 'low';
        } else if (avgOrder > 800) {
          updated.priceRange = 'high';
        } else {
          updated.priceRange = 'medium';
        }
      }

      return updated;
    });
  };

  const updateViewPreferences = (viewData) => {
    setUserPreferences(prev => {
      const updated = { ...prev };

      // Track viewed categories
      if (viewData.category && !updated.favoriteCuisines.includes(viewData.category)) {
        updated.favoriteCuisines = [...updated.favoriteCuisines, viewData.category];
      }

      return updated;
    });
  };

  const updateSearchPreferences = (searchData) => {
    setUserPreferences(prev => {
      const updated = { ...prev };

      // Track search terms to identify preferences
      if (searchData.query) {
        const query = searchData.query.toLowerCase();
        
        // Detect dietary restrictions from search
        if (query.includes('veg') || query.includes('vegetarian')) {
          if (!updated.dietaryRestrictions.includes('vegetarian')) {
            updated.dietaryRestrictions = [...updated.dietaryRestrictions, 'vegetarian'];
          }
        }
        
        if (query.includes('vegan')) {
          if (!updated.dietaryRestrictions.includes('vegan')) {
            updated.dietaryRestrictions = [...updated.dietaryRestrictions, 'vegan'];
          }
        }

        // Detect spice level preferences
        if (query.includes('mild') || query.includes('less spicy')) {
          updated.spiceLevel = 'mild';
        } else if (query.includes('spicy') || query.includes('hot')) {
          updated.spiceLevel = 'hot';
        }
      }

      return updated;
    });
  };

  const updateLikePreferences = (likeData) => {
    setUserPreferences(prev => {
      const updated = { ...prev };

      // Add liked items to preferences
      if (likeData.itemId) {
        // This would be used to recommend similar items
        console.log('User liked item:', likeData.itemId);
      }

      return updated;
    });
  };

  const updateDislikePreferences = (dislikeData) => {
    setUserPreferences(prev => {
      const updated = { ...prev };

      // Add disliked ingredients to avoid them
      if (dislikeData.ingredients) {
        updated.dislikedIngredients = [
          ...updated.dislikedIngredients,
          ...dislikeData.ingredients
        ];
      }

      return updated;
    });
  };

  const generateRecommendations = (restaurants, items) => {
    setIsAnalyzing(true);

    const recommendations = [];

    // 1. Collaborative Filtering (based on similar users)
    const collaborativeRecs = getCollaborativeRecommendations(restaurants);
    
    // 2. Content-Based Filtering (based on user preferences)
    const contentBasedRecs = getContentBasedRecommendations(restaurants, items);
    
    // 3. Trend-Based Recommendations
    const trendingRecs = getTrendingRecommendations(restaurants, items);
    
    // 4. Time-Based Recommendations
    const timeBasedRecs = getTimeBasedRecommendations(restaurants, items);
    
    // 5. Price-Based Recommendations
    const priceBasedRecs = getPriceBasedRecommendations(restaurants, items);

    // Combine and score all recommendations
    const allRecs = [
      ...collaborativeRecs,
      ...contentBasedRecs,
      ...trendingRecs,
      ...timeBasedRecs,
      ...priceBasedRecs
    ];

    // Remove duplicates and sort by score
    const uniqueRecs = allRecs.reduce((acc, rec) => {
      const existing = acc.find(r => r.id === rec.id);
      if (existing) {
        existing.score = Math.max(existing.score, rec.score);
        existing.reasons = [...new Set([...existing.reasons, ...rec.reasons])];
      } else {
        acc.push(rec);
      }
      return acc;
    }, []);

    uniqueRecs.sort((a, b) => b.score - a.score);

    setRecommendations(uniqueRecs.slice(0, 10)); // Top 10 recommendations
    setIsAnalyzing(false);

    return uniqueRecs.slice(0, 10);
  };

  const getCollaborativeRecommendations = (restaurants) => {
    // Simulate collaborative filtering based on similar users
    return restaurants
      .filter(r => userPreferences.favoriteRestaurants.includes(r.id))
      .map(restaurant => ({
        id: restaurant.id,
        type: 'restaurant',
        item: restaurant,
        score: 0.8,
        reasons: ['You frequently order from here'],
        category: 'Your Favorites'
      }));
  };

  const getContentBasedRecommendations = (restaurants, items) => {
    const recommendations = [];

    // Recommend restaurants with favorite cuisines
    restaurants.forEach(restaurant => {
      if (userPreferences.favoriteCuisines.includes(restaurant.cuisine)) {
        recommendations.push({
          id: restaurant.id,
          type: 'restaurant',
          item: restaurant,
          score: 0.7,
          reasons: [`You like ${restaurant.cuisine} cuisine`],
          category: 'Similar Taste'
        });
      }
    });

    // Recommend items based on dietary preferences
    items.forEach(item => {
      let score = 0;
      const reasons = [];

      if (userPreferences.dietaryRestrictions.includes('vegetarian') && item.veg) {
        score += 0.6;
        reasons.push('Vegetarian option');
      }

      if (userPreferences.dietaryRestrictions.includes('vegan') && item.vegan) {
        score += 0.7;
        reasons.push('Vegan friendly');
      }

      if (score > 0) {
        recommendations.push({
          id: item.id,
          type: 'item',
          item: item,
          score: score,
          reasons: reasons,
          category: 'Dietary Match'
        });
      }
    });

    return recommendations;
  };

  const getTrendingRecommendations = (restaurants, items) => {
    // Simulate trending items based on recent orders
    const trendingItems = items.filter(item => item.bestseller || item.rating >= 4.5);
    
    return trendingItems.map(item => ({
      id: item.id,
      type: 'item',
      item: item,
      score: 0.6,
      reasons: ['Trending now', 'Popular choice'],
      category: 'Trending'
    }));
  };

  const getTimeBasedRecommendations = (restaurants, items) => {
    const recommendations = [];
    const currentHour = new Date().getHours();
    
    let mealType = '';
    if (currentHour >= 6 && currentHour < 11) {
      mealType = 'breakfast';
    } else if (currentHour >= 11 && currentHour < 15) {
      mealType = 'lunch';
    } else if (currentHour >= 15 && currentHour < 19) {
      mealType = 'snack';
    } else {
      mealType = 'dinner';
    }

    // Recommend items suitable for current time
    items.forEach(item => {
      if (item.category?.toLowerCase().includes(mealType)) {
        recommendations.push({
          id: item.id,
          type: 'item',
          item: item,
          score: 0.5,
          reasons: [`Perfect for ${mealType}`],
          category: 'Time-Based'
        });
      }
    });

    return recommendations;
  };

  const getPriceBasedRecommendations = (restaurants, items) => {
    const recommendations = [];
    const priceRange = userPreferences.priceRange;

    items.forEach(item => {
      let score = 0;
      
      if (priceRange === 'low' && item.price <= 300) {
        score = 0.5;
      } else if (priceRange === 'medium' && item.price >= 200 && item.price <= 600) {
        score = 0.5;
      } else if (priceRange === 'high' && item.price >= 500) {
        score = 0.5;
      }

      if (score > 0) {
        recommendations.push({
          id: item.id,
          type: 'item',
          item: item,
          score: score,
          reasons: [`Within your ${priceRange} price range`],
          category: 'Price Match'
        });
      }
    });

    return recommendations;
  };

  const getPersonalizedSuggestions = () => {
    const suggestions = [];

    if (userPreferences.favoriteCuisines.length > 0) {
      suggestions.push({
        type: 'cuisine',
        text: `Try more ${userPreferences.favoriteCuisines[0]} dishes`,
        priority: 'high'
      });
    }

    if (userPreferences.orderFrequency === 'frequent') {
      suggestions.push({
        type: 'loyalty',
        text: 'You\'re a regular customer! Check out our loyalty rewards',
        priority: 'medium'
      });
    }

    if (userPreferences.dietaryRestrictions.length > 0) {
      suggestions.push({
        type: 'dietary',
        text: `We've filtered options for your ${userPreferences.dietaryRestrictions.join(', ')} diet`,
        priority: 'high'
      });
    }

    return suggestions.sort((a, b) => {
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    });
  };

  const updatePreferences = (newPreferences) => {
    setUserPreferences(prev => ({ ...prev, ...newPreferences }));
  };

  const resetPreferences = () => {
    setUserPreferences({
      favoriteCuisines: [],
      dietaryRestrictions: [],
      spiceLevel: 'medium',
      priceRange: 'medium',
      preferredMealTimes: [],
      allergies: [],
      dislikedIngredients: [],
      favoriteRestaurants: [],
      orderFrequency: 'occasional'
    });
  };

  const value = {
    userPreferences,
    recommendations,
    learningData,
    isAnalyzing,
    trackUserBehavior,
    generateRecommendations,
    getPersonalizedSuggestions,
    updatePreferences,
    resetPreferences
  };

  return (
    <AIContext.Provider value={value}>
      {children}
    </AIContext.Provider>
  );
};
