import { useQuery } from '@tanstack/react-query';
import { publicApi } from '../api/public.api';

export function useProductos(categoriaId?: string) {
  return useQuery({
    queryKey: ['productos', categoriaId ?? 'all'],
    queryFn: () => publicApi.listarProductos(categoriaId),
  });
}

export function useBuscarProductos(termino: string) {
  return useQuery({
    queryKey: ['productos', 'buscar', termino],
    queryFn: () => publicApi.buscarProductos(termino),
    enabled: termino.trim().length >= 2,
  });
}
