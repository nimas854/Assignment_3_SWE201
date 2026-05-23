// api/authApi.js
import axios from 'axios';
import CONFIG from '../config';

const authClient = axios.create({
  baseURL: CONFIG.BASE_URL,
  timeout: CONFIG.TIMEOUT,
  headers: { 'Content-Type': 'application/json' },
});

/**
 * POST /api/auth/login
 */
export const loginUser = async (username, password) => {
  try {
    const response = await authClient.post('/auth/login', { username, password });
    const { user, token } = response.data;
    return { user, token };
  } catch (error) {
    if (error.response?.data?.message) {
      throw new Error(error.response.data.message);
    }
    if (error.code === 'ECONNABORTED') {
      throw new Error('Request timed out. Please try again.');
    }
    throw new Error('Network error. Is the server running?');
  }
};
