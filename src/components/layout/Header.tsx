import type { ReactNode } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { IconButton } from '@/components/ui/IconButton';
import { useT } from '@/i18n';

type HeaderProps = {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  left?: ReactNode;
  right?: ReactNode;
};

export function Header({ title, subtitle, showBack = false, onBack, left, right }: HeaderProps) {
  const t = useT();
  return (
    <View className="flex-row items-center justify-between pb-3">
      <View className="min-w-[44px] flex-row items-center">
        {left ??
          (showBack ? (
            <IconButton
              icon="chevron-back"
              label={t('common.goBack')}
              onPress={onBack ?? (() => router.back())}
            />
          ) : null)}
      </View>
      <View className="flex-1 items-center px-2">
        {title ? (
          <AppText variant="heading" className="text-center">
            {title}
          </AppText>
        ) : null}
        {subtitle ? (
          <AppText variant="caption" className="text-center">
            {subtitle}
          </AppText>
        ) : null}
      </View>
      <View className="min-w-[44px] items-end">{right}</View>
    </View>
  );
}

export function HeaderCloseButton({ onPress }: { onPress?: () => void }) {
  const t = useT();
  return (
    <IconButton
      icon="close"
      label={t('common.close')}
      onPress={onPress ?? (() => router.back())}
    />
  );
}

export function HeaderIcon({
  name,
  label,
  onPress,
}: {
  name: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
}) {
  return <IconButton icon={name} label={label} onPress={onPress} />;
}
