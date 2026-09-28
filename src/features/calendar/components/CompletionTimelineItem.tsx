import { memo } from 'react';
import { Pressable, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { ActivityIcon } from '@/features/activities/components/ActivityIcon';
import type { Activity, Completion } from '@/features/activities/types';
import { CompletionAttachmentPreview } from '@/features/calendar/components/CompletionAttachmentPreview';
import { formatTime, parseIso } from '@/utils/dates';

type Props = {
  completion: Completion;
  activity?: Activity;
  /** Name to credit in a shared space; omitted for personal activities. */
  completedByName?: string | null;
  onPress: (activityId: string) => void;
};

export const CompletionTimelineItem = memo(function CompletionTimelineItem({
  completion,
  activity,
  completedByName,
  onPress,
}: Props) {
  const time = formatTime(parseIso(completion.completedAt));
  const detail = completedByName
    ? `${completedByName} · ${time}`
    : completion.text?.trim() || null;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${time} ${activity?.title ?? ''}`}
      disabled={!activity}
      onPress={() => activity && onPress(activity.id)}
      className="flex-row items-center py-2"
    >
      <AppText variant="caption" className="w-[46px] text-ink-muted">
        {time}
      </AppText>
      {activity ? (
        <ActivityIcon name={activity.iconName} color={activity.iconColor} size="sm" />
      ) : null}
      <View className="ml-3 min-w-0 flex-1">
        <AppText className="font-sans-semibold" numberOfLines={1}>
          {activity?.title ?? ''}
        </AppText>
        {detail ? (
          <AppText variant="caption" numberOfLines={2} className="mt-0.5">
            {detail}
          </AppText>
        ) : null}
      </View>
      <CompletionAttachmentPreview attachments={completion.attachments ?? []} />
    </Pressable>
  );
});
