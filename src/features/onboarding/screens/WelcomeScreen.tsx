import { Pressable, useWindowDimensions, View } from 'react-native';
import { router } from 'expo-router';

import { Screen } from '@/components/layout/Screen';
import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { WelcomeBackdrop } from '@/features/onboarding/components/WelcomeBackdrop';
import { WelcomeFeatures } from '@/features/onboarding/components/WelcomeFeatures';
import { WelcomeIllustration } from '@/features/onboarding/components/WelcomeIllustration';
import { useT } from '@/i18n';

export function WelcomeScreen() {
  const t = useT();
  const { height } = useWindowDimensions();
  const compact = height < 740;
  const needsScroll = height < 700;

  return (
    <Screen
      scroll={needsScroll}
      edges={['top', 'left', 'right', 'bottom']}
      padded={false}
      contentContainerClassName={needsScroll ? 'flex-grow px-6 pb-5' : 'flex-1 px-6 pb-5'}
    >
      <WelcomeBackdrop />

      <View className={needsScroll ? undefined : 'flex-1 justify-between'}>
        <View className={compact ? 'items-center pt-3' : 'items-center pt-5'}>
          <AppText
            accessibilityRole="header"
            className={`text-center font-display-italic text-ink ${
              compact ? 'text-[36px] leading-[42px]' : 'text-[42px] leading-[48px]'
            }`}
          >
            {t('welcome.title')}
          </AppText>
          <AppText
            muted
            className={`mt-2 max-w-[260px] text-center font-sans text-[15px] ${
              compact ? 'leading-[20px]' : 'leading-[22px]'
            }`}
          >
            {t('welcome.subtitle')}
          </AppText>
        </View>

        <View className={`items-center ${needsScroll ? (compact ? 'my-3' : 'my-5') : ''}`}>
          <WelcomeIllustration compact={compact} />
        </View>

        <View className={compact ? 'pb-1' : 'pb-2'}>
          <WelcomeFeatures />

          <View className={compact ? 'mt-5' : 'mt-6'}>
            <Button
              label={t('welcome.getStarted')}
              variant="dark"
              icon="arrow"
              className="rounded-3xl"
              onPress={() => router.push('/(onboarding)/did-i')}
            />
          </View>

          <View className="mt-4 flex-row flex-wrap items-center justify-center" style={{ gap: 4 }}>
            <AppText muted className="text-center">
              {t('welcome.alreadyHaveAccount')}
            </AppText>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={t('welcome.login')}
              hitSlop={8}
              onPress={() => router.push('/(auth)/login')}
            >
              <AppText className="font-sans-semibold">{t('welcome.login')}</AppText>
            </Pressable>
          </View>
        </View>
      </View>
    </Screen>
  );
}
