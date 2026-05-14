import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('optionflow_token');
  console.log('API request config before auth:', config);
  if (config.headers) {
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      console.log('No auth token found in localStorage for API request');
    }
  }
  console.log('API request config after auth:', config);
  return config;
});

export const signup = (email, password) => api.post('/auth/signup', { email, password });
export const login = (email, password) => api.post('/auth/login', { email, password });
export const fetchStockPrice = (ticker) => api.get('/stock/price', { params: { ticker } });
export const analyseOption = (data) => api.post('/analyse', data);
export const saveAnalysis = (data) => api.post('/analyses/save', data);
export const getHistory = () => api.get('/analyses/history');
export const deleteAnalysis = (id) => api.delete(`/analyses/${id}`);
