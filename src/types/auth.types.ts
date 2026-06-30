export interface AuthResponse {
  token: string;
  email: string;
  nombre: string;
  clienteId: string | null;
}

export interface MeResponse {
  id: string;
  email: string;
  nombre: string;
  telefono: string | null;
  clienteId: string | null;
  activo: boolean;
}

export interface RegistroRequest {
  nombre: string;
  apellidos: string;
  email: string;
  password: string;
  telefono?: string;
  dni?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}
