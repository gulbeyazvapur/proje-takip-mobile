import { apiConfig } from '@/lib/api/config';
import { httpClient } from '@/lib/api/httpClient';
import { mockApi } from '@/lib/api/mockApi';
import type { AuthResponse, AuthTokens } from '@/types/domain';

export const authApi = {
  login: async (email: string, password: string) =>
    apiConfig.useMockApi
      ? mockApi.login(email, password)
      : (await httpClient.post<AuthResponse>('/auth/login', { email, password })).data,
  refresh: async (refreshToken: string) =>
    apiConfig.useMockApi
      ? mockApi.refresh(refreshToken)
      : (await httpClient.post<AuthTokens>('/auth/refresh', { refreshToken })).data,
  logout: async () =>
    apiConfig.useMockApi ? mockApi.logout() : void (await httpClient.post('/auth/logout')),
};
