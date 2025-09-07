import React, { useState } from 'react';
import { authAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

function Registration() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    address: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  
  const validateForm = () => {
    let tempErrors = {};
    if (!formData.name) tempErrors.name = 'Full name is required';
    if (!formData.email) tempErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) tempErrors.email = 'Email is invalid';
    if (!formData.password) tempErrors.password = 'Password is required';
    else if (formData.password.length < 6) tempErrors.password = 'Password must be at least 6 characters';
    if (formData.password !== formData.confirmPassword) tempErrors.confirmPassword = 'Passwords do not match';
    if (!formData.phone) tempErrors.phone = 'Phone number is required';
    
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
    if (validateForm()) {
      setIsLoading(true);
      try {
        // Prepare data for API (remove confirmPassword and add other fields)
        const { confirmPassword, ...registrationData } = formData;
        
        const response = await authAPI.register(registrationData);
        const { token, user } = response.data;
        
        // Store token in localStorage
        localStorage.setItem('token', token);
        
        // Update auth context
        login(user);
        
        // Redirect to dashboard
        navigate('/dashboard');
        
        console.log('Registration successful:', user);
      } catch (error) {
        console.error('Registration error:', error);
        const errorMessage = error.response?.data?.message || 'Registration failed. Please try again.';
        setErrors({ general: errorMessage });
      } finally {
        setIsLoading(false);
      }
    }
  };
  
  return (
    <div className='card' style={{ maxWidth: '600px', margin: '2rem auto' }}>
      <h2>Create an Account</h2>
      <form onSubmit={handleSubmit}>
        {errors.general && (
          <div style={{color: 'red', fontSize: '0.9rem', marginBottom: '1rem', textAlign: 'center'}}>
            {errors.general}
          </div>
        )}
        
        <div className='form-group'>
          <label className='form-label'>Full Name</label>
          <input
            type='text'
            name='name'
            className='form-input'
            value={formData.name}
            onChange={handleChange}
            style={{borderColor: errors.name ? 'red' : ''}}
            disabled={isLoading}
          />
          {errors.name && <div style={{color: 'red', fontSize: '0.8rem'}}>{errors.name}</div>}
        </div>
        
        <div className='form-group'>
          <label className='form-label'>Email</label>
          <input
            type='email'
            name='email'
            className='form-input'
            value={formData.email}
            onChange={handleChange}
            style={{borderColor: errors.email ? 'red' : ''}}
            disabled={isLoading}
          />
          {errors.email && <div style={{color: 'red', fontSize: '0.8rem'}}>{errors.email}</div>}
        </div>
        
        <div className='form-group'>
          <label className='form-label'>Password</label>
          <input
            type='password'
            name='password'
            className='form-input'
            value={formData.password}
            onChange={handleChange}
            style={{borderColor: errors.password ? 'red' : ''}}
            disabled={isLoading}
          />
          {errors.password && <div style={{color: 'red', fontSize: '0.8rem'}}>{errors.password}</div>}
        </div>
        
        <div className='form-group'>
          <label className='form-label'>Confirm Password</label>
          <input
            type='password'
            name='confirmPassword'
            className='form-input'
            value={formData.confirmPassword}
            onChange={handleChange}
            style={{borderColor: errors.confirmPassword ? 'red' : ''}}
            disabled={isLoading}
          />
          {errors.confirmPassword && <div style={{color: 'red', fontSize: '0.8rem'}}>{errors.confirmPassword}</div>}
        </div>
        
        <div className='form-group'>
          <label className='form-label'>Phone Number</label>
          <input
            type='tel'
            name='phone'
            className='form-input'
            value={formData.phone}
            onChange={handleChange}
            style={{borderColor: errors.phone ? 'red' : ''}}
            disabled={isLoading}
          />
          {errors.phone && <div style={{color: 'red', fontSize: '0.8rem'}}>{errors.phone}</div>}
        </div>
        
        <div className='form-group'>
          <label className='form-label'>Address (Optional)</label>
          <textarea
            name='address'
            className='form-input'
            value={formData.address}
            onChange={handleChange}
            rows='2'
            disabled={isLoading}
          ></textarea>
        </div>
        
        <div style={{ marginTop: '1.5rem' }}>
          <button 
            type='submit' 
            className='btn btn-primary' 
            style={{ width: '100%' }}
            disabled={isLoading}
          >
            {isLoading ? 'Creating Account...' : 'Register'}
          </button>
        </div>
        
        <div style={{ marginTop: '1rem', textAlign: 'center' }}>
          <p>Already have an account? <a href='#' style={{ color: 'var(--primary-color)' }}>Login here</a></p>
        </div>
      </form>
    </div>
  );
}

export default Registration;
