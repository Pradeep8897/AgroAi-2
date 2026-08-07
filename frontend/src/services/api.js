import axios from 'axios';

const getBaseUrl = () => {
  const customUrl = localStorage.getItem('agroai_backend_url');
  if (customUrl) {
    return customUrl.endsWith('/api') ? customUrl : `${customUrl}/api`;
  }

  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL;
  }

  return '/api';
};

const api = axios.create({
  baseURL: getBaseUrl()
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('agroai_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  if (config.data instanceof FormData) {
    delete config.headers['Content-Type'];
  } else {
    config.headers['Content-Type'] = 'application/json';
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error || !error.response) {
      return Promise.reject({ response: { data: { message: 'Network connection issue or backend server offline.' } } });
    }

    const status = error.response.status;
    const reqUrl = error.config ? error.config.url : '';

    const isAuthAttempt = reqUrl.includes('/auth/login') || reqUrl.includes('/auth/register') || reqUrl.includes('/auth/guest-login');

    if ((status === 401 || status === 422) && !isAuthAttempt) {
      localStorage.removeItem('agroai_token');
    }

    return Promise.reject(error);
  }
);

export default api;
