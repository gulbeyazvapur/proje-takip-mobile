import { StyleSheet, Text } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/Screen';
import { AppButton } from '@/components/AppButton';
import { useAuthStore } from '@/features/auth/store';
import { colors, spacing, typography } from '@/theme/tokens';
export default function ProfileScreen() {
  const { user, role, logout } = useAuthStore();
  return (
    <Screen>
      <Text style={styles.title}>Profil</Text>
      <Text style={styles.name}>{user?.fullName ?? 'Demo kullanıcı'}</Text>
      <Text style={styles.muted}>{user?.email ?? ''}</Text>
      <Text style={styles.role}>Rol: {role ?? '-'}</Text>
      <AppButton
        variant="secondary"
        title="Bildirim ayarları"
        onPress={() => router.push('/notification-settings')}
      />
      {role === 'Admin' ? (
        <AppButton
          variant="secondary"
          title="Yönetici paneli"
          onPress={() => router.push('/admin')}
        />
      ) : null}
      <AppButton variant="danger" title="Çıkış yap" onPress={() => logout()} />
    </Screen>
  );
}
const styles = StyleSheet.create({
  title: { ...typography.title, color: colors.text },
  name: { ...typography.heading, color: colors.text },
  muted: { ...typography.body, color: colors.muted },
  role: { ...typography.label, color: colors.primary, marginBottom: spacing.lg },
});
