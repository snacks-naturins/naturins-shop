import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { toast } from 'sonner';
import { authApi } from '../api/auth.api';
import { useAuthStore } from '../store/authStore';

const schema = z.object({
  nombre:   z.string().min(2, 'Mínimo 2 caracteres').max(100),
  apellidos: z.string().min(2, 'Mínimo 2 caracteres').max(100),
  email:    z.string().email('Email inválido'),
  password: z.string().min(6, 'Mínimo 6 caracteres').max(100),
  telefono: z.string().max(15).optional().or(z.literal('')),
  dni:      z.string().max(20).optional().or(z.literal('')),
});

type FormData = z.infer<typeof schema>;

interface FieldConfig {
  field: keyof FormData;
  label: string;
  type: string;
  placeholder: string;
  optional?: boolean;
  half?: boolean;
}

const FIELDS: FieldConfig[] = [
  { field: 'nombre',    label: 'Nombres',            type: 'text',     placeholder: 'Juan',          half: true },
  { field: 'apellidos', label: 'Apellidos',           type: 'text',     placeholder: 'Pérez García',  half: true },
  { field: 'email',     label: 'Correo electrónico',  type: 'email',    placeholder: 'tucorreo@ejemplo.com' },
  { field: 'password',  label: 'Contraseña',          type: 'password', placeholder: '••••••••' },
  { field: 'telefono',  label: 'Teléfono',            type: 'tel',      placeholder: '987 654 321',   optional: true, half: true },
  { field: 'dni',       label: 'DNI',                 type: 'text',     placeholder: '12345678',      optional: true, half: true },
];

export default function Registro() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });
  const setAuth = useAuthStore((s) => s.setAuth);

  async function onSubmit(data: FormData) {
    setLoading(true);
    try {
      const payload = {
        nombre:    data.nombre,
        apellidos: data.apellidos,
        email:     data.email,
        password:  data.password,
        telefono:  data.telefono || undefined,
        dni:       data.dni || undefined,
      };
      const res = await authApi.registrar(payload);
      const me = await authApi.me(res.token);
      setAuth(res.token, me);
      toast.success('¡Cuenta creada exitosamente!');
      navigate('/');
    } catch (err: any) {
      const status = err?.response?.status;
      if (status === 409) {
        toast.error('Ya tienes una cuenta con ese email. Inicia sesión.');
        navigate('/login');
      } else {
        toast.error(err?.response?.data?.message ?? 'No se pudo crear la cuenta');
      }
    } finally {
      setLoading(false);
    }
  }

  // Separate half-width fields into rows of two
  const rows: FieldConfig[][] = [];
  let i = 0;
  while (i < FIELDS.length) {
    const current = FIELDS[i];
    const next = FIELDS[i + 1];
    if (current.half && next?.half) {
      rows.push([current, next]);
      i += 2;
    } else {
      rows.push([current]);
      i++;
    }
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-8">
        <div className="text-center mb-8">
          <img src="/img/Naturins-logo.svg" alt="Naturin's" className="h-12 mx-auto mb-3" />
          <h1 className="text-2xl font-bold text-[#733702]" style={{ fontFamily: 'Amaranth, sans-serif' }}>
            Crear cuenta
          </h1>
          <p className="text-sm text-[#8B6B3D] mt-1">Completa tus datos para registrarte</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {rows.map((row, ri) => (
            <div key={ri} className={row.length === 2 ? 'grid grid-cols-2 gap-3' : ''}>
              {row.map(({ field, label, type, placeholder, optional }) => (
                <div key={field}>
                  <label className="block text-sm font-semibold text-[#733702] mb-1">
                    {label}
                    {optional && <span className="font-normal text-[#8B6B3D] ml-1">(opcional)</span>}
                  </label>
                  <input
                    type={type}
                    {...register(field)}
                    className="w-full border border-[#F1860B]/30 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#F1860B] transition placeholder:text-gray-400"
                    placeholder={placeholder}
                  />
                  {errors[field] && (
                    <p className="text-red-500 text-xs mt-1">{errors[field]?.message}</p>
                  )}
                </div>
              ))}
            </div>
          ))}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#F1860B] text-white font-bold py-3 rounded-xl hover:bg-[#d97407] transition disabled:opacity-60 mt-2"
          >
            {loading ? 'Creando cuenta...' : 'Crear cuenta'}
          </button>
        </form>

        <p className="text-center text-sm text-[#8B6B3D] mt-6">
          ¿Ya tienes cuenta?{' '}
          <Link to="/login" className="text-[#F1860B] font-semibold hover:underline">
            Ingresar
          </Link>
        </p>
      </div>
    </div>
  );
}
