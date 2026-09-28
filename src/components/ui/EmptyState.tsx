import type { ReactNode } from 'react';
import { View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';

type EmptyStateProps = {
  title: string;
  message: string;
  actionLabel?: string;
  actionIcon?: 'plus';
  onAction?: () => void;
  illustration?: ReactNode;
};

export function EmptyState({
  title,
  message,
  actionLabel,
  actionIcon,
  onAction,
  illustration,
}: EmptyStateProps) {
  return (
    <View className="flex-1 items-center justify-center px-2">
      {illustration ? <View className="mb-6">{illustration}</View> : null}
      <AppText variant="title" className="text-center">
        {title}
      </AppText>
      <AppText muted className="mt-2 text-center">
        {message}
      </AppText>
      {actionLabel && onAction ? (
        <Button
          label={actionLabel.replace(/^\+\s*/, '')}
          icon={actionIcon}
          onPress={onAction}
          className="mt-8 self-stretch"
        />
      ) : null}
    </View>
  );
}
