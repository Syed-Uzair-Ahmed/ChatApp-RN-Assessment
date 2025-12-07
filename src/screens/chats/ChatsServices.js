import apiClient from '../../api/client';

export const fetchUsers = async ({pageParam = 0}) => {
  const response = await apiClient.get(`/api/users?limit=10&offset=${pageParam}`);
  return {
    data: response.data.results,
    total: response.data.total,
    currentOffset: pageParam,
  };
};