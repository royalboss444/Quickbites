import React, { useState, useEffect } from 'react';
import { Link, useNavigate, NavLink } from 'react-router-dom';
import { FiShoppingCart, FiUser, FiMenu, FiX, FiSearch, FiLogOut, FiAward } from 'react-icons/fi';
import { MdDeliveryDining } from 'react-icons/md';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useLoyalty } from '../context/LoyaltyContext';
import LoyaltyCard from './LoyaltyCard';
import NotificationCenter from './NotificationCenter';
import LanguageSelector from './LanguageSelector';
import './Navbar.css';

function Navbar() {
  const { totalItems } = useCart();
  const { isLoggedIn, user, logout } = useAuth();
  const { points, tier } = useLoyalty();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/login');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${searchQuery}`);
      setSearchQuery('');
      setMenuOpen(false);
    }
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">

        <Link to="/" className="navbar-logo" onClick={() => setMenuOpen(false)}>
          <MdDeliveryDining className="logo-icon" />
          <span className="logo-text">Quick<span className="logo-highlight">Bite</span></span>
        </Link>

        <form className="navbar-search-desktop" onSubmit={handleSearch}>
          <FiSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search for restaurants or food..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>

        <div className={`navbar-links-wrapper ${menuOpen ? 'active' : ''}`}>
          <form className="navbar-search-mobile" onSubmit={handleSearch}>
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search food..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>

          <ul className="navbar-links-list">
            <li>
              <NavLink to="/" className="nav-link" onClick={() => setMenuOpen(false)}>Home</NavLink>
            </li>
            <li>
              <NavLink to="/search?q=" className="nav-link" onClick={() => setMenuOpen(false)}>Restaurants</NavLink>
            </li>
          </ul>

          <div className="navbar-actions">
            <LanguageSelector />
            <NotificationCenter />
            <Link to="/cart" className="nav-link cart-link" onClick={() => setMenuOpen(false)}>
              <FiShoppingCart />
              <span>Cart</span>
              {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
            </Link>

            {/* ✅ Login hai toh Logout dikho, nahi toh Login button */}
            {isLoggedIn ? (
              <div className="user-info-line">
                <FiUser className="user-avatar" />
                <span className="user-email">{user?.email}</span>
                <Link to="/orders" className="nav-link orders-link" onClick={() => setMenuOpen(false)}>My Orders</Link>
                <button className="logout-btn" onClick={handleLogout}>
                  <FiLogOut />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <Link to="/login" className="nav-link login-btn" onClick={() => setMenuOpen(false)}>
                <FiUser />
                <span>Login</span>
              </Link>
            )}
          </div>
        </div>

        <div className="mobile-menu-icons">
          <Link to="/cart" className="mobile-cart-icon">
            <FiShoppingCart />
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </Link>
          <button className="menu-toggle-btn" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;