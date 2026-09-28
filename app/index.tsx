import { Redirect } from 'expo-router';

import { useOnboardingStore } from '@/store/onboarding-store';
import { useAuthStore } from '@/store/auth-store';

export default function Index() {
  const completed = useOnboardingStore((state) => state.completed);
  const user = useAuthStore((state) => state.user);
  const initializing = useAuthStore((state) => state.initializing);

  if (!completed) {
    return <Redirect href="/(onboarding)" />;
  }
  if (initializing) {
    return null;
  }
  return <Redirect href={user ? '/(tabs)' : '/(auth)/login'} />;
}
