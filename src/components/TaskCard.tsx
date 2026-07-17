import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { TaskItem } from '@/types/domain';
import { colors, radius, spacing, typography } from '@/theme/tokens';
import { DueDateBadge, PriorityBadge } from './Badge';

export function TaskCard({ task, onPress }: { task: TaskItem; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${task.title} görevini aç`}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.78 }]}
    >
      <Text style={styles.project}>{task.projectName}</Text>
      <Text style={styles.title}>{task.title}</Text>
      <View style={styles.row}>
        <PriorityBadge priority={task.priority} />
        <DueDateBadge date={task.dueDate} />
        <Text style={styles.state}>{task.state}</Text>
      </View>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
  },
  project: { ...typography.caption, color: colors.muted },
  title: { ...typography.body, fontWeight: '700', color: colors.text },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flexWrap: 'wrap' },
  state: { ...typography.caption, color: colors.primary, marginLeft: 'auto' },
});
