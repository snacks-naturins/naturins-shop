import { useParams, Link, Navigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClock, faArrowLeft, faTag, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { getArticuloPorSlug, articulos } from '../data/blog';

function renderMarkdown(text: string) {
  const lines = text.split('\n');
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (line.startsWith('## ')) {
      elements.push(
        <h2 key={i} className="text-2xl font-bold text-[#733702] mt-8 mb-3" style={{ fontFamily: 'Amaranth, sans-serif' }}>
          {line.slice(3)}
        </h2>
      );
    } else if (line.startsWith('**') && line.endsWith('**')) {
      elements.push(
        <p key={i} className="font-semibold text-[#2c1a00] mt-2">{line.slice(2, -2)}</p>
      );
    } else if (line.startsWith('- ')) {
      const listItems: string[] = [];
      while (i < lines.length && lines[i].startsWith('- ')) {
        listItems.push(lines[i].slice(2));
        i++;
      }
      elements.push(
        <ul key={i} className="list-disc list-inside space-y-1 my-3 text-[#4a3520]">
          {listItems.map((item, j) => <li key={j} dangerouslySetInnerHTML={{ __html: item.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />)}
        </ul>
      );
      continue;
    } else if (line.trim()) {
      elements.push(
        <p key={i} className="text-[#4a3520] leading-relaxed my-2"
          dangerouslySetInnerHTML={{ __html: line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>') }}
        />
      );
    } else {
      elements.push(<div key={i} className="my-2" />);
    }
    i++;
  }

  return elements;
}

const CATEGORIA_COLORS: Record<string, string> = {
  Salud: 'bg-green-100 text-green-700',
  Ingredientes: 'bg-amber-100 text-amber-700',
  Tips: 'bg-blue-100 text-blue-700',
  Educación: 'bg-purple-100 text-purple-700',
};

export default function BlogArticulo() {
  const { slug } = useParams<{ slug: string }>();
  const articulo = getArticuloPorSlug(slug ?? '');

  if (!articulo) return <Navigate to="/blog" replace />;

  const relacionados = articulos.filter((a) => a.id !== articulo.id).slice(0, 2);

  function formatFecha(f: string) {
    return new Date(f).toLocaleDateString('es-PE', { day: '2-digit', month: 'long', year: 'numeric' });
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {/* Back */}
      <Link to="/blog" className="flex items-center gap-2 text-[#8B6B3D] hover:text-[#F1860B] transition mb-8 text-sm font-medium">
        <FontAwesomeIcon icon={faArrowLeft} /> Volver al blog
      </Link>

      {/* Header */}
      <div className="mb-6">
        <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold mb-4 ${CATEGORIA_COLORS[articulo.categoria] ?? 'bg-gray-100 text-gray-600'}`}>
          <FontAwesomeIcon icon={faTag} className="text-[10px]" />
          {articulo.categoria}
        </span>
        <h1 className="text-4xl font-bold text-[#733702] mb-4 leading-tight" style={{ fontFamily: 'Amaranth, sans-serif' }}>
          {articulo.titulo}
        </h1>
        <div className="flex items-center gap-4 text-sm text-[#8B6B3D]">
          <span>{formatFecha(articulo.fechaPublicacion)}</span>
          <span className="w-1 h-1 rounded-full bg-[#8B6B3D]" />
          <span className="flex items-center gap-1">
            <FontAwesomeIcon icon={faClock} /> {articulo.tiempoLectura} min de lectura
          </span>
        </div>
      </div>

      {/* Imagen */}
      <div className="rounded-2xl overflow-hidden mb-8 h-72">
        <img src={articulo.imagen} alt={articulo.titulo} className="w-full h-full object-cover" />
      </div>

      {/* Resumen destacado */}
      <div className="border-l-4 border-[#F1860B] pl-5 py-2 mb-8 bg-[#FFF8F0] rounded-r-xl">
        <p className="text-[#733702] font-medium italic">{articulo.resumen}</p>
      </div>

      {/* Contenido */}
      <article className="prose-naturins">
        {renderMarkdown(articulo.contenido)}
      </article>

      {/* CTA */}
      <div className="mt-12 rounded-2xl bg-[#733702] text-white p-8 text-center">
        <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Amaranth, sans-serif' }}>
          ¿Te gustó este artículo?
        </h3>
        <p className="text-white/80 mb-5 text-sm">
          Prueba nuestros snacks naturales y experimenta los beneficios por ti mismo.
        </p>
        <Link to="/productos"
          className="inline-flex items-center gap-2 bg-[#F1860B] text-white font-bold px-6 py-3 rounded-xl hover:bg-[#d97407] transition">
          Ver productos <FontAwesomeIcon icon={faChevronRight} />
        </Link>
      </div>

      {/* Artículos relacionados */}
      {relacionados.length > 0 && (
        <div className="mt-12">
          <h3 className="font-bold text-[#733702] text-xl mb-5" style={{ fontFamily: 'Amaranth, sans-serif' }}>
            También te puede interesar
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {relacionados.map((art) => (
              <Link key={art.id} to={`/blog/${art.slug}`}
                className="group flex gap-4 bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition">
                <img src={art.imagen} alt={art.titulo}
                  className="w-20 h-20 rounded-xl object-cover shrink-0 group-hover:scale-105 transition" />
                <div>
                  <p className="font-semibold text-[#733702] text-sm leading-snug group-hover:text-[#F1860B] transition line-clamp-2">
                    {art.titulo}
                  </p>
                  <p className="text-xs text-[#8B6B3D] mt-1 flex items-center gap-1">
                    <FontAwesomeIcon icon={faClock} /> {art.tiempoLectura} min
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
