import { router } from 'expo-router';

import { OnboardingExampleCard } from '@/features/onboarding/components/OnboardingExampleCard';
import { OnboardingLayout } from '@/features/onboarding/components/OnboardingLayout';
import { onboardingHeroes } from '@/features/onboarding/heroes';
import { useT } from '@/i18n';
import { useOnboardingStore } from '@/store/onboarding-store';

export function DetailsOnboardingScreen() {
  const t = useT();
  const complete = useOnboardingStore((state) => state.complete);

  return (
    <OnboardingLayout
      step={3}
      hero={onboardingHeroes.details}
      title={t('onboarding.details.title')}
      description={t('onboarding.details.description')}
      cta={t('onboarding.finish')}
      onCta={() => {
        complete();
        router.replace('/(auth)/register');
      }}
      example={
        <OnboardingExampleCard
          variant="details"
          iconName="illustration:plant"
          iconColor="sage"
          title={t('onboarding.details.example.title')}
          primary={t('onboarding.details.example.primary')}
          text={t('onboarding.details.example.text')}
          audioLabel="0:18"
        />
      }
    />
  );
}
