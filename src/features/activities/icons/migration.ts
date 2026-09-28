import { activityIcons } from '@/constants/assets';
import type { Activity } from '@/features/activities/types';
import { LOCAL_USER_ID, PERSONAL_SPACE_ID } from '@/store/spaces-store';
import { normalizeTintName, type TintName } from '@/theme/colors';

import { getDefaultIconColor, ICON_BY_NAME } from './catalog';
import { illustrationName, isIllustrationName, type IllustrationKey } from './illustrations';
import type { ActivityIconFamily } from './types';

type LegacyActivityShape = {
  id: string;
  spaceId?: string;
  createdBy?: string;
  title: string;
  kind: Activity['kind'];
  confirmationLabel: string;
  note?: string;
  photoUri?: string;
  createdAt?: string;
  reminder?: Activity['reminder'];
  iconFamily?: ActivityIconFamily;
  iconName?: string;
  /** May still hold a pre-rename tint id. */
  iconColor?: TintName | string;
  /** Pre-catalog field; always named one of the illustration assets. */
  icon?: string;
  tint?: TintName | string;
};

function isIllustrationKey(name: string): name is IllustrationKey {
  return name in activityIcons;
}

/**
 * Bare asset keys that aren't also vector glyph names (`plant`, `workout`…) can only
 * have meant the illustration. Shared names (`cat`, `lock`…) stay vector glyphs.
 */
export function resolveActivityIconName(name: string): string {
  if (isIllustrationName(name) || ICON_BY_NAME.has(name)) {
    return name;
  }
  return isIllustrationKey(name) ? illustrationName(name) : name;
}

export function isCatalogIconName(name: string): boolean {
  return ICON_BY_NAME.has(name);
}

export function normalizeActivity(item: LegacyActivityShape): Activity {
  const legacyIcon = item.icon && isIllustrationKey(item.icon) ? illustrationName(item.icon) : item.icon;
  const iconName = resolveActivityIconName(item.iconName ?? legacyIcon ?? 'check-circle');
  const storedColor = item.iconColor ?? item.tint;
  // Tint ids were renamed with the palette; anything stored earlier maps forward here.
  const iconColor = storedColor
    ? normalizeTintName(storedColor)
    : getDefaultIconColor(iconName);

  return {
    id: item.id,
    spaceId: item.spaceId ?? PERSONAL_SPACE_ID,
    title: item.title,
    kind: item.kind,
    iconFamily: isIllustrationName(iconName) ? 'illustration' : 'MaterialCommunityIcons',
    iconName,
    iconColor,
    confirmationLabel: item.confirmationLabel,
    note: item.note,
    photoUri: item.photoUri,
    reminder: item.reminder,
    createdBy: item.createdBy ?? LOCAL_USER_ID,
    createdAt: item.createdAt ?? new Date().toISOString(),
  };
}
