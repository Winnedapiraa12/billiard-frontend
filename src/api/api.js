import axios from 'axios';

// Mengambil URL dari Vercel (Environment Variable), jika tidak ada maka gunakan localhost (untuk dev di laptop)
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL, 
});

// Interceptor: Otomatis menyisipkan Token JWT ke setiap request API
api.interceptors.request.use(
  (config) => {
    // Di AuthContext, kita menyimpan token dengan nama 'token'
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

export default api;