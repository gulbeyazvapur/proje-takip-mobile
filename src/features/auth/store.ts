import { create } from 'zustand';
import { authApi } from './api';
import {
  clearTokens,
  readStoredUser,
  readTokens,
  writeStoredUser,
  writeTokens,
} from '@/lib/auth/tokenStorage';
import { queryClient } from '@/lib/query/queryClient';
import type { User, UserRole } from '@/types/domain';
import { decodeRole } from '@/lib/auth/jwt';
import { mockApi } from '@/lib/api/mockApi';
import { apiConfig } from '@/lib/api/config';

interface AuthState {
  user: User | null;
  role: UserRole | null;
  ready: boolean;
  isAuthenticated: boolean;
  isSubmitting: boolean;
  error: string | null;
  bootstrap: () => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  forceLogout: () => void;
}

export const useAuthStore = create<AuthState>()((set) => ({
  user: null,
  role: null,
  ready: false,
  isAuthenticated: false,
  isSubmitting: false,
  error: null,
  bootstrap: async () => {
    const tokens = await readTokens();
    const role = tokens ? decodeRole(tokens.accessToken) : null;
    const user = await readStoredUser();
    if (apiConfig.useMockApi && user) mockApi.setActiveUser(user.id);
    set({
      ready: true,
      user,
      role: user?.role ?? role,
      isAuthenticated: Boolean(tokens && (user?.role ?? role)),
    });
  },
  login: async (email, password) => {
    set({ isSubmitting: true, error: null });
    try {
      const response = await authApi.login(email, password);
      await writeTokens(response);
      await writeStoredUser(response.user);
      set({
        user: response.user,
        role: response.user.role,
        isAuthenticated: true,
        isSubmitting: false,
      });
    } catch (error) {
      set({
        isSubmitting: false,
        error: error instanceof Error ? error.message : 'Giriş yapılamadı.',
      });
      throw error;
    }
  },
  logout: async () => {
    try {
      await authApi.logout();
    } finally {
      await clearTokens();
      queryClient.clear();
      set({ user: null, role: null, isAuthenticated: false, error: null });
    }
  },
  forceLogout: () => {
    queryClient.clear();
    set({ user: null, role: null, isAuthenticated: false });
  },
}));
