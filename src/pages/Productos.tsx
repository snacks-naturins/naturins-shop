import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faMagnifyingGlass, faFilter, faXmark,
  faChevronDown, faChevronUp,
} from '@fortawesome/free-solid-svg-icons';
import { useProductos, useBuscarProductos } from '../hooks/useProductos';
import { useCategorias } from '../hooks/useCategorias';
import ProductCard from '../components/ui/ProductCard';
import SkeletonCard from '../components/ui/SkeletonCard';
import EmptyState from '../components/ui/EmptyState';
import type { ProductoPublico } from '../types/producto.types';

type SortKey = 'relevante' | 'precio_asc' | 'precio_desc' | 'nombre_az';

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'relevante',   label: 'Más relevante' },
  { value: 'precio_asc',  label: 'Precio: menor → mayor' },
  { value: 'precio_desc', label: 'Precio: mayor → menor' },
  { value: 'nombre_az',   label: 'Nombre A → Z' },
];

function sortProductos(items: ProductoPublico[], key: SortKey): ProductoPublico[] {
  if (key === 'relevante') return items;
  return [...items].sort((a, b) => {
    const pA = a.presentaciones[0]?.promocion?.precioPromocion ?? a.presentaciones[0]?.precioVenta ?? 0;
    const pB = b.presentaciones[0]?.promocion?.precioPromocion ?? b.presentaciones[0]?.precioVenta ?? 0;
    if (key === 'precio_asc')  return pA - pB;
    if (key === 'precio_desc') return pB - pA;
    if (key === 'nombre_az')   return a.nombre.localeCompare(b.nombre, 'es');
    return 0;
  });
}

