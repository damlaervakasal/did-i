import { router } from 'expo-router';

import { OnboardingExampleCard } from '@/features/onboarding/components/OnboardingExampleCard';
import { OnboardingLayout } from '@/features/onboarding/components/OnboardingLayout';
import { onboardingHeroes } from '@/features/onboarding/heroes';
import { useT } from '@/i18n';

export function LastTimeOnboardingScreen() {
  const t = useT();

  return (
    <OnboardingLayout
      step={2}
      hero={onboardingHeroes['last-time']}
      title={t('onboarding.lastTime.title')}
      description={t('onboarding.lastTime.description')}
      cta={t('common.continue')}
      onCta={() => router.push('/(onboarding)/details')}
      example={
        <OnboardingExampleCard
          variant="last-time"
          iconName="illustration:plant"
          iconColor="sage"
          title={t('onboarding.lastTime.example.title')}
          primary={t('onboarding.lastTime.example.primary')}
          secondary={t('onboarding.lastTime.example.secondary')}
        />
      }
    />
  );
}
