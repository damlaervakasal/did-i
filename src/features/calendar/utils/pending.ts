import type { Activity, Completion } from '@/features/activities/types';
import { toDateKey } from '@/utils/dates';

export type PendingEntry = {
  activity: Activity;
  /** The reminder time this activity is expected at, as "HH:MM". */
  time: string;
};

/**
 * A day shows two kinds of thing: what happened, and what was meant to.
 *
 * Only activities with a reminder can be "meant to" — a reminder is the one place the
 * user states a time, and without one there is no expectation to measure a day against.
 * An activity with no reminder is simply absent from a day it wasn't done on, which is
 * the calm reading the product asks for rather than a wall of things left undone.
 */
export function getPendingForDate(
  activities: Activity[],
  dayCompletions: Completion[],
  dateKey: string,
): PendingEntry[] {
  const doneIds = new Set(dayCompletions.map((completion) => completion.activityId));

  return activities
    .filter((activity) => {
      if (!activity.reminder?.enabled || !activity.reminder.time) {
        return false;
      }
      if (doneIds.has(activity.id)) {
        return false;
      }
      // An activity cannot be outstanding on a day that predates it.
      return toDateKey(new Date(activity.createdAt)) <= dateKey;
    })
    .map((activity) => ({ activity, time: activity.reminder!.time }))
    .sort((a, b) => a.time.localeCompare(b.time));
}

/** Past days report what went unlogged; today and later report what is still coming. */
export function isPastDay(dateKey: string, now = new Date()): boolean {
  return dateKey < toDateKey(now);
}
