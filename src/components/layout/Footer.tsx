import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faInstagram, faTiktok, faWhatsapp } from '@fortawesome/free-brands-svg-icons';

export default function Footer() {
  return (
    <footer className="bg-[#733702] text-white pt-12 pb-6 mt-auto">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Marca */}
        <div className="md:col-span-2">
          <img src="/img/Naturins-logo.svg" alt="Naturin's" className="h-10 mb-3 brightness-0 invert" />
          <p className="text-sm text-white/80 max-w-xs">
            Snacks naturales del Perú, elaborados con ingredientes 100% naturales y sin conservantes.
          </p>
          <div className="flex gap-4 mt-4">
            {[
              { icon: faFacebook, href: '#' },
              { icon: faInstagram, href: '#' },
              { icon: faTiktok, href: '#' },
              { icon: faWhatsapp, href: '#' },
            ].map(({ icon, href }, i) => (
              <a key={i} href={href} className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#F1860B] flex items-center justify-center transition">
                <FontAwesomeIcon icon={icon} />
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-bold mb-3 text-[#F2B707]">Tienda</h4>
          <ul className="space-y-2 text-sm text-white/80">
            <li><Link to="/productos" className="hover:text-white transition">Todos los productos</Link></li>
            <li><Link to="/nosotros" className="hover:text-white transition">Nosotros</Link></li>
            <li><Link to="/contacto" className="hover:text-white transition">Contacto</Link></li>
          </ul>
        </div>

        {/* Pagos */}
        <div>
          <h4 className="font-bold mb-3 text-[#F2B707]">Métodos de pago</h4>
          <div className="flex flex-wrap gap-2">
            {['visa.png', 'mastercard.png', 'yape.png', 'bcp.png'].map((img) => (
              <img
                key={img}
                src={`/img/${img}`}
                alt={img.replace('.png', '')}
                className="h-8 rounded bg-white p-1 object-contain"
              />
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 mt-10 pt-4 border-t border-white/10 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Naturin's – Todos los derechos reservados
      </div>
    </footer>
  );
}
