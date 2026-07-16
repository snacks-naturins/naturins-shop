import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { MeResponse } from '../types/auth.types';

interface AuthStore {
  token: string | null;
  usuario: MeResponse | null;
  setAuth: (token: string, usuario: MeResponse) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      token: null,
      usuario: null,
      setAuth: (token, usuario) => set({ token, usuario }),
      logout: () => set({ token: null, usuario: null }),
    }),
    {
      name: 'naturins-auth',
      partialize: (state) => ({ token: state.token, usuario: state.usuario }),
    },
  ),
);

export function isAuthenticated(): boolean {
  return !!useAuthStore.getState().token;
}
