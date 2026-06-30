import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faMinus, faTrash, faCartShopping } from '@fortawesome/free-solid-svg-icons';
import { useCartStore } from '../../store/cartStore';

interface MiniCartProps {
  onClose: () => void;
}

export default function MiniCart({ onClose }: MiniCartProps) {
  const { items, quitar, setCantidad, total } = useCartStore();

  return (
    <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-xl border border-[#F1860B]/20 z-50 overflow-hidden">
      <div className="p-4 border-b border-[#F1860B]/10 flex items-center justify-between">
        <span className="font-bold text-[#733702]">Tu carrito</span>
        <FontAwesomeIcon icon={faCartShopping} className="text-[#F1860B]" />
      </div>

      {items.length === 0 ? (
        <div className="p-8 text-center text-[#8B6B3D] text-sm">
          El carrito está vacío
        </div>
      ) : (
        <>
          <ul className="max-h-64 overflow-y-auto divide-y divide-[#F1860B]/10">
            {items.map((item) => (
              <li key={item.presentacionId} className="p-3 flex gap-3 items-center">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#2c1a00] truncate">{item.nombreProducto}</p>
                  <p className="text-xs text-[#8B6B3D]">{item.nombre}</p>
                  <p className="text-sm font-bold text-[#F1860B]">S/ {(item.precio * item.cantidad).toFixed(2)}</p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => setCantidad(item.presentacionId, item.cantidad - 1)}
                    className="w-6 h-6 rounded-full bg-[#FDF6E3] text-[#733702] hover:bg-[#F1860B] hover:text-white transition text-xs flex items-center justify-center"
                  >
                    <FontAwesomeIcon icon={faMinus} />
                  </button>
                  <span className="text-sm font-semibold w-5 text-center">{item.cantidad}</span>
                  <button
                    onClick={() => setCantidad(item.presentacionId, item.cantidad + 1)}
                    disabled={item.cantidad >= item.stockDisponible}
                    className="w-6 h-6 rounded-full bg-[#FDF6E3] text-[#733702] hover:bg-[#F1860B] hover:text-white transition text-xs flex items-center justify-center disabled:opacity-40"
                  >
                    <FontAwesomeIcon icon={faPlus} />
                  </button>
                  <button
                    onClick={() => quitar(item.presentacionId)}
                    className="ml-1 w-6 h-6 rounded-full text-red-400 hover:bg-red-50 transition text-xs flex items-center justify-center"
                  >
                    <FontAwesomeIcon icon={faTrash} />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="p-4 border-t border-[#F1860B]/10 space-y-3">
            <div className="flex justify-between text-sm font-bold">
              <span className="text-[#733702]">Total</span>
              <span className="text-[#F1860B]">S/ {total().toFixed(2)}</span>
            </div>
            <Link
              to="/carrito"
              onClick={onClose}
              className="block w-full text-center bg-[#F1860B] text-white font-bold py-2.5 rounded-xl hover:bg-[#d97407] transition"
            >
              Ver carrito
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
