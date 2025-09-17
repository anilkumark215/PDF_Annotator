/**
 * API Service
 * Handles all API communication with authentication
 */

import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    console.error('API Error:', error);

    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
      return Promise.reject(new Error('Authentication failed. Please login again.'));
    }

    if (!error.response) {
      return Promise.reject(new Error('Network error. Please check your connection.'));
    }

    const errorMessage = error.response.data?.message || 'An unexpected error occurred';
    return Promise.reject(new Error(errorMessage));
  }
);

// Auth API functions
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getProfile: () => api.get('/auth/profile'),
};

// PDF API functions
export const pdfAPI = {
  upload: (formData) => api.post('/pdfs/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  }),
  list: (params) => api.get('/pdfs', { params }),
  getByUUID: (uuid) => api.get(`/pdfs/${uuid}`),
};

// Highlight API functions
export const highlightAPI = {
  create: (data) => api.post('/highlights', data),
  getByPDF: (pdfUuid) => api.get(`/highlights/pdf/${pdfUuid}`),
};

export default api;
