import * as SecureStore from 'expo-secure-store';
import type { AuthTokens, User } from '@/types/domain';

const ACCESS = 'projetakip.access';
const REFRESH = 'projetakip.refresh';
const USER = 'projetakip.user';

export async function readTokens(): Promise<AuthTokens | null> {
  const [accessToken, refreshToken] = await Promise.all([
    SecureStore.getItemAsync(ACCESS),
    SecureStore.getItemAsync(REFRESH),
  ]);
  return accessToken && refreshToken ? { accessToken, refreshToken } : null;
}

export async function readStoredUser(): Promise<User | null> {
  const raw = await SecureStore.getItemAsync(USER);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

export async function writeStoredUser(user: User) {
  await SecureStore.setItemAsync(USER, JSON.stringify(user));
}

export async function writeTokens(tokens: AuthTokens) {
  await Promise.all([
    SecureStore.setItemAsync(ACCESS, tokens.accessToken),
    SecureStore.setItemAsync(REFRESH, tokens.refreshToken),
  ]);
}

export async function clearTokens() {
  await Promise.all([
    SecureStore.deleteItemAsync(ACCESS),
    SecureStore.deleteItemAsync(REFRESH),
    SecureStore.deleteItemAsync(USER),
  ]);
}
