import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { ThemeProvider } from './context/ThemeContext';
import { LoyaltyProvider } from './context/LoyaltyContext';
import { ReferralProvider } from './context/ReferralContext';
import { NotificationProvider } from './context/NotificationContext';
import { LanguageProvider } from './context/LanguageContext';
import { ReviewProvider } from './context/ReviewContext';
import { LocationProvider } from './context/LocationContext';
import { PaymentProvider } from './context/PaymentContext';
import { AIProvider } from './context/AIContext';
import { GamificationProvider } from './context/GamificationContext';
import { motion, AnimatePresence } from 'framer-motion';
import './styles/theme.css';
import * as serviceWorker from './serviceWorker';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import CustomCursor from './components/CustomCursor';
import ThemeToggle from './components/ThemeToggle';

// Pages
import Home from './pages/Home';
import RestaurantMenu from './pages/RestaurantMenu';
import CartPage from './pages/CartPage';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Signup from './pages/Signup';
import OrderSuccess from './pages/OrderSuccess';
import SearchResults from './pages/SearchResults';
import OrderHistory from './pages/OrderHistory';

// Global Styles
import './App.css';

// Ye function page transition ke liye zaroori hai
function AnimatedRoutes() {
  const location = useLocation();

  // Page animation variants
  const pageVariants = {
    initial: {
      opacity: 0,
      y: 20,
    },
    in: {
      opacity: 1,
      y: 0,
    },
    out: {
      opacity: 0,
      y: -20,
    },
  };

  const pageTransition = {
    type: 'tween',
    ease: 'anticipate',
    duration: 0.5,
  };

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <motion.div initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition}>
              <Home />
            </motion.div>
          }
        />
        <Route
          path="/restaurant/:id"
          element={
            <motion.div initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition}>
              <RestaurantMenu />
            </motion.div>
          }
        />
        <Route path="/cart" element={<motion.div initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition}><CartPage /></motion.div>} />
        <Route path="/checkout" element={<motion.div initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition}><Checkout /></motion.div>} />
        <Route path="/login" element={<motion.div initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition}><Login /></motion.div>} />
        <Route path="/signup" element={<motion.div initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition}><Signup /></motion.div>} />
        <Route path="/order-success" element={<motion.div initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition}><OrderSuccess /></motion.div>} />
        <Route path="/search" element={<motion.div initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition}><SearchResults /></motion.div>} />
        <Route path="/orders" element={<motion.div initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition}><OrderHistory /></motion.div>} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <LoyaltyProvider>
          <ReferralProvider>
            <NotificationProvider>
              <AuthProvider>
                <CartProvider>
                  <ReviewProvider>
                    <LocationProvider>
                      <PaymentProvider>
                        <AIProvider>
                          <GamificationProvider>
                            <Router>
                              <div className="App">
                                <CustomCursor />
                                <ScrollToTop />
                                <ThemeToggle />
                                <Navbar />
                                <main>
                                  <AnimatedRoutes />
                                </main>
                                <Footer />
                              </div>
                            </Router>
                          </GamificationProvider>
                        </AIProvider>
                      </PaymentProvider>
                    </LocationProvider>
                  </ReviewProvider>
                </CartProvider>
              </AuthProvider>
            </NotificationProvider>
          </ReferralProvider>
        </LoyaltyProvider>
      </ThemeProvider>
    </LanguageProvider>
  );
}

export default App;

// Register service worker and setup PWA
serviceWorker.register();
serviceWorker.setupInstallPrompt();