export default function Productos() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoriaId = searchParams.get('categoriaId') ?? undefined;
  const queryParam   = searchParams.get('q') ?? '';

  const [termino, setTermino]         = useState(queryParam);
  const [sort, setSort]               = useState<SortKey>('relevante');
  const [drawerOpen, setDrawerOpen]   = useState(false);
  const [sortOpen, setSortOpen]       = useState(false);

  const { data: categorias } = useCategorias();
  const { data: productosLista,      isLoading: cargandoLista }    = useProductos(termino.length < 2 ? categoriaId : undefined);
  const { data: resultadosBusqueda,  isLoading: cargandoBusqueda } = useBuscarProductos(termino);

  const rawProductos = termino.length >= 2 ? (resultadosBusqueda ?? []) : (productosLista ?? []);
  const isLoading    = termino.length >= 2 ? cargandoBusqueda : cargandoLista;
  const productos    = useMemo(() => sortProductos(rawProductos, sort), [rawProductos, sort]);

  const catActiva  = categorias?.find(c => c.id === categoriaId);
  const hayFiltros = !!categoriaId || termino.length >= 2;
  const sortLabel  = SORT_OPTIONS.find(o => o.value === sort)?.label ?? 'Ordenar';

  function filtrarCategoria(id: string | undefined) {
    id ? setSearchParams({ categoriaId: id }) : setSearchParams({});
    setTermino('');
    setDrawerOpen(false);
  }

  function limpiarFiltros() {
    setSearchParams({});
    setTermino('');
  }

  function handleSearch(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value;
    setTermino(val);
    if (!val) setSearchParams(categoriaId ? { categoriaId } : {});
  }

  // ── Sidebar interior (reutilizado en desktop y drawer móvil) ─────────────
  const sidebarContent = (
    <div className="flex flex-col gap-6">

      {/* Buscador */}
      <div>
        <p className="text-[11px] font-bold uppercase tracking-widest text-[#8B6B3D] mb-2">Buscar</p>
        <div className="flex items-center bg-[#FDF6E3] border border-[#F1860B]/20 rounded-xl px-3 py-2.5 gap-2">
          <FontAwesomeIcon icon={faMagnifyingGlass} className="text-[#8B6B3D] text-sm shrink-0" />
          <input
            type="text"
            value={termino}
            onChange={handleSearch}
            placeholder="Nombre del producto..."
            className="flex-1 bg-transparent outline-none text-sm text-[#2c1a00] placeholder:text-[#8B6B3D]/60 min-w-0"
          />
          {termino && (
            <button onClick={() => { setTermino(''); setSearchParams(categoriaId ? { categoriaId } : {}); }}>
              <FontAwesomeIcon icon={faXmark} className="text-[#8B6B3D] text-xs" />
            </button>
          )}
        </div>
      </div>

      {/* Categorías */}
      <div>
        <p className="text-[11px] font-bold uppercase tracking-widest text-[#8B6B3D] mb-2">Categoría</p>
        <div className="flex flex-col gap-0.5">
          <button
            onClick={() => filtrarCategoria(undefined)}
            className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
              !categoriaId
                ? 'bg-[#733702] text-white shadow-sm'
                : 'text-[#2c1a00] hover:bg-[#FDF6E3]'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <span className={`w-2 h-2 rounded-full shrink-0 ${!categoriaId ? 'bg-white/60' : 'bg-[#8B6B3D]/40'}`} />
              Todos los productos
            </span>
          </button>

          {categorias?.map((cat) => {
            const activa = categoriaId === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => filtrarCategoria(cat.id)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  activa ? 'text-white shadow-sm' : 'text-[#2c1a00] hover:bg-[#FDF6E3]'
                }`}
                style={activa ? { backgroundColor: cat.colorInterfaz ?? '#8B6B3D' } : {}}
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: activa ? 'rgba(255,255,255,0.6)' : (cat.colorInterfaz ?? '#8B6B3D') }}
                  />
                  {cat.nombre}
                </span>
                <span className={`text-[11px] px-1.5 py-0.5 rounded-full font-semibold ${
                  activa ? 'bg-white/20 text-white' : 'bg-[#F1860B]/10 text-[#F1860B]'
                }`}>
                  {cat.totalProductos}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Ordenar */}
      <div>
        <p className="text-[11px] font-bold uppercase tracking-widest text-[#8B6B3D] mb-2">Ordenar por</p>
        <div className="flex flex-col gap-0.5">
          {SORT_OPTIONS.map((o) => (
            <button
              key={o.value}
              onClick={() => setSort(o.value)}
              className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-left ${
                sort === o.value
                  ? 'bg-[#F1860B]/10 text-[#d97407] font-semibold'
                  : 'text-[#2c1a00] hover:bg-[#FDF6E3]'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full shrink-0 transition-all ${
                  sort === o.value ? 'bg-[#F1860B]' : 'bg-transparent'
                }`}
              />
              {o.label}
            </button>
          ))}
        </div>
      </div>

      {/* Limpiar filtros */}
      {hayFiltros && (
        <button
          onClick={limpiarFiltros}
          className="w-full py-2.5 rounded-xl border border-[#733702]/20 text-[#733702] text-sm font-semibold hover:bg-[#733702]/5 transition flex items-center justify-center gap-2"
        >
          <FontAwesomeIcon icon={faXmark} className="text-xs" />
          Limpiar filtros
        </button>
      )}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">

      {/* ── HEADER ─────────────────────────────────────────────────────────── */}
      <div className="flex items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#733702]" style={{ fontFamily: 'Amaranth, sans-serif' }}>
            Nuestros Productos
          </h1>
          {!isLoading && (
            <p className="text-sm text-[#8B6B3D] mt-1">
              <span className="font-semibold text-[#733702]">{productos.length}</span>
              {' '}{productos.length === 1 ? 'producto' : 'productos'}
              {catActiva && <> en <span className="font-semibold" style={{ color: catActiva.colorInterfaz ?? '#8B6B3D' }}>{catActiva.nombre}</span></>}
            </p>
          )}
        </div>

        {/* Sort dropdown (desktop) + Filter button (mobile) */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Sort dropdown visible en desktop */}
          <div className="relative hidden md:block">
            <button
              onClick={() => setSortOpen(v => !v)}
              className="flex items-center gap-2 px-4 py-2.5 bg-white border border-[#F1860B]/20 rounded-xl text-sm font-medium text-[#2c1a00] hover:border-[#F1860B]/50 transition shadow-sm"
            >
              {sortLabel}
              <FontAwesomeIcon icon={sortOpen ? faChevronUp : faChevronDown} className="text-xs text-[#8B6B3D]" />
            </button>
            {sortOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setSortOpen(false)} />
                <div className="absolute right-0 mt-1.5 w-52 bg-white rounded-2xl shadow-xl border border-[#F1860B]/10 py-1 z-20">
                  {SORT_OPTIONS.map((o) => (
                    <button
                      key={o.value}
                      onClick={() => { setSort(o.value); setSortOpen(false); }}
                      className={`w-full text-left px-4 py-2.5 text-sm transition ${
                        sort === o.value
                          ? 'font-semibold text-[#F1860B] bg-[#F1860B]/5'
                          : 'text-[#2c1a00] hover:bg-[#FDF6E3]'
                      }`}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Filter button solo en móvil */}
          <button
            onClick={() => setDrawerOpen(true)}
            className="md:hidden flex items-center gap-2 px-4 py-2.5 bg-[#733702] text-white rounded-xl text-sm font-semibold shadow-sm"
          >
            <FontAwesomeIcon icon={faFilter} />
            Filtrar
            {hayFiltros && (
              <span className="w-2 h-2 rounded-full bg-[#F1860B]" />
            )}
          </button>
        </div>
      </div>

      {/* ── CHIPS DE FILTROS ACTIVOS ──────────────────────────────────────── */}
      {hayFiltros && (
        <div className="flex flex-wrap gap-2 mb-5">
          {catActiva && (
            <span
              className="flex items-center gap-1.5 pl-3 pr-2 py-1 rounded-full text-xs font-semibold text-white"
              style={{ backgroundColor: catActiva.colorInterfaz ?? '#8B6B3D' }}
            >
              {catActiva.nombre}
              <button
                onClick={() => filtrarCategoria(undefined)}
                className="w-4 h-4 flex items-center justify-center rounded-full bg-white/25 hover:bg-white/40 transition"
              >
                <FontAwesomeIcon icon={faXmark} className="text-[10px]" />
              </button>
            </span>
          )}
          {termino.length >= 2 && (
            <span className="flex items-center gap-1.5 pl-3 pr-2 py-1 rounded-full text-xs font-semibold bg-[#733702]/10 text-[#733702]">
              "{termino}"
              <button
                onClick={() => { setTermino(''); setSearchParams({}); }}
                className="w-4 h-4 flex items-center justify-center rounded-full bg-[#733702]/10 hover:bg-[#733702]/20 transition"
              >
                <FontAwesomeIcon icon={faXmark} className="text-[10px]" />
              </button>
            </span>
          )}
        </div>
      )}

      {/* ── LAYOUT: SIDEBAR + GRID ─────────────────────────────────────────── */}
      <div className="flex gap-6 items-start">

        {/* Desktop sidebar */}
        <aside className="hidden md:block w-56 shrink-0 sticky top-24">
          <div className="bg-white rounded-2xl shadow-sm border border-[#F1860B]/8 p-5">
            <div className="flex items-center gap-2 mb-5 pb-4 border-b border-[#F1860B]/10">
              <FontAwesomeIcon icon={faFilter} className="text-[#733702] text-sm" />
              <span className="font-bold text-[#733702]">Filtros</span>
            </div>
            {sidebarContent}
          </div>
        </aside>

        {/* ── MOBILE DRAWER ─────────────────────────────────────────────── */}
        {drawerOpen && (
          <>
            <div
              className="fixed inset-0 bg-black/40 z-40 md:hidden"
              onClick={() => setDrawerOpen(false)}
            />
            <aside className="fixed inset-y-0 left-0 w-72 max-w-[85vw] bg-white z-50 p-5 overflow-y-auto shadow-2xl md:hidden">
              <div className="flex items-center justify-between mb-5 pb-4 border-b border-[#F1860B]/10">
                <div className="flex items-center gap-2">
                  <FontAwesomeIcon icon={faFilter} className="text-[#733702]" />
                  <span className="font-bold text-[#733702]">Filtros</span>
                </div>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-[#FDF6E3] text-[#8B6B3D]"
                >
                  <FontAwesomeIcon icon={faXmark} />
                </button>
              </div>
              {sidebarContent}
            </aside>
          </>
        )}

        {/* ── PRODUCT GRID ──────────────────────────────────────────────── */}
        <div className="flex-1 min-w-0">
          {isLoading ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : productos.length === 0 ? (
            <EmptyState
              titulo="Sin resultados"
              descripcion={
                termino
                  ? `No encontramos productos para "${termino}".`
                  : 'No hay productos en esta categoría aún.'
              }
              actionLabel="Ver todos los productos"
              onAction={limpiarFiltros}
            />
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {productos.map((p) => <ProductCard key={p.id} producto={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
