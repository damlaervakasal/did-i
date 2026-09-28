import type { ViewStyle } from 'react-native';

import { palettes, useAppearance, type ColorPalette } from './colors';

export function getShadows(palette: ColorPalette) {
  const isDark = palette.background === palettes.dark.background;
  return {
    card: {
      shadowColor: isDark ? '#000000' : palette.ink,
      shadowOpacity: isDark ? 0.35 : 0.05,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 4 },
      elevation: 2,
    },
    floating: {
      shadowColor: isDark ? '#000000' : palette.ink,
      shadowOpacity: isDark ? 0.45 : 0.1,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 8 },
      elevation: 6,
    },
    tab: {
      shadowColor: isDark ? '#000000' : palette.ink,
      shadowOpacity: isDark ? 0.4 : 0.08,
      shadowRadius: 20,
      shadowOffset: { width: 0, height: 8 },
      elevation: 8,
    },
  } satisfies Record<string, ViewStyle>;
}

export const shadows = getShadows(palettes.light);

export function useShadows() {
  const appearance = useAppearance();
  return getShadows(palettes[appearance]);
}
