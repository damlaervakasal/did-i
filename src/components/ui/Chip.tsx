import { Pressable, type PressableProps } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { cx } from '@/utils/cx';

type ChipProps = PressableProps & {
  label: string;
  selected?: boolean;
  tone?: 'dark' | 'lavender';
  variant?: 'outline' | 'plain';
};

export function Chip({
  label,
  selected = false,
  tone = 'dark',
  variant = 'outline',
  className,
  ...props
}: ChipProps) {
  const selectedClass = tone === 'lavender' ? 'bg-lavender border-lavender' : 'bg-ink border-ink';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={label}
      className={cx(
        'h-10 min-w-[44px] items-center justify-center rounded-full px-4',
        selected
          ? selectedClass
          : variant === 'outline'
            ? 'border border-border bg-card'
            : 'border border-transparent bg-input',
        className,
      )}
      {...props}
    >
      <AppText
        className={cx(
          'font-sans-semibold text-sm',
          selected ? 'text-on-ink' : 'text-ink',
        )}
      >
        {label}
      </AppText>
    </Pressable>
  );
}
