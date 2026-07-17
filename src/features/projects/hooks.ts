import { useQuery } from '@tanstack/react-query';
import { projectApi } from './api';
import { qk } from '@/lib/query/queryClient';

export const useProjects = () =>
  useQuery({ queryKey: qk.projects, queryFn: projectApi.all, staleTime: 5 * 60_000 });
export const useProjectTasks = (id?: string) =>
  useQuery({
    queryKey: qk.projectTasks(id ?? ''),
    queryFn: () => projectApi.tasks(id!),
    enabled: Boolean(id),
  });
export const useProjectMembers = (id?: string) =>
  useQuery({
    queryKey: qk.projectMembers(id ?? ''),
    queryFn: () => projectApi.members(id!),
    enabled: Boolean(id),
    staleTime: 5 * 60_000,
  });
