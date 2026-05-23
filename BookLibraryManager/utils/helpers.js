// utils/helpers.js
// Small reusable helper functions used across the app

/**
 * Validate a book form — returns an errors object.
 * If errors is empty, the form is valid.
 */
export const validateBookForm = (values) => {
  const errors = {};

  if (!values.title || values.title.trim().length < 2) {
    errors.title = 'Title must be at least 2 characters.';
  }
  if (values.title && values.title.trim().length > 100) {
    errors.title = 'Title must be under 100 characters.';
  }
  if (!values.author || values.author.trim().length < 2) {
    errors.author = 'Author name must be at least 2 characters.';
  }
  if (!values.isbn || values.isbn.trim().length < 5) {
    errors.isbn = 'ISBN must be at least 5 characters.';
  }
  if (!values.categoryId) {
    errors.categoryId = 'Please select a category.';
  }
  if (!values.publishedYear) {
    errors.publishedYear = 'Published year is required.';
  } else {
    const year = parseInt(values.publishedYear, 10);
    const currentYear = new Date().getFullYear();
    if (isNaN(year) || year < 1000 || year > currentYear) {
      errors.publishedYear = `Year must be between 1000 and ${currentYear}.`;
    }
  }

  return errors;
};

/**
 * Validate login form fields.
 */
export const validateLoginForm = (values) => {
  const errors = {};
  if (!values.username || values.username.trim().length < 3) {
    errors.username = 'Username must be at least 3 characters.';
  }
  if (!values.password || values.password.trim().length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }
  return errors;
};

/**
 * Returns a readable label for a book status string.
 */
export const getStatusLabel = (status) => {
  const map = {
    available: 'Available',
    borrowed: 'Borrowed',
    reserved: 'Reserved',
  };
  return map[status] || status;
};

/**
 * Returns a color for a given book status (used in badges).
 */
export const getStatusColor = (status) => {
  const map = {
    available: '#22c55e',  // green
    borrowed: '#f59e0b',   // amber
    reserved: '#3b82f6',   // blue
  };
  return map[status] || '#6b7280';
};

/**
 * Finds a category name by its ID from a categories array.
 */
export const getCategoryName = (categories, categoryId) => {
  const cat = categories.find((c) => c.id === parseInt(categoryId, 10));
  return cat ? cat.name : 'Unknown';
};

/**
 * Formats an ISO date string to a readable short date.
 */
export const formatDate = (isoString) => {
  if (!isoString) return '';
  const date = new Date(isoString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};
