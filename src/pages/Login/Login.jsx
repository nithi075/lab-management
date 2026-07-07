import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaMicroscope,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaUserShield,
  FaChalkboardTeacher,
  FaUserGraduate
} from 'react-icons/fa';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'admin'
  });
  const [isLoading, setIsLoading] = useState(false);

  const roles = [
    { id: 'admin', label: 'Admin', icon: <FaUserShield />, description: 'Full system access' },
    { id: 'faculty', label: 'Faculty', icon: <FaChalkboardTeacher />, description: 'Manage experiments' },
    { id: 'student', label: 'Student', icon: <FaUserGraduate />, description: 'View and participate' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate login
    setTimeout(() => {
      setIsLoading(false);
      navigate('/dashboard');
    }, 1500);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="login-page">
      <div className="login-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="grid-pattern"></div>
      </div>

      <motion.div
        className="login-container"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="login-left">
          <Link to="/" className="login-logo">
            <motion.div
              className="logo-icon"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <FaMicroscope />
            </motion.div>
            <span className="logo-text">Lab<span className="highlight">Manager</span></span>
          </Link>

          <div className="login-welcome">
            <h1>Welcome Back!</h1>
            <p>Sign in to access your laboratory dashboard and manage your research activities.</p>
          </div>

          <div className="login-features">
            <div className="feature-item">
              <div className="feature-dot"></div>
              <span>Track equipment in real-time</span>
            </div>
            <div className="feature-item">
              <div className="feature-dot"></div>
              <span>Manage experiments efficiently</span>
            </div>
            <div className="feature-item">
              <div className="feature-dot"></div>
              <span>Generate detailed reports</span>
            </div>
          </div>
        </div>

        <div className="login-right">
          <motion.div
            className="login-form-wrapper"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="form-header">
              <h2>Sign In</h2>
              <p>Enter your credentials to continue</p>
            </div>

            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <div className="input-wrapper">
                  <span className="input-icon"><FaEnvelope /></span>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="input-field"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <div className="input-wrapper">
                  <span className="input-icon"><FaLock /></span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    className="input-field"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label>Select Role</label>
                <div className="role-selector">
                  {roles.map((role) => (
                    <motion.div
                      key={role.id}
                      className={`role-option ${formData.role === role.id ? 'active' : ''}`}
                      onClick={() => setFormData({ ...formData, role: role.id })}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="role-icon">{role.icon}</div>
                      <div className="role-info">
                        <span className="role-label">{role.label}</span>
                        <span className="role-desc">{role.description}</span>
                      </div>
                      {formData.role === role.id && (
                        <motion.div
                          className="role-check"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                        >
                          <span>✓</span>
                        </motion.div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="form-options">
                <label className="remember-me">
                  <input type="checkbox" />
                  <span className="checkmark"></span>
                  Remember me
                </label>
                <a href="#" className="forgot-password">Forgot Password?</a>
              </div>

              <motion.button
                type="submit"
                className="btn-login"
                disabled={isLoading}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                {isLoading ? (
                  <span className="loading-spinner"></span>
                ) : (
                  <>
                    Sign In
                    <span className="btn-arrow">→</span>
                  </>
                )}
              </motion.button>
            </form>

            <div className="form-footer">
              <p>Don't have an account? <Link to="/login" className="signup-link">Create Account</Link></p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
