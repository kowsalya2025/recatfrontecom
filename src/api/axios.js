import axios from 'axios';

const api = axios.create({
  baseURL: 'https://backdjangoecom.onrender.com/api/',
});

// Attach access token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const refreshToken = localStorage.getItem('refresh_token');
      if (refreshToken) {
        try {
          const res = await axios.post(
            'https://backdjangoecom.onrender.com/api/token/refresh/',
            { refresh: refreshToken }
          );
          localStorage.setItem('access_token', res.data.access);
          originalRequest.headers.Authorization = `Bearer ${res.data.access}`;
          return api(originalRequest);
        } catch (err) {
          console.log('Refresh token failed', err);
        }
      }
    }
    return Promise.reject(error);
  }
);

export default api;
