// controllers/booksController.js
// CRUD handlers for the Book entity

const {
  getAllBooks,
  findBookById,
  createBook,
  updateBook,
  deleteBook,
  findCategoryById,
} = require('../models/dataStore');

/**
 * GET /api/books
 * Query params: ?search=, ?categoryId=, ?status=
 */
const getBooks = (req, res) => {
  const { search, categoryId, status } = req.query;

  const books = getAllBooks({ search, categoryId, status });

  res.status(200).json({
    count: books.length,
    books,
  });
};

/**
 * GET /api/books/:id
 */
const getBookById = (req, res) => {
  const book = findBookById(req.params.id);

  if (!book) {
    return res.status(404).json({ message: 'Book not found.' });
  }

  res.status(200).json({ book });
};

/**
 * POST /api/books
 * Body: { title, author, isbn, categoryId, status, description, publishedYear }
 */
const createNewBook = (req, res) => {
  const { title, author, isbn, categoryId, status, description, publishedYear } = req.body;

  // Validation
  const errors = {};
  if (!title || title.trim().length < 2) errors.title = 'Title must be at least 2 characters.';
  if (!author || author.trim().length < 2) errors.author = 'Author must be at least 2 characters.';
  if (!isbn || isbn.trim().length < 5) errors.isbn = 'ISBN must be at least 5 characters.';
  if (!categoryId) errors.categoryId = 'Category is required.';
  if (!publishedYear) errors.publishedYear = 'Published year is required.';

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ message: 'Validation failed.', errors });
  }

  // Check category exists
  const category = findCategoryById(categoryId);
  if (!category) {
    return res.status(400).json({ message: 'Invalid category ID.' });
  }

  const validStatuses = ['available', 'borrowed', 'reserved'];
  const bookStatus = validStatuses.includes(status) ? status : 'available';

  const newBook = createBook({
    title: title.trim(),
    author: author.trim(),
    isbn: isbn.trim(),
    categoryId,
    status: bookStatus,
    description: description?.trim() || '',
    publishedYear: parseInt(publishedYear, 10),
  });

  res.status(201).json({ message: 'Book created successfully.', book: newBook });
};

/**
 * PUT /api/books/:id
 * Body: full book object (same fields as POST)
 */
const updateExistingBook = (req, res) => {
  const existing = findBookById(req.params.id);

  if (!existing) {
    return res.status(404).json({ message: 'Book not found.' });
  }

  const { title, author, isbn, categoryId, status, description, publishedYear } = req.body;

  // Validation
  const errors = {};
  if (title !== undefined && title.trim().length < 2) errors.title = 'Title must be at least 2 characters.';
  if (author !== undefined && author.trim().length < 2) errors.author = 'Author must be at least 2 characters.';
  if (isbn !== undefined && isbn.trim().length < 5) errors.isbn = 'ISBN must be at least 5 characters.';

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ message: 'Validation failed.', errors });
  }

  const updated = updateBook(req.params.id, {
    ...(title && { title: title.trim() }),
    ...(author && { author: author.trim() }),
    ...(isbn && { isbn: isbn.trim() }),
    ...(categoryId && { categoryId }),
    ...(status && { status }),
    ...(description !== undefined && { description: description.trim() }),
    ...(publishedYear && { publishedYear: parseInt(publishedYear, 10) }),
  });

  res.status(200).json({ message: 'Book updated successfully.', book: updated });
};

/**
 * DELETE /api/books/:id
 */
const deleteExistingBook = (req, res) => {
  const existing = findBookById(req.params.id);

  if (!existing) {
    return res.status(404).json({ message: 'Book not found.' });
  }

  deleteBook(req.params.id);

  res.status(200).json({ message: 'Book deleted successfully.', id: req.params.id });
};

module.exports = {
  getBooks,
  getBookById,
  createNewBook,
  updateExistingBook,
  deleteExistingBook,
};
