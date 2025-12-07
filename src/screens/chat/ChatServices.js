import apiClient from '../../api/client';

export const fetchMessages = async (userId) => {
  const response = await apiClient.get(`/api/posts?userId=${userId}`);
  return response.data.results;
};

export const sendMessage = async (messageData) => {
  const response = await apiClient.post('/api/posts', messageData);
  return response.data;
};