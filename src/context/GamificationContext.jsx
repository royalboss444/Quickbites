import React, { createContext, useContext, useState, useEffect } from 'react';

const GamificationContext = createContext();

export const useGamification = () => useContext(GamificationContext);

export const GamificationProvider = ({ children }) => {
  const [userProfile, setUserProfile] = useState(() => {
    const savedProfile = localStorage.getItem('userProfile');
    return savedProfile ? JSON.parse(savedProfile) : {
      level: 1,
      experience: 0,
      totalOrders: 0,
      streak: 0,
      lastOrderDate: null,
      achievements: [],
      dailyChallenges: [],
      activeQuests: [],
      leaderboard: [],
      coins: 0,
      gems: 0,
      powerUps: [],
      title: 'Food Explorer',
      avatar: '👤',
      badges: [],
      stats: {
        totalSpent: 0,
        favoriteCuisine: null,
        averageOrderValue: 0,
        uniqueRestaurants: 0,
        uniqueDishes: 0
      }
    };
  });

  const [challenges, setChallenges] = useState([
    {
      id: 'daily_order',
      type: 'daily',
      name: 'Daily Order',
      description: 'Place an order today',
      reward: { experience: 50, coins: 10 },
      progress: 0,
      target: 1,
      completed: false,
      expiresAt: getEndOfDay()
    },
    {
      id: 'try_new_cuisine',
      type: 'daily',
      name: 'Cuisine Explorer',
      description: 'Try a new cuisine today',
      reward: { experience: 75, coins: 15 },
      progress: 0,
      target: 1,
      completed: false,
      expiresAt: getEndOfDay()
    },
    {
      id: 'spend_500',
      type: 'daily',
      name: 'Big Spender',
      description: 'Spend ₹500 or more today',
      reward: { experience: 100, coins: 25 },
      progress: 0,
      target: 500,
      completed: false,
      expiresAt: getEndOfDay()
    },
    {
      id: 'weekly_streak',
      type: 'weekly',
      name: 'Weekly Warrior',
      description: 'Order 5 times this week',
      reward: { experience: 200, coins: 50, gems: 1 },
      progress: 0,
      target: 5,
      completed: false,
      expiresAt: getEndOfWeek()
    },
    {
      id: 'restaurant_hopper',
      type: 'weekly',
      name: 'Restaurant Hopper',
      description: 'Order from 3 different restaurants',
      reward: { experience: 150, coins: 30 },
      progress: 0,
      target: 3,
      completed: false,
      expiresAt: getEndOfWeek()
    }
  ]);

  const [quests, setQuests] = useState([
    {
      id: 'food_critic',
      name: 'Food Critic',
      description: 'Write 5 reviews for different restaurants',
      reward: { experience: 300, coins: 100, badge: '🌟' },
      progress: 0,
      target: 5,
      completed: false,
      type: 'achievement'
    },
    {
      id: 'loyalty_master',
      name: 'Loyalty Master',
      description: 'Reach Platinum tier in loyalty program',
      reward: { experience: 500, coins: 200, title: 'Loyalty Master' },
      progress: 0,
      target: 1,
      completed: false,
      type: 'achievement'
    },
    {
      id: 'social_butterfly',
      name: 'Social Butterfly',
      description: 'Refer 5 friends who place orders',
      reward: { experience: 400, coins: 150, gems: 5 },
      progress: 0,
      target: 5,
      completed: false,
      type: 'social'
    },
    {
      id: 'variety_seeker',
      name: 'Variety Seeker',
      description: 'Try 50 different dishes',
      reward: { experience: 600, coins: 250, badge: '🍽️' },
      progress: 0,
      target: 50,
      completed: false,
      type: 'exploration'
    }
  ]);

  const [powerUps, setPowerUps] = useState([
    {
      id: 'double_xp',
      name: 'Double XP',
      description: 'Get 2x experience on next order',
      cost: 50,
      icon: '⚡',
      duration: 1,
      active: false
    },
    {
      id: 'free_delivery',
      name: 'Free Delivery',
      description: 'Free delivery on next order',
      cost: 30,
      icon: '🚚',
      duration: 1,
      active: false
    },
    {
      id: 'discount_20',
      name: '20% Off',
      description: 'Get 20% off on next order',
      cost: 100,
      icon: '💰',
      duration: 1,
      active: false
    },
    {
      id: 'bonus_coins',
      name: 'Bonus Coins',
      description: 'Get 2x coins on next order',
      cost: 40,
      icon: '🪙',
      duration: 1,
      active: false
    }
  ]);

  const [leaderboard, setLeaderboard] = useState([
    { rank: 1, name: 'FoodKing', level: 45, experience: 15420, avatar: '👑' },
    { rank: 2, name: 'SpiceMaster', level: 38, experience: 12300, avatar: '🌶️' },
    { rank: 3, name: 'PizzaLover', level: 32, experience: 9800, avatar: '🍕' },
    { rank: 4, name: 'HealthyEater', level: 28, experience: 8500, avatar: '🥗' },
    { rank: 5, name: 'DessertQueen', level: 25, experience: 7200, avatar: '🧁' }
  ]);

  useEffect(() => {
    localStorage.setItem('userProfile', JSON.stringify(userProfile));
  }, [userProfile]);

  function getEndOfDay() {
    const now = new Date();
    const endOfDay = new Date(now);
    endOfDay.setHours(23, 59, 59, 999);
    return endOfDay.toISOString();
  }

  function getEndOfWeek() {
    const now = new Date();
    const endOfWeek = new Date(now);
    endOfWeek.setDate(now.getDate() + (7 - now.getDay()));
    endOfWeek.setHours(23, 59, 59, 999);
    return endOfWeek.toISOString();
  }

  const calculateLevel = (experience) => {
    return Math.floor(Math.sqrt(experience / 100)) + 1;
  };

  const getExperienceForNextLevel = (level) => {
    return level * level * 100;
  };

  const addExperience = (amount, source = 'order') => {
    let finalAmount = amount;
    
    // Check for double XP power-up
    const doubleXP = powerUps.find(p => p.id === 'double_xp' && p.active);
    if (doubleXP) {
      finalAmount *= 2;
      // Deactivate power-up after use
      deactivatePowerUp('double_xp');
    }

    const newExperience = userProfile.experience + finalAmount;
    const newLevel = calculateLevel(newExperience);
    
    setUserProfile(prev => ({
      ...prev,
      experience: newExperience,
      level: newLevel,
      coins: prev.coins + Math.floor(finalAmount / 10) // 1 coin per 10 XP
    }));

    // Check for level up
    if (newLevel > userProfile.level) {
      handleLevelUp(newLevel);
    }

    return finalAmount;
  };

  const handleLevelUp = (newLevel) => {
    const rewards = {
      coins: newLevel * 20,
      gems: Math.floor(newLevel / 5),
      powerUp: newLevel % 3 === 0 ? 'random' : null
    };

    setUserProfile(prev => ({
      ...prev,
      coins: prev.coins + rewards.coins,
      gems: prev.gems + rewards.gems
    }));

    // Show level up notification
    showNotification(`🎉 Level Up! You're now level ${newLevel}`, 'success');
    
    if (rewards.powerUp) {
      showNotification(`🎁 Power-up unlocked!`, 'success');
    }
  };

  const updateStreak = () => {
    const today = new Date().toDateString();
    const lastOrder = userProfile.lastOrderDate;
    
    if (lastOrder === today) {
      return; // Already ordered today
    }

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    
    let newStreak = 1;
    
    if (lastOrder === yesterday.toDateString()) {
      newStreak = userProfile.streak + 1;
    }

    setUserProfile(prev => ({
      ...prev,
      streak: newStreak,
      lastOrderDate: today
    }));

    // Streak rewards
    if (newStreak % 7 === 0) {
      const weeklyReward = {
        coins: 100,
        gems: 2,
        experience: 200
      };
      
      setUserProfile(prev => ({
        ...prev,
        coins: prev.coins + weeklyReward.coins,
        gems: prev.gems + weeklyReward.gems,
        experience: prev.experience + weeklyReward.experience
      }));

      showNotification(`🔥 ${newStreak} day streak! Weekly bonus claimed!`, 'success');
    } else if (newStreak > 1) {
      showNotification(`🔥 ${newStreak} day streak! Keep it up!`, 'info');
    }
  };

  const updateChallengeProgress = (challengeId, progress) => {
    setChallenges(prev => 
      prev.map(challenge => {
        if (challenge.id === challengeId) {
          const updated = {
            ...challenge,
            progress: Math.min(challenge.progress + progress, challenge.target)
          };
          
          if (updated.progress >= updated.target && !updated.completed) {
            // Complete challenge
            updated.completed = true;
            claimChallengeReward(updated);
          }
          
          return updated;
        }
        return challenge;
      })
    );
  };

  const updateQuestProgress = (questId, progress) => {
    setQuests(prev => 
      prev.map(quest => {
        if (quest.id === questId) {
          const updated = {
            ...quest,
            progress: Math.min(quest.progress + progress, quest.target)
          };
          
          if (updated.progress >= updated.target && !updated.completed) {
            updated.completed = true;
            claimQuestReward(updated);
          }
          
          return updated;
        }
        return quest;
      })
    );
  };

  const claimChallengeReward = (challenge) => {
    const { experience, coins, gems } = challenge.reward;
    
    setUserProfile(prev => ({
      ...prev,
      experience: prev.experience + (experience || 0),
      coins: prev.coins + (coins || 0),
      gems: prev.gems + (gems || 0)
    }));

    showNotification(`✅ Challenge completed! +${experience || 0} XP, +${coins || 0} coins`, 'success');
  };

  const claimQuestReward = (quest) => {
    const { experience, coins, gems, badge, title } = quest.reward;
    
    setUserProfile(prev => {
      const updated = {
        ...prev,
        experience: prev.experience + (experience || 0),
        coins: prev.coins + (coins || 0),
        gems: prev.gems + (gems || 0)
      };

      if (badge) {
        updated.badges = [...prev.badges, badge];
      }

      if (title) {
        updated.title = title;
      }

      return updated;
    });

    showNotification(`🏆 Quest completed! ${title ? `New title: ${title}` : ''}`, 'success');
  };

  const purchasePowerUp = (powerUpId) => {
    const powerUp = powerUps.find(p => p.id === powerUpId);
    
    if (!powerUp || userProfile.coins < powerUp.cost) {
      return false;
    }

    setUserProfile(prev => ({
      ...prev,
      coins: prev.coins - powerUp.cost,
      powerUps: [...prev.powerUps, { ...powerUp, active: true, purchasedAt: new Date().toISOString() }]
    }));

    showNotification(`💪 Power-up activated: ${powerUp.name}`, 'success');
    return true;
  };

  const deactivatePowerUp = (powerUpId) => {
    setUserProfile(prev => ({
      ...prev,
      powerUps: prev.powerUps.map(p => 
        p.id === powerUpId ? { ...p, active: false } : p
      )
    }));
  };

  const getActivePowerUps = () => {
    return userProfile.powerUps.filter(p => p.active);
  };

  const checkDailyChallenges = () => {
    const today = new Date().toDateString();
    const lastCheck = localStorage.getItem('lastChallengeCheck');
    
    if (lastCheck !== today) {
      // Reset daily challenges
      setChallenges(prev => prev.map(challenge => 
        challenge.type === 'daily' 
          ? { ...challenge, progress: 0, completed: false, expiresAt: getEndOfDay() }
          : challenge
      ));
      
      localStorage.setItem('lastChallengeCheck', today);
    }
  };

  const getLeaderboardPosition = () => {
    const userEntry = {
      name: 'You',
      level: userProfile.level,
      experience: userProfile.experience,
      avatar: userProfile.avatar
    };

    const allEntries = [...leaderboard, userEntry]
      .sort((a, b) => b.experience - a.experience);

    return allEntries.findIndex(entry => entry.name === 'You') + 1;
  };

  const showNotification = (message, type = 'info') => {
    // This would integrate with your notification system
    console.log(`[${type.toUpperCase()}] ${message}`);
  };

  const getAchievements = () => {
    const achievements = [];
    
    if (userProfile.level >= 10) {
      achievements.push({ id: 'level_10', name: 'Rising Star', icon: '⭐', unlocked: true });
    }
    
    if (userProfile.streak >= 7) {
      achievements.push({ id: 'week_streak', name: 'Week Warrior', icon: '🔥', unlocked: true });
    }
    
    if (userProfile.totalOrders >= 10) {
      achievements.push({ id: 'regular_customer', name: 'Regular', icon: '🍽️', unlocked: true });
    }
    
    if (userProfile.stats.uniqueRestaurants >= 5) {
      achievements.push({ id: 'explorer', name: 'Restaurant Explorer', icon: '🗺️', unlocked: true });
    }

    return achievements;
  };

  const value = {
    userProfile,
    challenges,
    quests,
    powerUps,
    leaderboard,
    addExperience,
    updateStreak,
    updateChallengeProgress,
    updateQuestProgress,
    purchasePowerUp,
    getActivePowerUps,
    checkDailyChallenges,
    getLeaderboardPosition,
    getAchievements
  };

  return (
    <GamificationContext.Provider value={value}>
      {children}
    </GamificationContext.Provider>
  );
};
