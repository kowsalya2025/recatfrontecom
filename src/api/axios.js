import axios from 'axios';

// Create Axios instance
const api = axios.create({
  baseURL: 'https://backdjangoecom.onrender.com/api/',
});

// Attach access token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');

  // Only attach token if it exists and endpoint is not public
  if (token && !config.url.includes('auth/register') && !config.url.includes('auth/login')) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
}, (error) => Promise.reject(error));

// Handle responses and refresh token if expired
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Only retry if error exists and it's 401
    if (error.response && error.response.status === 401 && originalRequest && !originalRequest._retry) {
      originalRequest._retry = true;
      const refreshToken = localStorage.getItem('refresh_token');

      if (refreshToken) {
        try {
          // Call refresh token endpoint
          const res = await axios.post(
            'https://backdjangoecom.onrender.com/api/token/refresh/',
            { refresh: refreshToken }
          );

          // Save new access token
          localStorage.setItem('access_token', res.data.access);

          // Retry original request with new token
          originalRequest.headers.Authorization = `Bearer ${res.data.access}`;
          return api(originalRequest);
        } catch (err) {
          // Refresh failed: clear tokens and redirect to login
          console.error('Refresh token failed', err);
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
          window.location.href = '/login';
        }
      } else {
        // No refresh token: redirect to login
        window.location.href = '/login';
      }
    }

    return Promise.reject(error);
  }
);

export default api;


