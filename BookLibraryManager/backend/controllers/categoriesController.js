// controllers/categoriesController.js
// Read-only categories endpoint

const { getAllCategories } = require('../models/dataStore');

/**
 * GET /api/categories
 */
const getCategories = (req, res) => {
  const categories = getAllCategories();
  res.status(200).json({ categories });
};

module.exports = { getCategories };
