// models/dataStore.js
// In-memory data store — acts as the database (data resets on server restart)
// You can swap this with a real DB like MongoDB or SQLite later

const { v4: uuidv4 } = require("uuid");

// ── Seed Data ──────────────────────────────────────────────────────────────

let users = [
  {
    id: "1",
    username: "admin",
    // bcrypt hash of "password123"
    // generated with bcrypt.hashSync('password123', 10)
    password: "$2a$10$rPud6GxrE333/Q7ODAgQ6OLyMeyLJ2WGVPcHN7Q1C06e8degjX7j6",
  },
];

let categories = [
  { id: "1", name: "Fiction" },
  { id: "2", name: "Non-Fiction" },
  { id: "3", name: "Science" },
  { id: "4", name: "History" },
  { id: "5", name: "Technology" },
];

let books = [
  {
    id: "1",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    isbn: "978-0743273565",
    categoryId: "1",
    status: "available",
    description: "A classic novel set in the Jazz Age.",
    publishedYear: 1925,
    createdAt: new Date("2024-01-01").toISOString(),
  },
  {
    id: "2",
    title: "A Brief History of Time",
    author: "Stephen Hawking",
    isbn: "978-0553380163",
    categoryId: "3",
    status: "borrowed",
    description: "An exploration of cosmology for general readers.",
    publishedYear: 1988,
    createdAt: new Date("2024-01-02").toISOString(),
  },
  {
    id: "3",
    title: "Clean Code",
    author: "Robert C. Martin",
    isbn: "978-0132350884",
    categoryId: "5",
    status: "available",
    description: "A handbook of agile software craftsmanship.",
    publishedYear: 2008,
    createdAt: new Date("2024-01-03").toISOString(),
  },
];

// ── User Methods ───────────────────────────────────────────────────────────

const findUserByUsername = (username) =>
  users.find((u) => u.username === username);

const findUserById = (id) => users.find((u) => u.id === id);

// ── Category Methods ───────────────────────────────────────────────────────

const getAllCategories = () => [...categories];

const findCategoryById = (id) =>
  categories.find((c) => String(c.id) === String(id));

// ── Book Methods ───────────────────────────────────────────────────────────

const getAllBooks = ({ search = "", categoryId = "", status = "" } = {}) => {
  let result = [...books];

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(
      (b) =>
        b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q),
    );
  }
  if (categoryId) {
    result = result.filter((b) => b.categoryId === categoryId);
  }
  if (status) {
    result = result.filter((b) => b.status === status);
  }

  return result;
};

const findBookById = (id) => books.find((b) => b.id === id);

const createBook = (data) => {
  const newBook = {
    id: uuidv4(),
    ...data,
    createdAt: new Date().toISOString(),
  };
  books.push(newBook);
  return newBook;
};

const updateBook = (id, data) => {
  const index = books.findIndex((b) => b.id === id);
  if (index === -1) return null;
  books[index] = { ...books[index], ...data, id }; // id is immutable
  return books[index];
};

const deleteBook = (id) => {
  const index = books.findIndex((b) => b.id === id);
  if (index === -1) return false;
  books.splice(index, 1);
  return true;
};

module.exports = {
  findUserByUsername,
  findUserById,
  getAllCategories,
  findCategoryById,
  getAllBooks,
  findBookById,
  createBook,
  updateBook,
  deleteBook,
};
