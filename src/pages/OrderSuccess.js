import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiCheck, FiMapPin, FiClock } from 'react-icons/fi';
import { MdDeliveryDining } from 'react-icons/md';
import './OrderSuccess.css';

function OrderSuccess() {
  const location = useLocation();
  const orderId = location.state?.orderId || 'SUCCESS';

  return (
    <div className="order-success-page">
      <div className="success-container">
        {/* Success Animation */}
        <div className="success-icon-wrapper">
          <div className="success-icon">
            <FiCheck />
          </div>
        </div>

        <h1 className="success-title">Order Placed Successfully! 🎉</h1>
        <p className="success-subtitle">
          Your delicious food is being prepared
        </p>

        {/* Order Info */}
        <div className="order-info-card">
          <div className="order-info-row">
            <span className="info-label">Order ID</span>
            <span className="info-value">#QB-{orderId}</span>
          </div>
          <div className="order-info-row">
            <span className="info-label">
              <FiClock /> Estimated Delivery
            </span>
            <span className="info-value">25-35 minutes</span>
          </div>
          <div className="order-info-row">
            <span className="info-label">
              <FiMapPin /> Delivery Address
            </span>
            <span className="info-value">Delivery at your doorstep</span>
          </div>
        </div>

        {/* Tracking Steps */}
        <div className="tracking-steps">
          <div className="tracking-step active">
            <div className="step-dot"></div>
            <div className="step-info">
              <span className="step-title">Order Confirmed</span>
              <span className="step-time">Just now</span>
            </div>
          </div>
          <div className="tracking-step">
            <div className="step-dot"></div>
            <div className="step-info">
              <span className="step-title">Preparing Food</span>
              <span className="step-time">~10 min</span>
            </div>
          </div>
          <div className="tracking-step">
            <div className="step-dot"></div>
            <div className="step-info">
              <span className="step-title">Out for Delivery</span>
              <span className="step-time">~20 min</span>
            </div>
          </div>
          <div className="tracking-step">
            <div className="step-dot"></div>
            <div className="step-info">
              <span className="step-title">Delivered</span>
              <span className="step-time">~30 min</span>
            </div>
          </div>
        </div>

        {/* Delivery Animation */}
        <div className="delivery-animation">
          <MdDeliveryDining className="delivery-bike" />
        </div>

        {/* Actions */}
        <div className="success-actions">
          <Link to="/" className="success-btn primary">
            Order More Food
          </Link>
          <Link to="/orders" className="success-btn secondary">
            Track My Order
          </Link>
        </div>
      </div>
    </div>
  );
}

export default OrderSuccess;