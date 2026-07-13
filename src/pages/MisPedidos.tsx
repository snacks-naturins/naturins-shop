import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBoxOpen, faSpinner, faArrowLeft, faTruck, faStore, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { useAuthStore } from '../store/authStore';
import { pedidoApi, type PedidoClienteResponse } from '../api/pedido.api';

const ESTADO_INFO: Record<string, { label: string; classes: string }> = {
  NUEVO:           { label: 'Nuevo',        classes: 'bg-blue-100 text-blue-700' },
  CONFIRMADO:      { label: 'Confirmado',   classes: 'bg-amber-100 text-amber-700' },
  EN_PREPARACION:  { label: 'En preparación', classes: 'bg-orange-100 text-orange-700' },
  LISTO_DESPACHO:  { label: 'Listo',        classes: 'bg-yellow-100 text-yellow-700' },
  EN_CAMINO:       { label: 'En camino',    classes: 'bg-purple-100 text-purple-700' },
  ENTREGADO:       { label: 'Entregado',    classes: 'bg-green-100 text-green-700' },
  CANCELADO:       { label: 'Cancelado',    classes: 'bg-gray-100 text-gray-500' },
  DEVUELTO:        { label: 'Devuelto',     classes: 'bg-red-100 text-red-600' },
};

export default function MisPedidos() {
  const navigate = useNavigate();
  const { usuario, isAuthenticated } = useAuthStore();
  const [pedidos, setPedidos] = useState<PedidoClienteResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated()) { navigate('/login'); return; }
    if (!usuario?.clienteId) { setLoading(false); return; }

    pedidoApi.listarPorCliente(usuario.clienteId)
      .then((data) => setPedidos(data.filter((p) => p.estado !== 'CANCELADO' || true).reverse()))
      .catch(() => setError('No se pudieron cargar tus pedidos'))
      .finally(() => setLoading(false));
  }, []);

  function estadoInfo(e: string) {
    return ESTADO_INFO[e] ?? { label: e, classes: 'bg-gray-100 text-gray-500' };
  }

  function formatFecha(f: string) {
    return new Date(f).toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="flex items-center gap-3 mb-8">
        <Link to="/mi-cuenta" className="text-[#8B6B3D] hover:text-[#F1860B] transition">
          <FontAwesomeIcon icon={faArrowLeft} />
        </Link>
        <h1 className="text-3xl font-bold text-[#733702]" style={{ fontFamily: 'Amaranth, sans-serif' }}>
          Mis pedidos
        </h1>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20 text-[#8B6B3D]">
          <FontAwesomeIcon icon={faSpinner} spin className="text-3xl mr-3" />
          Cargando pedidos...
        </div>
      ) : error ? (
        <div className="text-center py-12 text-red-500">{error}</div>
      ) : pedidos.length === 0 ? (
        <div className="text-center py-16">
          <FontAwesomeIcon icon={faBoxOpen} className="text-6xl text-[#F1860B]/30 mb-4" />
          <h2 className="text-xl font-bold text-[#733702] mb-2">Aún no tienes pedidos</h2>
          <p className="text-[#8B6B3D] mb-6">¡Haz tu primer pedido y recíbelo en casa!</p>
          <Link to="/productos"
            className="inline-flex items-center gap-2 bg-[#F1860B] text-white font-bold px-6 py-3 rounded-xl hover:bg-[#d97407] transition">
            Ver productos
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {pedidos.map((p) => {
            const info = estadoInfo(p.estado);
            return (
              <div key={p.id}
                className="bg-white rounded-2xl shadow-sm p-5 hover:shadow-md transition">
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-mono font-bold text-[#733702] text-sm">{p.numeroPedido}</p>
                    <p className="text-xs text-[#8B6B3D] mt-0.5">{formatFecha(p.fechaCreacion)}</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${info.classes}`}>
                    {info.label}
                  </span>
                </div>

                {/* Entrega */}
                <div className="flex items-center gap-2 text-sm text-[#8B6B3D] mb-3">
                  <FontAwesomeIcon
                    icon={p.tipoEntrega === 'DELIVERY' ? faTruck : faStore}
                    className="text-[#F1860B]"
                  />
                  <span>
                    {p.tipoEntrega === 'DELIVERY' ? 'Delivery' : 'Recojo en tienda'}
                    {p.direccionEntrega && ` — ${p.direccionEntrega}`}
                  </span>
                </div>

                {/* Totales */}
                <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                  <div className="text-sm text-[#8B6B3D]">
                    {p.metodoPagoNombre}
                    {p.estadoPago === 'PAGADO' && (
                      <span className="ml-2 text-xs bg-green-100 text-green-700 rounded-full px-2 py-0.5">Pagado</span>
                    )}
                    {p.estadoPago === 'PENDIENTE' && (
                      <span className="ml-2 text-xs bg-gray-100 text-gray-500 rounded-full px-2 py-0.5">Pago pendiente</span>
                    )}
                  </div>
                  <span className="font-bold text-[#F1860B]">S/ {Number(p.total).toFixed(2)}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
