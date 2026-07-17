import { useMemo } from 'react';
import { RefreshControl, SectionList, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { TaskCard } from '@/components/TaskCard';
import { EmptyState, ErrorState, Skeleton } from '@/components/States';
import { useMyTasks } from '@/features/tasks/hooks';
import { useAuthStore } from '@/features/auth/store';
import { colors, spacing, typography } from '@/theme/tokens';
import type { TaskItem } from '@/types/domain';

export default function MyTasksScreen() {
  const query = useMyTasks();
  const user = useAuthStore((s) => s.user);
  const sections = useMemo(() => {
    const groups: Record<string, TaskItem[]> = {
      'Başkalarını bloke ediyor': [],
      'Yanıt bekliyor': [],
      'Bugün teslim': [],
      'Seni bekliyor': [],
    };
    const today = new Date().toDateString();
    for (const task of query.data ?? []) {
      if (task.priority === 'Kritik') groups['Başkalarını bloke ediyor']!.push(task);
      else if (task.state === 'Incelemede') groups['Yanıt bekliyor']!.push(task);
      else if (new Date(task.dueDate).toDateString() === today) groups['Bugün teslim']!.push(task);
      else groups['Seni bekliyor']!.push(task);
    }
    return Object.entries(groups)
      .filter(([, data]) => data.length)
      .map(([title, data]) => ({ title, data }));
  }, [query.data]);
  if (query.isLoading)
    return (
      <View style={styles.page}>
        <Skeleton />
        <Skeleton />
        <Skeleton />
      </View>
    );
  if (query.isError)
    return (
      <View style={styles.page}>
        <ErrorState onRetry={() => query.refetch()} />
      </View>
    );
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Merhaba{user ? `, ${user.fullName.split(' ')[0]}` : ''}</Text>
        <Text style={styles.subtitle}>
          {query.data?.filter((t) => t.state !== 'Bitti').length ?? 0} açık görevin var.
        </Text>
      </View>
      {sections.length === 0 ? (
        <View style={styles.page}>
          <EmptyState
            title="Bugün sana atanmış iş yok"
            description="Yeni bir görev atandığında burada görünecek."
          />
        </View>
      ) : (
        <SectionList
          sections={sections}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl refreshing={query.isRefetching} onRefresh={query.refetch} />
          }
          renderSectionHeader={({ section }) => <Text style={styles.section}>{section.title}</Text>}
          renderItem={({ item }) => (
            <TaskCard task={item} onPress={() => router.push(`/task/${item.id}`)} />
          )}
        />
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  page: { flex: 1, padding: spacing.lg, gap: spacing.md, backgroundColor: colors.background },
  header: { padding: spacing.lg, gap: spacing.xs },
  title: { ...typography.title, color: colors.text },
  subtitle: { ...typography.body, color: colors.muted },
  list: { padding: spacing.lg, paddingTop: 0, gap: spacing.md },
  section: {
    ...typography.heading,
    color: colors.text,
    backgroundColor: colors.background,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
});
