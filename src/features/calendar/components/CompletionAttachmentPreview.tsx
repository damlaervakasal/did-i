import { memo } from 'react';
import { Image, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { AppText } from '@/components/ui/AppText';
import type { CompletionAttachment } from '@/features/activities/types';
import { useThemeColors } from '@/theme/colors';
import { formatDuration } from '@/utils/dates';

type Props = {
  attachments: CompletionAttachment[];
};

/** Compact presence of a completion's media — the full experience lives in the detail screen. */
export const CompletionAttachmentPreview = memo(function CompletionAttachmentPreview({
  attachments,
}: Props) {
  const colors = useThemeColors();
  const photos = attachments.filter((item) => item.type === 'photo');
  const audio = attachments.find((item) => item.type === 'audio');

  if (photos.length === 0 && !audio) {
    return null;
  }

  if (photos.length > 0) {
    const [first] = photos;
    return (
      <View className="ml-3">
        <View className="h-12 w-12 overflow-hidden rounded-xl bg-input">
          {first?.uri ? (
            <Image source={{ uri: first.uri }} resizeMode="cover" style={{ width: 48, height: 48 }} />
          ) : (
            <View className="flex-1 items-center justify-center">
              <Ionicons name="image-outline" size={18} color={colors.muted} />
            </View>
          )}
        </View>
        {photos.length > 1 ? (
          <View className="absolute -bottom-1 -right-1 rounded-full bg-ink px-1.5 py-0.5">
            <AppText className="text-[10px] font-sans-semibold text-on-ink">
              +{photos.length - 1}
            </AppText>
          </View>
        ) : null}
      </View>
    );
  }

  return (
    <View className="ml-3 h-9 flex-row items-center rounded-full bg-lavender px-2.5">
      <Ionicons name="play" size={13} color={colors.ink} />
      <AppText className="ml-1.5 text-[12px] font-sans-semibold">
        {formatDuration(audio?.duration ?? 0)}
      </AppText>
    </View>
  );
});
