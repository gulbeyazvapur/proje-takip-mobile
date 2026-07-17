import { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { AppButton } from '@/components/AppButton';
import { AppTextInput } from '@/components/AppTextInput';
import { Screen } from '@/components/Screen';
import { useAuthStore } from '@/features/auth/store';
import { colors, spacing, typography } from '@/theme/tokens';

export default function LoginScreen() {
  const [email, setEmail] = useState('calisan@demo.com');
  const [password, setPassword] = useState('123456');
  const { login, isSubmitting, error } = useAuthStore();
  const emailError = email.includes('@') ? undefined : 'Geçerli bir e-posta yazın.';
  const passwordError = password.length >= 6 ? undefined : 'Parola en az 6 karakter olmalıdır.';
  const submit = async () => {
    if (emailError || passwordError) return;
    try {
      await login(email.trim(), password);
      router.replace('/');
    } catch {}
  };
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Screen contentStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Proje Takip</Text>
          <Text style={styles.subtitle}>Görevlerini tek yerden yönet.</Text>
        </View>
        <View style={styles.form}>
          <AppTextInput
            label="E-posta"
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
            error={emailError}
          />
          <AppTextInput
            label="Parola"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            error={passwordError}
          />
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <AppButton title="Giriş yap" onPress={submit} loading={isSubmitting} />
          <Text style={styles.demo}>
            Demo: admin@demo.com / lider@demo.com / calisan@demo.com — parola: 123456
          </Text>
        </View>
      </Screen>
    </KeyboardAvoidingView>
  );
}
const styles = StyleSheet.create({
  content: { flexGrow: 1, justifyContent: 'center' },
  header: { gap: spacing.sm },
  title: { ...typography.title, color: colors.text },
  subtitle: { ...typography.body, color: colors.muted },
  form: { gap: spacing.lg },
  error: { color: colors.danger },
  demo: { ...typography.caption, color: colors.muted, textAlign: 'center' },
});
