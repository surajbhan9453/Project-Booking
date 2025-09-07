require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');

// Import routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const imageRoutes = require('./routes/images');
const bookingRoutes = require('./routes/bookings');
const paymentRoutes = require('./routes/payments');
const searchRoutes = require('./routes/search');

// Initialize express app
const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_key_change_in_production';

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// MongoDB connection - using MongoDB Atlas
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://surajdrive9453:CoinBounce@cluster0.ewpmxbx.mongodb.net/CoinBounce?retryWrites=true&w=majority&appName=Cluster0';

console.log('Attempting to connect to MongoDB Atlas...');
if (process.env.MONGODB_URI) {
  console.log('Using MongoDB URI from environment variables');
} else {
  console.log('Using default MongoDB URI from server.js');
}

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB Atlas connected successfully'))
.catch(err => {
  console.error('MongoDB connection error:', err);
  console.log('Please check your MongoDB Atlas connection string and password');
});

// Simple health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Backend API is running successfully!',
    timestamp: new Date().toISOString(),
    database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected'
  });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/images', imageRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/search', searchRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Server error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
  console.log(`API base: http://localhost:${PORT}/api`);
});

module.exports = app;