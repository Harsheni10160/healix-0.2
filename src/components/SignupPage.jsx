import React, { useState } from 'react';
import './auth.css'; 
import logo from '../assets/logo.png';

const SignupPage = ({ onSignup, onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    petName: '',
    password: '',
    confirmPassword: ''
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
    
    if (!formData.petName) {
      newErrors.petName = 'Pet name is required';
    } else if (formData.petName.length < 2) {
      newErrors.petName = 'Pet name must be at least 2 characters';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    return newErrors;
  };

  const handleSignup = () => {
    const formErrors = validateForm();
    
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    // Call the parent component's signup handler
    onSignup(formData);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSignup();
    }
  };

  const isFormValid = formData.email && formData.petName && formData.password && formData.confirmPassword;

  return (
    <div className="healix-container">
      <div className="logo">
        <img src={logo} alt="Healix Logo" />
      </div>
      
      <div className="auth-container signup-container">
        <h2 className="auth-title">Join Healix</h2>
        <p className="auth-subtitle">Create your account and start caring for your pet</p>
        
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
              type="text"
              name="petName"
              placeholder="Your Pet's Name"
              value={formData.petName}
              onChange={handleInputChange}
              onKeyPress={handleKeyPress}
              className={`auth-input ${errors.petName ? 'error' : ''}`}
            />
            {errors.petName && <span className="error-message">{errors.petName}</span>}
          </div>
          
          <div className="input-group">
            <input
              type="password"
              name="password"
              placeholder="Create Password"
              value={formData.password}
              onChange={handleInputChange}
              onKeyPress={handleKeyPress}
              className={`auth-input ${errors.password ? 'error' : ''}`}
            />
            {errors.password && <span className="error-message">{errors.password}</span>}
          </div>
          
          <div className="input-group">
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              onKeyPress={handleKeyPress}
              className={`auth-input ${errors.confirmPassword ? 'error' : ''}`}
            />
            {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
          </div>
          
          <button 
            onClick={handleSignup} 
            className="auth-button"
            disabled={!isFormValid}
          >
            <span>CREATE ACCOUNT</span>
            <div className="button-shine"></div>
          </button>
        </div>
        
        <p className="auth-switch">
          Already have an account?{' '}
          <button 
            className="switch-button"
            onClick={onSwitchToLogin}
          >
            Sign in here
          </button>
        </p>
        
        <div className="terms-notice">
          <p>By creating an account, you agree to our Terms of Service and Privacy Policy</p>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;