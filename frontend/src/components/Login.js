import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  
  const validateForm = () => {
    let tempErrors = {};
    if (!formData.email) tempErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) tempErrors.email = 'Email is invalid';
    if (!formData.password) tempErrors.password = 'Password is required';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };
  
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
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
        const success = await login({ email: formData.email, password: formData.password });
        if (!success) {
          throw new Error('Login failed');
        }
        // Redirect to dashboard
        navigate('/dashboard');
        
              } catch (error) {
        console.error('Login error:', error);
        const errorMessage = error.response?.data?.message || 'Login failed. Please try again.';
        setErrors({ general: errorMessage });
      } finally {
        setIsLoading(false);
      }
    }
  };
  
  return (
    <div className='card' style={{ maxWidth: '500px', margin: '2rem auto' }}>
      <h2>Login to Your Account</h2>
      <form onSubmit={handleSubmit}>
        {errors.general && (
          <div style={{color: 'red', fontSize: '0.9rem', marginBottom: '1rem', textAlign: 'center'}}>
            {errors.general}
          </div>
        )}
        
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
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
          <div>
            <input
              type='checkbox'
              id='rememberMe'
              name='rememberMe'
              checked={formData.rememberMe}
              onChange={handleChange}
              disabled={isLoading}
            />
            <label htmlFor='rememberMe' style={{ marginLeft: '0.5rem' }}>Remember me</label>
          </div>
          <a href='#' style={{ color: 'var(--primary-color)' }}>Forgot password?</a>
        </div>
        
        <div style={{ marginTop: '1.5rem' }}>
          <button 
            type='submit' 
            className='btn btn-primary' 
            style={{ width: '100%' }}
            disabled={isLoading}
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </div>
        
        <div style={{ marginTop: '1rem', textAlign: 'center' }}>
          <p>Don't have an account? <a href='#' style={{ color: 'var(--primary-color)' }}>Register here</a></p>
        </div>
      </form>
    </div>
  );
}

export default Login;
