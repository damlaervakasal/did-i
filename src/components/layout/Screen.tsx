import type { ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
  type ScrollViewProps,
  type ViewProps,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useThemeColors } from '@/theme/colors';
import { cx } from '@/utils/cx';

type ScreenProps = ViewProps & {
  children: ReactNode;
  scroll?: boolean;
  padded?: boolean;
  edges?: Array<'top' | 'right' | 'bottom' | 'left'>;
  keyboard?: boolean;
  contentContainerClassName?: string;
  scrollProps?: ScrollViewProps;
};

export function Screen({
  children,
  scroll = false,
  padded = true,
  edges = ['top', 'left', 'right'],
  keyboard = false,
  className,
  contentContainerClassName,
  scrollProps,
  style,
  ...props
}: ScreenProps) {
  const colors = useThemeColors();
  const body = scroll ? (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      contentContainerClassName={cx(
        padded && 'px-5 pb-8',
        contentContainerClassName,
      )}
      {...scrollProps}
    >
      {children}
    </ScrollView>
  ) : (
    <View className={cx('flex-1', padded && 'px-5', contentContainerClassName)}>{children}</View>
  );

  const wrapped = keyboard ? (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {body}
    </KeyboardAvoidingView>
  ) : (
    body
  );

  return (
    <SafeAreaView
      edges={edges}
      className={cx('flex-1 bg-background', className)}
      style={[{ backgroundColor: colors.background }, style]}
      {...props}
    >
      {wrapped}
    </SafeAreaView>
  );
}
