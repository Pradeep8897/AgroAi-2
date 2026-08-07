import api from './api';

const agri = {
  getWeather(city) {
    return api.get(`/agri/weather?city=${encodeURIComponent(city || 'Hyderabad')}`);
  },
  getWeatherForecast(city) {
    return api.get(`/agri/weather-forecast?city=${encodeURIComponent(city || 'Hyderabad')}`);
  },
  getMarketPrices(params = {}) {
    const query = new URLSearchParams(params).toString();
    return api.get(`/agri/market-prices?${query}`);
  },
  getPriceForecast(crop, currentPrice) {
    return api.get(`/agri/price-forecast?crop=${encodeURIComponent(crop || 'Tomato')}&current_price=${currentPrice || 3800}`);
  },
  getSchemes(params = {}) {
    const query = new URLSearchParams(params).toString();
    return api.get(`/agri/schemes?${query}`);
  },
  getNews() {
    return api.get('/agri/news');
  },
  getNearbyPlaces(type) {
    return api.get(`/agri/nearby-places?type=${encodeURIComponent(type || 'fertilizer')}`);
  },
  getCropRecommendation(data) {
    return api.post('/ai/crop-recommendation', data);
  },
  getFertilizerRecommendation(data) {
    return api.post('/ai/fertilizer-recommendation', data);
  },
  getNotifications() {
    return api.get('/notifications');
  },
  markNotificationRead(id) {
    return id ? api.post(`/notifications/${id}/read`) : api.post('/notifications/read');
  }
};

export default agri;
