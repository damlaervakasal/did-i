import { useCallback, useMemo, useState } from 'react';
import { View } from 'react-native';

import { Screen } from '@/components/layout/Screen';
import {
  getCompletionsByDate,
  getMarkedDates,
} from '@/features/activities/utils/completions';
import { CalendarHeader } from '@/features/calendar/components/CalendarHeader';
import { DayCompletionList } from '@/features/calendar/components/DayCompletionList';
import { MonthCalendar } from '@/features/calendar/components/MonthCalendar';
import { getPendingForDate, isPastDay } from '@/features/calendar/utils/pending';
import { useActivitiesStore } from '@/store/activities-store';
import { useCompletionsStore } from '@/store/completions-store';
import { useActiveSpace } from '@/store/spaces-store';
import { parseIso, toDateKey } from '@/utils/dates';

export function CalendarScreen() {
  const allCompletions = useCompletionsStore((state) => state.items);
  const activities = useActivitiesStore((state) => state.items);
  const activeSpace = useActiveSpace();

  const today = useMemo(() => new Date(), []);
  const [selectedKey, setSelectedKey] = useState(() => toDateKey(today));
  const [month, setMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));

  const activitiesById = useMemo(
    () => new Map(activities.map((item) => [item.id, item])),
    [activities],
  );

  // Calendar follows the active space, the same way Home does.
  const spaceCompletions = useMemo(
    () =>
      allCompletions.filter(
        (completion) => activitiesById.get(completion.activityId)?.spaceId === activeSpace.id,
      ),
    [activeSpace.id, activitiesById, allCompletions],
  );

  const byDate = useMemo(() => getCompletionsByDate(spaceCompletions), [spaceCompletions]);
  const marks = useMemo(() => getMarkedDates(byDate), [byDate]);
  const dayCompletions = useMemo(() => byDate.get(selectedKey) ?? [], [byDate, selectedKey]);
  const selectedDate = useMemo(() => parseIso(`${selectedKey}T00:00:00`), [selectedKey]);

  const spaceActivities = useMemo(
    () => activities.filter((activity) => activity.spaceId === activeSpace.id),
    [activeSpace.id, activities],
  );
  const pending = useMemo(
    () => getPendingForDate(spaceActivities, dayCompletions, selectedKey),
    [dayCompletions, selectedKey, spaceActivities],
  );

  // Selecting a day never navigates: it swaps the content under the grid.
  const handleSelect = useCallback((dateKey: string) => {
    setSelectedKey(dateKey);
  }, []);

  return (
    <Screen scroll edges={['top', 'left', 'right']} contentContainerClassName="pb-36">
      <CalendarHeader />

      <View className="mt-5">
        <MonthCalendar
          month={month}
          selectedKey={selectedKey}
          marks={marks}
          onChangeMonth={setMonth}
          onSelect={handleSelect}
        />
      </View>

      <DayCompletionList
        date={selectedDate}
        completions={dayCompletions}
        pending={pending}
        past={isPastDay(selectedKey, today)}
        activitiesById={activitiesById}
      />
    </Screen>
  );
}
