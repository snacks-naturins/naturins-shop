export interface CartItem {
  presentacionId: string;
  productoId: string;
  nombre: string;
  nombreProducto: string;
  precio: number;
  imagen: string | null;
  cantidad: number;
  stockDisponible: number;
}
