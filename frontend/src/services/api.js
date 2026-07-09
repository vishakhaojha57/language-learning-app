import axios from 'axios';

// Base URL comes from the frontend's .env file (VITE_API_URL).
// Falls back to localhost:5000 for local development if not set.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

// Attach the saved JWT (if any) to every outgoing request automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const registerUser = (username, email, password) =>
  api.post('/auth/register', { username, email, password });

export const loginUser = (email, password) =>
  api.post('/auth/login', { email, password });

export default api;
