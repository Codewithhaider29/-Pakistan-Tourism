import apiClient from './apiClient';

export const getReviews = async (tourId) => {
  return await apiClient(`reviews/${tourId}`, 'GET');
};

export const addReview = async (tourId, reviewData, token) => {
  return await apiClient(`reviews/${tourId}`, 'POST', reviewData, token);
};

export const deleteReview = async (reviewId, token) => {
  return await apiClient(`reviews/${reviewId}`, 'DELETE', null, token);
};
