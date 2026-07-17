import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { notificationApi } from './api';
import { qk } from '@/lib/query/queryClient';

export const useNotifications = () =>
  useInfiniteQuery({
    queryKey: qk.notifications,
    queryFn: ({ pageParam }) => notificationApi.page(pageParam),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (page) => page.nextCursor,
  });
export const useNotificationPreferences = () =>
  useQuery({ queryKey: qk.notificationPreferences, queryFn: notificationApi.preferences });
export function useUpdateNotificationPreferences() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: notificationApi.updatePreferences,
    onSuccess: (data) => qc.setQueryData(qk.notificationPreferences, data),
  });
}
