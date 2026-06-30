import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faTruck, faStore, faTag, faCheck, faSpinner, faXmark,
  faCreditCard, faChevronRight, faMobile, faLandmark,
  faMoneyBill, faQrcode, faCircleInfo, faCopy,
} from '@fortawesome/free-solid-svg-icons';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import { checkoutApi, type MetodoPagoResponse, type ValidarCuponResponse } from '../api/checkout.api';

const schema = z.object({
  tipoEntrega: z.enum(['DELIVERY', 'RECOJO_TIENDA']),
  direccionEntrega: z.string().optional(),
  metodoPagoId: z.string().min(1, 'Selecciona un método de pago'),
}).refine(
  (d) => d.tipoEntrega !== 'DELIVERY' || (d.direccionEntrega && d.direccionEntrega.trim().length > 5),
  { message: 'Ingresa una dirección de entrega válida', path: ['direccionEntrega'] },
);

type FormData = z.infer<typeof schema>;

export default function Checkout() {
  const navigate = useNavigate();
  const { items, total, vaciar } = useCartStore();
  const { isAuthenticated } = useAuthStore();

  const [metodosPago, setMetodosPago] = useState<MetodoPagoResponse[]>([]);
  const [loadingMetodos, setLoadingMetodos] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [codigoCupon, setCodigoCupon] = useState('');
  const [validandoCupon, setValidandoCupon] = useState(false);
  const [cuponAplicado, setCuponAplicado] = useState<ValidarCuponResponse | null>(null);

  const { register, handleSubmit, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { tipoEntrega: 'DELIVERY', metodoPagoId: '' },
  });

  const tipoEntrega = watch('tipoEntrega');
  const metodoPagoId = watch('metodoPagoId');
  const metodoPagoSel = metodosPago.find((m) => m.id === metodoPagoId) ?? null;
  const costoEnvio = tipoEntrega === 'DELIVERY' && !cuponAplicado?.envioGratis ? 10 : 0;
  const descuento = cuponAplicado ? Number(cuponAplicado.descuento) : 0;
  const totalFinal = total() - descuento + costoEnvio;

  useEffect(() => {
    if (!isAuthenticated()) { navigate('/login'); return; }
    if (items.length === 0) { navigate('/carrito'); return; }

    checkoutApi.listarMetodosPago()
      .then((data) => setMetodosPago(data.filter((m) => m.estado === 'ACTIVO')))
      .catch(() => toast.error('No se pudieron cargar los métodos de pago'))
      .finally(() => setLoadingMetodos(false));
  }, []);

  async function aplicarCupon() {
    if (!codigoCupon.trim()) return;
    setValidandoCupon(true);
    try {
      const res = await checkoutApi.validarCupon({ codigo: codigoCupon.trim(), montoSubtotal: total() });
      setCuponAplicado(res);
      toast.success(`Cupón aplicado: ${descuentoLabel(res)}`);
    } catch (err: any) {
      const msg = err?.response?.data?.message ?? 'Cupón inválido o vencido';
      toast.error(msg);
      setCuponAplicado(null);
    } finally {
      setValidandoCupon(false);
    }
  }

  async function onSubmit(data: FormData) {
    setSubmitting(true);
    try {
      const res = await checkoutApi.realizar({
        metodoPagoId: data.metodoPagoId,
        tipoEntrega: data.tipoEntrega,
        direccionEntrega: data.tipoEntrega === 'DELIVERY' ? data.direccionEntrega : undefined,
        cuponId: cuponAplicado?.cuponId,
        items: items.map((i) => ({
          presentacionProductoId: i.presentacionId,
          cantidad: i.cantidad,
          precioUnitario: i.precio,
        })),
      });
      vaciar();
      navigate(`/pedido-confirmado/${res.numeroPedido}`, { state: res });
    } catch (err: any) {
      const msg = err?.response?.data?.message ?? 'Error al procesar el pedido';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  }

  function tipoIcono(tipo: string | null | undefined) {
    switch (tipo) {
      case 'YAPE':
      case 'PLIN':          return faMobile;
      case 'TRANSFERENCIA': return faLandmark;
      case 'TARJETA':       return faCreditCard;
      case 'EFECTIVO':      return faMoneyBill;
      default:              return faCreditCard;
    }
  }

  async function copiar(texto: string) {
    try { await navigator.clipboard.writeText(texto); toast.success('Copiado'); } catch {}
  }

  function descuentoLabel(c: ValidarCuponResponse): string {
    if (c.envioGratis) return 'Envío gratis';
    if (c.tipo === 'PORCENTAJE') return `-S/ ${Number(c.descuento).toFixed(2)}`;
    return `-S/ ${Number(c.descuento).toFixed(2)}`;
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-[#733702] mb-8" style={{ fontFamily: 'Amaranth, sans-serif' }}>
        Finalizar pedido
      </h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid lg:grid-cols-3 gap-8">

          {/* Columna izquierda */}
          <div className="lg:col-span-2 space-y-6">

            {/* Tipo de entrega */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="font-bold text-[#733702] text-lg mb-4 flex items-center gap-2">
                <FontAwesomeIcon icon={faTruck} className="text-[#F1860B]" />
                Tipo de entrega
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: 'DELIVERY', icon: faTruck, label: 'Delivery', desc: 'Entrega a domicilio — S/ 10.00' },
                  { value: 'RECOJO_TIENDA', icon: faStore, label: 'Recojo en tienda', desc: 'Sin costo de envío' },
                ].map((op) => (
                  <label key={op.value}
                    className={`flex items-start gap-3 rounded-xl border-2 p-4 cursor-pointer transition ${
                      tipoEntrega === op.value
                        ? 'border-[#F1860B] bg-[#FFF8F0]'
                        : 'border-gray-200 hover:border-[#F1860B]/50'
                    }`}>
                    <input type="radio" value={op.value} {...register('tipoEntrega')} className="hidden" />
                    <div className={`mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      tipoEntrega === op.value ? 'border-[#F1860B]' : 'border-gray-300'
                    }`}>
                      {tipoEntrega === op.value && (
                        <div className="w-2 h-2 rounded-full bg-[#F1860B]" />
                      )}
                    </div>
                    <div>
                      <p className="font-semibold text-[#2c1a00] flex items-center gap-2">
                        <FontAwesomeIcon icon={op.icon} className="text-[#F1860B] text-sm" />
                        {op.label}
                      </p>
                      <p className="text-xs text-[#8B6B3D] mt-0.5">{op.desc}</p>
                    </div>
                  </label>
                ))}
              </div>

              {tipoEntrega === 'DELIVERY' && (
                <div className="mt-4">
                  <label className="block text-sm font-semibold text-[#733702] mb-1">
                    Dirección de entrega *
                  </label>
                  <input
                    {...register('direccionEntrega')}
                    type="text"
                    placeholder="Ej: Av. Ejemplo 123, Piso 2, Lima"
                    className="w-full border border-[#F1860B]/30 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#F1860B] transition"
                  />
                  {errors.direccionEntrega && (
                    <p className="text-red-500 text-xs mt-1">{errors.direccionEntrega.message}</p>
                  )}
                </div>
              )}
            </div>

            {/* Método de pago */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="font-bold text-[#733702] text-lg mb-4 flex items-center gap-2">
                <FontAwesomeIcon icon={faCreditCard} className="text-[#F1860B]" />
                Método de pago
              </h2>
              {loadingMetodos ? (
                <div className="flex items-center gap-2 text-[#8B6B3D]">
                  <FontAwesomeIcon icon={faSpinner} spin />
                  <span className="text-sm">Cargando métodos de pago...</span>
                </div>
              ) : (
                <div className="space-y-2">
                  {metodosPago.map((m) => (
                    <label key={m.id}
                      className={`flex items-center gap-3 rounded-xl border-2 p-4 cursor-pointer transition ${
                        watch('metodoPagoId') === m.id
                          ? 'border-[#F1860B] bg-[#FFF8F0]'
                          : 'border-gray-200 hover:border-[#F1860B]/50'
                      }`}>
                      <input type="radio" value={m.id} {...register('metodoPagoId')} className="hidden" />
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        watch('metodoPagoId') === m.id ? 'border-[#F1860B]' : 'border-gray-300'
                      }`}>
                        {watch('metodoPagoId') === m.id && (
                          <div className="w-2 h-2 rounded-full bg-[#F1860B]" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-[#2c1a00] flex items-center gap-2">
                          <FontAwesomeIcon icon={tipoIcono(m.tipo)} className="text-[#F1860B] text-sm" />
                          {m.nombre}
                        </p>
                        {(m.tipo === 'YAPE' || m.tipo === 'PLIN') && m.numeroCelular && (
                          <p className="text-xs text-[#8B6B3D] mt-0.5">{m.numeroCelular}</p>
                        )}
                        {m.tipo === 'TRANSFERENCIA' && m.bancoNombre && (
                          <p className="text-xs text-[#8B6B3D] mt-0.5">{m.bancoNombre}</p>
                        )}
                        {m.descripcion && !m.numeroCelular && !m.bancoNombre && (
                          <p className="text-xs text-[#8B6B3D] mt-0.5 line-clamp-1">{m.descripcion}</p>
                        )}
                      </div>
                    </label>
                  ))}
                  {metodosPago.length === 0 && (
                    <p className="text-sm text-[#8B6B3D]">No hay métodos de pago disponibles.</p>
                  )}
                </div>
              )}

              {/* Panel de instrucciones de pago */}
              {metodoPagoSel && (metodoPagoSel.tipo === 'YAPE' || metodoPagoSel.tipo === 'PLIN') && (
                <div className="mt-4 rounded-2xl border-2 border-[#F1860B]/30 bg-[#FFF8F0] p-5">
                  <p className="font-bold text-[#733702] text-sm mb-3 flex items-center gap-2">
                    <FontAwesomeIcon icon={faMobile} className="text-[#F1860B]" />
                    Datos para pagar con {metodoPagoSel.nombre}
                  </p>
                  {metodoPagoSel.numeroCelular && (
                    <div className="flex items-center justify-between rounded-xl bg-white border border-[#F1860B]/20 px-4 py-2.5 mb-3">
                      <div>
                        <p className="text-xs text-[#8B6B3D]">Número de celular</p>
                        <p className="font-mono font-bold text-[#2c1a00] text-lg tracking-wider">
                          {metodoPagoSel.numeroCelular}
                        </p>
                      </div>
                      <button type="button" onClick={() => copiar(metodoPagoSel.numeroCelular!)}
                        className="text-[#F1860B] hover:text-[#d97407] p-2">
                        <FontAwesomeIcon icon={faCopy} />
                      </button>
                    </div>
                  )}
                  {metodoPagoSel.urlQr && (
                    <div className="flex flex-col items-center gap-2">
                      <p className="text-xs text-[#8B6B3D] flex items-center gap-1">
                        <FontAwesomeIcon icon={faQrcode} /> Escanea el código QR
                      </p>
                      <img
                        src={metodoPagoSel.urlQr}
                        alt={`QR ${metodoPagoSel.nombre}`}
                        className="w-48 h-48 object-contain rounded-xl border border-[#F1860B]/20 bg-white p-2"
                        onError={(e) => (e.currentTarget.style.display = 'none')}
                      />
                    </div>
                  )}
                  <p className="mt-3 text-xs text-[#8B6B3D] text-center">
                    Realiza el pago y adjunta el comprobante al confirmar
                  </p>
                </div>
              )}

              {metodoPagoSel?.tipo === 'TRANSFERENCIA' && (
                <div className="mt-4 rounded-2xl border-2 border-blue-200 bg-blue-50 p-5">
                  <p className="font-bold text-blue-800 text-sm mb-3 flex items-center gap-2">
                    <FontAwesomeIcon icon={faLandmark} className="text-blue-600" />
                    Datos para transferencia bancaria
                  </p>
                  {metodoPagoSel.bancoNombre && (
                    <div className="mb-2">
                      <p className="text-xs text-blue-600 font-medium">Banco</p>
                      <p className="font-bold text-blue-900">{metodoPagoSel.bancoNombre}</p>
                    </div>
                  )}
                  {metodoPagoSel.numeroCuenta && (
                    <div className="flex items-center justify-between rounded-xl bg-white border border-blue-200 px-4 py-2.5 mb-2">
                      <div>
                        <p className="text-xs text-blue-600">Número de cuenta</p>
                        <p className="font-mono font-bold text-blue-900">{metodoPagoSel.numeroCuenta}</p>
                      </div>
                      <button type="button" onClick={() => copiar(metodoPagoSel.numeroCuenta!)}
                        className="text-blue-500 hover:text-blue-700 p-2">
                        <FontAwesomeIcon icon={faCopy} />
                      </button>
                    </div>
                  )}
                  {metodoPagoSel.cuentaInterbancaria && (
                    <div className="flex items-center justify-between rounded-xl bg-white border border-blue-200 px-4 py-2.5">
                      <div>
                        <p className="text-xs text-blue-600">CCI (cuenta interbancaria)</p>
                        <p className="font-mono font-bold text-blue-900 text-sm">{metodoPagoSel.cuentaInterbancaria}</p>
                      </div>
                      <button type="button" onClick={() => copiar(metodoPagoSel.cuentaInterbancaria!)}
                        className="text-blue-500 hover:text-blue-700 p-2">
                        <FontAwesomeIcon icon={faCopy} />
                      </button>
                    </div>
                  )}
                  <p className="mt-3 text-xs text-blue-700 text-center">
                    Realiza la transferencia y envía el voucher por WhatsApp o correo
                  </p>
                </div>
              )}

              {metodoPagoSel?.tipo === 'TARJETA' && (
                <div className="mt-4 rounded-2xl border-2 border-amber-200 bg-amber-50 p-4 flex items-start gap-3">
                  <FontAwesomeIcon icon={faCircleInfo} className="text-amber-500 mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-amber-800 text-sm">Pago con tarjeta</p>
                    <p className="text-xs text-amber-700 mt-1">
                      {metodoPagoSel.descripcion
                        ? metodoPagoSel.descripcion
                        : 'Próximamente disponible el pago directo con tarjeta. Por ahora coordina el pago al recibir tu pedido.'}
                    </p>
                  </div>
                </div>
              )}

              {(metodoPagoSel?.tipo === 'EFECTIVO' || metodoPagoSel?.tipo === 'OTRO') && metodoPagoSel.descripcion && (
                <div className="mt-4 rounded-2xl border-2 border-gray-200 bg-gray-50 p-4 flex items-start gap-3">
                  <FontAwesomeIcon icon={faCircleInfo} className="text-gray-400 mt-0.5 shrink-0" />
                  <p className="text-sm text-gray-600">{metodoPagoSel.descripcion}</p>
                </div>
              )}

              {errors.metodoPagoId && (
                <p className="text-red-500 text-xs mt-2">{errors.metodoPagoId.message}</p>
              )}
            </div>

            {/* Cupón */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="font-bold text-[#733702] text-lg mb-4 flex items-center gap-2">
                <FontAwesomeIcon icon={faTag} className="text-[#F1860B]" />
                Código de descuento
              </h2>
              {cuponAplicado ? (
                <div className="flex items-center justify-between rounded-xl bg-green-50 border border-green-200 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <FontAwesomeIcon icon={faCheck} className="text-green-600" />
                    <span className="font-mono font-bold text-green-700">{cuponAplicado.codigo}</span>
                    <span className="text-sm text-green-600">{descuentoLabel(cuponAplicado)}</span>
                  </div>
                  <button type="button" onClick={() => { setCuponAplicado(null); setCodigoCupon(''); }}
                    className="text-gray-400 hover:text-gray-600">
                    <FontAwesomeIcon icon={faXmark} />
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={codigoCupon}
                    onChange={(e) => setCodigoCupon(e.target.value.toUpperCase())}
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), aplicarCupon())}
                    placeholder="Ej: DESCUENTO10"
                    className="flex-1 border border-[#F1860B]/30 rounded-xl px-4 py-2.5 text-sm font-mono uppercase outline-none focus:border-[#F1860B] transition"
                  />
                  <button type="button" onClick={aplicarCupon} disabled={!codigoCupon || validandoCupon}
                    className="rounded-xl bg-[#733702] text-white px-4 py-2.5 text-sm font-semibold hover:bg-[#5c2e02] transition disabled:opacity-50 flex items-center gap-2">
                    {validandoCupon ? <FontAwesomeIcon icon={faSpinner} spin /> : 'Aplicar'}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Resumen del pedido */}
          <div>
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
              <h2 className="font-bold text-[#733702] text-lg mb-4">Tu pedido</h2>

              <div className="space-y-2 mb-4">
                {items.map((item) => (
                  <div key={item.presentacionId} className="flex justify-between text-sm">
                    <span className="text-[#8B6B3D] truncate max-w-[65%]">
                      {item.nombreProducto} <span className="text-[#2c1a00] font-medium">×{item.cantidad}</span>
                    </span>
                    <span className="font-semibold text-[#2c1a00]">S/ {(item.precio * item.cantidad).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-100 pt-3 space-y-2 text-sm">
                <div className="flex justify-between text-[#8B6B3D]">
                  <span>Subtotal</span>
                  <span>S/ {total().toFixed(2)}</span>
                </div>
                {descuento > 0 && (
                  <div className="flex justify-between text-green-600 font-medium">
                    <span>Descuento</span>
                    <span>-S/ {descuento.toFixed(2)}</span>
                  </div>
                )}
                {cuponAplicado?.envioGratis ? (
                  <div className="flex justify-between text-green-600 font-medium">
                    <span>Envío</span>
                    <span>¡Gratis!</span>
                  </div>
                ) : costoEnvio > 0 ? (
                  <div className="flex justify-between text-[#8B6B3D]">
                    <span>Envío</span>
                    <span>S/ {costoEnvio.toFixed(2)}</span>
                  </div>
                ) : tipoEntrega === 'RECOJO_TIENDA' ? (
                  <div className="flex justify-between text-green-600">
                    <span>Envío</span>
                    <span>Gratis (recojo)</span>
                  </div>
                ) : null}
              </div>

              <div className="border-t border-[#F1860B]/20 mt-3 pt-3 flex justify-between font-bold text-base">
                <span className="text-[#733702]">Total</span>
                <span className="text-[#F1860B] text-xl">S/ {totalFinal.toFixed(2)}</span>
              </div>

              <button
                type="submit"
                disabled={submitting || loadingMetodos}
                className="mt-5 flex items-center justify-center gap-2 w-full bg-[#F1860B] text-white font-bold py-3.5 rounded-xl hover:bg-[#d97407] transition disabled:opacity-60 text-base"
              >
                {submitting ? (
                  <><FontAwesomeIcon icon={faSpinner} spin /> Procesando...</>
                ) : (
                  <>Confirmar pedido <FontAwesomeIcon icon={faChevronRight} /></>
                )}
              </button>
              <p className="text-center text-xs text-[#8B6B3D] mt-3">
                Al confirmar aceptas nuestros términos de compra
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
