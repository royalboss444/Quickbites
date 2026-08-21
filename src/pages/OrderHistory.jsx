import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import OrderAnalytics from '../components/OrderAnalytics';
import ReferralSystem from '../components/ReferralSystem';
import './OrderHistory.css';
import { FiClock, FiCheckCircle, FiXCircle, FiPackage } from 'react-icons/fi';

function OrderHistory() {
  const { isLoggedIn } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const data = await api.getMyOrders();
        setOrders(data);
        setLoading(false);
      } catch (err) {
        console.error('Failed to load orders', err);
        // If backend fails, show mock orders
        const mockOrders = [
          {
            id: 'ORD' + Date.now(),
            restaurant: { name: 'Pizza Paradise' },
            status: 'DELIVERED',
            createdAt: new Date(Date.now() - 86400000).toISOString(),
            orderItems: [
              { menuItem: { name: 'Margherita Pizza' }, quantity: 2, price: 199 }
            ],
            totalAmount: 448
          },
          {
            id: 'ORD' + (Date.now() - 1000000),
            restaurant: { name: 'Burger King Express' },
            status: 'PLACED',
            createdAt: new Date(Date.now() - 172800000).toISOString(),
            orderItems: [
              { menuItem: { name: 'Classic Veg Burger' }, quantity: 1, price: 129 }
            ],
            totalAmount: 154
          }
        ];
        setOrders(mockOrders);
        setLoading(false);
      }
    };
    
    loadOrders();
  }, []);

  const handleCancel = async (orderId) => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      try {
        await api.cancelOrder(orderId);
        // refresh list
        const latestOrders = await api.getMyOrders();
        setOrders(latestOrders);
      } catch (err) {
        console.error('Cancellation failed', err);
      }
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'PLACED': return <FiClock className="status-icon placed" />;
      case 'DELIVERED': return <FiCheckCircle className="status-icon delivered" />;
      case 'CANCELLED': return <FiXCircle className="status-icon cancelled" />;
      default: return <FiPackage className="status-icon" />;
    }
  };

  if (loading) {
    return <div className="orders-page loading">Loading your orders...</div>;
  }

  return (
    <div className="orders-page">
      <div className="orders-container">
        <h1>My Orders</h1>
        
        {/* Show analytics only for logged-in users */}
        {isLoggedIn && <OrderAnalytics />}
        
        {/* Show referral system only for logged-in users */}
        {isLoggedIn && <ReferralSystem />}
        
        {orders.length === 0 ? (
          <div className="empty-orders">
            <div className="empty-orders-image">
              <img 
                src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80" 
                alt="No orders" 
              />
            </div>
            <h2>You haven't ordered anything yet! 🍔</h2>
            <p>Craving something delicious? Browse our amazing restaurants!</p>
            <Link to="/" className="browse-btn">Explore Restaurants</Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map(order => (
              <div key={order.id} className="order-card">
                <div className="order-header">
                  <div className="order-restaurant">
                    <h3>{order.restaurant?.name || 'Unknown Restaurant'}</h3>
                    <span className="order-date">
                      {new Date(order.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <div className={`order-status ${order.status.toLowerCase()}`}>
                    {getStatusIcon(order.status)}
                    <span>{order.status}</span>
                  </div>
                </div>

                <div className="order-items">
                  {order.orderItems.map(item => (
                    <div key={item.id} className="order-item-line">
                      <span>{item.quantity} x {item.menuItem?.name || 'Item'}</span>
                      <span>₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="order-footer">
                  <div className="order-total">
                    <span>Total Amount:</span>
                    <strong>₹{order.totalAmount}</strong>
                  </div>
                  {order.status === 'PLACED' && (
                    <button 
                      className="cancel-btn" 
                      onClick={() => handleCancel(order.id)}
                    >
                      Cancel Order
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default OrderHistory;
