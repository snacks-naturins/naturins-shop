import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping } from '@fortawesome/free-solid-svg-icons';
import type { ProductoPublico } from '../../types/producto.types';
import { useCartStore } from '../../store/cartStore';
import { toast } from 'sonner';
import Badge from './Badge';

interface ProductCardProps {
  producto: ProductoPublico;
}

export default function ProductCard({ producto }: ProductCardProps) {
  const agregar = useCartStore((s) => s.agregar);

  const presentacionPrincipal = producto.presentaciones[0];
  const stockTotal = producto.presentaciones.reduce((s, p) => s + p.stockDisponible, 0);
  const sinStock = stockTotal === 0;

  function handleAgregar(e: React.MouseEvent) {
    e.preventDefault();
    if (!presentacionPrincipal || sinStock) return;
    agregar({
      presentacionId: presentacionPrincipal.id,
      productoId: producto.id,
      nombre: presentacionPrincipal.nombre,
      nombreProducto: producto.nombre,
      precio: presentacionPrincipal.promocion?.precioPromocion ?? presentacionPrincipal.precioVenta,
      imagen: producto.urlImagen,
      stockDisponible: presentacionPrincipal.stockDisponible,
    });
    toast.success(`"${producto.nombre}" añadido al carrito`);
  }

  return (
    <Link
      to={`/producto/${producto.id}`}
      className="group bg-white rounded-2xl overflow-hidden shadow hover:shadow-lg transition-shadow block"
    >
      <div className="relative h-52 bg-[#FDF6E3] flex items-center justify-center overflow-hidden">
        {producto.urlImagen ? (
          <img
            src={producto.urlImagen}
            alt={producto.nombre}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <span className="text-5xl">🌿</span>
        )}
        {sinStock && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <Badge variant="gray">Sin stock</Badge>
          </div>
        )}
        <span
          className="absolute top-2 left-2 text-xs font-semibold px-2 py-0.5 rounded-full text-white"
          style={{ backgroundColor: producto.categoriaColor ?? '#8B6B3D' }}
        >
          {producto.categoriaNombre}
        </span>
        {!sinStock && presentacionPrincipal?.promocion && (
          <span className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
            -{Math.round((presentacionPrincipal.precioVenta - presentacionPrincipal.promocion.precioPromocion) / presentacionPrincipal.precioVenta * 100)}%
          </span>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-[#2c1a00] text-base leading-tight line-clamp-2">
          {producto.nombre}
        </h3>
        {presentacionPrincipal && (
          <div className="mt-1">
            <div className="flex items-baseline gap-1.5 flex-wrap">
              <span className="text-[#F1860B] font-bold text-lg">
                S/ {(presentacionPrincipal.promocion?.precioPromocion ?? presentacionPrincipal.precioVenta).toFixed(2)}
              </span>
              {presentacionPrincipal.promocion && (
                <span className="text-sm text-[#8B6B3D] line-through">
                  S/ {presentacionPrincipal.precioVenta.toFixed(2)}
                </span>
              )}
              <span className="text-xs text-[#8B6B3D] font-normal">
                / {presentacionPrincipal.nombre}
              </span>
            </div>
          </div>
        )}
        <button
          onClick={handleAgregar}
          disabled={sinStock}
          className={`mt-3 w-full flex items-center justify-center gap-2 py-2 rounded-xl font-semibold text-sm transition
            ${sinStock
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : 'bg-[#F1860B] text-white hover:bg-[#d97407] active:scale-95'
            }`}
        >
          <FontAwesomeIcon icon={faCartShopping} />
          {sinStock ? 'Sin stock' : 'Agregar al carrito'}
        </button>
      </div>
    </Link>
  );
}
