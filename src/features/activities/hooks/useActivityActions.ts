import { randomUUID } from 'expo-crypto';
import { useEffect, useState } from 'react';

import type { MascotPose } from '@/constants/assets';
import type { Completion } from '@/features/activities/types';
import { isDoneToday } from '@/features/activities/utils/completions';
import { useT } from '@/i18n';
import { useActivitiesStore } from '@/store/activities-store';
import { useCompletionsStore } from '@/store/completions-store';
import { formatTime } from '@/utils/dates';

type Celebration = {
  title: string;
  subtitle: string;
  pose: MascotPose;
};

type Toast = {
  message: string;
  timestamp: string;
  activityId: string;
  completionId: string;
  pose: MascotPose;
};

export function useActivityActions() {
  const t = useT();
  const items = useActivitiesStore((state) => state.items);
  const deleteActivityInStore = useActivitiesStore((state) => state.deleteActivity);
  const completions = useCompletionsStore((state) => state.items);
  const addCompletion = useCompletionsStore((state) => state.addCompletion);
  const removeCompletion = useCompletionsStore((state) => state.removeCompletion);
  const removeCompletionsForActivity = useCompletionsStore((state) => state.removeForActivity);
  const [celebration, setCelebration] = useState<Celebration | null>(null);
  const [toast, setToast] = useState<Toast | null>(null);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  useEffect(() => {
    if (!celebration) {
      return;
    }
    const timer = setTimeout(() => setCelebration(null), 1800);
    return () => clearTimeout(timer);
  }, [celebration]);

  useEffect(() => {
    if (!toast) {
      return;
    }
    const timer = setTimeout(() => {
      setToast(null);
      setHighlightedId(null);
    }, 4500);
    return () => clearTimeout(timer);
  }, [toast]);

  /** Records the moment and returns it, so the caller can offer to add details to it. */
  const markDone = (activityId: string): Completion | null => {
    const activity = items.find((item) => item.id === activityId);
    if (!activity) {
      return null;
    }
    const now = new Date();
    const completion: Completion = {
      id: randomUUID(),
      activityId,
      completedAt: now.toISOString(),
      completedBy: null,
    };

    // Read before adding: the moment is judged against how the day looked a second ago.
    const isFirstEver = !completions.some((item) => item.activityId === activityId);
    const wasWaiting = activity.kind === 'did-i' && !isDoneToday(completions, activityId);
    const othersWaiting = items.some(
      (item) =>
        item.id !== activityId &&
        item.spaceId === activity.spaceId &&
        item.kind === 'did-i' &&
        !isDoneToday(completions, item.id),
    );
    const clearedTheDay = wasWaiting && !othersWaiting;

    const moment: { pose: MascotPose; title: string } = clearedTheDay
      ? { pose: 'excited', title: t('activity.allDoneCelebration') }
      : isFirstEver
        ? { pose: 'love', title: t('activity.firstTime') }
        : { pose: 'happy', title: t('activity.youDidIt') };

    addCompletion(completion);
    setHighlightedId(activityId);
    setCelebration({
      title: moment.title,
      subtitle: `${activity.title} · ${formatTime(now)}`,
      pose: moment.pose,
    });
    setToast({
      message: activity.confirmationLabel,
      timestamp: t('dates.todayTime', { time: formatTime(now) }),
      activityId,
      completionId: completion.id,
      pose: moment.pose,
    });
    return completion;
  };

  const undo = () => {
    if (!toast) {
      return;
    }
    removeCompletion(toast.completionId);
    setToast(null);
    setHighlightedId(null);
    setCelebration(null);
  };

  const deleteActivity = (activityId: string) => {
    deleteActivityInStore(activityId);
    removeCompletionsForActivity(activityId);
    if (toast?.activityId === activityId) {
      setToast(null);
    }
    if (highlightedId === activityId) {
      setHighlightedId(null);
    }
  };

  return {
    items,
    completions,
    celebration,
    toast,
    highlightedId,
    markDone,
    undo,
    deleteActivity,
    dismissCelebration: () => setCelebration(null),
  };
}
