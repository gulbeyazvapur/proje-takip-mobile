import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { taskApi } from './api';
import { qk } from '@/lib/query/queryClient';
import type { TaskItem, TaskState } from '@/types/domain';

export const useMyTasks = () => useQuery({ queryKey: qk.myTasks, queryFn: taskApi.myTasks });
export const useTask = (id: string) =>
  useQuery({ queryKey: qk.task(id), queryFn: () => taskApi.detail(id), enabled: Boolean(id) });
export const useComments = (id: string) =>
  useQuery({
    queryKey: qk.comments(id),
    queryFn: () => taskApi.comments(id),
    enabled: Boolean(id),
  });

export function useTransition(taskId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (target: TaskState) => taskApi.transition(taskId, target),
    onMutate: async (target) => {
      await qc.cancelQueries({ queryKey: qk.task(taskId) });
      const previous = qc.getQueryData<TaskItem>(qk.task(taskId));
      qc.setQueryData<TaskItem>(qk.task(taskId), (task) =>
        task ? { ...task, state: target } : task,
      );
      return { previous };
    },
    onError: (_error, _target, context) => qc.setQueryData(qk.task(taskId), context?.previous),
    onSettled: () => {
      qc.invalidateQueries({ queryKey: qk.task(taskId) });
      qc.invalidateQueries({ queryKey: qk.myTasks });
      qc.invalidateQueries({ queryKey: ['project'] });
    },
  });
}

export function useToggleChecklist(taskId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, isDone }: { id: string; isDone: boolean }) =>
      taskApi.toggleChecklist(id, isDone),
    onMutate: async ({ id, isDone }) => {
      await qc.cancelQueries({ queryKey: qk.task(taskId) });
      const previous = qc.getQueryData<TaskItem>(qk.task(taskId));
      qc.setQueryData<TaskItem>(qk.task(taskId), (task) =>
        task
          ? {
              ...task,
              checklist: task.checklist.map((item) =>
                item.id === id ? { ...item, isDone } : item,
              ),
            }
          : task,
      );
      return { previous };
    },
    onError: (_e, _v, context) => qc.setQueryData(qk.task(taskId), context?.previous),
    onSettled: () => qc.invalidateQueries({ queryKey: qk.task(taskId) }),
  });
}

export function useAddComment(taskId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: string) => taskApi.addComment(taskId, body),
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.comments(taskId) }),
  });
}

export function useAddChecklist(taskId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (text: string) => taskApi.addChecklist(taskId, text),
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.task(taskId) }),
  });
}
