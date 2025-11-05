import axios from "axios";
import { toast } from 'react-toastify';

const apiBase = (import.meta.env.VITE_API_URL || window.__ENV?.VITE_API_URL || 'http://localhost:4000') + '/api';

const api = axios.create({
  baseURL: apiBase,
  headers: { 'Content-Type': 'application/json' }
});

// response interceptor
api.interceptors.response.use((res) => res, (error) => {
  if (error.response?.status === 500) {
    toast.error('Ocorreu um erro no servidor. Tente novamente em alguns minutos.');
  }
  return Promise.reject(error);
});

export default api;
