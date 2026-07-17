jest.mock('expo-secure-store', () => ({
  getItemAsync: jest.fn(),
  setItemAsync: jest.fn(),
  deleteItemAsync: jest.fn(),
}));
import { decodeRole } from '@/lib/auth/jwt';

test('JWT içinden rol okunur', () => {
  const enc = (x: object) => btoa(JSON.stringify(x)).replace(/=/g, '');
  expect(decodeRole(`${enc({})}.${enc({ role: 'Lider' })}.x`)).toBe('Lider');
});
