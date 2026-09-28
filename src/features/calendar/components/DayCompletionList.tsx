import { useCallback } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';

import { AppText } from '@/components/ui/AppText';
import type { Activity, Completion } from '@/features/activities/types';
import { CalendarEmptyState } from '@/features/calendar/components/CalendarEmptyState';
import { CompletionTimelineItem } from '@/features/calendar/components/CompletionTimelineItem';
import { PendingTimelineItem } from '@/features/calendar/components/PendingTimelineItem';
import type { PendingEntry } from '@/features/calendar/utils/pending';
import { useT } from '@/i18n';
import { LOCAL_USER_ID, useSpacesStore } from '@/store/spaces-store';
import { formatDayHeading } from '@/utils/dates';

type Props = {
  date: Date;
  completions: Completion[];
  /** Activities expected on this day that have no completion yet. */
  pending: PendingEntry[];
  /** Past days report what went unlogged; today and later, what is still coming. */
  past: boolean;
  activitiesById: Map<string, Activity>;
};

export function DayCompletionList({ date, completions, pending, past, activitiesById }: Props) {
  const t = useT();
  const members = useSpacesStore((state) => state.members);
  const spaces = useSpacesStore((state) => state.items);

  const open = useCallback((activityId: string) => {
    router.push(`/activity/${activityId}`);
  }, []);

  /** Only credit someone when the activity is shared — personal history needs no byline. */
  const creditFor = (completion: Completion) => {
    const activity = activitiesById.get(completion.activityId);
    if (!activity) {
      return null;
    }
    const space = spaces.find((item) => item.id === activity.spaceId);
    if (!space || space.type !== 'shared') {
      return null;
    }
    const by = completion.completedBy;
    if (!by || by === LOCAL_USER_ID) {
      return null;
    }
    return members.find((member) => member.userId === by)?.name ?? null;
  };

  const count = completions.length;

  return (
    <View className="mt-8">
      <View className="flex-row items-baseline justify-between">
        <AppText variant="heading">{formatDayHeading(date)}</AppText>
        {count > 0 ? (
          <AppText variant="caption">
            {count === 1 ? t('calendar.countOne') : t('calendar.count', { count })}
          </AppText>
        ) : null}
      </View>

      {count === 0 && pending.length === 0 ? (
        <CalendarEmptyState />
      ) : (
        <>
          {count > 0 ? (
            <View className="mt-2">
              {completions.map((completion) => (
                <CompletionTimelineItem
                  key={completion.id}
                  completion={completion}
                  activity={activitiesById.get(completion.activityId)}
                  completedByName={creditFor(completion)}
                  onPress={open}
                />
              ))}
            </View>
          ) : null}

          {pending.length > 0 ? (
            <View className={count > 0 ? 'mt-6' : 'mt-2'}>
              <AppText variant="label" className="mb-1 text-ink-muted">
                {past ? t('calendar.notLogged') : t('calendar.upcoming')}
              </AppText>
              {pending.map((entry) => (
                <PendingTimelineItem
                  key={entry.activity.id}
                  activity={entry.activity}
                  time={entry.time}
                  onPress={open}
                />
              ))}
            </View>
          ) : null}
        </>
      )}
    </View>
  );
}
