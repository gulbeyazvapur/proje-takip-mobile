import { Alert, StyleSheet, Text, View } from 'react-native';
import { useProjects, useProjectTasks } from '@/features/projects/hooks';
import { useTransition } from '@/features/tasks/hooks';
import { TaskCard } from '@/components/TaskCard';
import { AppButton } from '@/components/AppButton';
import { EmptyState, LoadingState } from '@/components/States';
import { Screen } from '@/components/Screen';
import { colors, spacing, typography } from '@/theme/tokens';
function ReviewItem({ id, task }: { id: string; task: any }) {
  const transition = useTransition(id);
  return (
    <View style={styles.card}>
      <TaskCard task={task} onPress={() => {}} />
      <View style={styles.actions}>
        <AppButton
          title="Onayla"
          onPress={() =>
            Alert.alert('Görevi kapat', 'Bu görev tamamlandı olarak işaretlensin mi?', [
              { text: 'Vazgeç' },
              { text: 'Onayla', onPress: () => transition.mutate('Bitti') },
            ])
          }
          style={{ flex: 1 }}
        />
        <AppButton
          title="Geri gönder"
          variant="secondary"
          onPress={() => transition.mutate('Yapiliyor')}
          style={{ flex: 1 }}
        />
      </View>
    </View>
  );
}
export default function ReviewScreen() {
  const projects = useProjects();
  const first = projects.data?.[0]?.id;
  const tasks = useProjectTasks(first);
  const review = tasks.data?.filter((t) => t.state === 'Incelemede') ?? [];
  return (
    <Screen>
      <Text style={styles.title}>İnceleme kuyruğu</Text>
      {projects.isLoading || tasks.isLoading ? (
        <LoadingState />
      ) : review.length ? (
        review.map((t) => <ReviewItem key={t.id} id={t.id} task={t} />)
      ) : (
        <EmptyState
          title="Onay bekleyen iş yok"
          description="İncelemeye gönderilen görevler burada görünecek."
        />
      )}
    </Screen>
  );
}
const styles = StyleSheet.create({
  title: { ...typography.title, color: colors.text },
  card: { gap: spacing.sm },
  actions: { flexDirection: 'row', gap: spacing.sm },
});
