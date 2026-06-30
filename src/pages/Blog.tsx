import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClock, faArrowRight, faTag } from '@fortawesome/free-solid-svg-icons';
import { articulos } from '../data/blog';

const CATEGORIA_COLORS: Record<string, string> = {
  Salud: 'bg-green-100 text-green-700',
  Ingredientes: 'bg-amber-100 text-amber-700',
  Tips: 'bg-blue-100 text-blue-700',
  Educación: 'bg-purple-100 text-purple-700',
};

export default function Blog() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-[#733702] mb-3" style={{ fontFamily: 'Amaranth, sans-serif' }}>
          Blog Naturin's
        </h1>
        <p className="text-[#8B6B3D] text-lg max-w-xl mx-auto">
          Artículos sobre alimentación saludable, ingredientes naturales y bienestar
        </p>
      </div>

      {/* Artículo destacado */}
      <Link to={`/blog/${articulos[0].slug}`}
        className="group block rounded-3xl overflow-hidden bg-white shadow-sm hover:shadow-lg transition mb-10">
        <div className="lg:flex">
          <div className="lg:w-1/2 h-64 lg:h-auto overflow-hidden">
            <img
              src={articulos[0].imagen}
              alt={articulos[0].titulo}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />
          </div>
          <div className="lg:w-1/2 p-8 flex flex-col justify-center">
            <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold mb-4 w-fit ${CATEGORIA_COLORS[articulos[0].categoria] ?? 'bg-gray-100 text-gray-600'}`}>
              <FontAwesomeIcon icon={faTag} className="text-[10px]" />
              {articulos[0].categoria}
            </span>
            <h2 className="text-2xl font-bold text-[#733702] mb-3 group-hover:text-[#F1860B] transition" style={{ fontFamily: 'Amaranth, sans-serif' }}>
              {articulos[0].titulo}
            </h2>
            <p className="text-[#8B6B3D] mb-5 leading-relaxed">{articulos[0].resumen}</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-[#8B6B3D]">
                <FontAwesomeIcon icon={faClock} />
                {articulos[0].tiempoLectura} min de lectura
              </div>
              <span className="flex items-center gap-1 text-[#F1860B] font-semibold text-sm group-hover:gap-2 transition-all">
                Leer artículo <FontAwesomeIcon icon={faArrowRight} />
              </span>
            </div>
          </div>
        </div>
      </Link>

      {/* Resto de artículos */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articulos.slice(1).map((art) => (
          <Link key={art.id} to={`/blog/${art.slug}`}
            className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition flex flex-col">
            <div className="h-48 overflow-hidden">
              <img
                src={art.imagen}
                alt={art.titulo}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
            </div>
            <div className="p-5 flex flex-col flex-1">
              <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold mb-3 w-fit ${CATEGORIA_COLORS[art.categoria] ?? 'bg-gray-100 text-gray-600'}`}>
                {art.categoria}
              </span>
              <h3 className="font-bold text-[#733702] mb-2 group-hover:text-[#F1860B] transition leading-snug" style={{ fontFamily: 'Amaranth, sans-serif' }}>
                {art.titulo}
              </h3>
              <p className="text-sm text-[#8B6B3D] flex-1 line-clamp-3">{art.resumen}</p>
              <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
                <span className="text-xs text-[#8B6B3D] flex items-center gap-1">
                  <FontAwesomeIcon icon={faClock} /> {art.tiempoLectura} min
                </span>
                <span className="text-[#F1860B] text-xs font-semibold">Leer →</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
