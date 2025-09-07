const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

// Get user profile
router.get('/profile', protect, (req, res) => {
  res.json({
    success: true,
    data: req.user
  });
});

// Update user profile
router.put('/profile', protect, (req, res) => {
  res.json({
    success: true,
    message: 'Profile updated successfully'
  });
});

module.exports = router;
