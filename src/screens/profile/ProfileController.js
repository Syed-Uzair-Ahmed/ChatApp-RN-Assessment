import {useQuery} from '@tanstack/react-query';
import {fetchUserProfile} from './ProfileServices';
import useUserStore from '../../store/userStore';

export const useProfileController = (userId) => {
  const {data: profile, isLoading} = useQuery({
    queryKey: ['userProfile', userId],
    queryFn: () => fetchUserProfile(userId),
    enabled: !!userId,
  });

  const blockedUsers = useUserStore((state) => state.blockedUsers);
  const blockUser = useUserStore((state) => state.blockUser);
  const unblockUser = useUserStore((state) => state.unblockUser);

  const isBlocked = blockedUsers.includes(parseInt(userId));

  const toggleBlock = () => {
    if (isBlocked) {
      unblockUser(parseInt(userId));
    } else {
      blockUser(parseInt(userId));
    }
  };

  return {
    profile,
    isLoading,
    isBlocked,
    toggleBlock,
  };
};