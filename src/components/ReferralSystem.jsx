import React, { useState } from 'react';
import { useReferral } from '../context/ReferralContext';
import { FiCopy, FiShare2, FiUsers, FiGift, FiCheckCircle, FiClock } from 'react-icons/fi';
import './ReferralSystem.css';

const ReferralSystem = () => {
  const {
    referralCode,
    referralStats,
    generateReferralLink,
    getReferralEarnings,
    getPendingReferrals,
    getConfirmedReferrals,
    shareReferralLink,
    copyReferralLink
  } = useReferral();

  const [copied, setCopied] = useState(false);
  const [showShareOptions, setShowShareOptions] = useState(false);

  const referralLink = generateReferralLink();
  const earnings = getReferralEarnings();
  const pendingReferrals = getPendingReferrals();
  const confirmedReferrals = getConfirmedReferrals();

  const handleCopyLink = async () => {
    const success = copyReferralLink();
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleShare = (platform) => {
    shareReferralLink(platform);
    setShowShareOptions(false);
  };

  return (
    <div className="referral-system">
      <div className="referral-header">
        <h3>🎁 Refer & Earn</h3>
        <p>Invite friends and earn ₹{referralStats.referralBonus} for each successful referral!</p>
      </div>

      <div className="referral-code-section">
        <div className="code-display">
          <span className="code-label">Your Referral Code:</span>
          <div className="code-box">
            <span className="code-text">{referralCode}</span>
            <button 
              className={`copy-btn ${copied ? 'copied' : ''}`}
              onClick={handleCopyLink}
              title="Copy referral code"
            >
              {copied ? <FiCheckCircle /> : <FiCopy />}
            </button>
          </div>
        </div>

        <div className="link-display">
          <span className="link-label">Referral Link:</span>
          <div className="link-box">
            <input 
              type="text" 
              value={referralLink} 
              readOnly 
              className="link-input"
            />
            <button 
              className="copy-link-btn"
              onClick={handleCopyLink}
              title="Copy referral link"
            >
              {copied ? 'Copied!' : 'Copy Link'}
            </button>
          </div>
        </div>
      </div>

      <div className="share-section">
        <h4>Share with Friends</h4>
        <div className="share-buttons">
          <button 
            className="share-btn whatsapp"
            onClick={() => handleShare('whatsapp')}
          >
            <span className="share-icon">📱</span>
            <span>WhatsApp</span>
          </button>
          <button 
            className="share-btn telegram"
            onClick={() => handleShare('telegram')}
          >
            <span className="share-icon">✈️</span>
            <span>Telegram</span>
          </button>
          <button 
            className="share-btn twitter"
            onClick={() => handleShare('twitter')}
          >
            <span className="share-icon">🐦</span>
            <span>Twitter</span>
          </button>
          <button 
            className="share-btn facebook"
            onClick={() => handleShare('facebook')}
          >
            <span className="share-icon">📘</span>
            <span>Facebook</span>
          </button>
          <button 
            className="share-btn more"
            onClick={() => setShowShareOptions(!showShareOptions)}
          >
            <FiShare2 />
            <span>More</span>
          </button>
        </div>
      </div>

      <div className="referral-stats">
        <h4>📊 Your Referral Stats</h4>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">
              <FiUsers />
            </div>
            <div className="stat-info">
              <span className="stat-number">{referralStats.successfulReferrals}</span>
              <span className="stat-label">Total Referrals</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon pending">
              <FiClock />
            </div>
            <div className="stat-info">
              <span className="stat-number">{pendingReferrals.length}</span>
              <span className="stat-label">Pending</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon confirmed">
              <FiCheckCircle />
            </div>
            <div className="stat-info">
              <span className="stat-number">{confirmedReferrals.length}</span>
              <span className="stat-label">Confirmed</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon earnings">
              <FiGift />
            </div>
            <div className="stat-info">
              <span className="stat-number">₹{earnings}</span>
              <span className="stat-label">Total Earnings</span>
            </div>
          </div>
        </div>
      </div>

      <div className="referral-rules">
        <h4>📋 How It Works</h4>
        <div className="rules-list">
          <div className="rule-item">
            <span className="rule-number">1</span>
            <span className="rule-text">Share your referral code or link with friends</span>
          </div>
          <div className="rule-item">
            <span className="rule-number">2</span>
            <span className="rule-text">Friend signs up using your referral code</span>
          </div>
          <div className="rule-item">
            <span className="rule-number">3</span>
            <span className="rule-text">Friend places their first order</span>
          </div>
          <div className="rule-item">
            <span className="rule-number">4</span>
            <span className="rule-text">You earn ₹{referralStats.referralBonus} in your account</span>
          </div>
        </div>
        <div className="note">
          <small>💡 Tip: Your friend also gets a welcome bonus when they sign up!</small>
        </div>
      </div>

      {pendingReferrals.length > 0 && (
        <div className="pending-referrals">
          <h4>⏳ Pending Referrals</h4>
          <div className="pending-list">
            {pendingReferrals.slice(0, 3).map((referral) => (
              <div key={referral.id} className="pending-item">
                <span className="pending-email">{referral.referredUser.email || 'Anonymous'}</span>
                <span className="pending-date">
                  {new Date(referral.referralDate).toLocaleDateString()}
                </span>
                <span className="pending-status">Waiting for first order</span>
              </div>
            ))}
            {pendingReferrals.length > 3 && (
              <div className="view-more">
                +{pendingReferrals.length - 3} more pending referrals
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ReferralSystem;
