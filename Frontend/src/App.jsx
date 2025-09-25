import React, { useState } from 'react'
import './App.css'
import LandingPage from './pages/LandingPage'
import LoginSignup from './pages/LoginSignup'
import AdminDashboard from './pages/AdminDashboard'
import AlumniDashboard from './pages/AlumniDashboard'
import StudentDashboard from './pages/StudentDashboard'
import About from './pages/About'
import Events from './pages/Events'
import SuccessStories from './pages/SuccessStories'
import Stats from './pages/Stats'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

function App() {
  // User state for authentication
  const [user, setUser] = useState(null);
  // const [user, setUser] = useState({ id: 1, name: 'John Doe', role: 'admin', avatar: 'https://via.placeholder.com/40' });
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [currentPage, setCurrentPage] = useState('landing');

  // Mock user for testing - uncomment one of these to test different roles
  // const [user, setUser] = useState({ id: 1, name: 'John Doe', role: 'admin', avatar: 'https://via.placeholder.com/40' });
  // const [user, setUser] = useState({ id: 2, name: 'Jane Smith', role: 'student', avatar: 'https://via.placeholder.com/40' });
  // const [user, setUser] = useState({ id: 3, name: 'Mike Johnson', role: 'alumni', avatar: 'https://via.placeholder.com/40' });

  const handleLoginClick = () => {
    setShowLoginModal(true);
  };

  const handleCloseLogin = () => {
    setShowLoginModal(false);
  };

  const handleLogin = (userData) => {
    setUser(userData);
    setShowLoginModal(false);

    // Navigate to appropriate dashboard based on user role
    if (userData.role === 'admin') {
      setCurrentPage('admin-dashboard');
    } else if (userData.role === 'alumni') {
      setCurrentPage('alumni-dashboard');
    } else if (userData.role === 'student') {
      setCurrentPage('student-dashboard');
    }

    console.log('User logged in:', userData);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('landing');
    console.log('User logged out');
  };

  const handleNavigation = (page) => {
    setCurrentPage(page);
  };

  const renderCurrentPage = () => {
    // Handle navigation for public pages
    switch (currentPage) {
      case 'about':
        return <About />;
      case 'events':
        return <Events />;
      case 'success-stories':
        return <SuccessStories />;
      case 'stats':
        return <Stats />;
      default:
        break;
    }

    if (!user && currentPage === 'landing') {
      return <LandingPage onLoginClick={handleLoginClick} onNavigate={handleNavigation} />;
    }

    if (user) {
      switch (user.role) {
        case 'admin':
          return <AdminDashboard user={user} onLogout={handleLogout} />;
        case 'alumni':
          return <AlumniDashboard user={user} onLogout={handleLogout} />;
        case 'student':
          return <StudentDashboard user={user} onLogout={handleLogout} />;
        default:
          return <LandingPage onLoginClick={handleLoginClick} onNavigate={handleNavigation} />;
      }
    }

    return <LandingPage onLoginClick={handleLoginClick} onNavigate={handleNavigation} />;
  };

  const shouldShowNavbarFooter = !user || currentPage === 'landing' || ['about', 'events', 'success-stories', 'stats'].includes(currentPage);

  return (
    <div className="App">
      {shouldShowNavbarFooter && (
        <Navbar
          user={user}
          onLoginClick={handleLoginClick}
          onLogout={handleLogout}
          onNavigate={handleNavigation}
        />
      )}

      <main className={shouldShowNavbarFooter ? "main-content" : "dashboard-content"}>
        {renderCurrentPage()}
      </main>

      {shouldShowNavbarFooter && <Footer />}

      {/* Login/Signup Modal */}
      {showLoginModal && (
        <LoginSignup
          onLogin={handleLogin}
          onClose={handleCloseLogin}
        />
      )}
    </div>
  )
}

export default App
