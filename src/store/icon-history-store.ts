import { create } from 'zustand';

import { persist, persistConfig } from '@/store/persist';

const MAX_RECENT = 10;

type IconHistoryState = {
  recent: string[];
  pushRecent: (iconName: string) => void;
};

/** People track similar things; the icons they just picked are the best shortcut. */
export const useIconHistoryStore = create<IconHistoryState>()(
  persist(
    (set) => ({
      recent: [],
      pushRecent: (iconName) =>
        set((state) => ({
          recent: [iconName, ...state.recent.filter((item) => item !== iconName)].slice(
            0,
            MAX_RECENT,
          ),
        })),
    }),
    persistConfig('icon-history', {
      version: 1,
      partialize: (state) => ({ recent: state.recent }),
    }),
  ),
);
