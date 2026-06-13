import { useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api';

import { useActiveCity } from './useActiveCity';

export function useExplore() {
  const { data: city } = useActiveCity();
  const cityId = city?.id;

  return useQuery({
    queryKey: ['explore', cityId],
    queryFn: () => api.getExplore(cityId!),
    enabled: !!cityId,
  });
}
