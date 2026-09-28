import { memo } from 'react';
import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { ActivityIcon, type ActivityIconSize } from '@/features/activities/components/ActivityIcon';
import { useThemeColors, type TintName } from '@/theme/colors';

type IconTileProps = {
  name: string;
  color: TintName;
  selected: boolean;
  onPress: (name: string) => void;
  accessibilityLabel: string;
  size?: ActivityIconSize;
};

export const IconTile = memo(function IconTile({
  name,
  color,
  selected,
  onPress,
  accessibilityLabel,
  size = 'medium',
}: IconTileProps) {
  const colors = useThemeColors();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={accessibilityLabel}
      onPress={() => onPress(name)}
      className="items-center justify-center"
      style={{
        borderRadius: 18,
        borderWidth: 2,
        borderColor: selected ? colors.accent : 'transparent',
        padding: 2,
      }}
    >
      <ActivityIcon name={name} color={color} size={size} />
      {/* Selection is never colour alone: the ring says "this one" and the badge
          repeats it as a shape, which survives a pastel tile of any hue. */}
      {selected ? (
        <View
          className="absolute -bottom-0.5 -right-0.5 h-[18px] w-[18px] items-center justify-center rounded-full border-2 border-surface"
          style={{ backgroundColor: colors.accent }}
        >
          <Ionicons name="checkmark" size={10} color={colors.onAccent} />
        </View>
      ) : null}
    </Pressable>
  );
});
