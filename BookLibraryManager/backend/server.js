// server.js
// Main Express server — entry point for the BookShelf backend

const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const bookRoutes = require('./routes/books');
const categoryRoutes = require('./routes/categories');

const app = express();
const PORT = process.env.PORT || 3001;

// ── Middleware ─────────────────────────────────────────────────────────────

// Allow requests from React Native app (all origins in dev)
app.use(cors());

// Parse JSON request bodies
app.use(express.json());

// ── Routes ─────────────────────────────────────────────────────────────────

app.use('/api/auth', authRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/categories', categoryRoutes);

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ message: '📚 BookShelf API is running!', version: '1.0.0' });
});

// ── 404 Handler ────────────────────────────────────────────────────────────

app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.originalUrl} not found.` });
});

// ── Global Error Handler ───────────────────────────────────────────────────

app.use((err, req, res, next) => {
  console.error('Unhandled error:', err.message);
  res.status(500).json({ message: 'Internal server error.' });
});

// ── Start Server ───────────────────────────────────────────────────────────

app.listen(PORT, () => {
  console.log(`✅ BookShelf API running at http://localhost:${PORT}`);
  console.log(`📋 Endpoints:`);
  console.log(`   POST   http://localhost:${PORT}/api/auth/login`);
  console.log(`   GET    http://localhost:${PORT}/api/auth/me`);
  console.log(`   GET    http://localhost:${PORT}/api/books`);
  console.log(`   POST   http://localhost:${PORT}/api/books`);
  console.log(`   GET    http://localhost:${PORT}/api/books/:id`);
  console.log(`   PUT    http://localhost:${PORT}/api/books/:id`);
  console.log(`   DELETE http://localhost:${PORT}/api/books/:id`);
  console.log(`   GET    http://localhost:${PORT}/api/categories`);
});
