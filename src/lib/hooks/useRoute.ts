import { useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api';

export function useRoute(id: string) {
  return useQuery({
    queryKey: ['route', id],
    queryFn: () => api.getRoute(id),
  });
}
