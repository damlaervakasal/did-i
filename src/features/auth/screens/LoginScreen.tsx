import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Link, router } from 'expo-router';

import { Screen } from '@/components/layout/Screen';
import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/TextField';
import { AuthHeader } from '@/features/auth/components/AuthHeader';
import { useT } from '@/i18n';
import { isFirebaseConfigured } from '@/lib/firebase';
import { useAuthStore } from '@/store/auth-store';

export function LoginScreen() {
  const t = useT();
  const signIn = useAuthStore((state) => state.signIn);
  const signInAsGuest = useAuthStore((state) => state.signInAsGuest);
  const submitting = useAuthStore((state) => state.submitting);
  const errorCode = useAuthStore((state) => state.errorCode);
  const clearError = useAuthStore((state) => state.clearError);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onSubmit = async () => {
    if (!email || !password) {
      return;
    }
    try {
      await signIn(email, password);
      router.replace('/(tabs)');
    } catch {
      // errorCode is already set by the store
    }
  };

  return (
    <Screen scroll keyboard contentContainerClassName="flex-grow justify-center">
      <AuthHeader title={t('auth.loginTitle')} subtitle={t('auth.loginSubtitle')} pose="wave" />

      <View style={{ gap: 16 }}>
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
          autoComplete="password"
          value={password}
          onChangeText={(value) => {
            setPassword(value);
            clearError();
          }}
        />

        <Pressable
          accessibilityRole="button"
          className="self-end"
          onPress={() => router.push('/(auth)/forgot-password')}
        >
          <AppText variant="label" className="text-ink-muted">
            {t('auth.forgotPassword')}
          </AppText>
        </Pressable>

        {errorCode ? (
          <AppText variant="caption" className="text-error">
            {t(`auth.errors.${errorCode}`)}
          </AppText>
        ) : null}

        <Button label={t('auth.logIn')} variant="dark" loading={submitting} onPress={onSubmit} />

        {!isFirebaseConfigured ? (
          <Button
            label={t('auth.continueAsGuest')}
            variant="soft"
            onPress={() => {
              signInAsGuest();
              router.replace('/(tabs)');
            }}
          />
        ) : null}
      </View>

      <View className="mt-8 flex-row items-center justify-center" style={{ gap: 6 }}>
        <AppText muted>{t('auth.noAccount')}</AppText>
        <Link href="/(auth)/register" asChild>
          <Pressable accessibilityRole="button">
            <AppText className="font-sans-semibold">{t('auth.signUp')}</AppText>
          </Pressable>
        </Link>
      </View>
    </Screen>
  );
}
