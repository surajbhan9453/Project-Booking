const express = require('express');
const router = express.Router();

// Search items
router.get('/', (req, res) => {
  const { q } = req.query;
  res.json({
    success: true,
    data: [],
    message: `Search endpoint working. Query: ${q || 'none'}`,
    query: q
  });
});

// Search by category
router.get('/category/:category', (req, res) => {
  res.json({
    success: true,
    data: [],
    message: `Category search endpoint working. Category: ${req.params.category}`
  });
});

module.exports = router;
