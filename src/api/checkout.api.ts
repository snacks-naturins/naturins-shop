import { api } from './axios';

export type TipoMetodoPago = 'YAPE' | 'PLIN' | 'TRANSFERENCIA' | 'TARJETA' | 'EFECTIVO' | 'OTRO';

export interface MetodoPagoResponse {
  id: string;
  nombre: string;
  tipo: TipoMetodoPago | null;
  estado: string;
  descripcion?: string | null;
  urlQr?: string | null;
  numeroCelular?: string | null;
  bancoNombre?: string | null;
  numeroCuenta?: string | null;
  cuentaInterbancaria?: string | null;
}

export interface ValidarCuponRequest {
  codigo: string;
  montoSubtotal: number;
}

export interface ValidarCuponResponse {
  cuponId: string;
  codigo: string;
  tipo: 'PORCENTAJE' | 'MONTO_FIJO' | 'ENVIO_GRATIS';
  descuento: number;
  envioGratis: boolean;
}

export interface ItemCheckoutRequest {
  presentacionProductoId: string;
  cantidad: number;
  precioUnitario: number;
}

export interface CheckoutRequest {
  metodoPagoId: string;
  tipoEntrega: 'DELIVERY' | 'RECOJO_TIENDA' | 'AGENCIA';
  direccionEntrega?: string;
  cuponId?: string;
  items: ItemCheckoutRequest[];
}

export interface CheckoutResponse {
  pedidoId: string;
  numeroPedido: string;
  subtotal: number;
  descuento: number;
  costoEnvio: number;
  total: number;
  estado: string;
}

export const checkoutApi = {
  listarMetodosPago: () =>
    api.get<MetodoPagoResponse[]>('/api/metodos-pago').then((r) => r.data),

  validarCupon: (data: ValidarCuponRequest) =>
    api.post<ValidarCuponResponse>('/api/ecommerce/cupones/validar', data).then((r) => r.data),

  realizar: (data: CheckoutRequest) =>
    api.post<CheckoutResponse>('/api/ecommerce/checkout', data).then((r) => r.data),
};
