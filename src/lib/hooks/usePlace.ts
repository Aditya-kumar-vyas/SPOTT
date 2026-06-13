import { useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api';

export function usePlace(id: string) {
  return useQuery({
    queryKey: ['place', id],
    queryFn: () => api.getPlace(id),
  });
}
