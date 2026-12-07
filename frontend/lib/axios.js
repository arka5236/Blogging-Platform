import axios from 'axios';

// Create a custom Axios instance
// const api = axios.create({
//   baseURL: 'http://127.0.0.1:5001/api', // Point this to your Express backend
// });

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL
});
    
// Intercept requests to attach the token
api.interceptors.request.use(
  (config) => {
    // Only run this on the client-side (browser) where localStorage exists
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;