import React, { createContext, useContext, useState, useEffect } from 'react';

const NotificationContext = createContext();

export const useNotification = () => useContext(NotificationContext);

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const [permission, setPermission] = useState('default');

  useEffect(() => {
    // Check for notification support
    if ('Notification' in window) {
      setPermission(Notification.permission);
    }
  }, []);

  const requestPermission = async () => {
    if ('Notification' in window) {
      try {
        const result = await Notification.requestPermission();
        setPermission(result);
        return result === 'granted';
      } catch (error) {
        console.error('Notification permission error:', error);
        return false;
      }
    }
    return false;
  };

  const showNotification = (title, options = {}) => {
    const defaultOptions = {
      icon: '/favicon.ico',
      badge: '/favicon.ico',
      vibrate: [200, 100, 200],
      requireInteraction: false,
      ...options
    };

    // Add to in-app notifications
    const notification = {
      id: Date.now(),
      title,
      message: options.body || '',
      type: options.type || 'info',
      timestamp: new Date(),
      read: false
    };

    setNotifications(prev => [notification, ...prev]);

    // Show browser notification if permission granted
    if (permission === 'granted') {
      try {
        const browserNotification = new Notification(title, defaultOptions);
        
        // Auto-close after 5 seconds
        setTimeout(() => {
          browserNotification.close();
        }, 5000);

        // Handle click
        browserNotification.onclick = () => {
          window.focus();
          browserNotification.close();
        };

        return browserNotification;
      } catch (error) {
        console.error('Browser notification error:', error);
      }
    }

    return null;
  };

  const markAsRead = (notificationId) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === notificationId 
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, read: true }))
    );
  };

  const removeNotification = (notificationId) => {
    setNotifications(prev => 
      prev.filter(notification => notification.id !== notificationId)
    );
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const getUnreadCount = () => {
    return notifications.filter(n => !n.read).length;
  };

  // Predefined notification types
  const notifyOrderPlaced = (orderId, restaurantName) => {
    return showNotification('Order Placed Successfully! 🎉', {
      body: `Your order #${orderId} from ${restaurantName} has been placed successfully.`,
      type: 'success',
      icon: '/order-success.png'
    });
  };

  const notifyOrderDelivered = (orderId) => {
    return showNotification('Order Delivered! 🍕', {
      body: `Your order #${orderId} has been delivered. Enjoy your meal!`,
      type: 'success',
      icon: '/delivery.png'
    });
  };

  const notifyPromotion = (title, description) => {
    return showNotification(title, {
      body: description,
      type: 'promotion',
      icon: '/promotion.png'
    });
  };

  const notifyLoyaltyPoints = (points, tier) => {
    return showNotification('Loyalty Points Earned! ⭐', {
      body: `You earned ${points} points! Current tier: ${tier}`,
      type: 'loyalty',
      icon: '/loyalty.png'
    });
  };

  const notifyReferralSuccess = (referralName) => {
    return showNotification('Referral Success! 🎊', {
      body: `${referralName} joined using your referral code. ₹50 credited to your account!`,
      type: 'referral',
      icon: '/referral.png'
    });
  };

  const notifySpecialOffer = (offer) => {
    return showNotification('Special Offer! 🔥', {
      body: offer,
      type: 'offer',
      icon: '/offer.png'
    });
  };

  const value = {
    notifications,
    permission,
    requestPermission,
    showNotification,
    markAsRead,
    markAllAsRead,
    removeNotification,
    clearAllNotifications,
    getUnreadCount,
    notifyOrderPlaced,
    notifyOrderDelivered,
    notifyPromotion,
    notifyLoyaltyPoints,
    notifyReferralSuccess,
    notifySpecialOffer
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};
