import React, { useState, useEffect } from 'react';
import { bookingAPI } from '../utils/api';

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);
        const response = await bookingAPI.getMyBookings();
        
        // Transform backend data to match frontend format
        const formattedBookings = response.data.data.map(booking => ({
          id: booking._id,
          destination: booking.destination || 'Not specified',
          checkIn: new Date(booking.bookingDate).toISOString().split('T')[0],
          checkOut: '', // Calculate checkout based on booking duration if available
          guests: booking.guests || 1,
          status: booking.status.charAt(0).toUpperCase() + booking.status.slice(1),
          totalPrice: booking.totalPrice ? `$${booking.totalPrice.toFixed(2)}` : 'N/A'
        }));
        
        setBookings(formattedBookings);
        setError('');
      } catch (err) {
        console.error('Error fetching bookings:', err);
        setError('Failed to load your bookings. Please try again later.');
        setBookings([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const getStatusColor = (status) => {
    switch(status) {
      case 'Confirmed': return '#28a745';
      case 'Pending': return '#ffc107';
      case 'Cancelled': return '#dc3545';
      default: return '#6c757d';
    }
  };

  // Function to handle booking cancellation
  const handleCancelBooking = async (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await bookingAPI.updateBooking(bookingId, { status: 'cancelled' });
        
        // Update the local state to reflect the cancellation
        setBookings(bookings.map(booking => 
          booking.id === bookingId 
            ? { ...booking, status: 'Cancelled' } 
            : booking
        ));
      } catch (err) {
        console.error('Error cancelling booking:', err);
        alert('Failed to cancel booking. Please try again.');
      }
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>My Bookings</h2>
      
      {loading ? (
        <div className='card' style={{ padding: '2rem', textAlign: 'center' }}>
          <p>Loading your bookings...</p>
        </div>
      ) : error ? (
        <div className='card' style={{ padding: '2rem', textAlign: 'center', backgroundColor: '#f8d7da', color: '#721c24' }}>
          <p>{error}</p>
          <button 
            className='btn btn-primary' 
            onClick={() => window.location.reload()}
            style={{ marginTop: '1rem' }}
          >
            Try Again
          </button>
        </div>
      ) : bookings.length === 0 ? (
        <div className='card' style={{ padding: '2rem', textAlign: 'center' }}>
          <p>You don't have any bookings yet.</p>
          <button className='btn btn-primary'>Book Now</button>
        </div>
      ) : (
        <div className='grid-container' style={{ marginTop: '1.5rem' }}>
          {bookings.map(booking => (
            <div key={booking.id} className='card' style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ margin: 0 }}>{booking.destination}</h3>
                <span style={{ 
                  padding: '0.25rem 0.75rem', 
                  borderRadius: '20px', 
                  backgroundColor: getStatusColor(booking.status),
                  color: 'white',
                  fontSize: '0.8rem',
                  fontWeight: 'bold'
                }}>
                  {booking.status}
                </span>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
                <div>
                  <p style={{ margin: '0', color: '#666', fontSize: '0.9rem' }}>Check-in</p>
                  <p style={{ margin: '0', fontWeight: 'bold' }}>{booking.checkIn}</p>
                </div>
                <div>
                  <p style={{ margin: '0', color: '#666', fontSize: '0.9rem' }}>Check-out</p>
                  <p style={{ margin: '0', fontWeight: 'bold' }}>{booking.checkOut}</p>
                </div>
                <div>
                  <p style={{ margin: '0', color: '#666', fontSize: '0.9rem' }}>Guests</p>
                  <p style={{ margin: '0', fontWeight: 'bold' }}>{booking.guests}</p>
                </div>
                <div>
                  <p style={{ margin: '0', color: '#666', fontSize: '0.9rem' }}>Total Price</p>
                  <p style={{ margin: '0', fontWeight: 'bold' }}>{booking.totalPrice}</p>
                </div>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem', gap: '0.5rem' }}>
                {booking.status !== 'Cancelled' && (
                  <button 
                    className='btn btn-accent' 
                    style={{ fontSize: '0.9rem' }}
                    onClick={() => handleCancelBooking(booking.id)}
                  >
                    Cancel
                  </button>
                )}
                <button className='btn btn-primary' style={{ fontSize: '0.9rem' }}>View Details</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyBookings;
