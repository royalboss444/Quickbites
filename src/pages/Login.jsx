import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FiMail, FiLock, FiEye, FiEyeOff } from "react-icons/fi";
import { MdDeliveryDining } from "react-icons/md";
import { FcGoogle } from "react-icons/fc";
import { GoogleLogin } from "@react-oauth/google";
import { useAuth } from "../context/AuthContext";
import { api } from "../api";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await api.login(email, password);

      if (data.success || data.token) {
        // Assume data contains token, email, role based on earlier fetch response handling.
        login(data.token, data.email || email, data.role || 'USER');
        navigate("/");
      } else {
        setError(data.message || "❌ Wrong email or password");
      }
    } catch (err) {
      setError("❌ Backend se connect nahi hua");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const data = await api.googleAuth(credentialResponse.credential);
      if (data.success || data.token) {
        login(data.token, data.email, data.role || 'USER');
        navigate("/");
      } else {
        setError(data.message || "Google Login Failed");
      }
    } catch(e) {
      setError("❌ Backend se connect nahi hua");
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
          <h1>Welcome Back!</h1>
          <p>Login karo aur apna favourite khana order karo 🍔</p>
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500"
            alt="Food"
            className="auth-image"
          />
        </div>

        <div className="auth-right">
          <h2 className="auth-title">Login</h2>
          <p className="auth-subtitle">Apne account mein login karo</p>

          <form onSubmit={handleLogin} className="auth-form">
            <div className="auth-input-group">
              <FiMail className="auth-input-icon" />
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="auth-input-group">
              <FiLock className="auth-input-icon" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>

            {error && <p className="auth-error">{error}</p>}

            <div className="auth-options">
              <label className="remember-me">
                <input type="checkbox" /> Remember me
              </label>
              <a href="#" className="forgot-password">Forgot Password?</a>
            </div>

            <button type="submit" className="auth-submit-btn" disabled={loading}>
              {loading ? "Login ho raha hai..." : "Login"}
            </button>

            <div className="auth-divider"><span>OR</span></div>

            <div className="google-btn-wrapper" style={{ display: 'flex', justifyContent: 'center' }}>
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => setError('Google Login Failed')}
              />
            </div>
          </form>

          <p className="auth-switch">
            Account nahi hai? <Link to="/signup">Sign Up karo</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;