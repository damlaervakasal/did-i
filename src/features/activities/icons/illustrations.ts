import type { ImageSourcePropType } from 'react-native';

import { activityIcons } from '@/constants/assets';

import type { MaterialCommunityIconName } from './types';

export type IllustrationKey = keyof typeof activityIcons;

/**
 * Illustrations share names with vector glyphs (`cat`, `lock`, `heart`…), so they are
 * stored with a prefix to keep "the drawn cat" and "the line-art cat" distinct.
 */
export const ILLUSTRATION_PREFIX = 'illustration:';

/**
 * Each illustration borrows search keywords and its tile colour from the closest
 * vector glyph, so both sets answer to the same words.
 */
export const ILLUSTRATION_COUNTERPARTS = {
  heart: 'heart',
  vitamin: 'pill',
  workout: 'dumbbell',
  book: 'book',
  plant: 'sprout',
  bed: 'bed',
  tooth: 'tooth',
  lock: 'lock',
  cat: 'cat',
  paw: 'paw',
  'makeup-brush': 'lipstick',
  'shopping-bag': 'shopping',
} as const satisfies Record<IllustrationKey, MaterialCommunityIconName>;

/** Offered before anything from the vector library; the first one is the generic default. */
export const ILLUSTRATION_NAMES: readonly string[] = (
  Object.keys(ILLUSTRATION_COUNTERPARTS) as IllustrationKey[]
).map((key) => `${ILLUSTRATION_PREFIX}${key}`);

export const DEFAULT_ILLUSTRATION_NAME = ILLUSTRATION_NAMES[0] ?? `${ILLUSTRATION_PREFIX}heart`;

export function illustrationName(key: IllustrationKey): string {
  return `${ILLUSTRATION_PREFIX}${key}`;
}

export function getIllustrationKey(name: string): IllustrationKey | null {
  if (!name.startsWith(ILLUSTRATION_PREFIX)) {
    return null;
  }
  const key = name.slice(ILLUSTRATION_PREFIX.length);
  return key in activityIcons ? (key as IllustrationKey) : null;
}

export function isIllustrationName(name: string): boolean {
  return getIllustrationKey(name) !== null;
}

export function getIllustrationSource(name: string): ImageSourcePropType | null {
  const key = getIllustrationKey(name);
  return key ? activityIcons[key] : null;
}

export function getIllustrationCounterpart(name: string): MaterialCommunityIconName | null {
  const key = getIllustrationKey(name);
  return key ? ILLUSTRATION_COUNTERPARTS[key] : null;
}

/**
 * Human-readable name for accessibility labels: `illustration:makeup-brush` and
 * `custom:door-lock` both read as plain words, never as a stored id.
 */
export function getIconLabel(name: string): string {
  const key = getIllustrationKey(name) ?? name.replace(/^custom:/, '');
  return key.replaceAll('-', ' ');
}
