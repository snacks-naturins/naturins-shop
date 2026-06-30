import { api } from './axios';

export interface CarritoResponse {
  id: string;
  clienteId: string;
  nombreCliente: string;
  estado: string;
  fechaCreacion: string;
}

export interface DetalleCarritoResponse {
  id: string;
  carritoId: string;
  presentacionProductoId: string;
  cantidad: number;
  precioUnitario: number;
}

export const cartApi = {
  obtenerPorCliente: (clienteId: string) =>
    api.get<CarritoResponse>(`/api/ecommerce/carrito/por-cliente/${clienteId}`).then((r) => r.data),

  crearCarrito: (clienteId: string) =>
    api.post<CarritoResponse>('/api/ecommerce/carrito', { clienteId }).then((r) => r.data),

  obtenerDetalles: (carritoId: string) =>
    api.get<DetalleCarritoResponse[]>(`/api/ecommerce/detalle-carrito/por-carrito/${carritoId}`).then((r) => r.data),

  agregarItem: (carritoId: string, presentacionProductoId: string, cantidad: number) =>
    api.post<DetalleCarritoResponse>('/api/ecommerce/detalle-carrito', {
      carritoId,
      presentacionProductoId,
      cantidad,
    }).then((r) => r.data),

  actualizarItem: (detalleId: string, cantidad: number) =>
    api.put<DetalleCarritoResponse>(`/api/ecommerce/detalle-carrito/${detalleId}`, {
      cantidad,
    }).then((r) => r.data),

  eliminarItem: (detalleId: string) =>
    api.delete(`/api/ecommerce/detalle-carrito/${detalleId}`),

  vaciarCarrito: (carritoId: string) =>
    api.put(`/api/ecommerce/carrito/${carritoId}/vaciar`),
};
