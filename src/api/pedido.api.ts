import { api } from './axios';

export interface PedidoClienteResponse {
  id: string;
  numeroPedido: string;
  tipoEntrega: string;
  direccionEntrega: string | null;
  metodoPagoNombre: string;
  descuento: number;
  subTotal: number;
  costoEnvio: number;
  igv: number;
  total: number;
  estado: string;
  estadoPago: string;
  fechaCreacion: string;
}

export const pedidoApi = {
  listarPorCliente: (clienteId: string) =>
    api.get<PedidoClienteResponse[]>(`/api/pedidos/por-cliente/${clienteId}`).then((r) => r.data),
};
