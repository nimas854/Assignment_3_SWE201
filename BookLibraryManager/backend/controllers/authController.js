// controllers/authController.js
// Handles login logic — validates credentials and returns JWT

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { findUserByUsername } = require('../models/dataStore');
const { JWT_SECRET } = require('../middleware/auth');

/**
 * POST /api/auth/login
 * Body: { username, password }
 * Returns: { user, token }
 */
const login = async (req, res) => {
  const { username, password } = req.body;

  // Basic input validation
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required.' });
  }

  try {
    const user = findUserByUsername(username);

    if (!user) {
      return res.status(401).json({ message: 'Invalid username or password.' });
    }

    // Compare password with bcrypt hash
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid username or password.' });
    }

    // Generate JWT — expires in 7 days
    const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '7d' });

    const { password: _pass, ...safeUser } = user;

    return res.status(200).json({
      message: 'Login successful.',
      user: safeUser,
      token,
    });
  } catch (err) {
    return res.status(500).json({ message: 'Server error during login.' });
  }
};

/**
 * GET /api/auth/me
 * Protected — returns current logged-in user from token
 */
const getMe = (req, res) => {
  res.status(200).json({ user: req.user });
};

module.exports = { login, getMe };
