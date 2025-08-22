import React, { useState } from 'react';
import './auth.css';
import logo from '../assets/logo.png';

const LoginPage = ({ onLogin, onSwitchToSignup }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear errors when user starts typing
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    }
    
    return newErrors;
  };

  const handleLogin = () => {
    const formErrors = validateForm();
    
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    // Call the parent component's login handler
    onLogin(formData);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  return (
    <div className="healix-container">
       <div className="logo">
         <img src={logo} alt="Healix Logo" />
       </div>
      
      <div className="auth-container">
        <h2 className="auth-title">Welcome Back</h2>
        <p className="auth-subtitle">Sign in to continue tracking your pet's health</p>
        
        <div className="auth-form">
          <div className="input-group">
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleInputChange}
              onKeyPress={handleKeyPress}
              className={`auth-input ${errors.email ? 'error' : ''}`}
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>
          
          <div className="input-group">
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleInputChange}
              onKeyPress={handleKeyPress}
              className={`auth-input ${errors.password ? 'error' : ''}`}
            />
            {errors.password && <span className="error-message">{errors.password}</span>}
          </div>
          
          <button 
            onClick={handleLogin} 
            className="auth-button"
            disabled={!formData.email || !formData.password}
          >
            <span>SIGN IN</span>
            <div className="button-shine"></div>
          </button>
        </div>
        
        <p className="auth-switch">
          Don't have an account?{' '}
          <button 
            className="switch-button"
            onClick={onSwitchToSignup}
          >
            Sign up here
          </button>
        </p>
        
        <div className="auth-footer">
          <button className="forgot-password">
            Forgot Password?
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;