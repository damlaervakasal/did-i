import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Link, router } from 'expo-router';

import { Screen } from '@/components/layout/Screen';
import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/TextField';
import { AuthHeader } from '@/features/auth/components/AuthHeader';
import { useT } from '@/i18n';
import { useAuthStore } from '@/store/auth-store';

export function RegisterScreen() {
  const t = useT();
  const signUp = useAuthStore((state) => state.signUp);
  const submitting = useAuthStore((state) => state.submitting);
  const errorCode = useAuthStore((state) => state.errorCode);
  const clearError = useAuthStore((state) => state.clearError);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const onSubmit = async () => {
    setFormError(null);
    clearError();

    if (!name.trim()) {
      setFormError(t('auth.nameRequired'));
      return;
    }
    if (password !== confirmPassword) {
      setFormError(t('auth.passwordsNoMatch'));
      return;
    }
    try {
      await signUp(name, email, password);
      router.replace('/(tabs)');
    } catch {
      // errorCode is already set by the store
    }
  };

  const displayError = formError ?? (errorCode ? t(`auth.errors.${errorCode}`) : null);

  return (
    <Screen scroll keyboard contentContainerClassName="flex-grow justify-center">
      <AuthHeader title={t('auth.registerTitle')} subtitle={t('auth.registerSubtitle')} pose="happy" />

      <View style={{ gap: 16 }}>
        <TextField
          label={t('auth.nameLabel')}
          placeholder={t('auth.namePlaceholder')}
          icon="person-outline"
          autoCapitalize="words"
          autoComplete="name"
          value={name}
          onChangeText={(value) => {
            setName(value);
            setFormError(null);
            clearError();
          }}
        />
        <TextField
          label={t('auth.emailLabel')}
          placeholder={t('auth.emailPlaceholder')}
          icon="mail-outline"
          autoCapitalize="none"
          autoComplete="email"
          keyboardType="email-address"
          value={email}
          onChangeText={(value) => {
            setEmail(value);
            setFormError(null);
            clearError();
          }}
        />
        <TextField
          label={t('auth.passwordLabel')}
          placeholder={t('auth.passwordPlaceholder')}
          icon="lock-closed-outline"
          secureTextEntry
          secureToggle
          autoCapitalize="none"
          autoComplete="new-password"
          value={password}
          onChangeText={(value) => {
            setPassword(value);
            setFormError(null);
            clearError();
          }}
        />
        <TextField
          label={t('auth.confirmPasswordLabel')}
          placeholder={t('auth.confirmPasswordPlaceholder')}
          icon="lock-closed-outline"
          secureTextEntry
          secureToggle
          autoCapitalize="none"
          autoComplete="new-password"
          value={confirmPassword}
          onChangeText={(value) => {
            setConfirmPassword(value);
            setFormError(null);
            clearError();
          }}
        />

        {displayError ? (
          <AppText variant="caption" className="text-error">
            {displayError}
          </AppText>
        ) : null}

        <Button label={t('auth.createAccount')} variant="dark" loading={submitting} onPress={onSubmit} />
      </View>

      <View className="mt-8 flex-row items-center justify-center" style={{ gap: 6 }}>
        <AppText muted>{t('auth.haveAccount')}</AppText>
        <Link href="/(auth)/login" asChild>
          <Pressable accessibilityRole="button">
            <AppText className="font-sans-semibold">{t('auth.logIn')}</AppText>
          </Pressable>
        </Link>
      </View>
    </Screen>
  );
}
