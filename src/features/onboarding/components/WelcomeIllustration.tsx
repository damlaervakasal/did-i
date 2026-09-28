import { Image, useWindowDimensions, View } from 'react-native';

import { onboardingHeroes } from '@/features/onboarding/heroes';

type WelcomeIllustrationProps = {
  compact?: boolean;
};

/**
 * Decorative hero only — no text, buttons, or UI baked into the PNG.
 * Size follows the device; the image is never stretched or used as a background.
 */
export function WelcomeIllustration({ compact = false }: WelcomeIllustrationProps) {
  const { height } = useWindowDimensions();
  const heroHeight = compact
    ? Math.max(180, Math.min(230, height * 0.32))
    : Math.max(220, Math.min(300, height * 0.36));

  return (
    <View className="w-full items-center justify-center" style={{ height: heroHeight }}>
      <Image
        source={onboardingHeroes.welcome}
        resizeMode="contain"
        accessible={false}
        importantForAccessibility="no"
        style={{ width: '100%', height: '100%' }}
      />
    </View>
  );
}
