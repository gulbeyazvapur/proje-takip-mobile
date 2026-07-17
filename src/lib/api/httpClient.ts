import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { apiConfig } from './config';
import { AppError } from './errors';
import { clearTokens, readTokens, writeTokens } from '@/lib/auth/tokenStorage';
import type { AuthTokens } from '@/types/domain';

export const httpClient = axios.create({ baseURL: apiConfig.baseUrl, timeout: 15_000 });
let refreshing: Promise<AuthTokens> | null = null;
let authFailureHandler: (() => void) | null = null;

export function setAuthFailureHandler(handler: () => void) {
  authFailureHandler = handler;
}

httpClient.interceptors.request.use(async (config) => {
  const tokens = await readTokens();
  if (tokens?.accessToken) config.headers.Authorization = `Bearer ${tokens.accessToken}`;
  return config;
});

async function refreshTokens(): Promise<AuthTokens> {
  const tokens = await readTokens();
  if (!tokens?.refreshToken) throw new AppError('Oturum bulunamadı.', 401);
  const response = await axios.post<AuthTokens>(`${apiConfig.baseUrl}/auth/refresh`, {
    refreshToken: tokens.refreshToken,
  });
  await writeTokens(response.data);
  return response.data;
}

httpClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const config = error.config as (InternalAxiosRequestConfig & { _retry?: boolean }) | undefined;
    if (error.response?.status === 401 && config && !config._retry) {
      config._retry = true;
      try {
        refreshing ??= refreshTokens().finally(() => {
          refreshing = null;
        });
        const tokens = await refreshing;
        config.headers.Authorization = `Bearer ${tokens.accessToken}`;
        return httpClient(config);
      } catch {
        await clearTokens();
        authFailureHandler?.();
      }
    }
    const data = error.response?.data as
      { title?: string; detail?: string; errors?: Record<string, string[]> } | undefined;
    throw new AppError(
      data?.detail ?? data?.title ?? 'Sunucu isteği başarısız oldu.',
      error.response?.status,
      undefined,
      data?.errors,
    );
  },
);
