import { useEffect, useState } from 'react';
import { Alert, StyleSheet, Switch, Text, View } from 'react-native';
import { Screen } from '@/components/Screen';
import { AppButton } from '@/components/AppButton';
import { AppTextInput } from '@/components/AppTextInput';
import { Segmented } from '@/components/Segmented';
import { LoadingState } from '@/components/States';
import {
  useNotificationPreferences,
  useUpdateNotificationPreferences,
} from '@/features/notifications/hooks';
import type { NotificationPreference, Priority } from '@/types/domain';
import { colors, radius, spacing, typography } from '@/theme/tokens';
const priorities: Priority[] = ['Dusuk', 'Orta', 'Yuksek', 'Kritik'];
const labels: Record<Priority, string> = {
  Dusuk: 'Düşük',
  Orta: 'Orta',
  Yuksek: 'Yüksek',
  Kritik: 'Kritik',
};
function Toggle({
  label,
  value,
  onValueChange,
}: {
  label: string;
  value: boolean;
  onValueChange: (v: boolean) => void;
}) {
  return (
    <View style={styles.toggle}>
      <Text style={styles.body}>{label}</Text>
      <Switch accessibilityLabel={label} value={value} onValueChange={onValueChange} />
    </View>
  );
}
export default function NotificationSettingsScreen() {
  const query = useNotificationPreferences();
  const update = useUpdateNotificationPreferences();
  const [form, setForm] = useState<NotificationPreference>();
  useEffect(() => {
    if (query.data) setForm(query.data);
  }, [query.data]);
  if (!form) return <LoadingState />;
  const patch = <K extends keyof NotificationPreference>(
    key: K,
    value: NotificationPreference[K],
  ) => setForm({ ...form, [key]: value });
  return (
    <Screen>
      <Text style={styles.title}>Bildirim ayarları</Text>
      <Text style={styles.info}>
        Kritik veya gecikmiş görev bildirimleri filtrelerden bağımsız gönderilir.
      </Text>
      <Toggle
        label="Görev ataması"
        value={form.assigned}
        onValueChange={(v) => patch('assigned', v)}
      />
      <Toggle
        label="Geri gönderme"
        value={form.sentBack}
        onValueChange={(v) => patch('sentBack', v)}
      />
      <Toggle
        label="İnceleme talebi"
        value={form.reviewRequested}
        onValueChange={(v) => patch('reviewRequested', v)}
      />
      <Toggle label="Yorumlar" value={form.comments} onValueChange={(v) => patch('comments', v)} />
      <AppTextInput
        label="Günlük brifing saati"
        value={form.briefingTime}
        onChangeText={(v) => patch('briefingTime', v)}
        placeholder="09:00"
      />
      <AppTextInput
        label="Sessiz saat başlangıcı"
        value={form.quietStart}
        onChangeText={(v) => patch('quietStart', v)}
        placeholder="22:00"
      />
      <AppTextInput
        label="Sessiz saat bitişi"
        value={form.quietEnd}
        onChangeText={(v) => patch('quietEnd', v)}
        placeholder="08:00"
      />
      <Text style={styles.label}>Öncelik eşiği</Text>
      <Segmented
        values={priorities}
        value={form.priorityThreshold}
        label={(p) => labels[p]}
        onChange={(v) => patch('priorityThreshold', v)}
      />
      <AppButton
        title="Ayarları kaydet"
        loading={update.isPending}
        onPress={() => update.mutate(form, { onSuccess: () => Alert.alert('Ayarlar kaydedildi') })}
      />
    </Screen>
  );
}
const styles = StyleSheet.create({
  title: { ...typography.title, color: colors.text },
  info: {
    ...typography.body,
    color: colors.info,
    backgroundColor: colors.primarySoft,
    padding: spacing.md,
    borderRadius: radius.md,
  },
  toggle: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
  },
  body: { ...typography.body, color: colors.text },
  label: { ...typography.label, color: colors.text },
});
