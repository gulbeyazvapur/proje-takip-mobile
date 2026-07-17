import { router } from 'expo-router';
import { Text, StyleSheet } from 'react-native';
import { AppButton } from '@/components/AppButton';
import { Screen } from '@/components/Screen';
import { colors, typography } from '@/theme/tokens';
export default function NotFound() {
  return (
    <Screen>
      <Text style={styles.title}>Sayfa bulunamadı</Text>
      <AppButton title="Ana sayfaya dön" onPress={() => router.replace('/')} />
    </Screen>
  );
}
const styles = StyleSheet.create({ title: { ...typography.title, color: colors.text } });
