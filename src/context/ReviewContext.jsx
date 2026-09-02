import React, { createContext, useContext, useState, useEffect } from 'react';

const ReviewContext = createContext();

export const useReview = () => useContext(ReviewContext);

export const ReviewProvider = ({ children }) => {
  const [reviews, setReviews] = useState(() => {
    const savedReviews = localStorage.getItem('reviews');
    return savedReviews ? JSON.parse(savedReviews) : [
      {
        id: 1,
        restaurantId: 1,
        userId: 'user1',
        userName: 'Rahul Sharma',
        rating: 5,
        comment: 'Amazing food! The butter chicken was delicious and delivery was super fast.',
        date: new Date('2024-01-15'),
        helpful: 12,
        photos: ['https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=400&q=80']
      },
      {
        id: 2,
        restaurantId: 1,
        userId: 'user2',
        userName: 'Priya Patel',
        rating: 4,
        comment: 'Good quality food, but delivery was a bit delayed. Overall nice experience.',
        date: new Date('2024-01-14'),
        helpful: 8,
        photos: []
      },
      {
        id: 3,
        restaurantId: 2,
        userId: 'user3',
        userName: 'Amit Kumar',
        rating: 5,
        comment: 'Best pizza in town! The crust is perfect and toppings are generous.',
        date: new Date('2024-01-13'),
        helpful: 15,
        photos: ['https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=400&q=80']
      }
    ];
  });

  const [userReviews, setUserReviews] = useState(() => {
    const savedUserReviews = localStorage.getItem('userReviews');
    return savedUserReviews ? JSON.parse(savedUserReviews) : {};
  });

  useEffect(() => {
    localStorage.setItem('reviews', JSON.stringify(reviews));
    localStorage.setItem('userReviews', JSON.stringify(userReviews));
  }, [reviews, userReviews]);

  const getReviewsByRestaurant = (restaurantId) => {
    return reviews.filter(review => review.restaurantId === restaurantId);
  };

  const getAverageRating = (restaurantId) => {
    const restaurantReviews = getReviewsByRestaurant(restaurantId);
    if (restaurantReviews.length === 0) return 0;
    const sum = restaurantReviews.reduce((acc, review) => acc + review.rating, 0);
    return (sum / restaurantReviews.length).toFixed(1);
  };

  const getTotalReviews = (restaurantId) => {
    return getReviewsByRestaurant(restaurantId).length;
  };

  const addReview = (reviewData) => {
    const newReview = {
      id: Date.now(),
      ...reviewData,
      date: new Date(),
      helpful: 0,
      photos: reviewData.photos || []
    };

    setReviews(prev => [newReview, ...prev]);
    
    // Update user reviews
    setUserReviews(prev => ({
      ...prev,
      [reviewData.restaurantId]: newReview
    }));

    return newReview;
  };

  const updateReview = (reviewId, updates) => {
    setReviews(prev => 
      prev.map(review => 
        review.id === reviewId 
          ? { ...review, ...updates }
          : review
      )
    );
  };

  const deleteReview = (reviewId) => {
    setReviews(prev => prev.filter(review => review.id !== reviewId));
  };

  const markHelpful = (reviewId) => {
    setReviews(prev => 
      prev.map(review => 
        review.id === reviewId 
          ? { ...review, helpful: review.helpful + 1 }
          : review
      )
    );
  };

  const hasUserReviewed = (restaurantId, userId) => {
    return userReviews[restaurantId] && userReviews[restaurantId].userId === userId;
  };

  const getUserReview = (restaurantId) => {
    return userReviews[restaurantId] || null;
  };

  const getRatingDistribution = (restaurantId) => {
    const restaurantReviews = getReviewsByRestaurant(restaurantId);
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    
    restaurantReviews.forEach(review => {
      distribution[review.rating]++;
    });

    return distribution;
  };

  const value = {
    reviews,
    userReviews,
    getReviewsByRestaurant,
    getAverageRating,
    getTotalReviews,
    addReview,
    updateReview,
    deleteReview,
    markHelpful,
    hasUserReviewed,
    getUserReview,
    getRatingDistribution
  };

  return (
    <ReviewContext.Provider value={value}>
      {children}
    </ReviewContext.Provider>
  );
};
