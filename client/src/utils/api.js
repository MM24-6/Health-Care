import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const loginAdmin = (email, password) => api.post('/users/login', { email, password });
export const bookAppointment = (data) => api.post('/appointments', data);
export const getAppointments = () => api.get('/appointments');
export const sendMessage = (data) => api.post('/messages', data);
export const getMessages = () => api.get('/messages');

export default api;
