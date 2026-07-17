import { apiConfig } from '@/lib/api/config';
import { httpClient } from '@/lib/api/httpClient';
import { mockApi } from '@/lib/api/mockApi';
import type { Project, User, UserRole } from '@/types/domain';

export const adminApi = {
  users: async () =>
    apiConfig.useMockApi ? mockApi.allUsers() : (await httpClient.get<User[]>('/users')).data,
  createUser: async (input: { fullName: string; email: string; role: UserRole }) =>
    apiConfig.useMockApi
      ? mockApi.createUser(input)
      : (await httpClient.post<User>('/users', input)).data,
  updateRole: async (id: string, role: UserRole) =>
    apiConfig.useMockApi
      ? mockApi.updateRole(id, role)
      : (await httpClient.put<User>(`/users/${id}/role`, { role })).data,
  createProject: async (input: { name: string; description: string }) =>
    apiConfig.useMockApi
      ? mockApi.createProject(input)
      : (await httpClient.post<Project>('/projects', input)).data,
  deleteProject: async (id: string) =>
    apiConfig.useMockApi
      ? mockApi.deleteProject(id)
      : void (await httpClient.delete(`/projects/${id}`)),
  addMember: async (projectId: string, userId: string) =>
    apiConfig.useMockApi
      ? mockApi.addMember(projectId, userId)
      : void (await httpClient.post(`/projects/${projectId}/members`, { userId })),
  removeMember: async (projectId: string, userId: string) =>
    apiConfig.useMockApi
      ? mockApi.removeMember(projectId, userId)
      : void (await httpClient.delete(`/projects/${projectId}/members/${userId}`)),
};
