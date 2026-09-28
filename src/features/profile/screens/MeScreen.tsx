import { Ionicons } from '@expo/vector-icons';
import { Image, Pressable, View } from 'react-native';
import { router } from 'expo-router';

import { CloudMascot } from '@/components/mascot/CloudMascot';
import { Screen } from '@/components/layout/Screen';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { USER_DISPLAY_NAME } from '@/constants/app';
import { shapes } from '@/constants/assets';
import { useT } from '@/i18n';
import { useAuthStore } from '@/store/auth-store';
import { usePreferencesStore } from '@/store/preferences-store';
import { useThemeColors } from '@/theme/colors';

export function MeScreen() {
  const t = useT();
  const colors = useThemeColors();
  const appearance = usePreferencesStore((state) => state.appearance);
  const locale = usePreferencesStore((state) => state.locale);
  const user = useAuthStore((state) => state.user);
  const signOutUser = useAuthStore((state) => state.signOutUser);
  const displayName = user?.displayName || USER_DISPLAY_NAME;

  const rows: Array<{
    icon: keyof typeof Ionicons.glyphMap;
    label: string;
    subtitle: string;
    href?: '/settings' | '/spaces';
  }> = [
    {
      icon: 'albums-outline',
      label: t('spaces.title'),
      subtitle: t('spaces.meSubtitle'),
      href: '/spaces',
    },
    {
      icon: 'options-outline',
      label: t('me.preferences'),
      subtitle: locale === 'tr' ? t('settings.turkish') : t('settings.english'),
      href: '/settings',
    },
    {
      icon: 'notifications-outline',
      label: t('me.notifications'),
      subtitle: t('me.notificationsSubtitle'),
      href: '/settings',
    },
    {
      icon: 'cloud-outline',
      label: t('me.sync'),
      subtitle: t('me.syncSubtitle'),
      href: '/settings',
    },
    {
      icon: 'color-palette-outline',
      label: t('me.appearance'),
      subtitle: appearance === 'dark' ? t('me.appearanceDark') : t('me.appearanceLight'),
      href: '/settings',
    },
    {
      icon: 'information-circle-outline',
      label: t('me.about'),
      subtitle: t('me.aboutSubtitle'),
      href: '/settings',
    },
  ];

  return (
    <Screen scroll contentContainerClassName="pb-32">
      <AppText variant="display" className="pt-2">
        {t('me.title')}
      </AppText>
      <Card variant="lavender" className="mt-5 items-center overflow-hidden py-8">
        <Image
          source={shapes.hearts}
          resizeMode="contain"
          style={{ position: 'absolute', top: 10, right: 14, width: 72, height: 56 }}
        />
        <CloudMascot pose="calm" size="md" />
        <AppText variant="title" className="mt-3">
          {displayName}
        </AppText>
        <AppText muted className="mt-1 text-center">
          {user?.email ?? t('me.tagline')}
        </AppText>
      </Card>

      <View className="mt-6" style={{ gap: 10 }}>
        {rows.map((row) => (
          <Pressable
            key={row.label}
            accessibilityRole="button"
            accessibilityLabel={row.label}
            onPress={() => row.href && router.push(row.href)}
          >
            <Card className="flex-row items-center">
              <View className="h-11 w-11 items-center justify-center rounded-full bg-background">
                <Ionicons name={row.icon} size={18} color={colors.ink} />
              </View>
              <View className="ml-3 flex-1">
                <AppText className="font-sans-semibold">{row.label}</AppText>
                <AppText variant="caption">{row.subtitle}</AppText>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.inkSubtle} />
            </Card>
          </Pressable>
        ))}

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('auth.signOut')}
          onPress={async () => {
            await signOutUser();
            router.replace('/(auth)/login');
          }}
        >
          <Card className="flex-row items-center">
            <View className="h-11 w-11 items-center justify-center rounded-full bg-background">
              <Ionicons name="log-out-outline" size={18} color={colors.error} />
            </View>
            <AppText className="ml-3 flex-1 font-sans-semibold text-error">{t('auth.signOut')}</AppText>
          </Card>
        </Pressable>
      </View>
    </Screen>
  );
}
