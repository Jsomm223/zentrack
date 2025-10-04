import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getProjects = () => api.get('/projects').then(res => res.data);
export const getProject = (id: string) => api.get(`/projects/${id}`).then(res => res.data);
export const getIssuesForProject = (projectId: string) => api.get(`/projects/${projectId}/issues`).then(res => res.data);
export const getIssue = (id: string) => api.get(`/issues/${id}`).then(res => res.data);
export const getWorkflowsForProject = (projectId: string) => api.get(`/projects/${projectId}/workflows`).then(res => res.data);