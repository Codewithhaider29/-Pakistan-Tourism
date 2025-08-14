import apiClient from './apiClient';

export const getAllTours = async () => {
  return await apiClient('tours', 'GET');
};

export const getTourById = async (tourId) => {
  return await apiClient(`tours/${tourId}`, 'GET');
};

export const createTour = async (tourData, token) => {
  return await apiClient('tours', 'POST', tourData, token);
};

export const updateTour = async (tourId, tourData, token) => {
  return await apiClient(`tours/${tourId}`, 'PUT', tourData, token);
};

export const deleteTour = async (tourId, token) => {
  return await apiClient(`tours/${tourId}`, 'DELETE', null, token);
};
