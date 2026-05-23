// routes/categories.js

const express = require('express');
const router = express.Router();
const { getCategories } = require('../controllers/categoriesController');
const { protect } = require('../middleware/auth');

// GET /api/categories (protected)
router.get('/', protect, getCategories);

module.exports = router;
