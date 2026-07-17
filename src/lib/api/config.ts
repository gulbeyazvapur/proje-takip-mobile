import Constants from 'expo-constants';

const extra = Constants.expoConfig?.extra as
  { apiUrl?: string; useMockApi?: boolean; eas?: { projectId?: string } } | undefined;

export const apiConfig = {
  baseUrl: extra?.apiUrl ?? 'http://10.0.2.2:5000/api',
  useMockApi: extra?.useMockApi ?? true,
  easProjectId: extra?.eas?.projectId ?? '',
};
