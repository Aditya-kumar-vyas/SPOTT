import { useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api';

export function useRoutes(cityId: string | undefined) {
  return useQuery({
    queryKey: ['routes', cityId],
    queryFn: () => api.listRoutes(cityId as string),
    enabled: !!cityId,
  });
}
