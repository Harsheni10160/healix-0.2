import React, { useState, useEffect } from 'react';
import './landing.css'; 
import logo from '../assets/logo.png'; 

const HealixLanding = ({ onGetStarted }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleGetStarted = () => {
    // Call the parent component's handler to navigate to login page
    if (onGetStarted) {
      onGetStarted();
    } else {
      // Fallback if no handler provided
      console.log('Get Started clicked!');
    }
  };

  return (
    <div className="healix-container">
        <div className='logo'>
            <img src={logo} alt="Healix Logo" />
        </div>

      <div className={`content ${isLoaded ? 'loaded' : ''}`}>
        {/* Pet Illustration - Original Design */}
        <div className="pets-section"></div>

        {/* Brand Name */}
        <h1 className="brand-name">HEALIX</h1>
        
        {/* Tagline */}
        <p className="tagline">TRACK · TREAT · THRIVE</p>

        {/* CTA Button */}
        <button className="cta-button" onClick={handleGetStarted}>
          <span>GET STARTED</span>
          <div className="button-shine"></div>
        </button>
      </div>
    </div>
  );
};

export default HealixLanding;