import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Screen } from '@/components/Screen';
import { AppButton } from '@/components/AppButton';
import { AppTextInput } from '@/components/AppTextInput';
import { DueDateBadge, PriorityBadge } from '@/components/Badge';
import { StatusStepper } from '@/components/StatusStepper';
import { ErrorState, LoadingState } from '@/components/States';
import {
  useAddChecklist,
  useAddComment,
  useComments,
  useTask,
  useToggleChecklist,
  useTransition,
} from '@/features/tasks/hooks';
import { useAuthStore } from '@/features/auth/store';
import type { TaskState } from '@/types/domain';
import { colors, radius, spacing, typography } from '@/theme/tokens';
export default function TaskDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const taskQuery = useTask(id);
  const comments = useComments(id);
  const transition = useTransition(id);
  const toggle = useToggleChecklist(id);
  const addComment = useAddComment(id);
  const addChecklist = useAddChecklist(id);
  const role = useAuthStore((s) => s.role);
  const user = useAuthStore((s) => s.user);
  const [comment, setComment] = useState('');
  const [checkText, setCheckText] = useState('');
  if (taskQuery.isLoading) return <LoadingState />;
  if (taskQuery.isError || !taskQuery.data)
    return (
      <Screen>
        <ErrorState onRetry={() => taskQuery.refetch()} />
      </Screen>
    );
  const task = taskQuery.data;
  const isAssignee = task.assignee?.id === user?.id || (!user && role === 'Calisan');
  const isLead = role === 'Admin' || role === 'Lider';
  let target: TaskState | null = null;
  let action = '';
  if (task.state === 'Yapilacak' && isAssignee) {
    target = 'Yapiliyor';
    action = 'Çalışmaya başla';
  } else if (task.state === 'Yapiliyor' && isAssignee) {
    target = 'Incelemede';
    action = 'İncelemeye gönder';
  }
  return (
    <Screen>
      <Text style={styles.project}>{task.projectName}</Text>
      <Text style={styles.title}>{task.title}</Text>
      <Text style={styles.description}>{task.description}</Text>
      <View style={styles.badges}>
        <PriorityBadge priority={task.priority} />
        <DueDateBadge date={task.dueDate} />
      </View>
      <StatusStepper state={task.state} />
      <Text style={styles.meta}>Atanan: {task.assignee?.fullName ?? 'Atanmamış'}</Text>
      {target ? (
        <AppButton
          title={action}
          onPress={() => transition.mutate(target!)}
          loading={transition.isPending}
        />
      ) : null}
      {task.state === 'Incelemede' && isLead ? (
        <View style={styles.actions}>
          <AppButton
            title="Onayla ve kapat"
            onPress={() => transition.mutate('Bitti')}
            style={{ flex: 1 }}
          />
          <AppButton
            variant="secondary"
            title="Geri gönder"
            onPress={() => transition.mutate('Yapiliyor')}
            style={{ flex: 1 }}
          />
        </View>
      ) : null}
      <Text style={styles.heading}>Checklist</Text>
      {task.checklist.map((item) => (
        <Pressable
          key={item.id}
          onPress={() => toggle.mutate({ id: item.id, isDone: !item.isDone })}
          style={styles.check}
        >
          <Text style={styles.checkMark}>{item.isDone ? '✓' : '○'}</Text>
          <Text style={[styles.body, item.isDone && styles.done]}>{item.text}</Text>
        </Pressable>
      ))}
      <View style={styles.inline}>
        <AppTextInput
          label="Yeni madde"
          value={checkText}
          onChangeText={setCheckText}
          style={{ flex: 1 }}
        />
        <AppButton
          title="Ekle"
          disabled={!checkText.trim()}
          onPress={() =>
            addChecklist.mutate(checkText.trim(), { onSuccess: () => setCheckText('') })
          }
        />
      </View>
      <Text style={styles.heading}>Yorumlar</Text>
      {comments.data?.map((item) => (
        <View key={item.id} style={styles.comment}>
          <Text style={styles.commentAuthor}>{item.author.fullName}</Text>
          <Text style={styles.body}>{item.body}</Text>
          <Text style={styles.date}>{new Date(item.createdAt).toLocaleString('tr-TR')}</Text>
        </View>
      ))}
      <AppTextInput label="Yorum yaz" value={comment} onChangeText={setComment} multiline />
      <AppButton
        title="Yorumu gönder"
        disabled={!comment.trim()}
        loading={addComment.isPending}
        onPress={() =>
          addComment.mutate(comment.trim(), {
            onSuccess: () => setComment(''),
            onError: () => Alert.alert('Yorum gönderilemedi'),
          })
        }
      />
    </Screen>
  );
}
const styles = StyleSheet.create({
  project: { ...typography.label, color: colors.primary },
  title: { ...typography.title, color: colors.text },
  description: { ...typography.body, color: colors.muted },
  badges: { flexDirection: 'row', gap: spacing.sm },
  meta: { ...typography.label, color: colors.text },
  actions: { flexDirection: 'row', gap: spacing.sm },
  heading: { ...typography.heading, color: colors.text, marginTop: spacing.sm },
  check: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  checkMark: { fontSize: 22, color: colors.primary },
  body: { ...typography.body, color: colors.text, flex: 1 },
  done: { textDecorationLine: 'line-through', color: colors.muted },
  inline: { gap: spacing.sm },
  comment: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.xs,
  },
  commentAuthor: { ...typography.label, color: colors.text },
  date: { ...typography.caption, color: colors.muted },
});
