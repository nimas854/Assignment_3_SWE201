// store/AppContext.js
// Global Context + useReducer setup — wraps the entire app

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';
import appReducer, { initialState, ACTION_TYPES } from './appReducer';
import { setAuthToken } from '../api/booksApi';
import CONFIG from '../config';

// ── Create Context ─────────────────────────────────────────────────────────
const AppContext = createContext(null);

// ── Provider Component ─────────────────────────────────────────────────────
export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  /**
   * On app start: rehydrate auth token and user from SecureStore.
   * This ensures the user stays logged in across app restarts.
   */
  useEffect(() => {
    const rehydrate = async () => {
      try {
        const token = await SecureStore.getItemAsync(CONFIG.TOKEN_KEY);
        const userJson = await SecureStore.getItemAsync(CONFIG.USER_KEY);

        if (token && userJson) {
          const user = JSON.parse(userJson);
          // Restore auth state and inject token into API client
          dispatch({
            type: ACTION_TYPES.LOGIN_SUCCESS,
            payload: { user, token },
          });
          setAuthToken(token);
        }
      } catch (error) {
        // If rehydration fails, just start unauthenticated — not a crash
        console.warn('Rehydration failed:', error.message);
      }
    };

    rehydrate();
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

// ── Custom hook for consuming context ─────────────────────────────────────
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

// ── Selector hooks (access slices of state cleanly) ───────────────────────

/** Returns only auth-related state */
export const useAuthState = () => {
  const { state } = useAppContext();
  return {
    user: state.user,
    token: state.token,
    isAuthenticated: state.isAuthenticated,
  };
};

/** Returns books list + loading/error */
export const useBooksState = () => {
  const { state } = useAppContext();
  return {
    books: state.books,
    selectedBook: state.selectedBook,
    loading: state.loading,
    error: state.error,
  };
};

/** Returns categories list */
export const useCategoriesState = () => {
  const { state } = useAppContext();
  return { categories: state.categories };
};

/** Returns current active filters */
export const useFiltersState = () => {
  const { state } = useAppContext();
  return { filters: state.filters };
};

export default AppContext;
