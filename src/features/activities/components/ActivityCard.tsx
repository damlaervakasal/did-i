import { Pressable, View } from 'react-native';

import { UiIcon } from '@/components/icons/UiIcon';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { ActivityIcon } from '@/features/activities/components/ActivityIcon';
import type { Activity, Completion } from '@/features/activities/types';
import { useT } from '@/i18n';
import { useThemeColors } from '@/theme/colors';
import { formatRelativeDay, isToday, parseIso } from '@/utils/dates';

type ActivityCardProps = {
  activity: Activity;
  lastCompletion?: Completion | null;
  highlighted?: boolean;
  onPress: () => void;
  onComplete: () => void;
  onOptions?: () => void;
};

export function ActivityCard({
  activity,
  lastCompletion,
  highlighted = false,
  onPress,
  onComplete,
  onOptions,
}: ActivityCardProps) {
  const t = useT();
  const colors = useThemeColors();
  const lastDone = lastCompletion ? parseIso(lastCompletion.completedAt) : null;
  const completed = Boolean(lastDone && isToday(lastDone));
  const subtitle = lastDone
    ? formatRelativeDay(lastDone)
    : activity.kind === 'did-i'
      ? t('activity.notLoggedToday')
      : t('activity.notLoggedYet');

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${activity.title}. ${subtitle}`}
      onPress={onPress}
      onLongPress={onOptions}
    >
      <Card
        // A finished item is marked by the check and by losing its lift, not by a
        // green surface: large success fills would outweigh the brand colour.
        variant="surface"
        elevated={!highlighted}
        padded={false}
        className="overflow-hidden rounded-[22px]"
      >
        <View className="min-h-[76px] flex-row items-center px-3.5 py-3">
          <ActivityIcon name={activity.iconName} color={activity.iconColor} />
          <View className="ml-3 min-w-0 flex-1">
            <AppText className="font-sans-semibold text-[16px] leading-5">{activity.title}</AppText>
            <AppText variant="caption" className="mt-0.5">
              {subtitle}
            </AppText>
          </View>
          {completed ? (
            <View className="flex-row items-center">
              <View
                className="h-8 w-8 items-center justify-center rounded-full"
                style={{ backgroundColor: colors.semantic.success }}
              >
            <UiIcon name="check" color={colors.surface} size={16} />
              </View>
              {highlighted && onOptions ? (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={t('activity.options')}
                  hitSlop={8}
                  onPress={onOptions}
                  className="ml-1 h-11 w-8 items-center justify-center"
                >
                  <AppText className="text-[18px] leading-5 text-ink-muted">···</AppText>
                </Pressable>
              ) : null}
            </View>
          ) : (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={t('activity.iDidIt')}
              hitSlop={4}
              onPress={onComplete}
              className="h-9 items-center justify-center rounded-full bg-input px-3.5"
            >
              <AppText className="font-sans-semibold text-[12px] text-ink-muted">
                {t('activity.iDidIt')}
              </AppText>
            </Pressable>
          )}
        </View>
      </Card>
    </Pressable>
  );
}
