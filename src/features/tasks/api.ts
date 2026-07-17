import { apiConfig } from '@/lib/api/config';
import { httpClient } from '@/lib/api/httpClient';
import { mockApi } from '@/lib/api/mockApi';
import type { CommentItem, Priority, TaskItem, TaskState } from '@/types/domain';

export const taskApi = {
  myTasks: async () =>
    apiConfig.useMockApi ? mockApi.myTasks() : (await httpClient.get<TaskItem[]>('/tasks/me')).data,
  detail: async (id: string) =>
    apiConfig.useMockApi ? mockApi.task(id) : (await httpClient.get<TaskItem>(`/tasks/${id}`)).data,
  transition: async (id: string, target: TaskState) =>
    apiConfig.useMockApi
      ? mockApi.transition(id, target)
      : (await httpClient.post<TaskItem>(`/tasks/${id}/transition`, { target })).data,
  comments: async (id: string) =>
    apiConfig.useMockApi
      ? mockApi.taskComments(id)
      : (await httpClient.get<CommentItem[]>(`/tasks/${id}/comments`)).data,
  addComment: async (id: string, body: string) =>
    apiConfig.useMockApi
      ? mockApi.addComment(id, body)
      : (await httpClient.post<CommentItem>(`/tasks/${id}/comments`, { body })).data,
  addChecklist: async (id: string, text: string) =>
    apiConfig.useMockApi
      ? mockApi.addChecklist(id, text)
      : (await httpClient.post(`/tasks/${id}/checklist`, { text })).data,
  toggleChecklist: async (id: string, isDone: boolean) =>
    apiConfig.useMockApi
      ? mockApi.toggleChecklist(id, isDone)
      : (await httpClient.put(`/checklist/${id}`, { isDone })).data,
  create: async (
    projectId: string,
    input: {
      title: string;
      description: string;
      assigneeId: string;
      dueDate: string;
      priority: Priority;
    },
  ) =>
    apiConfig.useMockApi
      ? mockApi.createTask(projectId, input)
      : (await httpClient.post<TaskItem>(`/projects/${projectId}/tasks`, input)).data,
};
