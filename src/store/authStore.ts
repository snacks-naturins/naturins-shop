import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { MeResponse } from '../types/auth.types';

interface AuthStore {
  token: string | null;
  usuario: MeResponse | null;
  setAuth: (token: string, usuario: MeResponse) => void;
  logout: () => void;
  isAuthenticated: () => boolean;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      token: null,
      usuario: null,
      setAuth: (token, usuario) => set({ token, usuario }),
      logout: () => set({ token: null, usuario: null }),
      isAuthenticated: () => !!get().token,
    }),
    { name: 'naturins-auth' },
  ),
);
