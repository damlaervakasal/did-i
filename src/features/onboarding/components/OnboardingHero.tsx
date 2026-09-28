import { Image, useWindowDimensions, View } from 'react-native';
import type { ImageSourcePropType } from 'react-native';

type Props = {
  source: ImageSourcePropType;
};

/**
 * Height follows the device so the CTA never gets pushed off small screens; the copy
 * carries the meaning, so the art itself is decorative.
 */
export function OnboardingHero({ source }: Props) {
  const { height } = useWindowDimensions();
  const heroHeight = Math.max(180, Math.min(300, height * 0.32));

  return (
    <View className="items-center justify-center" style={{ height: heroHeight }}>
      <Image
        accessibilityRole="image"
        accessible={false}
        source={source}
        resizeMode="contain"
        style={{ width: '100%', height: '100%' }}
      />
    </View>
  );
}
