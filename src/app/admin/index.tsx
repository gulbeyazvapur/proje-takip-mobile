import { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Screen } from '@/components/Screen';
import { AppButton } from '@/components/AppButton';
import { AppTextInput } from '@/components/AppTextInput';
import { Segmented } from '@/components/Segmented';
import { LoadingState } from '@/components/States';
import { adminApi } from '@/features/admin/api';
import { projectApi } from '@/features/projects/api';
import { qk } from '@/lib/query/queryClient';
import type { UserRole } from '@/types/domain';
import { colors, radius, spacing, typography } from '@/theme/tokens';
const roles: UserRole[] = ['Admin', 'Lider', 'Calisan'];
const roleLabel: Record<UserRole, string> = { Admin: 'Admin', Lider: 'Lider', Calisan: 'Çalışan' };
export default function AdminScreen() {
  const qc = useQueryClient();
  const users = useQuery({ queryKey: qk.users, queryFn: adminApi.users });
  const projects = useQuery({ queryKey: qk.projects, queryFn: projectApi.all });
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>('Calisan');
  const [projectName, setProjectName] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const createUser = useMutation({
    mutationFn: adminApi.createUser,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: qk.users });
      setFullName('');
      setEmail('');
    },
  });
  const createProject = useMutation({
    mutationFn: adminApi.createProject,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: qk.projects });
      setProjectName('');
      setProjectDescription('');
    },
  });
  const deleteProject = useMutation({
    mutationFn: adminApi.deleteProject,
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.projects }),
  });
  if (users.isLoading || projects.isLoading) return <LoadingState />;
  return (
    <Screen>
      <Text style={styles.title}>Yönetici paneli</Text>
      <Text style={styles.heading}>Kullanıcı oluştur</Text>
      <AppTextInput label="Ad soyad" value={fullName} onChangeText={setFullName} />
      <AppTextInput label="E-posta" value={email} onChangeText={setEmail} autoCapitalize="none" />
      <Segmented values={roles} value={role} label={(v) => roleLabel[v]} onChange={setRole} />
      <AppButton
        title="Kullanıcı oluştur"
        disabled={!fullName.trim() || !email.includes('@')}
        onPress={() => createUser.mutate({ fullName, email, role })}
      />
      <Text style={styles.heading}>Kullanıcılar</Text>
      {users.data?.map((u) => (
        <View key={u.id} style={styles.row}>
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{u.fullName}</Text>
            <Text style={styles.muted}>
              {u.email} · {roleLabel[u.role]}
            </Text>
          </View>
          <AppButton
            variant="secondary"
            title="Rol değiştir"
            onPress={() => {
              const next: UserRole =
                u.role === 'Calisan' ? 'Lider' : u.role === 'Lider' ? 'Admin' : 'Calisan';
              adminApi
                .updateRole(u.id, next)
                .then(() => qc.invalidateQueries({ queryKey: qk.users }));
            }}
          />
        </View>
      ))}
      <Text style={styles.heading}>Proje oluştur</Text>
      <AppTextInput label="Proje adı" value={projectName} onChangeText={setProjectName} />
      <AppTextInput
        label="Açıklama"
        value={projectDescription}
        onChangeText={setProjectDescription}
      />
      <AppButton
        title="Proje oluştur"
        disabled={!projectName.trim()}
        onPress={() => createProject.mutate({ name: projectName, description: projectDescription })}
      />
      <Text style={styles.heading}>Projeler</Text>
      {projects.data?.map((p) => (
        <View key={p.id} style={styles.row}>
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{p.name}</Text>
            <Text style={styles.muted}>{p.description}</Text>
          </View>
          <AppButton
            variant="danger"
            title="Sil"
            onPress={() =>
              Alert.alert('Projeyi sil', `${p.name} silinsin mi?`, [
                { text: 'Vazgeç' },
                { text: 'Sil', style: 'destructive', onPress: () => deleteProject.mutate(p.id) },
              ])
            }
          />
        </View>
      ))}
    </Screen>
  );
}
const styles = StyleSheet.create({
  title: { ...typography.title, color: colors.text },
  heading: { ...typography.heading, color: colors.text, marginTop: spacing.lg },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  name: { ...typography.label, color: colors.text },
  muted: { ...typography.caption, color: colors.muted },
});
