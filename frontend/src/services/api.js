import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000
});

export const overlayAPI = {
  getAll: async () => {
    const response = await api.get('/overlays');
    return response.data;
  },
  
  getById: async (id) => {
    const response = await api.get(`/overlays/${id}`);
    return response.data;
  },
  
  create: async (data) => {
    const response = await api.post('/overlays', data);
    return response.data;
  },
  
  update: async (id, data) => {
    const response = await api.put(`/overlays/${id}`, data);
    return response.data;
  },
  
  delete: async (id) => {
    const response = await api.delete(`/overlays/${id}`);
    return response.data;
  }
};

export const streamAPI = {
  getSettings: async () => {
    const response = await api.get('/stream-settings');
    return response.data;
  },
  
  updateSettings: async (data) => {
    const response = await api.put('/stream-settings', data);
    return response.data;
  }
};

export default api;