import { api } from './axios';
import type { CategoriaPublica, ProductoPublico } from '../types/producto.types';

export interface BannerPublico {
  id: string;
  titulo: string;
  subtitulo: string | null;
  urlImagen: string;
  urlImagenMobile: string | null;
  urlDestino: string | null;
  orden: number;
  activo: boolean;
}

export const publicApi = {
  listarProductos: (categoriaId?: string) =>
    api.get<ProductoPublico[]>('/api/public/productos', {
      params: categoriaId ? { categoriaId } : {},
    }).then((r) => r.data),

  obtenerProducto: (id: string) =>
    api.get<ProductoPublico>(`/api/public/productos/${id}`).then((r) => r.data),

  buscarProductos: (termino: string) =>
    api.get<ProductoPublico[]>('/api/public/productos/buscar', {
      params: { termino },
    }).then((r) => r.data),

  listarCategorias: () =>
    api.get<CategoriaPublica[]>('/api/public/categorias').then((r) => r.data),

  listarBanners: () =>
    api.get<BannerPublico[]>('/api/public/banners').then((r) => r.data),
};
