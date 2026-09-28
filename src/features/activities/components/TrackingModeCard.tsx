import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { AppText } from '@/components/ui/AppText';
import { useThemeColors, useTints, type TintName } from '@/theme/colors';
import { cx } from '@/utils/cx';

type Props = {
  title: string;
  description: string;
  /** Shown only when the screen is tall enough to earn the extra height. */
  points?: readonly string[];
  icon: keyof typeof Ionicons.glyphMap;
  /** Tile behind the leading glyph — the one place the two cards differ in colour. */
  tint: TintName;
  selected: boolean;
  onPress: () => void;
};

/**
 * One component for both modes. The difference a user needs to feel is *today* versus
 * *elapsed time*, and that lives in the glyph and the copy — not in two separate designs.
 */
export function TrackingModeCard({
  title,
  description,
  points,
  icon,
  tint,
  selected,
  onPress,
}: Props) {
  const colors = useThemeColors();
  const tints = useTints();

  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected, checked: selected }}
      accessibilityLabel={`${title}. ${description}`}
      onPress={onPress}
      className="rounded-3xl border p-4"
      style={{
        borderColor: selected ? colors.accent : colors.border,
        backgroundColor: selected ? tints.lavender.background : colors.surface,
      }}
    >
      <View className="flex-row items-start">
        <View
          className="h-11 w-11 items-center justify-center rounded-2xl"
          style={{ backgroundColor: selected ? colors.surface : tints[tint].background }}
        >
          <Ionicons name={icon} size={20} color={colors.ink} />
        </View>

        <View className="ml-3 min-w-0 flex-1">
          <AppText className="font-sans-bold text-[16px] leading-5">{title}</AppText>
          <AppText variant="caption" className="mt-1">
            {description}
          </AppText>
        </View>

        {/* A filled check versus an empty ring: the state reads without colour. */}
        <View
          className={cx(
            'ml-3 h-6 w-6 items-center justify-center rounded-full',
            selected ? '' : 'border-2 border-border',
          )}
          style={selected ? { backgroundColor: colors.accent } : undefined}
        >
          {selected ? <Ionicons name="checkmark" size={14} color={colors.onAccent} /> : null}
        </View>
      </View>

      {points && points.length > 0 ? (
        <View className="ml-14 mt-3" style={{ gap: 6 }}>
          {points.map((point) => (
            <View key={point} className="flex-row items-center">
              <Ionicons name="checkmark-circle" size={15} color={colors.muted} />
              <AppText variant="caption" className="ml-2 flex-1">
                {point}
              </AppText>
            </View>
          ))}
        </View>
      ) : null}
    </Pressable>
  );
}
