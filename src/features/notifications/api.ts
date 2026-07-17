import { apiConfig } from '@/lib/api/config';
import { httpClient } from '@/lib/api/httpClient';
import { mockApi } from '@/lib/api/mockApi';
import type { ApiPage, AppNotification, NotificationPreference } from '@/types/domain';

export const notificationApi = {
  page: async (cursor?: string) =>
    apiConfig.useMockApi
      ? mockApi.notificationPage(cursor)
      : (await httpClient.get<ApiPage<AppNotification>>('/notifications', { params: { cursor } }))
          .data,
  preferences: async () =>
    apiConfig.useMockApi
      ? mockApi.getPreferences()
      : (await httpClient.get<NotificationPreference>('/notification-preferences')).data,
  updatePreferences: async (value: NotificationPreference) =>
    apiConfig.useMockApi
      ? mockApi.updatePreferences(value)
      : (await httpClient.put<NotificationPreference>('/notification-preferences', value)).data,
  registerDevice: async (token: string) =>
    apiConfig.useMockApi
      ? mockApi.registerDevice(token)
      : void (await httpClient.post('/devices', { token })),
};
