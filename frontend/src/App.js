import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Registration from './components/Registration';
import Login from './components/Login';
import MyBookings from './components/MyBookings';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return <div>Loading...</div>;
  }
  
  return isAuthenticated ? children : <Navigate to="/login" />;
};

// Main App Component
function AppContent() {
  const { isAuthenticated, logout } = useAuth();

  return (
    <div className='app'>
      <nav className='navbar'>
        <div className='logo'>Travel Booking</div>
        <div className='nav-links'>
          <Link to='/' className='nav-link'>Home</Link>
          {isAuthenticated ? (
            <>
              <Link to='/dashboard' className='nav-link'>Dashboard</Link>
              <Link to='/mybookings' className='nav-link'>My Bookings</Link>
              <button className='nav-link' onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link to='/login' className='nav-link'>Login</Link>
              <Link to='/register' className='nav-link'>Register</Link>
            </>
          )}
        </div>
      </nav>

      <main>
        <Routes>
          <Route path="/" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Registration />} />
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
                    <Route 
            path="/mybookings" 
            element={
              <ProtectedRoute>
                <MyBookings />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </main>

      <footer className='footer'>
        <p>&copy; 2023 Travel Booking. All rights reserved.</p>
      </footer>
    </div>
  );
}

// Root App Component with AuthProvider
function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
