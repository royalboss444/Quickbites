import React from 'react';
import { useLoyalty } from '../context/LoyaltyContext';
import './LoyaltyCard.css';

const LoyaltyCard = () => {
  const { points, tier, badges, streak, getTierBenefits } = useLoyalty();
  const benefits = getTierBenefits();

  const getTierColor = () => {
    switch (tier) {
      case 'Bronze': return '#CD7F32';
      case 'Silver': return '#C0C0C0';
      case 'Gold': return '#FFD700';
      case 'Platinum': return '#E5E4E2';
      default: return '#CD7F32';
    }
  };

  const getBadgeIcon = (badge) => {
    switch (badge) {
      case 'First Order': return '🎉';
      case 'Regular Customer': return '⭐';
      case 'Foodie': return '🍔';
      case 'Gold Member': return '🏆';
      case 'Platinum Elite': return '💎';
      default: return '🎖️';
    }
  };

  return (
    <div className="loyalty-card-3d">
      <div className="card-glow"></div>
      
      {/* Badges Section Only */}
      {badges.length > 0 && (
        <div className="loyalty-badges-section">
          <h4 className="section-title">Badges Earned</h4>
          <div className="badges-container">
            {badges.slice(0, 4).map((badge, index) => (
              <div key={index} className="badge-3d" title={badge}>
                <span className="badge-icon-3d">{getBadgeIcon(badge)}</span>
                <div className="badge-glow"></div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LoyaltyCard;
