import { AppError } from './errors';
import {
  comments,
  memberships,
  notifications,
  preferences,
  projects,
  setPreferences,
  tasks,
  users,
} from './mockDb';
import type {
  AuthResponse,
  NotificationPreference,
  Priority,
  TaskItem,
  TaskState,
  UserRole,
} from '@/types/domain';

let activeUserId = 'u-worker';
const wait = (ms = 180) => new Promise((resolve) => setTimeout(resolve, ms));
const id = (prefix: string) => `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;

function tokenFor(userId: string, role: UserRole) {
  const enc = (value: object) =>
    btoa(JSON.stringify(value)).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
  return `${enc({ alg: 'none', typ: 'JWT' })}.${enc({ sub: userId, role, exp: Date.now() / 1000 + 3600 })}.mock`;
}

function currentUser() {
  return users.find((u) => u.id === activeUserId) ?? users[2]!;
}
function canSeeProject(projectId: string) {
  return currentUser().role === 'Admin' || memberships[projectId]?.includes(activeUserId);
}

export const mockApi = {
  setActiveUser(userId: string) {
    if (users.some((u) => u.id === userId)) activeUserId = userId;
  },
  async login(email: string, password: string): Promise<AuthResponse> {
    await wait();
    if (password !== '123456') throw new AppError('E-posta veya parola hatalı.', 401);
    const user = users.find((item) => item.email.toLowerCase() === email.toLowerCase());
    if (!user) throw new AppError('Demo kullanıcı bulunamadı.', 401);
    activeUserId = user.id;
    return { user, accessToken: tokenFor(user.id, user.role), refreshToken: `refresh-${user.id}` };
  },
  async refresh(refreshToken: string) {
    await wait(80);
    const userId = refreshToken.replace('refresh-', '');
    const user = users.find((u) => u.id === userId);
    if (!user) throw new AppError('Oturumun süresi doldu.', 401);
    activeUserId = user.id;
    return { accessToken: tokenFor(user.id, user.role), refreshToken: `refresh-${user.id}` };
  },
  async logout() {
    await wait(50);
  },
  async myTasks() {
    await wait();
    return tasks.filter((t) => currentUser().role !== 'Calisan' || t.assignee?.id === activeUserId);
  },
  async task(taskId: string) {
    await wait();
    const task = tasks.find((t) => t.id === taskId);
    if (!task) throw new AppError('Görev bulunamadı.', 404);
    if (!canSeeProject(task.projectId)) throw new AppError('Bu görevi görme yetkiniz yok.', 403);
    return { ...task, comments: comments.filter((c) => c.taskItemId === taskId) };
  },
  async transition(taskId: string, target: TaskState) {
    await wait();
    const task = tasks.find((t) => t.id === taskId);
    if (!task) throw new AppError('Görev bulunamadı.', 404);
    const user = currentUser();
    const isAssignee = task.assignee?.id === user.id;
    const isLead = user.role === 'Admin' || user.role === 'Lider';
    const allowed =
      (task.state === 'Yapilacak' && target === 'Yapiliyor' && isAssignee) ||
      (task.state === 'Yapiliyor' && target === 'Incelemede' && isAssignee) ||
      (task.state === 'Incelemede' && target === 'Bitti' && isLead) ||
      (task.state === 'Incelemede' && target === 'Yapiliyor' && isLead);
    if (!allowed) throw new AppError('Bu durum geçişine yetkiniz yok.', 409);
    task.state = target;
    return task;
  },
  async addChecklist(taskId: string, text: string) {
    await wait();
    const task = tasks.find((t) => t.id === taskId);
    if (!task) throw new AppError('Görev bulunamadı.', 404);
    const item = { id: id('cl'), text, isDone: false };
    task.checklist.push(item);
    return item;
  },
  async toggleChecklist(checklistId: string, isDone: boolean) {
    await wait();
    for (const task of tasks) {
      const item = task.checklist.find((c) => c.id === checklistId);
      if (item) {
        item.isDone = isDone;
        return item;
      }
    }
    throw new AppError('Checklist maddesi bulunamadı.', 404);
  },
  async taskComments(taskId: string) {
    await wait();
    return comments.filter((c) => c.taskItemId === taskId);
  },
  async addComment(taskId: string, body: string) {
    await wait();
    const comment = {
      id: id('c'),
      taskItemId: taskId,
      author: currentUser(),
      body,
      createdAt: new Date().toISOString(),
    };
    comments.push(comment);
    return comment;
  },
  async allProjects() {
    await wait();
    return projects.filter((p) => canSeeProject(p.id));
  },
  async projectTasks(projectId: string) {
    await wait();
    if (!canSeeProject(projectId)) throw new AppError('Yetkiniz yok.', 403);
    return tasks.filter((t) => t.projectId === projectId);
  },
  async projectMembers(projectId: string) {
    await wait();
    return users.filter((u) => memberships[projectId]?.includes(u.id));
  },
  async createTask(
    projectId: string,
    input: {
      title: string;
      description: string;
      assigneeId: string;
      dueDate: string;
      priority: Priority;
    },
  ) {
    await wait();
    const project = projects.find((p) => p.id === projectId);
    const assignee = users.find((u) => u.id === input.assigneeId);
    if (!project || !assignee) throw new AppError('Proje veya kullanıcı bulunamadı.', 400);
    const task: TaskItem = {
      id: id('t'),
      projectId,
      projectName: project.name,
      title: input.title,
      description: input.description,
      assignee,
      createdBy: currentUser(),
      dueDate: input.dueDate,
      priority: input.priority,
      state: 'Yapilacak',
      checklist: [],
    };
    tasks.unshift(task);
    return task;
  },
  async notificationPage(cursor?: string) {
    await wait();
    const start = cursor ? Number(cursor) : 0;
    const page = notifications.slice(start, start + 10);
    return {
      items: page,
      nextCursor: start + 10 < notifications.length ? String(start + 10) : undefined,
    };
  },
  async getPreferences() {
    await wait();
    return preferences;
  },
  async updatePreferences(next: NotificationPreference) {
    await wait();
    setPreferences(next);
    return next;
  },
  async registerDevice(_token: string) {
    await wait(50);
  },
  async allUsers() {
    await wait();
    return users;
  },
  async createUser(input: { fullName: string; email: string; role: UserRole }) {
    await wait();
    const user = { id: id('u'), ...input };
    users.push(user);
    return user;
  },
  async updateRole(userId: string, role: UserRole) {
    await wait();
    const user = users.find((u) => u.id === userId);
    if (!user) throw new AppError('Kullanıcı bulunamadı.', 404);
    user.role = role;
    return user;
  },
  async createProject(input: { name: string; description: string }) {
    await wait();
    const project = { id: id('p'), ...input };
    projects.push(project);
    memberships[project.id] = [activeUserId];
    return project;
  },
  async deleteProject(projectId: string) {
    await wait();
    const index = projects.findIndex((p) => p.id === projectId);
    if (index < 0) throw new AppError('Proje bulunamadı.', 404);
    projects.splice(index, 1);
  },
  async addMember(projectId: string, userId: string) {
    await wait();
    memberships[projectId] ??= [];
    if (!memberships[projectId]!.includes(userId)) memberships[projectId]!.push(userId);
  },
  async removeMember(projectId: string, userId: string) {
    await wait();
    memberships[projectId] = (memberships[projectId] ?? []).filter((id) => id !== userId);
  },
};
