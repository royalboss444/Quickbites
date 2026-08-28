import React, { createContext, useContext, useState, useEffect } from 'react';

const LoyaltyContext = createContext();

export const useLoyalty = () => useContext(LoyaltyContext);

export const LoyaltyProvider = ({ children }) => {
  const [points, setPoints] = useState(() => {
    const savedPoints = localStorage.getItem('loyaltyPoints');
    return parseInt(savedPoints) || 0;
  });

  const [tier, setTier] = useState(() => {
    const savedTier = localStorage.getItem('loyaltyTier');
    return savedTier || 'Bronze';
  });

  const [badges, setBadges] = useState(() => {
    const savedBadges = localStorage.getItem('loyaltyBadges');
    return savedBadges ? JSON.parse(savedBadges) : [];
  });

  const [streak, setStreak] = useState(() => {
    const savedStreak = localStorage.getItem('orderStreak');
    return parseInt(savedStreak) || 0;
  });

  useEffect(() => {
    localStorage.setItem('loyaltyPoints', points.toString());
    localStorage.setItem('loyaltyTier', tier);
    localStorage.setItem('loyaltyBadges', JSON.stringify(badges));
    localStorage.setItem('orderStreak', streak.toString());
  }, [points, tier, badges, streak]);

  // Calculate tier based on points
  useEffect(() => {
    if (points >= 5000) setTier('Platinum');
    else if (points >= 2500) setTier('Gold');
    else if (points >= 1000) setTier('Silver');
    else setTier('Bronze');
  }, [points]);

  const addPoints = (orderAmount) => {
    const earnedPoints = Math.floor(orderAmount * 0.1); // 10% of order amount
    const newPoints = points + earnedPoints;
    setPoints(newPoints);

    // Check for new badges
    checkBadges(newPoints);
    return earnedPoints;
  };

  const redeemPoints = (pointsToRedeem) => {
    if (points >= pointsToRedeem) {
      setPoints(points - pointsToRedeem);
      return true;
    }
    return false;
  };

  const checkBadges = (currentPoints) => {
    const newBadges = [...badges];
    
    if (currentPoints >= 100 && !badges.includes('First Order')) {
      newBadges.push('First Order');
    }
    if (currentPoints >= 500 && !badges.includes('Regular Customer')) {
      newBadges.push('Regular Customer');
    }
    if (currentPoints >= 1000 && !badges.includes('Foodie')) {
      newBadges.push('Foodie');
    }
    if (currentPoints >= 2500 && !badges.includes('Gold Member')) {
      newBadges.push('Gold Member');
    }
    if (currentPoints >= 5000 && !badges.includes('Platinum Elite')) {
      newBadges.push('Platinum Elite');
    }
    
    setBadges(newBadges);
  };

  const incrementStreak = () => {
    setStreak(streak + 1);
  };

  const getTierBenefits = () => {
    switch (tier) {
      case 'Bronze':
        return { discount: 5, freeDelivery: false, pointsMultiplier: 1 };
      case 'Silver':
        return { discount: 10, freeDelivery: false, pointsMultiplier: 1.2 };
      case 'Gold':
        return { discount: 15, freeDelivery: true, pointsMultiplier: 1.5 };
      case 'Platinum':
        return { discount: 20, freeDelivery: true, pointsMultiplier: 2 };
      default:
        return { discount: 5, freeDelivery: false, pointsMultiplier: 1 };
    }
  };

  const value = {
    points,
    tier,
    badges,
    streak,
    addPoints,
    redeemPoints,
    incrementStreak,
    getTierBenefits,
    checkBadges
  };

  return (
    <LoyaltyContext.Provider value={value}>
      {children}
    </LoyaltyContext.Provider>
  );
};
