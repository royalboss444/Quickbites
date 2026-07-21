import React from 'react';
import { Link } from 'react-router-dom';
import { MdDeliveryDining } from 'react-icons/md';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand */}
        <div className="footer-brand">
          <div className="footer-logo">
            <MdDeliveryDining className="footer-logo-icon" />
            <span>Quick<span className="highlight">Bite</span></span>
          </div>
          <p className="footer-tagline">
            Delivering happiness at your doorstep. Fast, fresh, and delicious food from your favorite restaurants.
          </p>
          <div className="footer-social">
            <a href="#"><FaFacebook /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaYoutube /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/search?q=">All Restaurants</Link>
          <Link to="/cart">My Cart</Link>
          <Link to="/login">Login</Link>
          <Link to="/signup">Sign Up</Link>
        </div>

        {/* Cuisines */}
        <div className="footer-links">
          <h4>Popular Cuisines</h4>
          <Link to="/search?q=pizza">Pizza</Link>
          <Link to="/search?q=burger">Burger</Link>
          <Link to="/search?q=biryani">Biryani</Link>
          <Link to="/search?q=chinese">Chinese</Link>
          <Link to="/search?q=south indian">South Indian</Link>
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <h4>Contact Us</h4>
          <p><FiMapPin /> Delhi, India</p>
          <p><FiPhone /> +91 98765 43210</p>
          <p><FiMail /> support@quickbite.com</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2024 QuickBite. All rights reserved. Made with ❤️ in India</p>
      </div>
    </footer>
  );
}

export default Footer;