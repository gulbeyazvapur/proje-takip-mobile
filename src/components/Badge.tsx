import { StyleSheet, Text, View } from 'react-native';
import type { Priority } from '@/types/domain';
import { colors, radius, spacing, typography } from '@/theme/tokens';

const priorityColors: Record<Priority, string> = {
  Dusuk: colors.muted,
  Orta: colors.info,
  Yuksek: colors.warning,
  Kritik: colors.danger,
};
const labels: Record<Priority, string> = {
  Dusuk: 'Düşük',
  Orta: 'Orta',
  Yuksek: 'Yüksek',
  Kritik: 'Kritik',
};
export function PriorityBadge({ priority }: { priority: Priority }) {
  return (
    <View style={[styles.badge, { backgroundColor: `${priorityColors[priority]}18` }]}>
      <Text style={[styles.text, { color: priorityColors[priority] }]}>{labels[priority]}</Text>
    </View>
  );
}
export function DueDateBadge({ date }: { date: string }) {
  return (
    <View style={styles.badge}>
      <Text style={[styles.text, { color: colors.muted }]}>
        {new Date(date).toLocaleDateString('tr-TR')}
      </Text>
    </View>
  );
}
const styles = StyleSheet.create({
  badge: {
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    backgroundColor: colors.background,
  },
  text: { ...typography.caption, fontWeight: '600' },
});
