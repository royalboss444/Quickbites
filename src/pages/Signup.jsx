import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiUser, FiMail, FiLock, FiPhone, FiEye, FiEyeOff } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import { GoogleLogin } from '@react-oauth/google';
import { MdDeliveryDining } from 'react-icons/md';
import { useAuth } from '../context/AuthContext';
import { api } from '../api';
import './Login.css';

function Signup() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    if (!formData.password) newErrors.password = 'Password is required';
    if (formData.password.length < 6) newErrors.password = 'Password must be 6+ characters';
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      try {
        const data = await api.register({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          password: formData.password
        });

        if (data.success || data.message === "User registered successfully") {
          alert('Account Created Successfully! 🎉');
          navigate('/login');
        } else {
          alert(data.message || 'Signup failed, try again!');
        }

      } catch (error) {
        alert('Backend se connect nahi hua!');
      }
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const data = await api.googleAuth(credentialResponse.credential);
      if (data.success || data.token) {
        login(data.token, data.email, data.role || 'USER');
        navigate("/");
      } else {
        alert(data.message || "Google Login Failed");
      }
    } catch(e) {
      alert("Backend se connect nahi hua");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-left">
          <div className="auth-brand">
            <MdDeliveryDining className="auth-logo-icon" />
            <h2>Quick<span>Bite</span></h2>
          </div>
          <h1>Join QuickBite!</h1>
          <p>Create an account and start ordering delicious food 🍔</p>
          <img
            src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500"
            alt="Food"
            className="auth-image"
          />
        </div>

        <div className="auth-right">
          <h2 className="auth-title">Sign Up</h2>
          <p className="auth-subtitle">Create your free account</p>

          <form onSubmit={handleSignup} className="auth-form">
            <div className="auth-input-group">
              <FiUser className="auth-input-icon" />
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            {errors.name && <span className="auth-error">{errors.name}</span>}

            <div className="auth-input-group">
              <FiMail className="auth-input-icon" />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            {errors.email && <span className="auth-error">{errors.email}</span>}

            <div className="auth-input-group">
              <FiPhone className="auth-input-icon" />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                maxLength="10"
              />
            </div>
            {errors.phone && <span className="auth-error">{errors.phone}</span>}

            <div className="auth-input-group">
              <FiLock className="auth-input-icon" />
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Password (6+ characters)"
                value={formData.password}
                onChange={handleChange}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
            {errors.password && <span className="auth-error">{errors.password}</span>}

            <div className="auth-input-group">
              <FiLock className="auth-input-icon" />
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </div>
            {errors.confirmPassword && <span className="auth-error">{errors.confirmPassword}</span>}

            <button type="submit" className="auth-submit-btn">
              Create Account
            </button>

            <div className="auth-divider">
              <span>OR</span>
            </div>

            <div className="google-btn-wrapper" style={{ display: 'flex', justifyContent: 'center' }}>
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => alert('Google Login Failed')}
              />
            </div>
          </form>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;