import api from './api';

const auth = {
  register(data) {
    return api.post('/auth/register', data);
  },
  login(data) {
    return api.post('/auth/login', data);
  },
  guestLogin() {
    return api.post('/auth/guest-login');
  },
  logout() {
    return api.post('/auth/logout');
  },
  getProfile() {
    return api.get('/auth/profile');
  },
  updateProfile(data) {
    return api.put('/auth/profile', data);
  },
  changePassword(data) {
    return api.post('/auth/change-password', data);
  },
  forgotPassword(data) {
    return api.post('/auth/forgot-password', data);
  },
  resetPassword(data) {
    return api.post('/auth/reset-password', data);
  },
  googleLogin(token) {
    return api.post('/auth/google-login', { token });
  }
};

export default auth;

