import api from './api';

const ai = {
  uploadImage(formData) {
    return api.post('/ai/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
  },
  predict(imageName) {
    return api.post('/ai/predict', { image_name: imageName });
  },
  history() {
    return api.get('/ai/history');
  }
};

export default ai;
