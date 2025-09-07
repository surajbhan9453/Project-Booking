import React, { useState } from 'react';
import { bookingAPI } from '../utils/api';

function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    destination: '',
    checkIn: '',
    checkOut: '',
    guests: 1,
    roomType: 'standard',
    specialRequests: ''
  });
  
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitMessage, setSubmitMessage] = useState({ type: '', text: '' });
  
  const validateForm = () => {
    let tempErrors = {};
    if (!formData.name) tempErrors.name = 'Name is required';
    if (!formData.email) tempErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) tempErrors.email = 'Email is invalid';
    if (!formData.phone) tempErrors.phone = 'Phone is required';
    if (!formData.destination) tempErrors.destination = 'Please select a destination';
    if (!formData.checkIn) tempErrors.checkIn = 'Check-in date is required';
    if (!formData.checkOut) tempErrors.checkOut = 'Check-out date is required';
    else if (new Date(formData.checkOut) <= new Date(formData.checkIn)) tempErrors.checkOut = 'Check-out date must be after check-in date';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: null
      });
    }
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitMessage({ type: '', text: '' });
    
    if (validateForm()) {
      setLoading(true);
      try {
        // Convert form data to match backend model
        const bookingData = {
          bookingDate: formData.checkIn,
          startTime: '10:00', // Default check-in time
          endTime: '10:00',   // Default check-out time for the checkout date
          totalPrice: calculatePrice(),
          notes: formData.specialRequests,
          destination: formData.destination,
          guests: formData.guests,
          roomType: formData.roomType,
          contactInfo: {
            name: formData.name,
            email: formData.email,
            phone: formData.phone
          }
        };
        
        const response = await bookingAPI.createBooking(bookingData);
        setSubmitMessage({ 
          type: 'success', 
          text: 'Booking submitted successfully! Your booking ID is: ' + response.data.data._id 
        });
        
        // Reset form after successful submission
        setFormData({
          name: '',
          email: '',
          phone: '',
          destination: '',
          checkIn: '',
          checkOut: '',
          guests: 1,
          roomType: 'standard',
          specialRequests: ''
        });
      } catch (error) {
        console.error('Booking error:', error);
        setSubmitMessage({ 
          type: 'error', 
          text: error.response?.data?.message || 'Failed to submit booking. Please try again.' 
        });
      } finally {
        setLoading(false);
      }
    }
  };
  
  // Simple price calculation function
  const calculatePrice = () => {
    const basePrice = 100;
    const roomPrices = {
      'standard': 1,
      'deluxe': 1.5,
      'suite': 2,
      'villa': 3
    };
    
    const checkInDate = new Date(formData.checkIn);
    const checkOutDate = new Date(formData.checkOut);
    const nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24)) || 1;
    
    return basePrice * roomPrices[formData.roomType] * formData.guests * nights;
  };
  
  return (
    <div className='card' style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2>Book Your Stay</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
          <div className='form-group'>
            <label className='form-label'>Full Name</label>
            <input
              type='text'
              name='name'
              className='form-input'
              value={formData.name}
              onChange={handleChange}
              placeholder='John Doe'
              style={{borderColor: errors.name ? 'red' : ''}}
            />
            {errors.name && <div style={{color: 'red', fontSize: '0.8rem', marginTop: '0.25rem'}}>{errors.name}</div>}
          </div>
          
          <div className='form-group'>
            <label className='form-label'>Email</label>
            <input
              type='email'
              name='email'
              className='form-input'
              value={formData.email}
              onChange={handleChange}
              placeholder='john@example.com'
              style={{borderColor: errors.email ? 'red' : ''}}
            />
            {errors.email && <div style={{color: 'red', fontSize: '0.8rem', marginTop: '0.25rem'}}>{errors.email}</div>}
          </div>
          
          <div className='form-group'>
            <label className='form-label'>Phone Number</label>
            <input
              type='tel'
              name='phone'
              className='form-input'
              value={formData.phone}
              onChange={handleChange}
              placeholder='+1 (123) 456-7890'
              style={{borderColor: errors.phone ? 'red' : ''}}
            />
            {errors.phone && <div style={{color: 'red', fontSize: '0.8rem', marginTop: '0.25rem'}}>{errors.phone}</div>}
          </div>
          
          <div className='form-group'>
            <label className='form-label'>Destination</label>
            <select
              name='destination'
              className='form-input'
              value={formData.destination}
              onChange={handleChange}
              style={{borderColor: errors.destination ? 'red' : ''}}
            >
              <option value=''>Select a destination</option>
              <option value='beach'>Luxury Beach Resort</option>
              <option value='mountain'>Mountain Retreat</option>
              <option value='city'>City Adventure</option>
            </select>
            {errors.destination && <div style={{color: 'red', fontSize: '0.8rem', marginTop: '0.25rem'}}>{errors.destination}</div>}
          </div>
          
          <div className='form-group'>
            <label className='form-label'>Check-in Date</label>
            <input
              type='date'
              name='checkIn'
              className='form-input'
              value={formData.checkIn}
              onChange={handleChange}
              style={{borderColor: errors.checkIn ? 'red' : ''}}
            />
            {errors.checkIn && <div style={{color: 'red', fontSize: '0.8rem', marginTop: '0.25rem'}}>{errors.checkIn}</div>}
          </div>
          
          <div className='form-group'>
            <label className='form-label'>Check-out Date</label>
            <input
              type='date'
              name='checkOut'
              className='form-input'
              value={formData.checkOut}
              onChange={handleChange}
              style={{borderColor: errors.checkOut ? 'red' : ''}}
            />
            {errors.checkOut && <div style={{color: 'red', fontSize: '0.8rem', marginTop: '0.25rem'}}>{errors.checkOut}</div>}
          </div>
          
          <div className='form-group'>
            <label className='form-label'>Number of Guests</label>
            <input
              type='number'
              name='guests'
              className='form-input'
              value={formData.guests}
              onChange={handleChange}
              min='1'
              max='10'
            />
          </div>
          
          <div className='form-group'>
            <label className='form-label'>Room Type</label>
            <select
              name='roomType'
              className='form-input'
              value={formData.roomType}
              onChange={handleChange}
            >
              <option value='standard'>Standard Room</option>
              <option value='deluxe'>Deluxe Room</option>
              <option value='suite'>Suite</option>
              <option value='villa'>Private Villa</option>
            </select>
          </div>
        </div>
        
        <div className='form-group'>
          <label className='form-label'>Special Requests</label>
          <textarea
            name='specialRequests'
            className='form-input'
            value={formData.specialRequests}
            onChange={handleChange}
            rows='3'
            placeholder='Any special requests or requirements?'
          ></textarea>
        </div>
        
        {submitMessage.text && (
          <div 
            style={{ 
              padding: '1rem', 
              marginTop: '1rem', 
              backgroundColor: submitMessage.type === 'success' ? '#d4edda' : '#f8d7da',
              color: submitMessage.type === 'success' ? '#155724' : '#721c24',
              borderRadius: '0.25rem'
            }}
          >
            {submitMessage.text}
          </div>
        )}
        
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem' }}>
          <button
            type='button'
            className='btn btn-accent'
            disabled={loading}
            onClick={() => {
              setFormData({
                name: '',
                email: '',
                phone: '',
                destination: '',
                checkIn: '',
                checkOut: '',
                guests: 1,
                roomType: 'standard',
                specialRequests: ''
              });
              setErrors({});
              setSubmitMessage({ type: '', text: '' });
            }}
          >
            Clear Form
          </button>
          <button 
            type='submit' 
            className='btn btn-primary'
            disabled={loading}
          >
            {loading ? 'Submitting...' : 'Book Now'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default BookingForm;
