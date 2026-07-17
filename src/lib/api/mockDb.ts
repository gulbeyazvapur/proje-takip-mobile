import type {
  AppNotification,
  CommentItem,
  NotificationPreference,
  Project,
  TaskItem,
  User,
} from '@/types/domain';

export const users: User[] = [
  { id: 'u-admin', fullName: 'Ayşe Admin', email: 'admin@demo.com', role: 'Admin' },
  { id: 'u-lead', fullName: 'Mert Lider', email: 'lider@demo.com', role: 'Lider' },
  { id: 'u-worker', fullName: 'Gülbeyaz Çalışan', email: 'calisan@demo.com', role: 'Calisan' },
  { id: 'u-worker2', fullName: 'Deniz Çalışan', email: 'deniz@demo.com', role: 'Calisan' },
];

export const projects: Project[] = [
  { id: 'p-1', name: 'Mobil Uygulama', description: 'Proje takip mobil istemcisi' },
  { id: 'p-2', name: 'Backend API', description: 'ASP.NET Core servisleri' },
];

export const memberships: Record<string, string[]> = {
  'p-1': ['u-admin', 'u-lead', 'u-worker', 'u-worker2'],
  'p-2': ['u-admin', 'u-lead', 'u-worker'],
};

const today = new Date();
const iso = (offset: number) => {
  const d = new Date(today);
  d.setDate(d.getDate() + offset);
  return d.toISOString();
};

export const tasks: TaskItem[] = [
  {
    id: 't-1',
    projectId: 'p-1',
    projectName: 'Mobil Uygulama',
    title: 'Giriş ekranını tamamla',
    description: 'Form doğrulama ve yükleme durumlarını ekle.',
    assignee: users[2]!,
    createdBy: users[1]!,
    dueDate: iso(0),
    priority: 'Yuksek',
    state: 'Yapilacak',
    checklist: [
      { id: 'cl-1', text: 'E-posta alanı', isDone: true },
      { id: 'cl-2', text: 'Parola alanı', isDone: false },
    ],
  },
  {
    id: 't-2',
    projectId: 'p-1',
    projectName: 'Mobil Uygulama',
    title: 'Görev kartı bileşeni',
    description: 'Öncelik ve son tarih rozetlerini göster.',
    assignee: users[2]!,
    createdBy: users[1]!,
    dueDate: iso(1),
    priority: 'Kritik',
    state: 'Yapiliyor',
    checklist: [],
  },
  {
    id: 't-3',
    projectId: 'p-2',
    projectName: 'Backend API',
    title: 'Auth endpointlerini gözden geçir',
    description: 'Refresh token sözleşmesini doğrula.',
    assignee: users[2]!,
    createdBy: users[1]!,
    dueDate: iso(-1),
    priority: 'Orta',
    state: 'Incelemede',
    checklist: [],
  },
  {
    id: 't-4',
    projectId: 'p-1',
    projectName: 'Mobil Uygulama',
    title: 'Bildirim ayarları taslağı',
    description: 'Sessiz saatler ve öncelik eşiği.',
    assignee: users[3]!,
    createdBy: users[1]!,
    dueDate: iso(3),
    priority: 'Dusuk',
    state: 'Yapilacak',
    checklist: [],
  },
];

export const comments: CommentItem[] = [
  {
    id: 'c-1',
    taskItemId: 't-1',
    author: users[1]!,
    body: 'Alan hata mesajlarını unutmayalım.',
    createdAt: iso(-1),
  },
];

export const notifications: AppNotification[] = [
  {
    id: 'n-1',
    title: 'Yeni görev',
    body: 'Giriş ekranını tamamla görevi sana atandı.',
    taskId: 't-1',
    isRead: false,
    createdAt: iso(0),
  },
  {
    id: 'n-2',
    title: 'İnceleme bekliyor',
    body: 'Auth endpointlerini gözden geçir görevi incelemede.',
    taskId: 't-3',
    isRead: true,
    createdAt: iso(-1),
  },
];

export let preferences: NotificationPreference = {
  assigned: true,
  sentBack: true,
  reviewRequested: true,
  comments: false,
  briefingTime: '09:00',
  quietStart: '22:00',
  quietEnd: '08:00',
  priorityThreshold: 'Orta',
};

export function setPreferences(next: NotificationPreference) {
  preferences = next;
}
