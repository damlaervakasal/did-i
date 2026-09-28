import { create } from 'zustand';

export type HomeFilter = 'all' | 'did-i' | 'last-time';

type UiState = {
  homeFilter: HomeFilter;
  homeShowCompleted: boolean;
  createSheetOpen: boolean;
  setHomeFilter: (filter: HomeFilter) => void;
  setHomeShowCompleted: (show: boolean) => void;
  setCreateSheetOpen: (open: boolean) => void;
};

export const useUiStore = create<UiState>((set) => ({
  homeFilter: 'all',
  homeShowCompleted: true,
  createSheetOpen: false,
  setHomeFilter: (homeFilter) => set({ homeFilter }),
  setHomeShowCompleted: (homeShowCompleted) => set({ homeShowCompleted }),
  setCreateSheetOpen: (createSheetOpen) => set({ createSheetOpen }),
}));
