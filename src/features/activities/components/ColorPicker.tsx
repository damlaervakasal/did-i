import { Pressable, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { ACTIVITY_COLORS, type ActivityColor } from '@/features/activities/icons';
import { useT } from '@/i18n';
import { useThemeColors, useTints } from '@/theme/colors';

const COLOR_LABELS = {
  lavender: 'newActivity.colors.lavender',
  sage: 'newActivity.colors.sage',
  pink: 'newActivity.colors.pink',
  butter: 'newActivity.colors.butter',
  powder: 'newActivity.colors.powder',
} as const;

type ColorPickerProps = {
  selected: ActivityColor;
  onSelect: (color: ActivityColor) => void;
};

export function ColorPicker({ selected, onSelect }: ColorPickerProps) {
  const t = useT();
  const colors = useThemeColors();
  const tints = useTints();

  return (
    <View>
      <AppText variant="label" className="mb-3 text-[15px]">
        {t('newActivity.color')}
      </AppText>
      <View className="flex-row" style={{ gap: 12 }}>
        {ACTIVITY_COLORS.map((color) => {
          const isSelected = color === selected;
          return (
            <Pressable
              key={color}
              accessibilityRole="button"
              accessibilityState={{ selected: isSelected }}
              accessibilityLabel={t(COLOR_LABELS[color])}
              onPress={() => onSelect(color)}
              className="items-center justify-center"
              style={{
                width: 44,
                height: 44,
                borderRadius: 16,
                backgroundColor: tints[color].background,
                borderWidth: 2,
                borderColor: isSelected ? colors.ink : 'transparent',
              }}
            />
          );
        })}
      </View>
    </View>
  );
}
