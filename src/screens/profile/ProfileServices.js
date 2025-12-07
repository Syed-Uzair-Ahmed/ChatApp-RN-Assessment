import apiClient from '../../api/client';

export const fetchUserProfile = async (userId) => {
  const response = await apiClient.get(`/api/users/${userId}`);
  return response.data;
};