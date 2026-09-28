import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { AppText } from '@/components/ui/AppText';
import { useT } from '@/i18n';
import { useThemeColors, useTints } from '@/theme/colors';

type Props = {
  /** The chosen time, or null while no reminder is set. */
  time: string | null;
  onPress: () => void;
};

/**
 * Closed by default: a reminder is optional, so the screen offers one line instead of a
 * toggle, a time and a frequency the user has not asked for yet.
 */
export function ReminderRow({ time, onPress }: Props) {
  const t = useT();
  const colors = useThemeColors();
  const tints = useTints();
  const set = time !== null;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={set ? t('newActivity.reminderEveryDay', { time }) : t('newActivity.reminderAdd')}
      onPress={onPress}
      className="flex-row items-center rounded-2xl border border-border bg-surface p-4"
    >
      <View
        className="h-11 w-11 items-center justify-center rounded-2xl"
        style={{ backgroundColor: tints.lavender.background }}
      >
        <Ionicons name="notifications-outline" size={20} color={colors.ink} />
      </View>
      <View className="ml-3 min-w-0 flex-1">
        <AppText className="font-sans-semibold text-[15px]">
          {set ? t('newActivity.reminderEveryDay', { time }) : t('newActivity.reminderAdd')}
        </AppText>
        <AppText variant="caption" className="mt-0.5">
          {set ? t('newActivity.reminderChange') : t('newActivity.reminderDescription')}
        </AppText>
      </View>
      <Ionicons name="chevron-forward" size={18} color={colors.muted} />
    </Pressable>
  );
}
