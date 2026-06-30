import { useQuery } from '@tanstack/react-query';
import { publicApi } from '../api/public.api';

export function useProducto(id: string) {
  return useQuery({
    queryKey: ['producto', id],
    queryFn: () => publicApi.obtenerProducto(id),
    enabled: !!id,
  });
}
