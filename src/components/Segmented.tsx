import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '@/theme/tokens';
export function Segmented<T extends string>({
  values,
  value,
  label,
  onChange,
}: {
  values: readonly T[];
  value: T;
  label: (v: T) => string;
  onChange: (v: T) => void;
}) {
  return (
    <View style={styles.wrap}>
      {values.map((item) => (
        <Pressable
          key={item}
          accessibilityRole="button"
          onPress={() => onChange(item)}
          style={[styles.item, item === value && styles.active]}
        >
          <Text style={[styles.text, item === value && styles.activeText]}>{label(item)}</Text>
        </Pressable>
      ))}
    </View>
  );
}
const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  item: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  active: { backgroundColor: colors.primarySoft, borderColor: colors.primary },
  text: { ...typography.label, color: colors.muted },
  activeText: { color: colors.primary },
});
