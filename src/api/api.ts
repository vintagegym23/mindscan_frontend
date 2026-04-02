import axios, { AxiosInstance, InternalAxiosRequestConfig } from 'axios';

// Create an Axios instance with your Django API base URL
const api: AxiosInstance = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
});

// Interceptor: add Authorization header if token exists
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
