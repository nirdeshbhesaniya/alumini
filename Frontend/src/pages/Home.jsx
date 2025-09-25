import React from 'react';
import LandingPage from './LandingPage';

// Simple Home component that renders the LandingPage
const Home = ({ onLoginClick, onNavigate }) => {
  return <LandingPage onLoginClick={onLoginClick} onNavigate={onNavigate} />;
};

export default Home;