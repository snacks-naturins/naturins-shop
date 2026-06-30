import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleCheck, faBoxOpen, faArrowRight, faHome } from '@fortawesome/free-solid-svg-icons';
import type { CheckoutResponse } from '../api/checkout.api';

export default function PedidoConfirmado() {
  const { numeroPedido } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const pedido = location.state as CheckoutResponse | null;

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md text-center">
        <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
          <FontAwesomeIcon icon={faCircleCheck} className="text-5xl text-green-500" />
        </div>

        <h1 className="text-3xl font-bold text-[#733702] mb-2" style={{ fontFamily: 'Amaranth, sans-serif' }}>
          ¡Pedido confirmado!
        </h1>
        <p className="text-[#8B6B3D] mb-6">
          Gracias por tu compra. Recibirás actualizaciones del estado de tu pedido.
        </p>

        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6 text-left">
          <div className="flex items-center gap-3 mb-4">
            <FontAwesomeIcon icon={faBoxOpen} className="text-[#F1860B] text-xl" />
            <div>
              <p className="text-xs text-[#8B6B3D]">Número de pedido</p>
              <p className="font-bold text-[#733702] font-mono text-lg">{numeroPedido}</p>
            </div>
          </div>

          {pedido && (
            <div className="space-y-2 border-t border-gray-100 pt-4 text-sm">
              <div className="flex justify-between text-[#8B6B3D]">
                <span>Subtotal</span>
                <span>S/ {Number(pedido.subtotal).toFixed(2)}</span>
              </div>
              {Number(pedido.descuento) > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Descuento</span>
                  <span>-S/ {Number(pedido.descuento).toFixed(2)}</span>
                </div>
              )}
              {Number(pedido.costoEnvio) > 0 && (
                <div className="flex justify-between text-[#8B6B3D]">
                  <span>Envío</span>
                  <span>S/ {Number(pedido.costoEnvio).toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between font-bold border-t border-gray-100 pt-2 mt-2">
                <span className="text-[#733702]">Total pagado</span>
                <span className="text-[#F1860B] text-base">S/ {Number(pedido.total).toFixed(2)}</span>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-3">
          <button
            onClick={() => navigate('/mis-pedidos')}
            className="flex items-center justify-center gap-2 w-full bg-[#F1860B] text-white font-bold py-3 rounded-xl hover:bg-[#d97407] transition"
          >
            Ver mis pedidos <FontAwesomeIcon icon={faArrowRight} />
          </button>
          <button
            onClick={() => navigate('/')}
            className="flex items-center justify-center gap-2 w-full border border-[#F1860B]/30 text-[#733702] font-semibold py-3 rounded-xl hover:bg-[#FFF8F0] transition"
          >
            <FontAwesomeIcon icon={faHome} /> Seguir comprando
          </button>
        </div>
      </div>
    </div>
  );
}
