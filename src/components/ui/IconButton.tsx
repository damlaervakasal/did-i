import { Ionicons } from '@expo/vector-icons';
import { Pressable, type PressableProps, View } from 'react-native';

import { useThemeColors } from '@/theme/colors';
import { cx } from '@/utils/cx';

type IconButtonProps = PressableProps & {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  size?: number;
  color?: string;
  variant?: 'plain' | 'surface' | 'lavender';
};

export function IconButton({
  icon,
  label,
  size = 22,
  color,
  variant = 'plain',
  className,
  ...props
}: IconButtonProps) {
  const colors = useThemeColors();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={8}
      className={cx(
        'h-11 w-11 items-center justify-center rounded-full',
        variant === 'surface' && 'bg-surface',
        variant === 'lavender' && 'bg-lavender',
        className,
      )}
      {...props}
    >
      <View>
        <Ionicons name={icon} size={size} color={color ?? colors.ink} />
      </View>
    </Pressable>
  );
}
