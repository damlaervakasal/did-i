/**
 * Type ramp for Did I?
 * Headings: Fraunces Bold
 * Body: Nunito Regular / Medium
 * UI / buttons: Nunito SemiBold
 * Handwritten / accent: Caveat
 */
export const typography = {
  display: {
    fontSize: 34,
    lineHeight: 40,
  },
  title: {
    fontSize: 28,
    lineHeight: 34,
  },
  heading: {
    fontSize: 22,
    lineHeight: 28,
  },
  body: {
    fontSize: 16,
    lineHeight: 22,
  },
  caption: {
    fontSize: 13,
    lineHeight: 18,
  },
  label: {
    fontSize: 14,
    lineHeight: 18,
  },
} as const;

export const fonts = {
  display: 'Fraunces_600SemiBold',
  displayBold: 'Fraunces_700Bold',
  sans: 'Nunito_400Regular',
  sansMedium: 'Nunito_500Medium',
  sansSemibold: 'Nunito_600SemiBold',
  sansBold: 'Nunito_700Bold',
  handwritten: 'Caveat_600SemiBold',
  handwrittenBold: 'Caveat_700Bold',
} as const;
