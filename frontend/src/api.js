import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API calls
export const authAPI = {
  register: (name, email, password) =>
    api.post('/auth/register', { name, email, password }),
  login: (email, password) =>
    api.post('/auth/login', { email, password })
};

// Grievance API calls
export const grievanceAPI = {
  createGrievance: (title, description, category) =>
    api.post('/grievances', { title, description, category }),
  getGrievances: () =>
    api.get('/grievances'),
  searchGrievances: (title) =>
    api.get('/grievances/search', { params: { title } }),
  getGrievance: (id) =>
    api.get(`/grievances/${id}`),
  updateGrievance: (id, data) =>
    api.put(`/grievances/${id}`, data),
  deleteGrievance: (id) =>
    api.delete(`/grievances/${id}`)
};

export default api;
