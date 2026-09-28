import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { IconTile } from '@/features/activities/components/IconTile';
import { getDefaultIconColor, getIconLabel } from '@/features/activities/icons';
import { useT } from '@/i18n';
import { useThemeColors } from '@/theme/colors';
import type { ActivityIconSize } from '@/features/activities/components/ActivityIcon';

type IconSuggestionsProps = {
  names: readonly string[];
  selectedName: string;
  onSelect: (name: string) => void;
  onSeeAll: () => void;
  size?: ActivityIconSize;
};

/**
 * The shortlist the screen opens with: a handful of icons drawn from the title, each
 * wearing its own catalogue colour so the row reads as five distinct ideas rather than
 * five copies of one swatch. The trailing tile opens the full library.
 */
export function IconSuggestions({
  names,
  selectedName,
  onSelect,
  onSeeAll,
  size = 'medium',
}: IconSuggestionsProps) {
  const t = useT();
  const colors = useThemeColors();
  const box = size === 'sm' || size === 'small' ? 44 : 56;

  return (
    <View className="flex-row items-center" style={{ gap: 10 }}>
      {names.map((name) => (
        <IconTile
          key={name}
          name={name}
          color={getDefaultIconColor(name)}
          selected={name === selectedName}
          onPress={onSelect}
          accessibilityLabel={t('newActivity.iconA11y', { name: getIconLabel(name) })}
          size={size}
        />
      ))}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t('newActivity.moreIcons')}
        onPress={onSeeAll}
        className="items-center justify-center rounded-2xl border border-border bg-surface"
        style={{ width: box, height: box }}
      >
        <Ionicons name="add" size={22} color={colors.muted} />
      </Pressable>
    </View>
  );
}
