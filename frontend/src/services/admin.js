import api from './api';

const admin = {
  getDashboard() {
    return api.get('/admin/dashboard');
  },
  listFarmers() {
    return api.get('/admin/farmers');
  },
  listUsers() {
    return api.get('/admin/users');
  },
  getUser(userId) {
    return api.get(`/admin/users/${userId}`);
  },
  updateUser(userId, payload) {
    return api.put(`/admin/users/${userId}`, payload);
  },
  deleteUser(userId) {
    return api.delete(`/admin/users/${userId}`);
  },
  listProducts() {
    return api.get('/admin/products');
  },
  updateProduct(productId, payload) {
    return api.put(`/admin/products/${productId}`, payload);
  },
  deleteProduct(productId) {
    return api.delete(`/admin/products/${productId}`);
  },
  listOrders() {
    return api.get('/admin/orders');
  },
  updateOrder(orderId, payload) {
    return api.put(`/admin/orders/${orderId}`, payload);
  },
  listPredictions() {
    return api.get('/admin/predictions');
  },
  deletePrediction(predictionId) {
    return api.delete(`/admin/predictions/${predictionId}`);
  },
  listSchemes() {
    return api.get('/admin/schemes');
  },
  createScheme(payload) {
    return api.post('/admin/schemes', payload);
  },
  updateScheme(schemeId, payload) {
    return api.put(`/admin/schemes/${schemeId}`, payload);
  },
  deleteScheme(schemeId) {
    return api.delete(`/admin/schemes/${schemeId}`);
  },
  listMarketPrices() {
    return api.get('/admin/market-prices');
  },
  createMarketPrice(payload) {
    return api.post('/admin/market-prices', payload);
  },
  updateMarketPrice(priceId, payload) {
    return api.put(`/admin/market-prices/${priceId}`, payload);
  },
  deleteMarketPrice(priceId) {
    return api.delete(`/admin/market-prices/${priceId}`);
  }
};

export default admin;
