import { create } from 'zustand';

const useUserStore = create((set) => ({
  blockedUsers: [],
  
  blockUser: (userId) =>
    set((state) => ({
      blockedUsers: [...state.blockedUsers, userId],
    })),
  
  unblockUser: (userId) =>
    set((state) => ({
      blockedUsers: state.blockedUsers.filter((id) => id !== userId),
    })),
  
  isBlocked: (userId) => (state) =>
    state.blockedUsers.includes(userId),
}));

export default useUserStore;