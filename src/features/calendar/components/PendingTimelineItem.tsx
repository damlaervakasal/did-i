import { memo } from 'react';
import { Pressable, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { ActivityIcon } from '@/features/activities/components/ActivityIcon';
import type { Activity } from '@/features/activities/types';
import { useThemeColors } from '@/theme/colors';

type Props = {
  activity: Activity;
  /** The reminder time, "HH:MM". */
  time: string;
  onPress: (activityId: string) => void;
};

/**
 * Deliberately the same row as a completion, minus the proof: same time column, same
 * icon tile. What differs is an empty ring where a finished item carries its details —
 * the state is a shape, not a colour, and nothing here scolds.
 */
export const PendingTimelineItem = memo(function PendingTimelineItem({
  activity,
  time,
  onPress,
}: Props) {
  const colors = useThemeColors();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${time} ${activity.title}`}
      onPress={() => onPress(activity.id)}
      className="flex-row items-center py-2"
    >
      <AppText variant="caption" className="w-[46px] text-ink-muted">
        {time}
      </AppText>
      <View className="opacity-60">
        <ActivityIcon name={activity.iconName} color={activity.iconColor} size="sm" />
      </View>
      <View className="ml-3 min-w-0 flex-1">
        <AppText className="font-sans-semibold text-ink-muted" numberOfLines={1}>
          {activity.title}
        </AppText>
      </View>
      <View
        className="ml-2 h-[18px] w-[18px] rounded-full border-2"
        style={{ borderColor: colors.border }}
      />
    </Pressable>
  );
});
