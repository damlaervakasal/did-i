import { useLocalSearchParams } from 'expo-router';

import { SpaceDetailScreen } from '@/features/spaces/screens/SpaceDetailScreen';

export default function SpaceDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <SpaceDetailScreen id={String(id)} />;
}
