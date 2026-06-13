import { useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api';

export function useActiveCity() {
  return useQuery({
    queryKey: ['activeCity'],
    queryFn: () => api.getActiveCity(),
  });
}
