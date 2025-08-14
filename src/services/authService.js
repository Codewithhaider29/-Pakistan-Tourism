import apiClient from './apiClient';

export const login = async (email, password) => {
  return await apiClient('auth/login', 'POST', { email, password });
};

export const register = async (name, email, password) => {
  return await apiClient('auth/register', 'POST', { name, email, password });
};

export const getUserProfile = async (token) => {
  return await apiClient('auth/profile', 'GET', null, token);
};

export const updateUserProfile = async (userData, token) => {
  return await apiClient('auth/profile', 'PUT', userData, token);
};

export const logout = async () => {
  return await apiClient('auth/logout', 'POST');
};
