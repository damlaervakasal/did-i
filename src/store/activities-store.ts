import { create } from 'zustand';

import { normalizeActivity } from '@/features/activities/icons';
import type { Activity } from '@/features/activities/types';
import { persist, persistConfig } from '@/store/persist';

/**
 * Activities only describe what is tracked. Whether something is done, and when, lives
 * in the completions store so every "I did it" stays in history.
 */
type ActivitiesState = {
  items: Activity[];
  addActivity: (activity: Activity) => void;
  updateActivity: (id: string, patch: Partial<Activity>) => void;
  deleteActivity: (id: string) => void;
};

export const useActivitiesStore = create<ActivitiesState>()(
  persist(
    (set) => ({
      items: [],
      addActivity: (activity) =>
        set((state) => ({
          items: [normalizeActivity(activity), ...state.items],
        })),
      updateActivity: (id, patch) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? normalizeActivity({ ...item, ...patch }) : item,
          ),
        })),
      deleteActivity: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        })),
    }),
    persistConfig('activities', {
      version: 1,
      partialize: (state) => ({ items: state.items }),
      // Stored rows may predate a rename or a new field; the same normalizer that
      // guards writes also guards reads, so one old record cannot break the list.
      merge: (persisted, current) => {
        // On a first run there is nothing on disk and `persisted` is undefined.
        const stored = (persisted as { items?: unknown } | undefined)?.items;
        const items = Array.isArray(stored)
          ? stored.map((item) => normalizeActivity(item as never))
          : [];
        return { ...current, items };
      },
    }),
  ),
);
