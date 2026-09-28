import { vars } from 'nativewind';

import { usePreferencesStore, type Appearance } from '@/store/preferences-store';
import { colorTokens, type AppearanceTokens } from '@/theme/tokens';

/**
 * Stable colour ids. Activities and spaces store one of these, never a hex value,
 * so the palette can move without touching stored data.
 */
export type TintName = 'lavender' | 'sage' | 'pink' | 'butter' | 'powder';

export const TINT_NAMES: readonly TintName[] = ['lavender', 'sage', 'pink', 'butter', 'powder'];

/** Ids used before the palette was named after its colours. */
const LEGACY_TINTS: Record<string, TintName> = {
  mint: 'sage',
  peach: 'pink',
  yellow: 'butter',
  blue: 'powder',
};

/** Accepts anything previously stored as a tint and returns a current id. */
export function normalizeTintName(value: string | null | undefined): TintName {
  if (!value) {
    return 'lavender';
  }
  if ((TINT_NAMES as readonly string[]).includes(value)) {
    return value as TintName;
  }
  return LEGACY_TINTS[value] ?? 'lavender';
}

export type ThemeColors = {
  background: string;
  surface: string;
  ink: string;
  muted: string;
  text: {
    primary: string;
    secondary: string;
    inverse: string;
  };
  brand: {
    lavender: string;
    sage: string;
    pink: string;
    butter: string;
    powder: string;
  };
  semantic: {
    success: string;
    warning: string;
    error: string;
    info: string;
  };
  border: string;
  card: string;
  input: string;
  overlay: string;
  /** Subtle fill for controls placed on an ink surface. */
  inkVeil: string;
  accent: string;
  onAccent: string;
  lavender: string;
  sage: string;
  pink: string;
  butter: string;
  powder: string;
  success: string;
  warning: string;
  error: string;
  info: string;
  /** @deprecated Use `muted` or `text.secondary`. */
  inkMuted: string;
  /** @deprecated Use `muted` or `text.secondary`. */
  inkSubtle: string;
  /** @deprecated Use `text.inverse`. */
  onInk: string;
  /** @deprecated Use `semantic.error`. */
  danger: string;
};

export type ColorPalette = ThemeColors;
export type ColorName = keyof AppearanceTokens;

function createThemeColors(tokens: AppearanceTokens): ThemeColors {
  return {
    background: tokens.background,
    surface: tokens.surface,
    ink: tokens.ink,
    muted: tokens.muted,
    text: {
      primary: tokens.ink,
      secondary: tokens.muted,
      // Labels on a dark CTA sit on Plum Ink, so they take the soft white rather
      // than the cream page colour.
      inverse: tokens.surface,
    },
    brand: {
      lavender: tokens.lavender,
      sage: tokens.sage,
      pink: tokens.pink,
      butter: tokens.butter,
      powder: tokens.powder,
    },
    semantic: {
      success: tokens.success,
      warning: tokens.warning,
      error: tokens.error,
      info: tokens.info,
    },
    border: tokens.border,
    card: tokens.card,
    input: tokens.input,
    overlay: tokens.overlay,
    inkVeil: tokens.inkVeil,
    accent: tokens.accent,
    onAccent: tokens.onAccent,
    lavender: tokens.lavender,
    sage: tokens.sage,
    pink: tokens.pink,
    butter: tokens.butter,
    powder: tokens.powder,
    success: tokens.success,
    warning: tokens.warning,
    error: tokens.error,
    info: tokens.info,
    inkMuted: tokens.muted,
    inkSubtle: tokens.muted,
    onInk: tokens.surface,
    danger: tokens.error,
  };
}

export const palettes: Record<Appearance, ThemeColors> = {
  light: createThemeColors(colorTokens.light),
  dark: createThemeColors(colorTokens.dark),
};

function paletteToVars(palette: ThemeColors) {
  return vars({
    '--color-background': palette.background,
    '--color-surface': palette.surface,
    '--color-card': palette.card,
    '--color-input': palette.input,
    '--color-ink': palette.ink,
    '--color-muted': palette.muted,
    '--color-on-ink': palette.text.inverse,
    '--color-lavender': palette.brand.lavender,
    '--color-sage': palette.brand.sage,
    '--color-pink': palette.brand.pink,
    '--color-butter': palette.brand.butter,
    '--color-powder': palette.brand.powder,
    '--color-success': palette.semantic.success,
    '--color-warning': palette.semantic.warning,
    '--color-error': palette.semantic.error,
    '--color-info': palette.semantic.info,
    '--color-border': palette.border,
    '--color-overlay': palette.overlay,
    '--color-ink-veil': palette.inkVeil,
    '--color-accent': palette.accent,
    '--color-on-accent': palette.onAccent,
  });
}

export const themeVars = {
  light: paletteToVars(palettes.light),
  dark: paletteToVars(palettes.dark),
};

/**
 * Icon tiles: a pastel background carrying a monochrome Plum Ink glyph. The
 * foreground is always the primary text colour, which keeps every tile above
 * 6.9:1 in light mode and above 10:1 in dark.
 */
export function getTints(
  palette: ThemeColors,
): Record<TintName, { background: string; foreground: string }> {
  return {
    lavender: { background: palette.brand.lavender, foreground: palette.text.primary },
    sage: { background: palette.brand.sage, foreground: palette.text.primary },
    pink: { background: palette.brand.pink, foreground: palette.text.primary },
    butter: { background: palette.brand.butter, foreground: palette.text.primary },
    powder: { background: palette.brand.powder, foreground: palette.text.primary },
  };
}

export const colors = palettes.light;
export const tints = getTints(palettes.light);

export function useAppearance(): Appearance {
  return usePreferencesStore((state) => state.appearance);
}

export function useThemeColors(): ThemeColors {
  const appearance = useAppearance();
  return palettes[appearance];
}

export function useTints() {
  const palette = useThemeColors();
  return getTints(palette);
}
