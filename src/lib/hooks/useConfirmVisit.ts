import { useMutation, useQueryClient } from '@tanstack/react-query';

import { api } from '@/lib/api';

export function useConfirmVisit() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ planId, didGo }: { planId: string; didGo: boolean }) =>
      api.confirmVisit(planId, didGo),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['plans'] });
    },
  });
}
