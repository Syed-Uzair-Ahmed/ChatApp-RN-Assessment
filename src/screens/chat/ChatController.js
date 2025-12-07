import {useQuery, useMutation, useQueryClient} from '@tanstack/react-query';
import {fetchMessages, sendMessage} from './ChatServices';

export const useChatController = (userId) => {
  const queryClient = useQueryClient();

  // Fetch messages
  const {data, isLoading, error} = useQuery({
    queryKey: ['messages', userId],
    queryFn: () => fetchMessages(userId),
    enabled: !!userId,
  });

  // Extract messages array from response
  const messages = data || [];

  console.log('ChatController - raw data:', data);
  console.log('ChatController - messages array:', messages);

  // Send message with optimistic update
  const sendMutation = useMutation({
    mutationFn: sendMessage,
    onMutate: async (newMessage) => {
      await queryClient.cancelQueries(['messages', userId]);

      const previousMessages = queryClient.getQueryData(['messages', userId]);

      const optimisticMessage = {
        id: Date.now(),
        ...newMessage,
        userId: parseInt(userId),
        createdAt: new Date().toISOString(),
      };

      queryClient.setQueryData(['messages', userId], (old = []) => [
        ...old,
        optimisticMessage,
      ]);

      return {previousMessages};
    },
    onError: (err, newMessage, context) => {
      queryClient.setQueryData(['messages', userId], context.previousMessages);
    },
    onSettled: () => {
      queryClient.invalidateQueries(['messages', userId]);
    },
  });

  const handleSendMessage = (text) => {
    if (text.trim()) {
      sendMutation.mutate({
        title: text.substring(0, 30),
        body: text,
        userId: parseInt(userId),
      });
    }
  };

  return {
    messages,
    isLoading,
    handleSendMessage,
    isSending: sendMutation.isPending,
  };
};