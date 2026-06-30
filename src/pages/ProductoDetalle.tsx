import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping, faChevronLeft } from '@fortawesome/free-solid-svg-icons';
import { useProducto } from '../hooks/useProducto';
import { useProductos } from '../hooks/useProductos';
import { useCartStore } from '../store/cartStore';
import { toast } from 'sonner';
import SkeletonCard from '../components/ui/SkeletonCard';
import Badge from '../components/ui/Badge';
import ProductCard from '../components/ui/ProductCard';

type Tab = 'descripcion' | 'nutricion' | 'ingredientes';

export default function ProductoDetalle() {
  const { id } = useParams<{ id: string }>();
  const { data: producto, isLoading, isError } = useProducto(id!);
  const { data: todosProductos } = useProductos();
  const [presentacionIdx, setPresentacionIdx] = useState(0);
  const [tab, setTab] = useState<Tab>('descripcion');
  const [imagenActivaIdx, setImagenActivaIdx] = useState(0);
  const [modalAbierto, setModalAbierto] = useState(false);
  const agregar = useCartStore((s) => s.agregar);

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-10 grid md:grid-cols-2 gap-8">
        <div className="aspect-square bg-gray-200 rounded-2xl animate-pulse" />
        <div className="space-y-4">
          {Array.from({ length: 5 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      </div>
    );
  }

  if (isError || !producto) {
    return (
      <div className="text-center py-20">
        <p className="text-[#733702] font-semibold text-lg">Producto no encontrado.</p>
        <Link to="/productos" className="text-[#F1860B] underline mt-2 inline-block">Volver al catálogo</Link>
      </div>
    );
  }

  const presentacion = producto.presentaciones[presentacionIdx];
  const sinStock = !presentacion || presentacion.stockDisponible === 0;

  const similares = (todosProductos ?? [])
    .filter(p => p.categoriaId === producto.categoriaId && p.id !== producto.id)
    .slice(0, 4);

  const todasLasImagenes = [
    ...(producto.urlImagen ? [producto.urlImagen] : []),
    ...(producto.imagenesAdicionales ?? []),
  ];
  const imagenActiva = todasLasImagenes[imagenActivaIdx] ?? null;

  const tieneNutricion = producto.caloriasXPorcion != null
    || producto.proteinasXPorcion != null
    || producto.carbohidratosXPorcion != null
    || producto.grasasXPorcion != null
    || producto.fibrasXPorcion != null;

  const certificaciones = producto.certificaciones
    ? producto.certificaciones.split(',').map(c => c.trim()).filter(Boolean)
    : [];

  function handleAgregar() {
    if (!presentacion || sinStock) return;
    agregar({
      presentacionId: presentacion.id,
      productoId: producto!.id,
      nombre: presentacion.nombre,
      nombreProducto: producto!.nombre,
      precio: presentacion.promocion?.precioPromocion ?? presentacion.precioVenta,
      imagen: producto!.urlImagen,
      stockDisponible: presentacion.stockDisponible,
    });
    toast.success('Producto añadido al carrito');
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <Link to="/productos" className="flex items-center gap-2 text-[#8B6B3D] hover:text-[#F1860B] text-sm mb-6 transition">
        <FontAwesomeIcon icon={faChevronLeft} /> Volver al catálogo
      </Link>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Galería */}
        <div className="flex flex-col gap-3">
          {/* Imagen principal */}
          <div
            className="aspect-square rounded-2xl overflow-hidden bg-[#FDF6E3] border border-[#F1860B]/10 shadow cursor-zoom-in"
            onClick={() => imagenActiva && setModalAbierto(true)}
          >
            {imagenActiva ? (
              <img src={imagenActiva} alt={producto.nombre} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-6xl">🌿</div>
            )}
          </div>

          {/* Thumbnails */}
          {todasLasImagenes.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {todasLasImagenes.map((url, i) => (
                <button
                  key={i}
                  onClick={() => setImagenActivaIdx(i)}
                  className={`shrink-0 h-16 w-16 rounded-xl overflow-hidden border-2 transition ${
                    i === imagenActivaIdx
                      ? 'border-[#F1860B] shadow-md'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={url} alt={`Vista ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col gap-4">
          <span
            className="self-start text-xs font-semibold px-3 py-1 rounded-full text-white"
            style={{ backgroundColor: producto.categoriaColor ?? '#8B6B3D' }}
          >
            {producto.categoriaNombre}
          </span>

          <h1 className="text-3xl font-bold text-[#733702]" style={{ fontFamily: 'Amaranth, sans-serif' }}>
            {producto.nombre}
          </h1>

          {/* Chips de certificaciones */}
          {certificaciones.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {certificaciones.map((cert) => (
                <span key={cert} className="text-xs font-semibold px-3 py-1 rounded-full bg-[#98C01E]/15 text-[#5a7a0a] border border-[#98C01E]/30">
                  ✓ {cert}
                </span>
              ))}
            </div>
          )}

          {/* Selector de presentación */}
          {producto.presentaciones.length > 1 && (
            <div>
              <p className="text-sm font-semibold text-[#733702] mb-2">Presentación:</p>
              <div className="flex flex-wrap gap-2">
                {producto.presentaciones.map((p, i) => (
                  <button
                    key={p.id}
                    onClick={() => setPresentacionIdx(i)}
                    className={`px-4 py-1.5 rounded-xl border-2 text-sm font-semibold transition ${
                      i === presentacionIdx
                        ? 'border-[#F1860B] bg-[#F1860B] text-white'
                        : 'border-[#F1860B]/30 text-[#733702] hover:border-[#F1860B]'
                    }`}
                  >
                    {p.nombre}
                    {p.peso && <span className="ml-1 text-xs opacity-70">{p.peso}{p.unidadMedida}</span>}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Precio + stock */}
          {presentacion && (
            <div className="flex flex-col gap-1">
              {presentacion.promocion ? (
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="text-4xl font-bold text-[#F1860B]">
                    S/ {presentacion.promocion.precioPromocion.toFixed(2)}
                  </span>
                  <span className="text-xl text-[#8B6B3D] line-through">
                    S/ {presentacion.precioVenta.toFixed(2)}
                  </span>
                  <span className="bg-red-500 text-white text-sm font-bold px-2.5 py-1 rounded-full">
                    -{Math.round((presentacion.precioVenta - presentacion.promocion.precioPromocion) / presentacion.precioVenta * 100)}%
                  </span>
                </div>
              ) : (
                <span className="text-4xl font-bold text-[#F1860B]">
                  S/ {presentacion.precioVenta.toFixed(2)}
                </span>
              )}
              <div className="flex items-center gap-3">
                {sinStock ? (
                  <Badge variant="gray">Sin stock</Badge>
                ) : (
                  <span className="text-sm text-[#98C01E] font-semibold">
                    {presentacion.stockDisponible} disponibles
                  </span>
                )}
              </div>
              {presentacion.promocion && (
                <p className="text-xs text-[#8B6B3D]">
                  Oferta válida hasta: {new Date(presentacion.promocion.fechaFin).toLocaleDateString('es-PE', { day: 'numeric', month: 'long', year: 'numeric' })}
                </p>
              )}
            </div>
          )}

          <button
            onClick={handleAgregar}
            disabled={sinStock}
            className={`flex items-center justify-center gap-3 py-3.5 rounded-xl font-bold text-base transition
              ${sinStock
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-[#F1860B] text-white hover:bg-[#d97407] active:scale-95 shadow-lg shadow-[#F1860B]/30'
              }`}
          >
            <FontAwesomeIcon icon={faCartShopping} />
            {sinStock ? 'Sin stock' : 'Agregar al carrito'}
          </button>

          <div className="bg-[#98C01E]/10 border border-[#98C01E]/30 rounded-xl p-4 text-sm text-[#733702]">
            🌿 Producto 100% natural · Sin conservantes · Envío a todo el Perú
          </div>
        </div>
      </div>

      {/* Tabs: Descripción / Nutrición / Ingredientes */}
      <div className="mt-12">
        <div className="flex border-b border-[#F1860B]/20 gap-1">
          {([
            { key: 'descripcion', label: 'Descripción' },
            ...(tieneNutricion ? [{ key: 'nutricion', label: 'Información nutricional' }] : []),
            ...(producto.ingredientes ? [{ key: 'ingredientes', label: 'Ingredientes' }] : []),
          ] as { key: Tab; label: string }[]).map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`px-5 py-3 text-sm font-semibold transition border-b-2 -mb-px ${
                tab === key
                  ? 'border-[#F1860B] text-[#F1860B]'
                  : 'border-transparent text-[#8B6B3D] hover:text-[#733702]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="py-6">
          {tab === 'descripcion' && (
            <div className="text-[#733702] text-sm leading-relaxed">
              {producto.descripcion
                ? <p>{producto.descripcion}</p>
                : <p className="text-[#8B6B3D] italic">Sin descripción disponible.</p>
              }
              {producto.alergenos && (
                <div className="mt-4 flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-xl p-4">
                  <span className="text-lg">⚠️</span>
                  <p className="text-sm text-amber-800"><strong>Alérgenos:</strong> {producto.alergenos}</p>
                </div>
              )}
            </div>
          )}

          {tab === 'nutricion' && tieneNutricion && (
            <div className="max-w-sm">
              <div className="rounded-xl overflow-hidden border border-[#F1860B]/20">
                <div className="bg-[#733702] text-white px-4 py-3">
                  <p className="font-bold text-base uppercase tracking-wide">Información Nutricional</p>
                  {producto.porcionRecomendada && (
                    <p className="text-xs text-white/80 mt-0.5">Porción: {producto.porcionRecomendada}</p>
                  )}
                </div>
                {[
                  { label: 'Energía', value: producto.caloriasXPorcion, unit: 'kcal' },
                  { label: 'Proteínas', value: producto.proteinasXPorcion, unit: 'g' },
                  { label: 'Carbohidratos', value: producto.carbohidratosXPorcion, unit: 'g' },
                  { label: 'Grasas totales', value: producto.grasasXPorcion, unit: 'g' },
                  { label: 'Fibra dietaria', value: producto.fibrasXPorcion, unit: 'g' },
                ]
                  .filter(row => row.value != null)
                  .map((row, i) => (
                    <div key={row.label} className={`flex justify-between px-4 py-2.5 text-sm ${i % 2 === 0 ? 'bg-white' : 'bg-[#FDF6E3]'}`}>
                      <span className="text-[#733702] font-medium">{row.label}</span>
                      <span className="text-[#2c1a00] font-bold">{Number(row.value).toFixed(row.unit === 'kcal' ? 0 : 1)} {row.unit}</span>
                    </div>
                  ))}
              </div>
              {producto.alergenos && (
                <div className="mt-4 flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-xl p-4">
                  <span className="text-lg">⚠️</span>
                  <p className="text-sm text-amber-800"><strong>Alérgenos:</strong> {producto.alergenos}</p>
                </div>
              )}
            </div>
          )}

          {tab === 'ingredientes' && producto.ingredientes && (
            <div className="max-w-xl text-[#733702] text-sm leading-relaxed">
              <p>{producto.ingredientes}</p>
              {producto.alergenos && (
                <div className="mt-4 flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-xl p-4">
                  <span className="text-lg">⚠️</span>
                  <p className="text-sm text-amber-800"><strong>Alérgenos:</strong> {producto.alergenos}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* F4 — Productos similares */}
      {similares.length > 0 && (
        <div className="mt-10">
          <h2 className="text-xl font-bold text-[#733702] mb-4" style={{ fontFamily: 'Amaranth, sans-serif' }}>
            También te puede gustar
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {similares.map(p => <ProductCard key={p.id} producto={p} />)}
          </div>
        </div>
      )}

      {/* Modal fullscreen */}
      {modalAbierto && imagenActiva && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setModalAbierto(false)}
        >
          <button
            className="absolute top-4 right-4 text-white/80 hover:text-white text-3xl leading-none"
            onClick={() => setModalAbierto(false)}
          >
            ✕
          </button>
          <img
            src={imagenActiva}
            alt={producto.nombre}
            className="max-h-[90vh] max-w-[90vw] object-contain rounded-xl"
            onClick={(e) => e.stopPropagation()}
          />
          {todasLasImagenes.length > 1 && (
            <div className="absolute bottom-4 flex gap-2">
              {todasLasImagenes.map((url, i) => (
                <button
                  key={i}
                  onClick={(e) => { e.stopPropagation(); setImagenActivaIdx(i); }}
                  className={`h-12 w-12 rounded-lg overflow-hidden border-2 transition ${
                    i === imagenActivaIdx ? 'border-[#F1860B]' : 'border-white/30 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={url} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
