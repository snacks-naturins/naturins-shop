export type EstadoPedido = 'PENDIENTE' | 'CONFIRMADO' | 'EN_PREPARACION' | 'ENVIADO' | 'ENTREGADO' | 'CANCELADO';
export type TipoEntrega = 'DELIVERY' | 'RECOJO_EN_TIENDA';

export interface DetallePedido {
  presentacionId: string;
  nombrePresentacion: string;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}

export interface Pedido {
  id: string;
  numeroPedido: string;
  estado: EstadoPedido;
  tipoEntrega: TipoEntrega;
  direccionEntrega: string | null;
  subtotal: number;
  igv: number;
  costoEnvio: number;
  total: number;
  fechaCreacion: string;
  detalles: DetallePedido[];
}
