/**
 * Did I? color primitives.
 * This is the only place hex / rgba color values may be defined.
 * Screens and components must consume theme aliases, never these literals.
 *
 * The system is deliberately lopsided: warm neutrals carry most of the surface
 * area, Plum Ink carries structure and emphasis, and colour appears in small
 * intentional moments — lavender for brand and selection, the four accents
 * almost exclusively behind monochrome activity icons.
 */
export const colorTokens = {
  light: {
    /** Warm Cream — the page behind everything. Warmer than white so lavender reads as brand. */
    background: '#FAF8F3',
    /** Soft White — cards, sheets, floating navigation. Off-white, never pure #FFFFFF. */
    surface: '#FFFDFC',
    /** Plum Ink — headings, body, dark controls, monochrome icons. Replaces black. */
    ink: '#292432',
    /** Secondary text: Plum Ink lifted toward the cream, so it stays in the neutral family. 5.4:1 on cream. */
    muted: '#6B6472',
    /**
     * The identity colour, and the brightest, most saturated thing on any screen.
     * The four accents below sit in its lightness band (~86%) at lower saturation so
     * they read as one family supporting it, never competing with it.
     */
    lavender: '#E0D5FE',
    /** Accent — nature, plants, wellness. */
    sage: '#D9E7CF',
    /** Accent — self-care, personal, memories. */
    pink: '#F2C9D3',
    /** Accent — warmth, home, mornings, food. */
    butter: '#F2DB9C',
    /** Accent — water, calm, time. Used sparingly. */
    powder: '#CDE0EF',
    /** Semantic, not decorative: muted to fit the palette, dark enough to read as text (>=4.5:1 on cream). */
    success: '#4A7757',
    warning: '#9A6714',
    error: '#B04F4F',
    info: '#4E7396',
    /** Hairlines only — a warm neutral with a trace of plum, never a grey outline. */
    border: '#EBE5E6',
    card: '#FFFDFC',
    /** Inputs and quiet fills: the cream, a step deeper. */
    input: '#F3EFE9',
    /** Sheet scrim — plum-tinted rather than neutral black. */
    overlay: 'rgba(41, 36, 50, 0.45)',
    /** Subtle fill for controls sitting *on* an ink surface (toast chips). */
    inkVeil: 'rgba(255, 253, 252, 0.15)',
    /** Interactive emphasis: dark CTAs, active navigation, checkmarks. Shares Plum Ink by design. */
    accent: '#292432',
    onAccent: '#FFFDFC',
  },
  dark: {
    background: '#1B171F',
    surface: '#262029',
    ink: '#F4F0EA',
    muted: '#A8A0AC',
    lavender: '#3B3350',
    sage: '#333B2F',
    pink: '#432D35',
    butter: '#3D3423',
    powder: '#293745',
    success: '#7FB68C',
    warning: '#DFAE5E',
    error: '#E58A8A',
    info: '#8FB2D6',
    border: '#332E38',
    card: '#2A2430',
    input: '#221D28',
    overlay: 'rgba(12, 10, 15, 0.60)',
    inkVeil: 'rgba(244, 240, 234, 0.14)',
    accent: '#F4F0EA',
    onAccent: '#262029',
  },
} as const;

export type PrimitiveColorName = keyof typeof colorTokens.light;
export type AppearanceTokens = Record<PrimitiveColorName, string>;
