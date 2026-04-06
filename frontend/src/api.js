import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: { 'Content-Type': 'application/json' },
});

export const taskAPI = {
  list: (params = {}) => API.get('/tasks/', { params }),
  get: (id) => API.get(`/tasks/${id}/`),
  create: (data) => API.post('/tasks/', data),
  update: (id, data) => API.put(`/tasks/${id}/`, data),
  patch: (id, data) => API.patch(`/tasks/${id}/`, data),
  delete: (id) => API.delete(`/tasks/${id}/`),
  stats: () => API.get('/tasks/stats/'),
};

export default API;
