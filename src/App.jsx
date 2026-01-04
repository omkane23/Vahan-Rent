// ============================================
// App.jsx - Main Application File
// ============================================

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Import pages (create separate files for each)
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import CarListing from './pages/CarListing';
import CarDetails from './pages/CarDetails';
import Tracking from './pages/Tracking';
import Profile from './pages/Profile';
import Booking from './pages/Booking';

// Import components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userType, setUserType] = useState('renter'); // 'owner' or 'renter'

  return (
    <Router>
      <div className="app">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          
          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={isAuthenticated ? <Dashboard /> : <Navigate to="/" />}
          />
          <Route
            path="/cars"
            element={isAuthenticated ? <CarListing /> : <Navigate to="/" />}
          />
          <Route
            path="/cars/:id"
            element={isAuthenticated ? <CarDetails /> : <Navigate to="/" />}
          />
          <Route
            path="/booking/:id"
            element={isAuthenticated ? <Booking /> : <Navigate to="/" />}
          />
          <Route
            path="/tracking"
            element={isAuthenticated ? <Tracking /> : <Navigate to="/" />}
          />
          <Route
            path="/profile"
            element={isAuthenticated ? <Profile /> : <Navigate to="/" />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

