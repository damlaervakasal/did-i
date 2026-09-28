import type { ComponentProps } from 'react';
import type MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import type { TintName } from '@/theme/colors';

import type { CustomGlyphName } from './custom-glyphs';

export type ActivityIconFamily = 'MaterialCommunityIcons' | 'illustration' | 'custom';

/** Activity colours are theme tint ids — one vocabulary, resolved through `getTints`. */
export type ActivityColor = TintName;

export type ActivityIconColor = TintName;

export type MaterialCommunityIconName = NonNullable<
  ComponentProps<typeof MaterialCommunityIcons>['name']
>;

export type ActivityIconConfig = {
  family: ActivityIconFamily;
  name: string;
  color: ActivityIconColor;
};

export type IconPickerCategory =
  | 'suggested'
  | 'home'
  | 'health'
  | 'self-care'
  | 'fitness'
  | 'food'
  | 'work'
  | 'shopping'
  | 'social'
  | 'travel'
  | 'nature'
  | 'reminders'
  | 'other';

export type IconCategory = Exclude<IconPickerCategory, 'suggested'>;

/** Either a library glyph or one of the marks drawn for Did I?. */
export type CatalogIconName = MaterialCommunityIconName | CustomGlyphName;

export type CatalogIcon = {
  name: CatalogIconName;
  category: IconCategory;
  defaultColor: ActivityColor;
  keywords: readonly string[];
};
