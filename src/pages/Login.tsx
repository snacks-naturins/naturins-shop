import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { toast } from 'sonner';
import { authApi } from '../api/auth.api';
import { useAuthStore } from '../store/authStore';

const schema = z.object({
  email:    z.string().email('Email inválido'),
  password: z.string().min(1, 'Contraseña requerida'),
});

type FormData = z.infer<typeof schema>;

export default function Login() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });
  const setAuth = useAuthStore((s) => s.setAuth);

  async function onSubmit(data: FormData) {
    setLoading(true);
    try {
      const res = await authApi.login(data);
      const me = await authApi.me(res.token);
      setAuth(res.token, me);
      toast.success(`¡Bienvenido, ${res.nombre}!`);
      navigate('/');
    } catch (err: any) {
      toast.error(err?.response?.data?.message ?? 'Credenciales incorrectas');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <div className="text-center mb-8">
          <img src="/img/Naturins-logo.svg" alt="Naturin's" className="h-12 mx-auto mb-3" />
          <h1 className="text-2xl font-bold text-[#733702]" style={{ fontFamily: 'Amaranth, sans-serif' }}>
            Ingresar a tu cuenta
          </h1>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-[#733702] mb-1">Email</label>
            <input
              type="email"
              {...register('email')}
              className="w-full border border-[#F1860B]/30 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#F1860B] transition"
              placeholder="tucorreo@ejemplo.com"
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#733702] mb-1">Contraseña</label>
            <input
              type="password"
              {...register('password')}
              className="w-full border border-[#F1860B]/30 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#F1860B] transition"
              placeholder="••••••••"
            />
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#F1860B] text-white font-bold py-3 rounded-xl hover:bg-[#d97407] transition disabled:opacity-60"
          >
            {loading ? 'Ingresando...' : 'Ingresar'}
          </button>
        </form>

        <p className="text-center text-sm text-[#8B6B3D] mt-6">
          ¿No tienes cuenta?{' '}
          <Link to="/registro" className="text-[#F1860B] font-semibold hover:underline">
            Regístrate gratis
          </Link>
        </p>
      </div>
    </div>
  );
}
