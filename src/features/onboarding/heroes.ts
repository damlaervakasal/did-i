/**
 * The only place onboarding art is referenced. Replacing the files at these paths
 * swaps the illustrations without touching any screen code.
 */
export const onboardingHeroes = {
  welcome: require('../../../assets/illustrations/welcome-hero.png'),
  'did-i': require('../../../assets/illustrations/onboarding/did-i-hero.png'),
  'last-time': require('../../../assets/illustrations/onboarding/last-time-hero.png'),
  details: require('../../../assets/illustrations/onboarding/details-hero.png'),
} as const;

export type OnboardingStepId = keyof typeof onboardingHeroes;
