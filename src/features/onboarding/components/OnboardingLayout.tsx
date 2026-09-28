import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import { router } from 'expo-router';

import { Screen } from '@/components/layout/Screen';
import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { IconButton } from '@/components/ui/IconButton';
import { OnboardingHero } from '@/features/onboarding/components/OnboardingHero';
import { OnboardingPagination } from '@/features/onboarding/components/OnboardingPagination';
import { useT } from '@/i18n';
import { useOnboardingStore } from '@/store/onboarding-store';
import { useThemeColors } from '@/theme/colors';

export const ONBOARDING_TOTAL = 3;

type Props = {
  step: number;
  hero: ImageSourcePropType;
  title: string;
  description: string;
  example: ReactNode;
  cta: string;
  onCta: () => void;
};

/** One layout for all three steps: only the art, copy, example and CTA change. */
export function OnboardingLayout({
  step,
  hero,
  title,
  description,
  example,
  cta,
  onCta,
}: Props) {
  const t = useT();
  const complete = useOnboardingStore((state) => state.complete);
  const colors = useThemeColors();

  return (
    <Screen scroll padded={false} contentContainerClassName="flex-grow px-6 pb-6">
      <View className="h-11 flex-row items-center justify-between">
        {/* The swipe gesture covers iOS; this keeps going back reachable everywhere else. */}
        {router.canGoBack() ? (
          <IconButton
            icon="chevron-back"
            label={t('common.goBack')}
            size={20}
            color={colors.muted}
            className="-ml-2.5"
            onPress={() => router.back()}
          />
        ) : (
          <View className="w-11" />
        )}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('onboarding.skip')}
          hitSlop={8}
          className="h-11 justify-center"
          onPress={() => {
            complete();
            router.replace('/(auth)/login');
          }}
        >
          <AppText className="font-sans-semibold text-ink-muted">{t('common.skip')}</AppText>
        </Pressable>
      </View>

      <OnboardingHero source={hero} />

      <View className="mt-6 items-center">
        <AppText variant="title" className="text-center">
          {title}
        </AppText>
        <AppText muted className="mt-2 max-w-[300px] text-center text-[15px] leading-[21px]">
          {description}
        </AppText>
      </View>

      <View className="mt-7">{example}</View>

      <View className="flex-1" />

      <View className="mt-8">
        <OnboardingPagination step={step} total={ONBOARDING_TOTAL} />
      </View>

      <Button label={cta} variant="dark" icon="arrow" className="mt-6" onPress={onCta} />
    </Screen>
  );
}
