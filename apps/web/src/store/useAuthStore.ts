import { create } from 'zustand';

export type PlanTier = 'FREE' | 'PRO';

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  role: 'STUDENT' | 'TEACHER' | 'ADMIN' | 'SUPERADMIN';
}

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  plan: PlanTier;
  usedStorageMb: number;
  setAuth: (user: AuthUser, token: string) => void;
  logout: () => void;
  upgradeToPro: () => void;
  addUsedStorage: (fileSizeMb: number) => void;
}

/**
 * Global authentication and storage quota store.
 */
export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  plan: 'FREE',
  usedStorageMb: 12.4,
  setAuth: (user, token) => set({ user, token }),
  logout: () => set({ user: null, token: null }),
  upgradeToPro: () => set({ plan: 'PRO' }),
  addUsedStorage: (fileSizeMb) =>
    set((state) => ({ usedStorageMb: Number((state.usedStorageMb + fileSizeMb).toFixed(2)) }))
}));
