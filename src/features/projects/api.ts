import { apiConfig } from '@/lib/api/config';
import { httpClient } from '@/lib/api/httpClient';
import { mockApi } from '@/lib/api/mockApi';
import type { Project, TaskItem, User } from '@/types/domain';

export const projectApi = {
  all: async () =>
    apiConfig.useMockApi
      ? mockApi.allProjects()
      : (await httpClient.get<Project[]>('/projects')).data,
  tasks: async (id: string) =>
    apiConfig.useMockApi
      ? mockApi.projectTasks(id)
      : (await httpClient.get<TaskItem[]>(`/projects/${id}/tasks`)).data,
  members: async (id: string) =>
    apiConfig.useMockApi
      ? mockApi.projectMembers(id)
      : (await httpClient.get<User[]>(`/projects/${id}/members`)).data,
};
