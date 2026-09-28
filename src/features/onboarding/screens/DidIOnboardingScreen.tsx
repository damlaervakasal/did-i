import { router } from 'expo-router';

import { OnboardingExampleCard } from '@/features/onboarding/components/OnboardingExampleCard';
import { OnboardingLayout } from '@/features/onboarding/components/OnboardingLayout';
import { onboardingHeroes } from '@/features/onboarding/heroes';
import { useT } from '@/i18n';

export function DidIOnboardingScreen() {
  const t = useT();

  return (
    <OnboardingLayout
      step={1}
      hero={onboardingHeroes['did-i']}
      title={t('onboarding.didI.title')}
      description={t('onboarding.didI.description')}
      cta={t('common.continue')}
      onCta={() => router.push('/(onboarding)/last-time')}
      example={
        <OnboardingExampleCard
          variant="did-i"
          iconName="illustration:lock"
          iconColor="butter"
          title={t('onboarding.didI.example.title')}
          primary={t('onboarding.didI.example.primary')}
        />
      }
    />
  );
}
