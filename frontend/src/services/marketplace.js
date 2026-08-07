import api from './api';

const marketplace = {
  listCategories() {
    return api.get('/marketplace/categories');
  },
  listProducts(filters = {}) {
    return api.get('/marketplace/products', { params: filters });
  },
  getProduct(productId) {
    return api.get(`/marketplace/products/${productId}`);
  },
  createProduct(payload) {
    return api.post('/marketplace/products', payload);
  },
  updateProduct(productId, payload) {
    return api.put(`/marketplace/products/${productId}`, payload);
  },
  deleteProduct(productId) {
    return api.delete(`/marketplace/products/${productId}`);
  },
  getCart() {
    return api.get('/marketplace/cart');
  },
  addCartItem(payload) {
    return api.post('/marketplace/cart', payload);
  },
  updateCartItem(itemId, payload) {
    return api.put(`/marketplace/cart/${itemId}`, payload);
  },
  removeCartItem(itemId) {
    return api.delete(`/marketplace/cart/${itemId}`);
  },
  getOrders() {
    return api.get('/marketplace/orders');
  },
  checkout(payload) {
    return api.post('/marketplace/checkout', payload);
  }
};

export default marketplace;
