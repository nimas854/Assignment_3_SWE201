// middleware/auth.js
// Protects routes by verifying JWT token from Authorization header

const jwt = require('jsonwebtoken');
const { findUserById } = require('../models/dataStore');

const JWT_SECRET = process.env.JWT_SECRET || 'booklibrary_secret_key_2024';

const protect = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'No token provided. Please log in.' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = findUserById(decoded.id);

    if (!user) {
      return res.status(401).json({ message: 'User no longer exists.' });
    }

    // Attach user to request (without password)
    const { password, ...safeUser } = user;
    req.user = safeUser;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token.' });
  }
};

module.exports = { protect, JWT_SECRET };
