import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Pressable, TextInput, View, type TextInputProps } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { useThemeColors } from '@/theme/colors';
import { cx } from '@/utils/cx';

type TextFieldProps = TextInputProps & {
  label?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  error?: string;
  containerClassName?: string;
  secureToggle?: boolean;
};

export function TextField({
  label,
  icon,
  error,
  containerClassName,
  secureTextEntry,
  secureToggle = false,
  className,
  ...props
}: TextFieldProps) {
  const colors = useThemeColors();
  const [hidden, setHidden] = useState(secureTextEntry);

  return (
    <View className={containerClassName}>
      {label ? (
        <AppText variant="label" className="mb-2">
          {label}
        </AppText>
      ) : null}
      <View
        className={cx(
          'h-14 flex-row items-center rounded-2xl bg-input px-4',
          error && 'border border-error',
        )}
      >
        {icon ? <Ionicons name={icon} size={18} color={colors.muted} /> : null}
        <TextInput
          placeholderTextColor={colors.inkSubtle}
          className={cx('ml-2 flex-1 font-sans text-base text-ink', className)}
          secureTextEntry={secureToggle ? hidden : secureTextEntry}
          {...props}
        />
        {secureToggle ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={hidden ? 'Show password' : 'Hide password'}
            hitSlop={10}
            onPress={() => setHidden((value) => !value)}
          >
            <Ionicons name={hidden ? 'eye-outline' : 'eye-off-outline'} size={18} color={colors.muted} />
          </Pressable>
        ) : null}
      </View>
      {error ? (
        <AppText variant="caption" className="mt-1.5 text-error">
          {error}
        </AppText>
      ) : null}
    </View>
  );
}
