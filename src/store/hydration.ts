import { useEffect, useState } from 'react';

import { useActivitiesStore } from '@/store/activities-store';
import { useCompletionsStore } from '@/store/completions-store';
import { useIconHistoryStore } from '@/store/icon-history-store';
import { useOnboardingStore } from '@/store/onboarding-store';
import { usePreferencesStore } from '@/store/preferences-store';
import { useSpacesStore } from '@/store/spaces-store';

/** Beyond this, start anyway rather than leave the user looking at a splash screen. */
const HYDRATION_TIMEOUT_MS = 3000;

/** Every store that reads from disk. Reading happens asynchronously. */
const PERSISTED = [
  useActivitiesStore,
  useCompletionsStore,
  useIconHistoryStore,
  useOnboardingStore,
  usePreferencesStore,
  useSpacesStore,
] as const;

/**
 * Routing asks "has onboarding been completed?" on the very first frame. Until the
 * stores have read from disk that answer is the default — `false` — which would send a
 * returning user back through onboarding before the real value arrived a tick later.
 * So the app waits here, behind the splash screen, rather than flashing the wrong screen.
 */
export function useStoresHydrated(): boolean {
  const [hydrated, setHydrated] = useState(() =>
    PERSISTED.every((store) => store.persist.hasHydrated()),
  );

  useEffect(() => {
    if (hydrated) {
      return;
    }
    const check = () => {
      if (PERSISTED.every((store) => store.persist.hasHydrated())) {
        setHydrated(true);
      }
    };
    const unsubscribes = PERSISTED.map((store) => store.persist.onFinishHydration(check));
    check();
    // If a read fails, zustand never marks that store hydrated. Starting with defaults
    // is a far better outcome than holding the splash screen forever.
    const fallback = setTimeout(() => setHydrated(true), HYDRATION_TIMEOUT_MS);
    return () => {
      clearTimeout(fallback);
      unsubscribes.forEach((unsubscribe) => unsubscribe());
    };
  }, [hydrated]);

  return hydrated;
}
