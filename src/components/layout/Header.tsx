import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faMagnifyingGlass,
  faCartShopping,
  faBars,
  faXmark,
  faUser,
  faRightFromBracket,
} from '@fortawesome/free-solid-svg-icons';
import { useCartStore } from '../../store/cartStore';
import { useAuthStore } from '../../store/authStore';
import MiniCart from './MiniCart';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [busqueda, setBusqueda] = useState('');
  const navigate = useNavigate();
  const cartRef = useRef<HTMLDivElement>(null);

  const totalItems = useCartStore((s) => s.totalItems());
  const { usuario, logout } = useAuthStore();

  // Cierra el minicart al hacer click fuera
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (cartRef.current && !cartRef.current.contains(e.target as Node)) {
        setCartOpen(false);
      }
    }
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  function buscar(e: React.FormEvent) {
    e.preventDefault();
    if (busqueda.trim().length < 2) return;
    navigate(`/productos?q=${encodeURIComponent(busqueda.trim())}`);
    setBusqueda('');
    setMenuOpen(false);
  }

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <header className="sticky top-0 z-50 bg-white/97 backdrop-blur-md border-b-2 border-[#F1860B] shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-[70px] flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="shrink-0">
          <img src="/img/Naturins-logo.svg" alt="Naturin's" className="h-10" />
        </Link>

        {/* Nav desktop */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#733702]">
          <Link to="/" className="hover:text-[#F1860B] transition">Inicio</Link>
          <Link to="/productos" className="hover:text-[#F1860B] transition">Productos</Link>
          <Link to="/blog" className="hover:text-[#F1860B] transition">Blog</Link>
          <Link to="/nosotros" className="hover:text-[#F1860B] transition">Nosotros</Link>
        </nav>

        {/* Buscador */}
        <form onSubmit={buscar} className="hidden md:flex items-center bg-[#FDF6E3] border border-[#F1860B]/30 rounded-full px-3 py-1.5 gap-2 flex-1 max-w-xs">
          <FontAwesomeIcon icon={faMagnifyingGlass} className="text-[#8B6B3D] text-sm" />
          <input
            type="text"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar productos..."
            className="bg-transparent text-sm outline-none text-[#2c1a00] placeholder:text-[#8B6B3D] w-full"
          />
        </form>

        {/* Acciones */}
        <div className="flex items-center gap-3">
          {/* Carrito */}
          <div className="relative" ref={cartRef}>
            <button
              onClick={() => setCartOpen((v) => !v)}
              className="relative p-2 text-[#733702] hover:text-[#F1860B] transition"
              aria-label="Carrito"
            >
              <FontAwesomeIcon icon={faCartShopping} className="text-xl" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#F1860B] text-white text-[10px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center">
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              )}
            </button>
            {cartOpen && <MiniCart onClose={() => setCartOpen(false)} />}
          </div>

          {/* Auth */}
          {usuario ? (
            <div className="hidden md:flex items-center gap-1">
              <Link
                to="/mi-cuenta"
                className="flex items-center gap-1.5 text-sm font-semibold text-[#733702] hover:text-[#F1860B] transition px-2 py-1"
              >
                <FontAwesomeIcon icon={faUser} className="text-xs" />
                {usuario.nombre.split(' ')[0]}
              </Link>
              <button
                onClick={handleLogout}
                className="p-2 text-[#8B6B3D] hover:text-red-500 transition"
                title="Cerrar sesión"
              >
                <FontAwesomeIcon icon={faRightFromBracket} />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="hidden md:flex items-center gap-1.5 text-sm font-semibold text-[#733702] hover:text-[#F1860B] transition"
            >
              <FontAwesomeIcon icon={faUser} />
              Ingresar
            </Link>
          )}

          {/* Hamburguesa mobile */}
          <button
            className="md:hidden p-2 text-[#733702]"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menú"
          >
            <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} className="text-xl" />
          </button>
        </div>
      </div>

      {/* Menú mobile */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-[#F1860B]/20 px-4 py-4 flex flex-col gap-4">
          <form onSubmit={buscar} className="flex items-center bg-[#FDF6E3] border border-[#F1860B]/30 rounded-full px-3 py-2 gap-2">
            <FontAwesomeIcon icon={faMagnifyingGlass} className="text-[#8B6B3D] text-sm" />
            <input
              type="text"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar productos..."
              className="bg-transparent text-sm outline-none text-[#2c1a00] placeholder:text-[#8B6B3D] w-full"
            />
          </form>
          {[
            { to: '/', label: 'Inicio' },
            { to: '/productos', label: 'Productos' },
            { to: '/blog', label: 'Blog' },
            { to: '/nosotros', label: 'Nosotros' },
          ].map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setMenuOpen(false)}
              className="text-[#733702] font-semibold py-1 border-b border-[#F1860B]/10"
            >
              {label}
            </Link>
          ))}
          {usuario ? (
            <>
              <Link to="/mi-cuenta" onClick={() => setMenuOpen(false)} className="text-[#733702] font-semibold py-1 border-b border-[#F1860B]/10">
                Mi cuenta
              </Link>
              <Link to="/mis-pedidos" onClick={() => setMenuOpen(false)} className="text-[#733702] font-semibold py-1 border-b border-[#F1860B]/10">
                Mis pedidos
              </Link>
              <button onClick={handleLogout} className="text-left text-red-500 font-semibold py-1">
                Cerrar sesión
              </button>
            </>
          ) : (
            <Link to="/login" onClick={() => setMenuOpen(false)} className="text-[#F1860B] font-semibold py-1">
              Ingresar / Registrarse
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
