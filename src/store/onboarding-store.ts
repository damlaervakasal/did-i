import { create } from 'zustand';

import { persist, persistConfig } from '@/store/persist';

type OnboardingState = {
  completed: boolean;
  complete: () => void;
};

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set) => ({
      completed: false,
      complete: () => set({ completed: true }),
    }),
    persistConfig('onboarding', {
      version: 1,
      partialize: (state) => ({ completed: state.completed }),
    }),
  ),
);
