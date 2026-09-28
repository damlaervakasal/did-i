import { View } from 'react-native';

import { ActivityCard } from '@/features/activities/components/ActivityCard';
import { SwipeableActivityRow } from '@/features/activities/components/SwipeableActivityRow';
import type { Activity, Completion } from '@/features/activities/types';
import { lastCompletionFor } from '@/features/activities/utils/completions';

type ActivityListProps = {
  activities: Activity[];
  completions: Completion[];
  highlightedId?: string | null;
  onOpen: (activity: Activity) => void;
  onComplete: (activity: Activity) => void;
  onOptions?: (activity: Activity) => void;
  onEdit?: (activity: Activity) => void;
  onDelete?: (activity: Activity) => void;
};

export function ActivityList({
  activities,
  completions,
  highlightedId,
  onOpen,
  onComplete,
  onOptions,
  onEdit,
  onDelete,
}: ActivityListProps) {
  return (
    <View style={{ gap: 10 }}>
      {activities.map((activity) => {
        const card = (
          <ActivityCard
            activity={activity}
            lastCompletion={lastCompletionFor(completions, activity.id)}
            highlighted={highlightedId === activity.id}
            onPress={() => onOpen(activity)}
            onComplete={() => onComplete(activity)}
            onOptions={() => onOptions?.(activity)}
          />
        );

        if (!onEdit || !onDelete) {
          return <View key={activity.id}>{card}</View>;
        }

        return (
          <SwipeableActivityRow
            key={activity.id}
            onEdit={() => onEdit(activity)}
            onDelete={() => onDelete(activity)}
          >
            {card}
          </SwipeableActivityRow>
        );
      })}
    </View>
  );
}
