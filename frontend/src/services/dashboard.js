import api from './api';

const dashboard = {
  overview() {
    return api.get('/dashboard/');
  },
  charts() {
    return api.get('/dashboard/charts');
  },
  notifications() {
    return api.get('/dashboard/notifications');
  },
  quickActions() {
    return api.get('/dashboard/quick-actions');
  }
};

export default dashboard;
