import { StyleSheet, Text, View } from 'react-native';
import type { TaskState } from '@/types/domain';
import { colors, radius, spacing, typography } from '@/theme/tokens';
const states: TaskState[] = ['Yapilacak', 'Yapiliyor', 'Incelemede', 'Bitti'];
const labels: Record<TaskState, string> = {
  Yapilacak: 'Yapılacak',
  Yapiliyor: 'Yapılıyor',
  Incelemede: 'İncelemede',
  Bitti: 'Bitti',
};
export function StatusStepper({ state }: { state: TaskState }) {
  const current = states.indexOf(state);
  return (
    <View style={styles.row}>
      {states.map((item, index) => (
        <View key={item} style={styles.step}>
          <View style={[styles.dot, index <= current && styles.active]} />
          <Text style={[styles.text, index <= current && styles.activeText]} numberOfLines={1}>
            {labels[item]}
          </Text>
        </View>
      ))}
    </View>
  );
}
const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.xs },
  step: { flex: 1, alignItems: 'center', gap: spacing.xs },
  dot: { width: 14, height: 14, borderRadius: radius.pill, backgroundColor: colors.border },
  active: { backgroundColor: colors.primary },
  text: { ...typography.caption, color: colors.muted, fontSize: 10 },
  activeText: { color: colors.primary, fontWeight: '700' },
});
