// hooks/useFetchBooks.js
// Custom hook — fetches books list based on current filters, with retry support

import { useCallback, useState } from 'react';
import { getBooks, getCategories } from '../api/booksApi';
import { useAppContext, useFiltersState } from '../store/AppContext';
import { ACTION_TYPES } from '../store/appReducer';

const useFetchBooks = () => {
  const { dispatch } = useAppContext();
  const { filters } = useFiltersState();
  const [retryCount, setRetryCount] = useState(0);

  /**
   * Fetch books from API using current filters and update global state.
   * Re-fetches whenever called — triggered by useEffect in BookListScreen.
   */
  const fetchBooks = useCallback(async () => {
    dispatch({ type: ACTION_TYPES.SET_LOADING, payload: true });
    dispatch({ type: ACTION_TYPES.CLEAR_ERROR });

    try {
      const [books, categories] = await Promise.all([
        getBooks(filters),
        getCategories(),
      ]);

      dispatch({ type: ACTION_TYPES.SET_BOOKS, payload: books });
      dispatch({ type: ACTION_TYPES.SET_CATEGORIES, payload: categories });
    } catch (error) {
      let message = 'Failed to load books.';

      if (error.code === 'ECONNABORTED') {
        message = 'Request timed out. Check your connection.';
      } else if (!error.response) {
        message = 'Network error. Is the server running?';
      } else if (error.response?.status >= 500) {
        message = 'Server error. Please try again later.';
      }

      dispatch({ type: ACTION_TYPES.SET_ERROR, payload: message });
    } finally {
      dispatch({ type: ACTION_TYPES.SET_LOADING, payload: false });
    }
  }, [filters, dispatch]);

  /** Retry: increments counter (triggers useEffect re-run in screen) */
  const retry = () => {
    setRetryCount((c) => c + 1);
    fetchBooks();
  };

  return { fetchBooks, retry, retryCount };
};

export default useFetchBooks;
