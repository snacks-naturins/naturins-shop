import { useQuery } from '@tanstack/react-query';
import { publicApi } from '../api/public.api';

export function useBanners() {
  return useQuery({
    queryKey: ['banners'],
    queryFn: publicApi.listarBanners,
    staleTime: 1000 * 60 * 5,
  });
}
