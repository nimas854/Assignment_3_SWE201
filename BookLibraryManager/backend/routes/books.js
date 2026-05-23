// routes/books.js

const express = require('express');
const router = express.Router();
const {
  getBooks,
  getBookById,
  createNewBook,
  updateExistingBook,
  deleteExistingBook,
} = require('../controllers/booksController');
const { protect } = require('../middleware/auth');

// All book routes are protected — require valid JWT
router.use(protect);

// GET    /api/books          — list all (with optional filters)
// POST   /api/books          — create new book
router.route('/').get(getBooks).post(createNewBook);

// GET    /api/books/:id      — get single book
// PUT    /api/books/:id      — update book
// DELETE /api/books/:id      — delete book
router.route('/:id').get(getBookById).put(updateExistingBook).delete(deleteExistingBook);

module.exports = router;
