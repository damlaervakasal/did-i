import { Pressable, type PressableProps } from 'react-native';

import { UiIcon } from '@/components/icons/UiIcon';
import { useShadows } from '@/theme/shadows';
import { useThemeColors } from '@/theme/colors';
import { cx } from '@/utils/cx';

type FloatingActionButtonProps = Omit<PressableProps, 'style'> & {
  label: string;
};

export function FloatingActionButton({
  label,
  className,
  ...props
}: FloatingActionButtonProps) {
  const shadows = useShadows();
  const colors = useThemeColors();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      // The one place the brand colour gets to be the button: lavender carries a
      // Plum Ink glyph (10.9:1), which the light lavender could never do with white.
      className={cx(
        'h-14 w-14 items-center justify-center rounded-full bg-lavender',
        className,
      )}
      style={shadows.floating}
      {...props}
    >
      <UiIcon name="plus" size={26} color={colors.ink} />
    </Pressable>
  );
}
