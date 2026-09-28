import { TextInput, View, type TextInputProps } from 'react-native';

import { UiIcon } from '@/components/icons/UiIcon';
import { useThemeColors } from '@/theme/colors';
import { cx } from '@/utils/cx';

type SearchBarProps = TextInputProps & {
  containerClassName?: string;
};

export function SearchBar({ containerClassName, className, ...props }: SearchBarProps) {
  const colors = useThemeColors();
  return (
    <View
      className={cx(
        'h-12 flex-row items-center rounded-full bg-input px-4',
        containerClassName,
      )}
    >
      <UiIcon name="search" size={18} color={colors.muted} />
      <TextInput
        placeholderTextColor={colors.inkSubtle}
        className={cx('ml-2 flex-1 font-sans text-base text-ink', className)}
        accessibilityRole="search"
        {...props}
      />
    </View>
  );
}
