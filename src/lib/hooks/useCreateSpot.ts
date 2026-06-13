import { useMutation, useQueryClient } from '@tanstack/react-query';

import { api } from '@/lib/api';
import type { NewSpot } from '@/types';

export function useCreateSpot() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: NewSpot) => api.createSpot(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['explore'] });
    },
  });
}
