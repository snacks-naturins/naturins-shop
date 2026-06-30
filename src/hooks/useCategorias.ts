import { useQuery } from '@tanstack/react-query';
import { publicApi } from '../api/public.api';

export function useCategorias() {
  return useQuery({
    queryKey: ['categorias'],
    queryFn: publicApi.listarCategorias,
    staleTime: 10 * 60 * 1000,
  });
}
