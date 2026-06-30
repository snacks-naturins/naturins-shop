import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faMinus, faTrash, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import EmptyState from '../components/ui/EmptyState';
import { useNavigate } from 'react-router-dom';

export default function Carrito() {
  const { items, quitar, setCantidad, total, vaciar } = useCartStore();
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();
  const destino = isAuthenticated() ? '/checkout' : '/login';

  if (items.length === 0) {
    return (
      <EmptyState
        titulo="Tu carrito está vacío"
        descripcion="Agrega productos para comenzar tu pedido."
        actionLabel="Ver productos"
        onAction={() => navigate('/productos')}
      />
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-[#733702] mb-8" style={{ fontFamily: 'Amaranth, sans-serif' }}>
        Tu carrito
      </h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-3">
          {items.map((item) => (
            <div key={item.presentacionId} className="bg-white rounded-2xl p-4 flex gap-4 items-center shadow-sm">
              <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#FDF6E3] shrink-0">
                {item.imagen ? (
                  <img src={item.imagen} alt={item.nombreProducto} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-2xl">🌿</div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-[#2c1a00]">{item.nombreProducto}</p>
                <p className="text-sm text-[#8B6B3D]">{item.nombre}</p>
                <p className="font-bold text-[#F1860B]">S/ {item.precio.toFixed(2)}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => setCantidad(item.presentacionId, item.cantidad - 1)}
                  className="w-8 h-8 rounded-full bg-[#FDF6E3] text-[#733702] hover:bg-[#F1860B] hover:text-white transition flex items-center justify-center"
                >
                  <FontAwesomeIcon icon={faMinus} className="text-xs" />
                </button>
                <span className="w-8 text-center font-semibold">{item.cantidad}</span>
                <button
                  onClick={() => setCantidad(item.presentacionId, item.cantidad + 1)}
                  disabled={item.cantidad >= item.stockDisponible}
                  className="w-8 h-8 rounded-full bg-[#FDF6E3] text-[#733702] hover:bg-[#F1860B] hover:text-white transition flex items-center justify-center disabled:opacity-40"
                >
                  <FontAwesomeIcon icon={faPlus} className="text-xs" />
                </button>
                <button
                  onClick={() => quitar(item.presentacionId)}
                  className="ml-2 w-8 h-8 rounded-full text-red-400 hover:bg-red-50 transition flex items-center justify-center"
                >
                  <FontAwesomeIcon icon={faTrash} className="text-xs" />
                </button>
              </div>
              <p className="w-20 text-right font-bold text-[#733702] shrink-0">
                S/ {(item.precio * item.cantidad).toFixed(2)}
              </p>
            </div>
          ))}

          <button
            onClick={vaciar}
            className="text-sm text-red-400 hover:text-red-600 transition font-medium"
          >
            Vaciar carrito
          </button>
        </div>

        {/* Resumen */}
        <div className="bg-white rounded-2xl p-6 shadow-sm h-fit sticky top-24">
          <h2 className="font-bold text-[#733702] text-lg mb-4">Resumen</h2>
          <div className="space-y-2 text-sm text-[#8B6B3D] mb-4">
            {items.map((i) => (
              <div key={i.presentacionId} className="flex justify-between">
                <span className="truncate max-w-[60%]">{i.nombreProducto} × {i.cantidad}</span>
                <span className="font-semibold text-[#2c1a00]">S/ {(i.precio * i.cantidad).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-[#F1860B]/20 pt-3 flex justify-between font-bold text-base">
            <span className="text-[#733702]">Total</span>
            <span className="text-[#F1860B]">S/ {total().toFixed(2)}</span>
          </div>
          <Link
            to={destino}
            className="mt-4 flex items-center justify-center gap-2 w-full bg-[#F1860B] text-white font-bold py-3 rounded-xl hover:bg-[#d97407] transition"
          >
            {isAuthenticated() ? 'Ir al checkout' : 'Continuar'} <FontAwesomeIcon icon={faArrowRight} />
          </Link>
          <Link to="/productos" className="block text-center text-sm text-[#8B6B3D] hover:text-[#F1860B] mt-3 transition">
            Seguir comprando
          </Link>
        </div>
      </div>
    </div>
  );
}
