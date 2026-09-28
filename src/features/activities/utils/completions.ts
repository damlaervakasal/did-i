import type { Completion } from '@/features/activities/types';
import { isToday, parseIso, toDateKey } from '@/utils/dates';

/** Newest first. */
export function completionsFor(completions: Completion[], activityId: string): Completion[] {
  return completions
    .filter((item) => item.activityId === activityId)
    .sort((left, right) => right.completedAt.localeCompare(left.completedAt));
}

export function lastCompletionFor(
  completions: Completion[],
  activityId: string,
): Completion | null {
  let latest: Completion | null = null;
  for (const item of completions) {
    if (item.activityId !== activityId) {
      continue;
    }
    if (!latest || item.completedAt > latest.completedAt) {
      latest = item;
    }
  }
  return latest;
}

export function lastCompletedAt(completions: Completion[], activityId: string): Date | null {
  const latest = lastCompletionFor(completions, activityId);
  return latest ? parseIso(latest.completedAt) : null;
}

export function isDoneToday(completions: Completion[], activityId: string): boolean {
  const last = lastCompletedAt(completions, activityId);
  return Boolean(last && isToday(last));
}

export function hasDetails(completion: Completion): boolean {
  return Boolean(completion.text?.trim() || (completion.attachments?.length ?? 0) > 0);
}

/** Chronological groups for the History screen: newest day first, newest entry first. */
export function groupByDay(completions: Completion[]): Array<{ key: string; items: Completion[] }> {
  const groups = new Map<string, Completion[]>();
  for (const item of completions) {
    const key = item.completedAt.slice(0, 10);
    const bucket = groups.get(key);
    if (bucket) {
      bucket.push(item);
    } else {
      groups.set(key, [item]);
    }
  }
  return [...groups.entries()]
    .sort((left, right) => right[0].localeCompare(left[0]))
    .map(([key, items]) => ({
      key,
      items: items.sort((left, right) => right.completedAt.localeCompare(left.completedAt)),
    }));
}

/** Ascending by time — the order a day is actually lived. */
export function sortCompletionsByTime(items: Completion[]): Completion[] {
  return [...items].sort((left, right) => left.completedAt.localeCompare(right.completedAt));
}

/** Completions bucketed by local date key (YYYY-MM-DD), each bucket time-sorted. */
export function getCompletionsByDate(completions: Completion[]): Map<string, Completion[]> {
  const map = new Map<string, Completion[]>();
  for (const item of completions) {
    const key = toDateKey(parseIso(item.completedAt));
    const bucket = map.get(key);
    if (bucket) {
      bucket.push(item);
    } else {
      map.set(key, [item]);
    }
  }
  for (const [key, items] of map) {
    map.set(key, sortCompletionsByTime(items));
  }
  return map;
}

export function getCompletionCountForDate(
  byDate: Map<string, Completion[]>,
  dateKey: string,
): number {
  return byDate.get(dateKey)?.length ?? 0;
}

/**
 * Dots are presence indicators, not a legend: at most three per day however many
 * completions it holds.
 */
export const MAX_DAY_DOTS = 3;

export function getMarkedDates(byDate: Map<string, Completion[]>): Map<string, number> {
  const marks = new Map<string, number>();
  for (const [key, items] of byDate) {
    marks.set(key, Math.min(items.length, MAX_DAY_DOTS));
  }
  return marks;
}

export type ActivityStats = {
  doneThisMonth: number;
  total: number;
  streakDays: number;
  firstCompletedAt: string | null;
};

/**
 * Small, factual summaries only. Did I? is a memory aid, not a habit tracker, so the
 * streak is reported but never used to pressure anyone.
 */
export function getActivityStats(
  completions: Completion[],
  activityId: string,
  now = new Date(),
): ActivityStats {
  const mine = completionsFor(completions, activityId);
  if (mine.length === 0) {
    return { doneThisMonth: 0, total: 0, streakDays: 0, firstCompletedAt: null };
  }

  const monthPrefix = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const doneThisMonth = mine.filter((item) => item.completedAt.startsWith(monthPrefix)).length;

  const days = new Set(mine.map((item) => toDateKey(parseIso(item.completedAt))));
  let streakDays = 0;
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  // A streak that has not been continued today is still alive until tomorrow.
  if (!days.has(toDateKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (days.has(toDateKey(cursor))) {
    streakDays += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return {
    doneThisMonth,
    total: mine.length,
    streakDays,
    firstCompletedAt: mine[mine.length - 1]?.completedAt ?? null,
  };
}
