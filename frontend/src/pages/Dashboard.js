import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const userName = user?.name || user?.fullName || user?.username || user?.email || 'User';

  return (
    <div style={{ padding: '2rem' }}>
      <div className="card" style={{ padding: '2rem' }}>
        <h2 style={{ marginTop: 0 }}>Welcome, {userName}</h2>
        <p style={{ color: '#666' }}>You are now logged in.</p>
        <div style={{ marginTop: '1.5rem' }}>
          <button className="btn btn-primary" onClick={() => navigate('/mybookings')}>
            My Bookings
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
