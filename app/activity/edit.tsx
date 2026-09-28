import { useLocalSearchParams } from 'expo-router';

import { NewActivityScreen } from '@/features/activities/screens/NewActivityScreen';

export default function EditActivityRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <NewActivityScreen activityId={id ?? ''} />;
}
