import { useLocalSearchParams } from 'expo-router';

import { ActivityDetailScreen } from '@/features/activities/screens/ActivityDetailScreen';

export default function ActivityDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <ActivityDetailScreen id={id ?? ''} />;
}
