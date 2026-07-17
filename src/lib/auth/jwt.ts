import type { UserRole } from '@/types/domain';

function decodeBase64Url(value: string) {
  const normalizedBase = value.replace(/-/g, '+').replace(/_/g, '/');
  const normalized = normalizedBase.padEnd(Math.ceil(normalizedBase.length / 4) * 4, '=');
  return decodeURIComponent(
    Array.from(
      atob(normalized),
      (char) => `%${char.charCodeAt(0).toString(16).padStart(2, '0')}`,
    ).join(''),
  );
}

export function decodeRole(token: string): UserRole | null {
  try {
    const payload = JSON.parse(decodeBase64Url(token.split('.')[1] ?? '')) as { role?: UserRole };
    return payload.role ?? null;
  } catch {
    return null;
  }
}
