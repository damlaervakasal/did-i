import { colors, useAppearance, useThemeColors } from './colors';
import { radii, radius } from './radius';
import { shadows, useShadows } from './shadows';
import { space, spacing } from './spacing';
import { fonts, typography } from './typography';

export const theme = {
  colors,
  spacing: space,
  radius: radii,
  typography,
  fonts,
  shadows,
} as const;

export function useTheme() {
  const themeColors = useThemeColors();
  const themeShadows = useShadows();
  const appearance = useAppearance();

  return {
    colors: themeColors,
    shadows: themeShadows,
    appearance,
    spacing: space,
    radius: radii,
    typography,
    fonts,
  };
}

export { fonts, radii, radius, shadows, space, spacing, typography };
