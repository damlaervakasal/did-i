/**
 * Glyphs drawn for Did I? because the vector library has no single mark for them.
 *
 * They behave exactly like a library glyph: monochrome line art on a 24 grid that takes
 * the tile's foreground colour, so they slot into the pastel-tile system unchanged. The
 * markup is inlined rather than imported because the project has no SVG transformer —
 * `assets/icons/activities/*.svg` holds the same paths as the editable source, and the
 * two must be kept in step.
 */
export const CUSTOM_GLYPH_PREFIX = 'custom:';

const BASE =
  'xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';

export const CUSTOM_GLYPHS = {
  /** A closed door with a padlock beside it — "did I lock the door?". */
  'door-lock': `<svg ${BASE}><rect x="3.5" y="3" width="11" height="18" rx="1.6"/><circle cx="11.6" cy="12" r="0.9"/><path d="M2 21h20"/><rect x="15" y="13.2" width="6.5" height="5.3" rx="1.3"/><path d="M16.9 13.2v-1.3a1.35 1.35 0 0 1 2.7 0v1.3"/></svg>`,
  /** A plug pulled clear of its socket — "did I unplug it?". The gap carries the meaning. */
  'plug-unplugged': `<svg ${BASE}><rect x="2" y="6.8" width="8" height="10.4" rx="2.2"/><circle cx="4.9" cy="12" r="0.85"/><circle cx="7.3" cy="12" r="0.85"/><path d="M13.4 9.8h2.2M13.4 14.2h2.2"/><rect x="15.6" y="7.2" width="4.4" height="9.6" rx="1.6"/><path d="M20 12h2"/></svg>`,
} as const;

export type CustomGlyphKey = keyof typeof CUSTOM_GLYPHS;
export type CustomGlyphName = `${typeof CUSTOM_GLYPH_PREFIX}${CustomGlyphKey}`;

export function customGlyphName(key: CustomGlyphKey): CustomGlyphName {
  return `${CUSTOM_GLYPH_PREFIX}${key}`;
}

function getCustomGlyphKey(name: string): CustomGlyphKey | null {
  if (!name.startsWith(CUSTOM_GLYPH_PREFIX)) {
    return null;
  }
  const key = name.slice(CUSTOM_GLYPH_PREFIX.length);
  return key in CUSTOM_GLYPHS ? (key as CustomGlyphKey) : null;
}

export function isCustomGlyphName(name: string): boolean {
  return getCustomGlyphKey(name) !== null;
}

/** The raw markup, with `currentColor` swapped for the tile's foreground. */
export function getCustomGlyph(name: string, color: string): string | null {
  const key = getCustomGlyphKey(name);
  return key ? CUSTOM_GLYPHS[key].replaceAll('currentColor', color) : null;
}
