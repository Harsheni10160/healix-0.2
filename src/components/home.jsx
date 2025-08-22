import React from 'react';
import './home.css';
import logo from '../assets/logo.png';

const HomePage = ({ userData, onLogout }) => {
  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    }
  };

  return (
    <div className="healix-container home-page">
      <div className="home-header">
        <div className="logo">
          <img src={logo} alt="Healix Logo" />
        </div>
        <button className="logout-button" onClick={handleLogout}>
          Logout
        </button>
      </div>
      
      <div className="home-content">
        <h1 className="welcome-title">
          Welcome to Healix! 🐾
        </h1>
        <p className="welcome-message">
          {userData?.petName 
            ? `Ready to track ${userData.petName}'s health journey?` 
            : 'Ready to start tracking your pet\'s health?'}
        </p>
        
        <div className="dashboard-preview">
          <div className="dashboard-card">
            <div className="card-icon">📋</div>
            <h3>Health Records</h3>
            <p>Track vaccinations, medications, and vet visits</p>
            <button className="card-button">View Records</button>
          </div>
          
          <div className="dashboard-card">
            <div className="card-icon">🏃</div>
            <h3>Activity Monitor</h3>
            <p>Log daily activities and exercise</p>
            <button className="card-button">Track Activity</button>
          </div>
          
          <div className="dashboard-card">
            <div className="card-icon">💡</div>
            <h3>Health Insights</h3>
            <p>Get personalized health recommendations</p>
            <button className="card-button">View Insights</button>
          </div>
        </div>
        
        {userData?.petName && (
          <div className="pet-profile-card">
            <div className="pet-avatar">
              <span className="pet-initial">
                {userData.petName.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="pet-info">
              <h3>{userData.petName}'s Profile</h3>
              <p>Your furry friend's health companion</p>
              <button className="profile-button">Manage Profile</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;