import { useSelector } from 'react-redux';
import axios from 'axios';

interface RootState {
  theme: 'light' | 'dark';
  auth: { token: string | null };
}

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:3000',
});

export const login = async (credentials: { username: string; password: string }) => {
  const response = await api.post('/auth/login', credentials);
  return response.data;
};

export const register = async (credentials: { username: string; password: string; role: string }) => {
  const response = await api.post('/users/register', credentials);
  return response.data;
};

export const getToken = () => {
  const state = useSelector((state: RootState) => state.auth);
  return state.token;
};