import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '@/theme/tokens';
export function LoadingState({ label = 'Yükleniyor...' }: { label?: string }) {
  return (
    <View style={styles.center}>
      <ActivityIndicator color={colors.primary} />
      <Text style={styles.muted}>{label}</Text>
    </View>
  );
}
export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <View style={styles.box}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.muted}>{description}</Text>
    </View>
  );
}
export function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <View style={styles.box}>
      <Text style={styles.title}>Bir sorun oluştu</Text>
      <Text style={styles.muted}>Veriler alınamadı. Lütfen yeniden deneyin.</Text>
      <Pressable onPress={onRetry} style={styles.retry}>
        <Text style={styles.retryText}>Tekrar dene</Text>
      </Pressable>
    </View>
  );
}
export function Skeleton({ height = 88 }: { height?: number }) {
  return <View style={[styles.skeleton, { height }]} />;
}
const styles = StyleSheet.create({
  center: {
    flex: 1,
    minHeight: 180,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.sm,
  },
  box: {
    minHeight: 160,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
  },
  title: { ...typography.heading, color: colors.text, textAlign: 'center' },
  muted: { ...typography.body, color: colors.muted, textAlign: 'center' },
  retry: { minHeight: 44, justifyContent: 'center', paddingHorizontal: spacing.lg },
  retryText: { ...typography.label, color: colors.primary },
  skeleton: { backgroundColor: colors.border, borderRadius: radius.lg, opacity: 0.55 },
});
