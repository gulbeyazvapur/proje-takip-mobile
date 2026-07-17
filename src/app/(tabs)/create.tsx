import { useEffect, useState } from 'react';
import { Alert, Platform, StyleSheet, Text, View } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import { Screen } from '@/components/Screen';
import { AppTextInput } from '@/components/AppTextInput';
import { AppButton } from '@/components/AppButton';
import { Segmented } from '@/components/Segmented';
import { useProjects, useProjectMembers } from '@/features/projects/hooks';
import { taskApi } from '@/features/tasks/api';
import { qk } from '@/lib/query/queryClient';
import type { Priority } from '@/types/domain';
import { colors, spacing, typography } from '@/theme/tokens';
const priorities: Priority[] = ['Dusuk', 'Orta', 'Yuksek', 'Kritik'];
const labels: Record<Priority, string> = {
  Dusuk: 'Düşük',
  Orta: 'Orta',
  Yuksek: 'Yüksek',
  Kritik: 'Kritik',
};
export default function CreateTaskScreen() {
  const qc = useQueryClient();
  const projects = useProjects();
  const [projectId, setProjectId] = useState('');
  const members = useProjectMembers(projectId);
  const [assigneeId, setAssigneeId] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('Orta');
  const [dueDate, setDueDate] = useState(new Date(Date.now() + 86400000));
  const [showDate, setShowDate] = useState(false);
  useEffect(() => {
    if (!projectId && projects.data?.[0]) setProjectId(projects.data[0].id);
  }, [projectId, projects.data]);
  useEffect(() => setAssigneeId(''), [projectId]);
  const create = useMutation({
    mutationFn: () =>
      taskApi.create(projectId, {
        title: title.trim(),
        description: description.trim(),
        assigneeId,
        dueDate: dueDate.toISOString(),
        priority,
      }),
    onSuccess: (task) => {
      qc.invalidateQueries({ queryKey: qk.myTasks });
      qc.invalidateQueries({ queryKey: qk.projectTasks(projectId) });
      setTitle('');
      setDescription('');
      Alert.alert('Görev oluşturuldu');
      router.push(`/task/${task.id}`);
    },
  });
  const valid = title.trim().length >= 3 && projectId && assigneeId;
  return (
    <Screen>
      <Text style={styles.title}>Yeni görev ata</Text>
      <Text style={styles.label}>Proje</Text>
      <View style={styles.choices}>
        {projects.data?.map((p) => (
          <Text
            key={p.id}
            onPress={() => setProjectId(p.id)}
            style={[styles.choice, projectId === p.id && styles.active]}
          >
            {p.name}
          </Text>
        ))}
      </View>
      <Text style={styles.label}>Atanan kişi</Text>
      <View style={styles.choices}>
        {members.data?.map((u) => (
          <Text
            key={u.id}
            onPress={() => setAssigneeId(u.id)}
            style={[styles.choice, assigneeId === u.id && styles.active]}
          >
            {u.fullName}
          </Text>
        ))}
      </View>
      <AppTextInput
        label="Başlık"
        value={title}
        onChangeText={setTitle}
        error={title && title.trim().length < 3 ? 'En az 3 karakter yazın.' : undefined}
      />
      <AppTextInput label="Açıklama" value={description} onChangeText={setDescription} multiline />
      <Text style={styles.label}>Öncelik</Text>
      <Segmented
        values={priorities}
        value={priority}
        label={(p) => labels[p]}
        onChange={setPriority}
      />
      <AppButton
        variant="secondary"
        title={`Son tarih: ${dueDate.toLocaleDateString('tr-TR')}`}
        onPress={() => setShowDate(true)}
      />
      {showDate ? (
        <DateTimePicker
          value={dueDate}
          mode="date"
          minimumDate={new Date()}
          onChange={(_, date) => {
            if (Platform.OS !== 'ios') setShowDate(false);
            if (date) setDueDate(date);
          }}
        />
      ) : null}
      <AppButton
        title="Görevi oluştur"
        onPress={() => create.mutate()}
        loading={create.isPending}
        disabled={!valid}
      />
      {create.isError ? <Text style={styles.error}>Görev oluşturulamadı.</Text> : null}
    </Screen>
  );
}
const styles = StyleSheet.create({
  title: { ...typography.title, color: colors.text },
  label: { ...typography.label, color: colors.text },
  choices: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  choice: {
    minHeight: 44,
    textAlignVertical: 'center',
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: 999,
    color: colors.muted,
  },
  active: { color: colors.primary, backgroundColor: colors.primarySoft, fontWeight: '700' },
  error: { color: colors.danger },
});
