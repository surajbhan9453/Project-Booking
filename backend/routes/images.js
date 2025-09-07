const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

// Get all images
router.get('/', (req, res) => {
  res.json({
    success: true,
    data: [],
    message: 'Images endpoint working'
  });
});

// Upload image
router.post('/upload', protect, (req, res) => {
  res.json({
    success: true,
    message: 'Image upload endpoint working'
  });
});

// Get image by ID
router.get('/:id', (req, res) => {
  res.json({
    success: true,
    data: { id: req.params.id },
    message: 'Image endpoint working'
  });
});

module.exports = router;
