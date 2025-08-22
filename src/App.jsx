import React, { useState, useEffect } from 'react';
import HealixLanding from './components/landing';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import HomePage from './components/home';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [userData, setUserData] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check for existing session on app load
  useEffect(() => {
    const savedUserData = localStorage.getItem('healixUserData');
    const savedLoginStatus = localStorage.getItem('healixIsLoggedIn');
    
    if (savedUserData && savedLoginStatus === 'true') {
      setUserData(JSON.parse(savedUserData));
      setIsLoggedIn(true);
      setCurrentPage('home');
    }
  }, []);

  // Navigation handlers
  const handleGetStarted = () => {
    setCurrentPage('login');
  };

  const handleSwitchToSignup = () => {
    setCurrentPage('signup');
  };

  const handleSwitchToLogin = () => {
    setCurrentPage('login');
  };

  const handleLogin = (loginData) => {
    // In a real app, you would validate credentials with your backend
    // For now, we'll simulate successful login
    
    // Mock validation - you can replace this with actual API call
    if (loginData.email && loginData.password) {
      const user = {
        email: loginData.email,
        petName: 'Buddy', // This would come from your database
        loginTime: new Date().toISOString()
      };
      
      setUserData(user);
      setIsLoggedIn(true);
      setCurrentPage('home');
      
      // Save to localStorage for session persistence
      localStorage.setItem('healixUserData', JSON.stringify(user));
      localStorage.setItem('healixIsLoggedIn', 'true');
      
      console.log('Login successful:', user);
    } else {
      alert('Invalid credentials. Please try again.');
    }
  };

  const handleSignup = (signupData) => {
    // In a real app, you would create the account in your backend
    // For now, we'll simulate successful signup
    
    if (signupData.email && signupData.password && signupData.petName) {
      const user = {
        email: signupData.email,
        petName: signupData.petName,
        signupTime: new Date().toISOString()
      };
      
      setUserData(user);
      setIsLoggedIn(true);
      setCurrentPage('home');
      
      // Save to localStorage for session persistence
      localStorage.setItem('healixUserData', JSON.stringify(user));
      localStorage.setItem('healixIsLoggedIn', 'true');
      
      console.log('Signup successful:', user);
    } else {
      alert('Please fill in all required fields.');
    }
  };

  const handleLogout = () => {
    setUserData(null);
    setIsLoggedIn(false);
    setCurrentPage('landing');
    
    // Clear localStorage
    localStorage.removeItem('healixUserData');
    localStorage.removeItem('healixIsLoggedIn');
    
    console.log('User logged out');
  };

  // Render the appropriate page based on current state
  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'landing':
        return <HealixLanding onGetStarted={handleGetStarted} />;
      
      case 'login':
        return (
          <LoginPage 
            onLogin={handleLogin}
            onSwitchToSignup={handleSwitchToSignup}
          />
        );
      
      case 'signup':
        return (
          <SignupPage 
            onSignup={handleSignup}
            onSwitchToLogin={handleSwitchToLogin}
          />
        );
      
      case 'home':
        return (
          <HomePage 
            userData={userData}
            onLogout={handleLogout}
          />
        );
      
      default:
        return <HealixLanding onGetStarted={handleGetStarted} />;
    }
  };

  return (
    <div className="App">
      {renderCurrentPage()}
    </div>
  );
}

export default App;