import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLoyalty } from '../context/LoyaltyContext';
import { useReview } from '../context/ReviewContext';
import { useLocation } from '../context/LocationContext';
import { usePayment } from '../context/PaymentContext';
import { useAI } from '../context/AIContext';
import { useGamification } from '../context/GamificationContext';
import { FiTrendingUp, FiStar, FiMapPin, FiCreditCard, FiAward, FiTarget, FiActivity, FiUsers, FiDollarSign, FiClock, FiHeart, FiShoppingBag } from 'react-icons/fi';
import './SmartDashboard.css';

const SmartDashboard = () => {
  const { isLoggedIn, user } = useAuth();
  const { points, tier, badges } = useLoyalty();
  const { reviews, getAverageRating, getTotalReviews } = useReview();
  const { userLocation, isLocationEnabled } = useLocation();
  const { walletBalance, getTotalSpent, transactions } = usePayment();
  const { userProfile, getActivePowerUps, getLeaderboardPosition } = useGamification();
  const { recommendations, getPersonalizedSuggestions } = useAI();

  const [stats, setStats] = useState({
    totalOrders: 0,
    totalSpent: 0,
    avgOrderValue: 0,
    favoriteCuisine: 'None',
    orderFrequency: 'Low',
    thisMonthOrders: 0,
    thisMonthSpent: 0
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isLoggedIn) {
      calculateStats();
    }
    setLoading(false);
  }, [isLoggedIn, transactions]);

  const calculateStats = () => {
    const userTransactions = transactions.filter(t => t.type === 'payment' && t.status === 'completed');
    const totalOrders = userTransactions.length;
    const totalSpent = userTransactions.reduce((sum, t) => sum + t.amount, 0);
    const avgOrderValue = totalOrders > 0 ? totalSpent / totalOrders : 0;

    // Calculate this month's stats
    const thisMonth = new Date().getMonth();
    const thisYear = new Date().getFullYear();
    const thisMonthTransactions = userTransactions.filter(t => {
      const date = new Date(t.timestamp);
      return date.getMonth() === thisMonth && date.getFullYear() === thisYear;
    });

    setStats({
      totalOrders,
      totalSpent,
      avgOrderValue,
      favoriteCuisine: 'Indian', // Would be calculated from actual data
      orderFrequency: totalOrders > 20 ? 'High' : totalOrders > 10 ? 'Medium' : 'Low',
      thisMonthOrders: thisMonthTransactions.length,
      thisMonthSpent: thisMonthTransactions.reduce((sum, t) => sum + t.amount, 0)
    });
  };

  if (!isLoggedIn) {
    return (
      <div className="smart-dashboard">
        <div className="login-prompt">
          <h3>🔒 Login Required</h3>
          <p>Please login to view your personalized dashboard</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="smart-dashboard">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  const suggestions = getPersonalizedSuggestions();
  const activePowerUpsList = getActivePowerUps();
  const leaderboardPos = getLeaderboardPosition();

  return (
    <div className="smart-dashboard">
      <div className="dashboard-header">
        <h2>🎯 Your Smart Dashboard</h2>
        <p>Personalized insights and recommendations</p>
      </div>

      {/* User Overview */}
      <div className="user-overview">
        <div className="user-info">
          <div className="avatar">{userProfile.avatar}</div>
          <div className="user-details">
            <h3>{user.name || user.email}</h3>
            <p className="title">{userProfile.title}</p>
            <div className="level-info">
              <span className="level">Level {userProfile.level}</span>
              <div className="exp-bar">
                <div className="exp-fill" style={{ width: `${(userProfile.experience % 100)}%` }}></div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="quick-stats">
          <div className="stat-item">
            <FiShoppingBag className="stat-icon" />
            <div className="stat-content">
              <span className="stat-number">{stats.totalOrders}</span>
              <span className="stat-label">Total Orders</span>
            </div>
          </div>
          
          <div className="stat-item">
            <FiDollarSign className="stat-icon" />
            <div className="stat-content">
              <span className="stat-number">₹{stats.totalSpent}</span>
              <span className="stat-label">Total Spent</span>
            </div>
          </div>
          
          <div className="stat-item">
            <FiTrendingUp className="stat-icon" />
            <div className="stat-content">
              <span className="stat-number">{stats.thisMonthOrders}</span>
              <span className="stat-label">This Month</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-header">
            <FiAward className="stat-icon" />
            <h4>Loyalty Status</h4>
          </div>
          <div className="stat-body">
            <div className="tier-info">
              <span className="tier">{tier}</span>
              <span className="points">{points} pts</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${(points % 1000) / 10}%` }}></div>
            </div>
            <small>{1000 - (points % 1000)} pts to next tier</small>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <FiStar className="stat-icon" />
            <h4>Reviews</h4>
          </div>
          <div className="stat-body">
            <div className="rating-info">
              <span className="rating">{getAverageRating(1) || '0.0'}</span>
              <span className="total">{getTotalReviews(1) || 0} reviews</span>
            </div>
            <div className="stars">
              {[1, 2, 3, 4, 5].map(star => (
                <FiStar key={star} className={star <= Math.round(getAverageRating(1) || 0) ? 'filled' : ''} />
              ))}
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <FiMapPin className="stat-icon" />
            <h4>Location</h4>
          </div>
          <div className="stat-body">
            {isLocationEnabled ? (
              <>
                <span className="location-status">📍 Enabled</span>
                <small>{userLocation?.address?.formatted || 'Location detected'}</small>
              </>
            ) : (
              <>
                <span className="location-status">❌ Disabled</span>
                <small>Enable location for better recommendations</small>
              </>
            )}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <FiCreditCard className="stat-icon" />
            <h4>Wallet</h4>
          </div>
          <div className="stat-body">
            <div className="wallet-info">
              <span className="balance">₹{walletBalance}</span>
              <small>Available balance</small>
            </div>
            <button className="add-money-btn">Add Money</button>
          </div>
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="recommendations-section">
        <h3>🤖 AI Recommendations</h3>
        <div className="recommendations-grid">
          {recommendations.slice(0, 3).map((rec, index) => (
            <div key={index} className="recommendation-card">
              <div className="rec-header">
                <span className="rec-category">{rec.category}</span>
                <span className="rec-score">{Math.round(rec.score * 100)}% match</span>
              </div>
              <div className="rec-content">
                <h4>{rec.item.name || rec.item.name}</h4>
                <p>{rec.reasons.join(', ')}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Gamification Section */}
      <div className="gamification-section">
        <h3>🎮 Gamification</h3>
        <div className="gamification-grid">
          <div className="game-card">
            <div className="game-header">
              <FiTarget className="game-icon" />
              <h4>Leaderboard</h4>
            </div>
            <div className="game-body">
              <span className="rank">#{leaderboardPos}</span>
              <small>Your global ranking</small>
            </div>
          </div>

          <div className="game-card">
            <div className="game-header">
              <FiActivity className="game-icon" />
              <h4>Streak</h4>
            </div>
            <div className="game-body">
              <span className="streak">{userProfile.streak} 🔥</span>
              <small>Current streak</small>
            </div>
          </div>

          <div className="game-card">
            <div className="game-header">
              <FiAward className="game-icon" />
              <h4>Power-ups</h4>
            </div>
            <div className="game-body">
              <span className="powerups">{activePowerUpsList.length}</span>
              <small>Active power-ups</small>
            </div>
          </div>
        </div>
      </div>

      {/* Personalized Suggestions */}
      <div className="suggestions-section">
        <h3>💡 Personalized Suggestions</h3>
        <div className="suggestions-list">
          {suggestions.slice(0, 3).map((suggestion, index) => (
            <div key={index} className="suggestion-item">
              <span className="suggestion-type">{suggestion.type}</span>
              <p>{suggestion.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="activity-section">
        <h3>📊 Recent Activity</h3>
        <div className="activity-list">
          {transactions.slice(0, 3).map((transaction, index) => (
            <div key={index} className="activity-item">
              <div className="activity-icon">
                {transaction.type === 'payment' ? <FiShoppingBag /> : <FiDollarSign />}
              </div>
              <div className="activity-content">
                <p>{transaction.description}</p>
                <small>{new Date(transaction.timestamp).toLocaleDateString()}</small>
              </div>
              <div className="activity-amount">
                {transaction.type === 'payment' ? `₹${transaction.amount}` : `+₹${Math.abs(transaction.amount)}`}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SmartDashboard;
