import React, { useState } from 'react';
import { useNotification } from '../context/NotificationContext';
import { FiBell, FiX, FiCheck, FiSettings, FiTrash2 } from 'react-icons/fi';
import './NotificationCenter.css';

const NotificationCenter = () => {
  const {
    notifications,
    permission,
    requestPermission,
    markAsRead,
    markAllAsRead,
    removeNotification,
    clearAllNotifications,
    getUnreadCount,
    showNotification
  } = useNotification();

  const [isOpen, setIsOpen] = useState(false);
  const [filter, setFilter] = useState('all'); // all, unread, read

  const unreadCount = getUnreadCount();
  const filteredNotifications = notifications.filter(notification => {
    if (filter === 'unread') return !notification.read;
    if (filter === 'read') return notification.read;
    return true;
  });

  const handlePermissionRequest = async () => {
    const granted = await requestPermission();
    if (granted) {
      // Show a test notification
      showNotification('Notifications Enabled! 🔔', {
        body: 'You will now receive order updates and special offers.',
        type: 'success'
      });
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success': return '✅';
      case 'promotion': return '🎁';
      case 'loyalty': return '⭐';
      case 'referral': return '👥';
      case 'offer': return '🔥';
      case 'info': return 'ℹ️';
      default: return '🔔';
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'success': return '#28a745';
      case 'promotion': return '#ff6b35';
      case 'loyalty': return '#ffd700';
      case 'referral': return '#17a2b8';
      case 'offer': return '#dc3545';
      case 'info': return '#6c757d';
      default: return '#6c757d';
    }
  };

  const formatTime = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes} min ago`;
    if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    return `${days} day${days > 1 ? 's' : ''} ago`;
  };

  return (
    <div className="notification-center">
      <button
        className={`notification-bell ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        title="Notifications"
      >
        <FiBell />
        {unreadCount > 0 && (
          <span className="notification-badge">{unreadCount}</span>
        )}
      </button>

      {isOpen && (
        <div className="notification-dropdown">
          <div className="notification-header">
            <h3>Notifications</h3>
            <div className="notification-actions">
              {notifications.length > 0 && (
                <>
                  <button
                    className="mark-all-read-btn"
                    onClick={markAllAsRead}
                    title="Mark all as read"
                  >
                    <FiCheck />
                  </button>
                  <button
                    className="clear-all-btn"
                    onClick={clearAllNotifications}
                    title="Clear all notifications"
                  >
                    <FiTrash2 />
                  </button>
                </>
              )}
              <button
                className="settings-btn"
                onClick={handlePermissionRequest}
                title="Notification settings"
              >
                <FiSettings />
              </button>
            </div>
          </div>

          {permission !== 'granted' && (
            <div className="permission-prompt">
              <p>Enable notifications to stay updated!</p>
              <button
                className="enable-notifications-btn"
                onClick={handlePermissionRequest}
              >
                Enable Notifications
              </button>
            </div>
          )}

          <div className="notification-filters">
            <button
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All ({notifications.length})
            </button>
            <button
              className={`filter-btn ${filter === 'unread' ? 'active' : ''}`}
              onClick={() => setFilter('unread')}
            >
              Unread ({unreadCount})
            </button>
            <button
              className={`filter-btn ${filter === 'read' ? 'active' : ''}`}
              onClick={() => setFilter('read')}
            >
              Read ({notifications.length - unreadCount})
            </button>
          </div>

          <div className="notification-list">
            {filteredNotifications.length === 0 ? (
              <div className="no-notifications">
                <span className="no-notifications-icon">🔔</span>
                <p>No notifications</p>
                <small>You'll see order updates and offers here</small>
              </div>
            ) : (
              filteredNotifications.map(notification => (
                <div
                  key={notification.id}
                  className={`notification-item ${!notification.read ? 'unread' : ''}`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div
                    className="notification-icon"
                    style={{ color: getNotificationColor(notification.type) }}
                  >
                    {getNotificationIcon(notification.type)}
                  </div>
                  <div className="notification-content">
                    <div className="notification-title">
                      {notification.title}
                      {!notification.read && <span className="unread-indicator"></span>}
                    </div>
                    <div className="notification-message">
                      {notification.message}
                    </div>
                    <div className="notification-time">
                      {formatTime(notification.timestamp)}
                    </div>
                  </div>
                  <button
                    className="remove-notification-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeNotification(notification.id);
                    }}
                    title="Remove notification"
                  >
                    <FiX />
                  </button>
                </div>
              ))
            )}
          </div>

          {filteredNotifications.length > 5 && (
            <div className="notification-footer">
              <small>Showing latest 5 notifications</small>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default NotificationCenter;
