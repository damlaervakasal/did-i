import { Pressable, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';

type SectionHeaderProps = {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function SectionHeader({ title, actionLabel, onAction }: SectionHeaderProps) {
  return (
    <View className="flex-row items-center justify-between">
      <AppText variant="label" className="text-ink-muted">
        {title}
      </AppText>
      {actionLabel && onAction ? (
        <Pressable accessibilityRole="button" accessibilityLabel={actionLabel} onPress={onAction}>
          <AppText className="font-sans-semibold text-sm text-ink">{actionLabel}</AppText>
        </Pressable>
      ) : null}
    </View>
  );
}
