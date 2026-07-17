import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { ThemeProvider } from '@/theme/ThemeProvider';
import { queryClient } from '@/lib/query/queryClient';
import { useAuthStore } from '@/features/auth/store';
import { LoadingState } from '@/components/States';
import { setAuthFailureHandler } from '@/lib/api/httpClient';
import { registerForPushNotifications } from '@/lib/notifications/register';

function Navigation() {
  const { ready, isAuthenticated, role, bootstrap, forceLogout } = useAuthStore();
  useEffect(() => {
    bootstrap();
    setAuthFailureHandler(forceLogout);
  }, [bootstrap, forceLogout]);
  useEffect(() => {
    if (isAuthenticated) registerForPushNotifications().catch(() => undefined);
  }, [isAuthenticated]);
  if (!ready) return <LoadingState label="Oturum hazırlanıyor..." />;
  return (
    <Stack screenOptions={{ headerBackTitle: 'Geri' }}>
      <Stack.Protected guard={!isAuthenticated}>
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      </Stack.Protected>
      <Stack.Protected guard={isAuthenticated}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="task/[id]" options={{ title: 'Görev detayı' }} />
        <Stack.Screen name="notification-settings" options={{ title: 'Bildirim ayarları' }} />
      </Stack.Protected>
      <Stack.Protected guard={isAuthenticated && role === 'Admin'}>
        <Stack.Screen name="admin/index" options={{ title: 'Yönetici paneli' }} />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <StatusBar style="dark" />
          <Navigation />
        </ThemeProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
