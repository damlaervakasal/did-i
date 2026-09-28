import { Pressable } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { useT } from '@/i18n';
import { cx } from '@/utils/cx';

type DoneButtonProps = {
  onPress: () => void;
  compact?: boolean;
};

export function DoneButton({ onPress, compact = true }: DoneButtonProps) {
  const t = useT();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t('activity.iDidIt')}
      hitSlop={4}
      onPress={onPress}
      className={cx(
        'min-h-[36px] items-center justify-center rounded-full bg-input',
        compact ? 'px-3.5' : 'h-12 px-5',
      )}
    >
      <AppText className="font-sans-semibold text-xs text-ink-muted">{t('activity.iDidIt')}</AppText>
    </Pressable>
  );
}
