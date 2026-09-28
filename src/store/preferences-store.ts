import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type Locale = 'en' | 'tr';
export type Appearance = 'light' | 'dark';

type PreferencesState = {
  locale: Locale;
  appearance: Appearance;
  setLocale: (locale: Locale) => void;
  setAppearance: (appearance: Appearance) => void;
};

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      locale: 'en',
      appearance: 'light',
      setLocale: (locale) => set({ locale }),
      setAppearance: (appearance) => set({ appearance }),
    }),
    {
      name: 'did-i-preferences',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
