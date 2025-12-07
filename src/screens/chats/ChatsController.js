import {useInfiniteQuery} from '@tanstack/react-query';
import {fetchUsers} from './ChatsServices';

export const useChatsController = () => {
  const {
    data,
    isLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
    initialPageParam: 0,
    getNextPageParam: (lastPage) => {
      const nextOffset = lastPage.currentOffset + 10;
      if (nextOffset < lastPage.total) {
        return nextOffset;
      }
      return undefined;
    },
  });

  const users = data?.pages.flatMap(page => page.data) || [];

  const loadMore = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  return {
    users,
    isLoading,
    loadMore,
    isFetchingNextPage,
  };
};