import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { router } from 'expo-router';

import { Header } from '@/components/layout/Header';
import { Screen } from '@/components/layout/Screen';
import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/TextField';
import { AuthHeader } from '@/features/auth/components/AuthHeader';
import { useT } from '@/i18n';
import { useAuthStore } from '@/store/auth-store';

export function ForgotPasswordScreen() {
  const t = useT();
  const resetPassword = useAuthStore((state) => state.resetPassword);
  const submitting = useAuthStore((state) => state.submitting);
  const errorCode = useAuthStore((state) => state.errorCode);
  const clearError = useAuthStore((state) => state.clearError);

  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const onSubmit = async () => {
    if (!email) {
      return;
    }
    try {
      await resetPassword(email);
      setSent(true);
    } catch {
      // errorCode is already set by the store
    }
  };

  return (
    <Screen scroll keyboard contentContainerClassName="flex-grow justify-center">
      <Header showBack />
      <AuthHeader title={t('auth.resetTitle')} subtitle={t('auth.resetSubtitle')} pose="thinking" />

      <View style={{ gap: 16 }}>
        <TextField
          label={t('auth.emailLabel')}
          placeholder={t('auth.emailPlaceholder')}
          icon="mail-outline"
          autoCapitalize="none"
          autoComplete="email"
          keyboardType="email-address"
          value={email}
          editable={!sent}
          onChangeText={(value) => {
            setEmail(value);
            clearError();
          }}
        />

        {errorCode ? (
          <AppText variant="caption" className="text-error">
            {t(`auth.errors.${errorCode}`)}
          </AppText>
        ) : null}

        {sent ? (
          <AppText variant="caption" className="text-center text-success">
            {t('auth.resetSent')}
          </AppText>
        ) : (
          <Button label={t('auth.resetSend')} variant="dark" loading={submitting} onPress={onSubmit} />
        )}
      </View>

      <Pressable
        accessibilityRole="button"
        className="mt-8 items-center"
        onPress={() => router.replace('/(auth)/login')}
      >
        <AppText className="font-sans-semibold">{t('auth.backToLogin')}</AppText>
      </Pressable>
    </Screen>
  );
}
