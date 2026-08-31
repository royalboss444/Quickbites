import React, { createContext, useContext, useState, useEffect } from 'react';

const ReferralContext = createContext();

export const useReferral = () => useContext(ReferralContext);

export const ReferralProvider = ({ children }) => {
  const [referralCode, setReferralCode] = useState(() => {
    const savedCode = localStorage.getItem('referralCode');
    return savedCode || generateReferralCode();
  });

  const [referralStats, setReferralStats] = useState(() => {
    const savedStats = localStorage.getItem('referralStats');
    return savedStats ? JSON.parse(savedStats) : {
      referredUsers: [],
      totalEarnings: 0,
      successfulReferrals: 0,
      referralBonus: 50 // ₹50 per successful referral
    };
  });

  useEffect(() => {
    localStorage.setItem('referralCode', referralCode);
    localStorage.setItem('referralStats', JSON.stringify(referralStats));
  }, [referralCode, referralStats]);

  function generateReferralCode() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';
    for (let i = 0; i < 8; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return 'QB' + code;
  }

  const generateReferralLink = () => {
    return `${window.location.origin}/signup?ref=${referralCode}`;
  };

  const applyReferralCode = (code) => {
    // In a real app, this would validate with backend
    if (code && code.length === 10 && code.startsWith('QB')) {
      return true;
    }
    return false;
  };

  const addReferral = (referredUserInfo) => {
    const newReferral = {
      id: Date.now(),
      referredUser: referredUserInfo,
      referralDate: new Date().toISOString(),
      status: 'pending', // pending, confirmed, expired
      bonus: referralStats.referralBonus
    };

    setReferralStats(prev => ({
      ...prev,
      referredUsers: [...prev.referredUsers, newReferral],
      successfulReferrals: prev.successfulReferrals + 1,
      totalEarnings: prev.totalEarnings + prev.referralBonus
    }));

    return newReferral;
  };

  const confirmReferral = (referralId) => {
    setReferralStats(prev => ({
      ...prev,
      referredUsers: prev.referredUsers.map(referral =>
        referral.id === referralId
          ? { ...referral, status: 'confirmed' }
          : referral
      )
    }));
  };

  const getReferralEarnings = () => {
    return referralStats.totalEarnings;
  };

  const getPendingReferrals = () => {
    return referralStats.referredUsers.filter(referral => referral.status === 'pending');
  };

  const getConfirmedReferrals = () => {
    return referralStats.referredUsers.filter(referral => referral.status === 'confirmed');
  };

  const shareReferralLink = async (platform) => {
    const link = generateReferralLink();
    const message = `Join me on QuickBite and get amazing food deals! Use my referral code: ${referralCode}`;
    
    const urls = {
      whatsapp: `https://wa.me/?text=${encodeURIComponent(message + ' ' + link)}`,
      telegram: `https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(message)}`,
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}&url=${encodeURIComponent(link)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(link)}&quote=${encodeURIComponent(message)}`
    };

    if (urls[platform]) {
      window.open(urls[platform], '_blank', 'width=600,height=400');
    }
  };

  const copyReferralLink = () => {
    const link = generateReferralLink();
    navigator.clipboard.writeText(link).then(() => {
      return true;
    }).catch(() => {
      return false;
    });
  };

  const value = {
    referralCode,
    referralStats,
    generateReferralLink,
    applyReferralCode,
    addReferral,
    confirmReferral,
    getReferralEarnings,
    getPendingReferrals,
    getConfirmedReferrals,
    shareReferralLink,
    copyReferralLink
  };

  return (
    <ReferralContext.Provider value={value}>
      {children}
    </ReferralContext.Provider>
  );
};
