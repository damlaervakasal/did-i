import { Pressable, type PressableProps, ActivityIndicator, View } from 'react-native';

import { UiIcon } from '@/components/icons/UiIcon';
import { AppText } from '@/components/ui/AppText';
import { useThemeColors } from '@/theme/colors';
import { cx } from '@/utils/cx';

type ButtonVariant = 'primary' | 'dark' | 'soft' | 'ghost';
type ButtonSize = 'md' | 'lg';
type ButtonIcon = 'plus' | 'arrow';

type ButtonProps = PressableProps & {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: ButtonIcon;
};

const variantClass: Record<ButtonVariant, string> = {
  primary: 'bg-lavender',
  dark: 'bg-ink',
  soft: 'bg-lavender',
  ghost: 'bg-transparent',
};

const labelClass: Record<ButtonVariant, string> = {
  primary: 'text-ink',
  dark: 'text-on-ink',
  soft: 'text-ink',
  ghost: 'text-ink',
};

const sizeClass: Record<ButtonSize, string> = {
  md: 'h-12 px-5',
  lg: 'h-14 px-6',
};

export function Button({
  label,
  variant = 'primary',
  size = 'lg',
  loading = false,
  disabled,
  icon,
  className,
  style,
  ...props
}: ButtonProps) {
  const palette = useThemeColors();
  const iconColor =
    variant === 'dark' ? palette.text.inverse : palette.ink;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled || loading}
      className={cx(
        'flex-row items-center justify-center rounded-full',
        sizeClass[size],
        variantClass[variant],
        (disabled || loading) && 'opacity-50',
        className,
      )}
      style={(state) => {
        const pressed = state.pressed && !disabled && !loading ? { opacity: 0.88 } : null;
        const rest = typeof style === 'function' ? style(state) : style;
        return [pressed, rest];
      }}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={iconColor} />
      ) : (
        <View className="flex-row items-center" style={{ gap: 8 }}>
          {icon === 'plus' ? <UiIcon name="plus" size={20} color={iconColor} /> : null}
          <AppText className={cx('font-sans-semibold text-base', labelClass[variant])}>
            {label}
          </AppText>
          {icon === 'arrow' ? <UiIcon name="arrow-right" size={18} color={iconColor} /> : null}
        </View>
      )}
    </Pressable>
  );
}
