import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { EmotionGuidance } from '@/backend';

export function useProcessEmotion() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation<EmotionGuidance, Error, string>({
    mutationFn: async (description: string) => {
      if (!actor) {
        throw new Error('Actor not initialized');
      }
      return await actor.processEmotionInput(description);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['emotions'] });
    },
  });
}
