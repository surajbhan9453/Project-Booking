import React, { useEffect, useState } from 'react';
import { bookingAPI } from '../utils/api';

const Bookings = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await bookingAPI.getMyBookings();
        const data = (res.data?.data || []).map((b) => ({
          id: b._id,
          destination: b.destination || 'N/A',
          bookingDate: b.bookingDate ? new Date(b.bookingDate).toLocaleDateString() : 'N/A',
          guests: b.guests ?? 'N/A',
          status: b.status ? b.status.charAt(0).toUpperCase() + b.status.slice(1) : 'N/A',
          totalPrice: typeof b.totalPrice === 'number' ? `$${b.totalPrice.toFixed(2)}` : 'N/A',
        }));
        setRows(data);
        setError('');
      } catch (e) {
        console.error(e);
        setError('Failed to fetch bookings.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div style={{ padding: '2rem' }}>
        <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '2rem' }}>
        <div className="card" style={{ padding: '2rem', color: '#721c24', background: '#f8d7da' }}>{error}</div>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Bookings</h2>
      <div className="card" style={{ padding: '1rem', overflowX: 'auto' }}>
        <table className="table" style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left', padding: '8px', borderBottom: '1px solid #ddd' }}>Destination</th>
              <th style={{ textAlign: 'left', padding: '8px', borderBottom: '1px solid #ddd' }}>Booking Date</th>
              <th style={{ textAlign: 'left', padding: '8px', borderBottom: '1px solid #ddd' }}>Guests</th>
              <th style={{ textAlign: 'left', padding: '8px', borderBottom: '1px solid #ddd' }}>Status</th>
              <th style={{ textAlign: 'left', padding: '8px', borderBottom: '1px solid #ddd' }}>Total Price</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', padding: '1rem' }}>No bookings found.</td>
              </tr>
            ) : (
              rows.map((r) => (
                <tr key={r.id}>
                  <td style={{ padding: '8px', borderBottom: '1px solid #f0f0f0' }}>{r.destination}</td>
                  <td style={{ padding: '8px', borderBottom: '1px solid #f0f0f0' }}>{r.bookingDate}</td>
                  <td style={{ padding: '8px', borderBottom: '1px solid #f0f0f0' }}>{r.guests}</td>
                  <td style={{ padding: '8px', borderBottom: '1px solid #f0f0f0' }}>{r.status}</td>
                  <td style={{ padding: '8px', borderBottom: '1px solid #f0f0f0' }}>{r.totalPrice}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Bookings;
