export default function Nosotros() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-[#733702] mb-6" style={{ fontFamily: 'Amaranth, sans-serif' }}>
        Sobre Naturin's
      </h1>
      <p className="text-[#8B6B3D] text-lg leading-relaxed mb-6">
        Somos una empresa peruana dedicada a la elaboración y distribución de snacks naturales,
        comprometidos con ofrecer productos saludables sin conservantes ni aditivos artificiales.
      </p>
      <div className="grid md:grid-cols-3 gap-6">
        {[
          { emoji: '🌿', titulo: '100% Natural', desc: 'Ingredientes seleccionados sin conservantes.' },
          { emoji: '🇵🇪', titulo: 'Hecho en Perú', desc: 'Apoyamos la agricultura y producción local.' },
          { emoji: '💚', titulo: 'Saludable', desc: 'Opciones nutritivas para toda la familia.' },
        ].map(({ emoji, titulo, desc }) => (
          <div key={titulo} className="bg-white rounded-2xl p-6 shadow-sm text-center">
            <div className="text-4xl mb-3">{emoji}</div>
            <h3 className="font-bold text-[#733702] mb-1">{titulo}</h3>
            <p className="text-sm text-[#8B6B3D]">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
