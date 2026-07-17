import { FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useNotifications } from '@/features/notifications/hooks';
import { EmptyState, ErrorState, LoadingState } from '@/components/States';
import { colors, radius, spacing, typography } from '@/theme/tokens';
export default function NotificationsScreen() {
  const query = useNotifications();
  const data = query.data?.pages.flatMap((p) => p.items) ?? [];
  if (query.isLoading) return <LoadingState />;
  if (query.isError)
    return (
      <View style={styles.page}>
        <ErrorState onRetry={() => query.refetch()} />
      </View>
    );
  return (
    <FlatList
      style={styles.page}
      contentContainerStyle={styles.list}
      data={data}
      keyExtractor={(i) => i.id}
      refreshControl={<RefreshControl refreshing={query.isRefetching} onRefresh={query.refetch} />}
      onEndReached={() => query.hasNextPage && !query.isFetchingNextPage && query.fetchNextPage()}
      ListEmptyComponent={
        <EmptyState title="Bildirim yok" description="Yeni bildirimler burada görünecek." />
      }
      renderItem={({ item }) => (
        <Text
          onPress={() => item.taskId && router.push(`/task/${item.taskId}`)}
          style={[styles.item, !item.isRead && styles.unread]}
        >
          <Text style={styles.title}>
            {item.title}
            {'\n'}
          </Text>
          {item.body}
          {'\n'}
          <Text style={styles.date}>{new Date(item.createdAt).toLocaleString('tr-TR')}</Text>
        </Text>
      )}
    />
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background },
  list: { padding: spacing.lg, gap: spacing.md },
  item: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
  },
  unread: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  title: { ...typography.label },
  date: { ...typography.caption, color: colors.muted },
});
