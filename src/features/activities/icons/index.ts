export type {
  ActivityColor,
  ActivityIconColor,
  ActivityIconConfig,
  ActivityIconFamily,
  CatalogIcon,
  CatalogIconName,
  IconCategory,
  IconPickerCategory,
  MaterialCommunityIconName,
} from './types';

export {
  ACTIVITY_COLORS,
  FALLBACK_ICON_NAMES,
  ICON_BY_NAME,
  ICON_CATALOG,
  ICON_PICKER_CATEGORIES,
  ICONS_BY_CATEGORY,
  getDefaultIconColor,
} from './catalog';

export {
  getCatalogIcon,
  getIconsByCategory,
  getSuggestedIcons,
  normalizeText,
  searchAllIcons,
  searchIcons,
  searchIllustrations,
} from './suggestions';

export {
  DEFAULT_ILLUSTRATION_NAME,
  ILLUSTRATION_NAMES,
  getIconLabel,
  getIllustrationSource,
  isIllustrationName,
  type IllustrationKey,
} from './illustrations';

export {
  CUSTOM_GLYPHS,
  customGlyphName,
  getCustomGlyph,
  isCustomGlyphName,
  type CustomGlyphKey,
  type CustomGlyphName,
} from './custom-glyphs';

export { isCatalogIconName, normalizeActivity, resolveActivityIconName } from './migration';
