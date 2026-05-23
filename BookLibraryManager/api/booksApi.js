// api/booksApi.js
import axios from 'axios';
import CONFIG from '../config';

const apiClient = axios.create({
  baseURL: CONFIG.BASE_URL,
  timeout: CONFIG.TIMEOUT,
  headers: { 'Content-Type': 'application/json' },
});

let authToken = null;

export const setAuthToken = (token) => {
  authToken = token;
  if (token) {
    apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete apiClient.defaults.headers.common['Authorization'];
  }
};

// ─── CATEGORIES ──────────────────────────────────────────────────────────────

export const getCategories = async () => {
  const response = await apiClient.get('/categories');
  return response.data.categories;
};

// ─── BOOKS ───────────────────────────────────────────────────────────────────

export const getBooks = async ({ search = '', categoryId = '', status = '' } = {}) => {
  const params = {};
  if (search) params.search = search;
  if (categoryId) params.categoryId = categoryId;
  if (status) params.status = status;

  const response = await apiClient.get('/books', { params });
  return response.data.books;
};

export const getBookById = async (id) => {
  const response = await apiClient.get(`/books/${id}`);
  return response.data.book;
};

export const createBook = async (bookData) => {
  const response = await apiClient.post('/books', bookData);
  return response.data.book;
};

export const updateBook = async (id, bookData) => {
  const response = await apiClient.put(`/books/${id}`, bookData);
  return response.data.book;
};

export const deleteBook = async (id) => {
  await apiClient.delete(`/books/${id}`);
  return id;
};
