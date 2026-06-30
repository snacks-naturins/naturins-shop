import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faEnvelope, faPhone, faBoxOpen, faSignOut } from '@fortawesome/free-solid-svg-icons';
import { useAuthStore } from '../store/authStore';

export default function MiCuenta() {
  const navigate = useNavigate();
  const { usuario, isAuthenticated, logout } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated()) navigate('/login');
  }, []);

  if (!usuario) return null;

  function handleLogout() {
    logout();
    navigate('/');
  }

  const inicial = (usuario.nombre ?? usuario.email).charAt(0).toUpperCase();

  return (
    <div className="max-w-lg mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-[#733702] mb-8" style={{ fontFamily: 'Amaranth, sans-serif' }}>
        Mi cuenta
      </h1>

      {/* Avatar + nombre */}
      <div className="bg-white rounded-2xl p-8 shadow-sm text-center mb-6">
        <div className="w-20 h-20 rounded-full bg-[#F1860B] text-white text-3xl font-bold flex items-center justify-center mx-auto mb-4">
          {inicial}
        </div>
        <h2 className="text-xl font-bold text-[#733702]">{usuario.nombre}</h2>
        <p className="text-sm text-[#8B6B3D] mt-1">{usuario.email}</p>
      </div>

      {/* Datos */}
      <div className="bg-white rounded-2xl shadow-sm divide-y divide-gray-100 mb-6">
        <div className="flex items-center gap-4 px-6 py-4">
          <div className="w-9 h-9 rounded-full bg-[#FDF6E3] flex items-center justify-center shrink-0">
            <FontAwesomeIcon icon={faUser} className="text-[#F1860B]" />
          </div>
          <div>
            <p className="text-xs text-[#8B6B3D]">Nombre</p>
            <p className="font-semibold text-[#2c1a00]">{usuario.nombre}</p>
          </div>
        </div>
        <div className="flex items-center gap-4 px-6 py-4">
          <div className="w-9 h-9 rounded-full bg-[#FDF6E3] flex items-center justify-center shrink-0">
            <FontAwesomeIcon icon={faEnvelope} className="text-[#F1860B]" />
          </div>
          <div>
            <p className="text-xs text-[#8B6B3D]">Email</p>
            <p className="font-semibold text-[#2c1a00]">{usuario.email}</p>
          </div>
        </div>
        {usuario.telefono && (
          <div className="flex items-center gap-4 px-6 py-4">
            <div className="w-9 h-9 rounded-full bg-[#FDF6E3] flex items-center justify-center shrink-0">
              <FontAwesomeIcon icon={faPhone} className="text-[#F1860B]" />
            </div>
            <div>
              <p className="text-xs text-[#8B6B3D]">Teléfono</p>
              <p className="font-semibold text-[#2c1a00]">{usuario.telefono}</p>
            </div>
          </div>
        )}
      </div>

      {/* Acciones */}
      <div className="space-y-3">
        <Link
          to="/mis-pedidos"
          className="flex items-center justify-between w-full bg-white rounded-2xl px-6 py-4 shadow-sm hover:shadow-md transition"
        >
          <div className="flex items-center gap-3">
            <FontAwesomeIcon icon={faBoxOpen} className="text-[#F1860B] text-lg" />
            <span className="font-semibold text-[#733702]">Mis pedidos</span>
          </div>
          <span className="text-[#8B6B3D] text-sm">Ver historial →</span>
        </Link>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full border border-red-200 text-red-500 rounded-2xl px-6 py-4 hover:bg-red-50 transition font-semibold"
        >
          <FontAwesomeIcon icon={faSignOut} />
          Cerrar sesión
        </button>
      </div>
    </div>
  );
}
