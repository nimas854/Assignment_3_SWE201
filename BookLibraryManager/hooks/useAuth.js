// hooks/useAuth.js
// Custom hook — handles login and logout with SecureStore persistence

import * as SecureStore from 'expo-secure-store';
import { useState } from 'react';
import { loginUser } from '../api/authApi';
import { setAuthToken } from '../api/booksApi';
import { useAppContext } from '../store/AppContext';
import { ACTION_TYPES } from '../store/appReducer';
import CONFIG from '../config';

const useAuth = () => {
  const { dispatch } = useAppContext();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Login: calls API, persists token + user to SecureStore, updates global state.
   */
  const login = async (username, password) => {
    setLoading(true);
    setError(null);

    try {
      const { user, token } = await loginUser(username, password);

      // Persist token and user to secure storage
      await SecureStore.setItemAsync(CONFIG.TOKEN_KEY, token);
      await SecureStore.setItemAsync(CONFIG.USER_KEY, JSON.stringify(user));

      // Inject token into all future API requests
      setAuthToken(token);

      // Update global auth state
      dispatch({
        type: ACTION_TYPES.LOGIN_SUCCESS,
        payload: { user, token },
      });

      return true; // signal success to the screen
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Logout: clears SecureStore, removes token from API client, resets global state.
   */
  const logout = async () => {
    try {
      await SecureStore.deleteItemAsync(CONFIG.TOKEN_KEY);
      await SecureStore.deleteItemAsync(CONFIG.USER_KEY);
      setAuthToken(null);
      dispatch({ type: ACTION_TYPES.LOGOUT });
    } catch (err) {
      console.warn('Logout error:', err.message);
    }
  };

  return { login, logout, loading, error };
};

export default useAuth;
