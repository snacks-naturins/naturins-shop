import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faChevronLeft,
  faChevronRight,
  faSeedling,
  faTruck,
  faStar,
  faHeart,
  faArrowRight,
} from '@fortawesome/free-solid-svg-icons';
import { useProductos } from '../hooks/useProductos';
import { useCategorias } from '../hooks/useCategorias';
import { useBanners } from '../hooks/useBanners';
import ProductCard from '../components/ui/ProductCard';
import SkeletonCard from '../components/ui/SkeletonCard';

const SLIDES_FALLBACK = [
  { src: '/img/FOTOS_GRUPALES/camote.webp', srcMobile: undefined, alt: 'Chips de camote', urlDestino: null },
  { src: '/img/FOTOS_GRUPALES/haba.webp', srcMobile: undefined, alt: 'Habas naturales', urlDestino: null },
  { src: '/img/FOTOS_GRUPALES/manis.webp', srcMobile: undefined, alt: 'Maníes tostados', urlDestino: null },
];

const TRUST = [
  { icon: faSeedling, texto: '100% Natural' },
  { icon: faTruck,    texto: 'Envío a todo el Perú' },
  { icon: faStar,     texto: 'Calidad garantizada' },
  { icon: faHeart,    texto: 'Sabor peruano auténtico' },
];

export default function Home() {
  const [slide, setSlide] = useState(0);
  const { data: productos, isLoading } = useProductos();
  const { data: categorias } = useCategorias();
  const { data: bannersApi } = useBanners();

  const slides = bannersApi && bannersApi.length > 0
    ? bannersApi.map((b) => ({ src: b.urlImagen, srcMobile: b.urlImagenMobile, alt: b.titulo, urlDestino: b.urlDestino }))
    : SLIDES_FALLBACK;

  // Auto-avance carrusel
  useEffect(() => {
    setSlide(0);
  }, [slides.length]);

  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % slides.length), 4000);
    return () => clearInterval(id);
  }, [slides.length]);

  const destacados = productos?.slice(0, 8) ?? [];

  return (
    <>
      {/* ── HERO CARRUSEL ── */}
      <section className="relative bg-[#733702] pt-10 pb-16">
        {/* Desktop: aspect-[860/300] · Mobile: aspect-[390/250] */}
        <div className="relative w-[88%] max-w-5xl mx-auto aspect-[390/250] md:aspect-[860/300] rounded-2xl overflow-hidden border-[3px] border-[#F2B707] shadow-2xl">
          <div
            className="flex w-full h-full transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${slide * 100}%)` }}
          >
            {slides.map((s, i) => {
              const img = (
                <picture key={i} className="w-full h-full shrink-0 block">
                  {'srcMobile' in s && s.srcMobile && (
                    <source media="(max-width: 767px)" srcSet={s.srcMobile} />
                  )}
                  <img src={s.src} alt={s.alt} className="w-full h-full object-cover" />
                </picture>
              );
              return s.urlDestino
                ? <a key={i} href={s.urlDestino} className="shrink-0 w-full h-full block">{img}</a>
                : <div key={i} className="shrink-0 w-full h-full">{img}</div>;
            })}
          </div>
          <button
            onClick={() => setSlide((s) => (s - 1 + slides.length) % slides.length)}
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/45 hover:bg-[#F1860B]/80 text-white w-11 h-11 rounded-full flex items-center justify-center transition z-10"
          >
            <FontAwesomeIcon icon={faChevronLeft} />
          </button>
          <button
            onClick={() => setSlide((s) => (s + 1) % slides.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/45 hover:bg-[#F1860B]/80 text-white w-11 h-11 rounded-full flex items-center justify-center transition z-10"
          >
            <FontAwesomeIcon icon={faChevronRight} />
          </button>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setSlide(i)}
                className={`w-2 h-2 rounded-full transition-all ${i === slide ? 'bg-[#F2B707] w-5' : 'bg-white/50'}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── TRUST STRIP ── */}
      <div className="bg-[#98C01E] py-4 px-6 flex flex-wrap justify-center gap-6 md:gap-10">
        {TRUST.map(({ icon, texto }) => (
          <div key={texto} className="flex items-center gap-2 text-white font-semibold text-sm">
            <FontAwesomeIcon icon={icon} />
            {texto}
          </div>
        ))}
      </div>

      {/* ── CATEGORÍAS ── */}
      {categorias && categorias.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 py-12">
          <h2 className="text-2xl font-bold text-[#733702] mb-6" style={{ fontFamily: 'Amaranth, sans-serif' }}>
            Explora por categoría
          </h2>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
            {categorias.map((cat) => (
              <Link
                key={cat.id}
                to={`/productos?categoriaId=${cat.id}`}
                className="shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-full text-white font-semibold text-sm hover:opacity-90 transition shadow"
                style={{ backgroundColor: cat.colorInterfaz ?? '#8B6B3D' }}
              >
                {cat.nombre}
                <span className="bg-white/20 text-xs px-1.5 py-0.5 rounded-full">{cat.totalProductos}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ── PRODUCTOS DESTACADOS ── */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-[#733702]" style={{ fontFamily: 'Amaranth, sans-serif' }}>
            Productos destacados
          </h2>
          <Link to="/productos" className="flex items-center gap-1.5 text-[#F1860B] font-semibold text-sm hover:underline">
            Ver todos <FontAwesomeIcon icon={faArrowRight} />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {destacados.map((p) => <ProductCard key={p.id} producto={p} />)}
          </div>
        )}
      </section>
    </>
  );
}
