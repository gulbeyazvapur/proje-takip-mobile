export type UserRole = 'Admin' | 'Lider' | 'Calisan';
export type TaskState = 'Yapilacak' | 'Yapiliyor' | 'Incelemede' | 'Bitti';
export type Priority = 'Dusuk' | 'Orta' | 'Yuksek' | 'Kritik';

export interface User {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
}

export interface Project {
  id: string;
  name: string;
  description?: string;
}

export interface ChecklistItem {
  id: string;
  text: string;
  isDone: boolean;
}

export interface CommentItem {
  id: string;
  taskItemId: string;
  author: User;
  body: string;
  createdAt: string;
}

export interface TaskItem {
  id: string;
  projectId: string;
  projectName: string;
  title: string;
  description: string;
  assignee: User | null;
  createdBy: User;
  dueDate: string;
  priority: Priority;
  state: TaskState;
  checklist: ChecklistItem[];
  comments?: CommentItem[];
}

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  taskId?: string;
  isRead: boolean;
  createdAt: string;
}

export interface NotificationPreference {
  assigned: boolean;
  sentBack: boolean;
  reviewRequested: boolean;
  comments: boolean;
  briefingTime: string;
  quietStart: string;
  quietEnd: string;
  priorityThreshold: Priority;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}
export interface AuthResponse extends AuthTokens {
  user: User;
}
export interface ApiPage<T> {
  items: T[];
  nextCursor?: string;
}
