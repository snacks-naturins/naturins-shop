import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';

export default function Contacto() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-[#733702] mb-4" style={{ fontFamily: 'Amaranth, sans-serif' }}>
        Contáctanos
      </h1>
      <p className="text-[#8B6B3D] mb-10">Estamos disponibles para resolver tus dudas y atender tus pedidos.</p>

      <div className="grid md:grid-cols-3 gap-6">
        {[
          { icon: faWhatsapp, titulo: 'WhatsApp', valor: '+51 987 654 321', href: 'https://wa.me/51987654321', color: '#25D366' },
          { icon: faEnvelope, titulo: 'Email', valor: 'ventas@naturins.pe', href: 'mailto:ventas@naturins.pe', color: '#F1860B' },
          { icon: faPhone, titulo: 'Teléfono', valor: '(01) 234-5678', href: 'tel:+5112345678', color: '#733702' },
        ].map(({ icon, titulo, valor, href, color }) => (
          <a
            key={titulo}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition text-center block"
          >
            <FontAwesomeIcon icon={icon} className="text-3xl mb-3" style={{ color }} />
            <h3 className="font-bold text-[#733702] mb-1">{titulo}</h3>
            <p className="text-sm text-[#8B6B3D]">{valor}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
