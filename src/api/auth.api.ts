import { api } from './axios';
import type { AuthResponse, LoginRequest, MeResponse, RegistroRequest } from '../types/auth.types';

export const authApi = {
  registrar: (data: RegistroRequest) =>
    api.post<AuthResponse>('/api/ecommerce/auth/registro', data).then((r) => r.data),

  login: (data: LoginRequest) =>
    api.post<AuthResponse>('/api/ecommerce/auth/login', data).then((r) => r.data),

  me: (token?: string) =>
    api.get<MeResponse>('/api/ecommerce/auth/me', {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    }).then((r) => r.data),
};
