import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30_000, retry: 1, refetchOnWindowFocus: false },
    mutations: { retry: 0 },
  },
});

export const qk = {
  me: ['me'] as const,
  myTasks: ['tasks', 'me'] as const,
  task: (id: string) => ['task', id] as const,
  comments: (id: string) => ['task', id, 'comments'] as const,
  projects: ['projects'] as const,
  projectTasks: (id: string) => ['project', id, 'tasks'] as const,
  projectMembers: (id: string) => ['project', id, 'members'] as const,
  notifications: ['notifications'] as const,
  notificationPreferences: ['notification-preferences'] as const,
  users: ['users'] as const,
};
