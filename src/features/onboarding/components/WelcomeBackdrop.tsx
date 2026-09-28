import { View } from 'react-native';

import { useThemeColors } from '@/theme/colors';

/**
 * Soft color washes behind Welcome. Kept as simple themed shapes so the
 * cream background, dark mode, and palette can change without the hero PNG.
 */
export function WelcomeBackdrop() {
  const colors = useThemeColors();

  return (
    <View pointerEvents="none" className="absolute inset-0 overflow-hidden">
      <View
        style={{
          position: 'absolute',
          top: -56,
          left: -72,
          width: 240,
          height: 240,
          borderRadius: 120,
          backgroundColor: colors.brand.lavender,
          opacity: 0.4,
        }}
      />
      <View
        style={{
          position: 'absolute',
          top: 72,
          right: -90,
          width: 200,
          height: 200,
          borderRadius: 100,
          backgroundColor: colors.brand.pink,
          opacity: 0.22,
        }}
      />
      <View
        style={{
          position: 'absolute',
          top: 36,
          left: '32%',
          width: 140,
          height: 140,
          borderRadius: 70,
          backgroundColor: colors.brand.butter,
          opacity: 0.16,
        }}
      />
    </View>
  );
}
