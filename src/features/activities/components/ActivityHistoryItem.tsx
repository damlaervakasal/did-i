import { memo } from 'react';
import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import type { Completion } from '@/features/activities/types';
import { CompletionAttachmentPreview } from '@/features/calendar/components/CompletionAttachmentPreview';
import { useThemeColors } from '@/theme/colors';
import { formatHistoryStamp, parseIso } from '@/utils/dates';

type Props = {
  completion: Completion;
  byName?: string | null;
};

/** One completion. Nothing is rendered for details the moment does not have. */
export const ActivityHistoryItem = memo(function ActivityHistoryItem({ completion, byName }: Props) {
  const colors = useThemeColors();
  const stamp = formatHistoryStamp(parseIso(completion.completedAt));
  const attachments = completion.attachments ?? [];

  return (
    <Card className="flex-row items-start">
      <View
        className="h-8 w-8 items-center justify-center rounded-full"
        style={{ backgroundColor: colors.semantic.success }}
      >
        <Ionicons name="checkmark" size={16} color={colors.surface} />
      </View>
      <View className="ml-3 min-w-0 flex-1">
        <AppText className="font-sans-semibold text-[14px]">
          {byName ? `${byName} · ${stamp}` : stamp}
        </AppText>
        {completion.text?.trim() ? (
          <AppText variant="caption" className="mt-1">
            {completion.text}
          </AppText>
        ) : null}
        {attachments.length > 0 ? (
          <View className="mt-2 flex-row items-center">
            <CompletionAttachmentPreview attachments={attachments} />
          </View>
        ) : null}
      </View>
    </Card>
  );
});
