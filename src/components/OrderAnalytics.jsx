import React from 'react';
import { useLoyalty } from '../context/LoyaltyContext';
import './OrderAnalytics.css';

const OrderAnalytics = () => {
  const { points, tier, badges, streak } = useLoyalty();

  const getTierColor = () => {
    switch (tier) {
      case 'Bronze': return '#CD7F32';
      case 'Silver': return '#C0C0C0';
      case 'Gold': return '#FFD700';
      case 'Platinum': return '#E5E4E2';
      default: return '#CD7F32';
    }
  };

  const getSpendingData = () => {
    // Mock spending data for demonstration
    return {
      totalSpent: Math.floor(points * 10), // Assume 1 point = ₹10 spent
      thisMonth: Math.floor(Math.random() * 5000) + 1000,
      lastMonth: Math.floor(Math.random() * 4000) + 800,
      averageOrder: Math.floor(Math.random() * 800) + 200,
      totalOrders: Math.floor(points / 50) + 1,
      favoriteCuisine: 'Italian',
      savings: Math.floor(points * 0.5) // Assume points saved = 50% of points earned
    };
  };

  const spending = getSpendingData();
  const getProgressPercentage = () => {
    const nextTierPoints = tier === 'Bronze' ? 1000 : tier === 'Silver' ? 2500 : tier === 'Gold' ? 5000 : 10000;
    return Math.min((points / nextTierPoints) * 100, 100);
  };

  return (
    <div className="order-analytics">
      <div className="analytics-header">
        <h3>📊 Your Order Analytics</h3>
        <div className="tier-badge" style={{ backgroundColor: getTierColor() }}>
          {tier} Member
        </div>
      </div>

      <div className="analytics-grid">
        {/* Spending Overview */}
        <div className="analytics-card spending-overview">
          <h4>💰 Spending Overview</h4>
          <div className="spending-item">
            <span className="label">Total Spent</span>
            <span className="value">₹{spending.totalSpent.toLocaleString()}</span>
          </div>
          <div className="spending-item">
            <span className="label">This Month</span>
            <span className="value">₹{spending.thisMonth.toLocaleString()}</span>
          </div>
          <div className="spending-item">
            <span className="label">Average Order</span>
            <span className="value">₹{spending.averageOrder}</span>
          </div>
          <div className="spending-item">
            <span className="label">Total Orders</span>
            <span className="value">{spending.totalOrders}</span>
          </div>
        </div>

        {/* Loyalty Progress */}
        <div className="analytics-card loyalty-progress">
          <h4>🎯 Loyalty Progress</h4>
          <div className="progress-item">
            <span className="label">Current Points</span>
            <span className="value">{points} pts</span>
          </div>
          <div className="progress-bar-container">
            <div className="progress-info">
              <span>Progress to {tier === 'Bronze' ? 'Silver' : tier === 'Silver' ? 'Gold' : tier === 'Gold' ? 'Platinum' : 'Max'}</span>
              <span>{getProgressPercentage().toFixed(1)}%</span>
            </div>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${getProgressPercentage()}%`, backgroundColor: getTierColor() }}
              ></div>
            </div>
          </div>
          <div className="progress-item">
            <span className="label">Order Streak</span>
            <span className="value">🔥 {streak} days</span>
          </div>
        </div>

        {/* Achievements */}
        <div className="analytics-card achievements">
          <h4>🏆 Achievements</h4>
          <div className="badges-grid">
            {badges.map((badge, index) => (
              <div key={index} className="badge-item">
                <span className="badge-icon">
                  {badge === 'First Order' ? '🎉' : 
                   badge === 'Regular Customer' ? '⭐' : 
                   badge === 'Foodie' ? '🍔' : 
                   badge === 'Gold Member' ? '🏆' : '💎'}
                </span>
                <span className="badge-name">{badge}</span>
              </div>
            ))}
            {badges.length === 0 && (
              <div className="no-badges">
                <span>Keep ordering to unlock badges!</span>
              </div>
            )}
          </div>
        </div>

        {/* Savings & Benefits */}
        <div className="analytics-card savings">
          <h4>💸 Savings & Benefits</h4>
          <div className="savings-item">
            <span className="label">Total Savings</span>
            <span className="value positive">₹{spending.savings.toLocaleString()}</span>
          </div>
          <div className="savings-item">
            <span className="label">Tier Discount</span>
            <span className="value positive">{tier === 'Bronze' ? '5%' : tier === 'Silver' ? '10%' : tier === 'Gold' ? '15%' : '20%'}</span>
          </div>
          <div className="savings-item">
            <span className="label">Free Delivery</span>
            <span className={`value ${tier === 'Gold' || tier === 'Platinum' ? 'positive' : 'negative'}`}>
              {tier === 'Gold' || tier === 'Platinum' ? '✅ Active' : '❌ Not Active'}
            </span>
          </div>
          <div className="savings-item">
            <span className="label">Points Multiplier</span>
            <span className="value">{tier === 'Bronze' ? '1x' : tier === 'Silver' ? '1.2x' : tier === 'Gold' ? '1.5x' : '2x'}</span>
          </div>
        </div>

        {/* Favorite Stats */}
        <div className="analytics-card favorites">
          <h4>❤️ Your Favorites</h4>
          <div className="favorite-item">
            <span className="label">Favorite Cuisine</span>
            <span className="value">{spending.favoriteCuisine}</span>
          </div>
          <div className="favorite-item">
            <span className="label">Most Ordered Day</span>
            <span className="value">Weekend</span>
          </div>
          <div className="favorite-item">
            <span className="label">Preferred Time</span>
            <span className="value">Dinner (7-9 PM)</span>
          </div>
        </div>

        {/* Monthly Trend */}
        <div className="analytics-card monthly-trend">
          <h4>📈 Monthly Trend</h4>
          <div className="trend-comparison">
            <div className="trend-item">
              <span className="label">This Month</span>
              <span className="value">₹{spending.thisMonth.toLocaleString()}</span>
            </div>
            <div className="trend-item">
              <span className="label">Last Month</span>
              <span className="value">₹{spending.lastMonth.toLocaleString()}</span>
            </div>
            <div className="trend-change">
              <span className={`change ${spending.thisMonth > spending.lastMonth ? 'positive' : 'negative'}`}>
                {spending.thisMonth > spending.lastMonth ? '📈' : '📉'} 
                {Math.abs(((spending.thisMonth - spending.lastMonth) / spending.lastMonth) * 100).toFixed(1)}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderAnalytics;
