import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/Screen';
import { Segmented } from '@/components/Segmented';
import { TaskCard } from '@/components/TaskCard';
import { EmptyState, ErrorState, LoadingState } from '@/components/States';
import { useProjects, useProjectTasks } from '@/features/projects/hooks';
import type { TaskState } from '@/types/domain';
import { colors, spacing, typography } from '@/theme/tokens';
const states: TaskState[] = ['Yapilacak', 'Yapiliyor', 'Incelemede', 'Bitti'];
const stateLabel: Record<TaskState, string> = {
  Yapilacak: 'Yapılacak',
  Yapiliyor: 'Yapılıyor',
  Incelemede: 'İncelemede',
  Bitti: 'Bitti',
};
export default function BoardsScreen() {
  const projectsQuery = useProjects();
  const [projectId, setProjectId] = useState<string>();
  const [state, setState] = useState<TaskState>('Yapilacak');
  const selected = projectId ?? projectsQuery.data?.[0]?.id;
  const tasksQuery = useProjectTasks(selected);
  const items = useMemo(
    () => (tasksQuery.data ?? []).filter((t) => t.state === state),
    [tasksQuery.data, state],
  );
  if (projectsQuery.isLoading) return <LoadingState />;
  if (projectsQuery.isError)
    return (
      <Screen>
        <ErrorState onRetry={() => projectsQuery.refetch()} />
      </Screen>
    );
  if (!projectsQuery.data?.length)
    return (
      <Screen>
        <EmptyState title="Proje yok" description="Erişebildiğiniz bir proje bulunmuyor." />
      </Screen>
    );
  return (
    <Screen>
      <Text style={styles.title}>Proje panosu</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}
      >
        {projectsQuery.data.map((p) => (
          <Text
            key={p.id}
            onPress={() => setProjectId(p.id)}
            style={[styles.project, selected === p.id && styles.projectActive]}
          >
            {p.name}
          </Text>
        ))}
      </ScrollView>
      <Segmented values={states} value={state} label={(v) => stateLabel[v]} onChange={setState} />
      {tasksQuery.isLoading ? (
        <LoadingState />
      ) : tasksQuery.isError ? (
        <ErrorState onRetry={() => tasksQuery.refetch()} />
      ) : items.length ? (
        <View style={styles.list}>
          {items.map((task) => (
            <TaskCard key={task.id} task={task} onPress={() => router.push(`/task/${task.id}`)} />
          ))}
        </View>
      ) : (
        <EmptyState
          title={`${stateLabel[state]} görevi yok`}
          description="Bu kolonda henüz görev bulunmuyor."
        />
      )}
    </Screen>
  );
}
const styles = StyleSheet.create({
  title: { ...typography.title, color: colors.text },
  row: { gap: spacing.sm },
  project: {
    minHeight: 44,
    textAlignVertical: 'center',
    paddingHorizontal: spacing.md,
    color: colors.muted,
    backgroundColor: colors.surface,
    borderRadius: 999,
  },
  projectActive: { color: colors.primary, backgroundColor: colors.primarySoft, fontWeight: '700' },
  list: { gap: spacing.md },
});
