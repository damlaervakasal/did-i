import { useEffect, useState } from 'react';
import { Image, Modal, Pressable, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { IconButton } from '@/components/ui/IconButton';
import type { CompletionAttachment } from '@/features/activities/types';
import { useT } from '@/i18n';
import { useThemeColors } from '@/theme/colors';

type Props = {
  visible: boolean;
  /** The completion this detail belongs to; already saved before the sheet opens. */
  completionId: string | null;
  onSave: (completionId: string, text: string, attachments: CompletionAttachment[]) => void;
  onClose: () => void;
};

/**
 * Details are always optional and always come *after* the completion is recorded, so
 * closing this sheet never loses the fact that the thing was done.
 */
export function AddCompletionDetailsSheet({ visible, completionId, onSave, onClose }: Props) {
  const t = useT();
  const colors = useThemeColors();
  const insets = useSafeAreaInsets();
  const [text, setText] = useState('');
  const [photos, setPhotos] = useState<CompletionAttachment[]>([]);

  useEffect(() => {
    if (visible) {
      setText('');
      setPhotos([]);
    }
  }, [visible]);

  const pickPhoto = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.8,
    });
    const asset = result.canceled ? null : result.assets[0];
    if (!asset) {
      return;
    }
    setPhotos((current) => [
      ...current,
      { id: `photo-${Date.now()}`, type: 'photo', uri: asset.uri },
    ]);
  };

  const canSave = text.trim().length > 0 || photos.length > 0;

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable className="flex-1 justify-end bg-overlay" onPress={onClose}>
        <Pressable
          className="overflow-hidden rounded-t-[28px] bg-surface px-5 pt-3"
          style={{ paddingBottom: Math.max(insets.bottom, 20) }}
          onPress={(event) => event.stopPropagation()}
        >
          <View className="mb-3 items-center">
            <View className="h-1.5 w-12 rounded-full bg-border" />
          </View>
          <View className="mb-4 flex-row items-center justify-between">
            <AppText variant="heading" className="flex-1 pr-2">
              {t('activity.detailsPrompt')}
            </AppText>
            <IconButton icon="close" label={t('common.close')} onPress={onClose} />
          </View>

          <TextInput
            value={text}
            onChangeText={setText}
            placeholder={t('activity.detailsPlaceholder')}
            placeholderTextColor={colors.muted}
            accessibilityLabel={t('activity.detailsPlaceholder')}
            multiline
            className="min-h-[96px] rounded-2xl bg-input p-4 font-sans text-base text-ink"
            style={{ textAlignVertical: 'top' }}
          />

          {photos.length > 0 ? (
            <View className="mt-3 flex-row flex-wrap" style={{ gap: 8 }}>
              {photos.map((photo) => (
                <View key={photo.id}>
                  <Image
                    source={{ uri: photo.uri }}
                    resizeMode="cover"
                    style={{ width: 64, height: 64, borderRadius: 14 }}
                  />
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={t('common.dismiss')}
                    hitSlop={8}
                    onPress={() =>
                      setPhotos((current) => current.filter((item) => item.id !== photo.id))
                    }
                    className="absolute -right-1.5 -top-1.5 h-6 w-6 items-center justify-center rounded-full bg-ink"
                  >
                    <Ionicons name="close" size={13} color={colors.surface} />
                  </Pressable>
                </View>
              ))}
            </View>
          ) : null}

          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('activity.addPhoto')}
            onPress={pickPhoto}
            className="mt-4 h-12 flex-row items-center self-start rounded-full bg-input px-4"
          >
            <Ionicons name="camera-outline" size={18} color={colors.ink} />
            <AppText className="ml-2 font-sans-semibold text-[14px]">
              {t('activity.addPhoto')}
            </AppText>
          </Pressable>

          <Button
            label={t('activity.saveDetails')}
            variant="dark"
            className="mt-6"
            disabled={!canSave}
            onPress={() => {
              if (completionId) {
                onSave(completionId, text.trim(), photos);
              }
              onClose();
            }}
          />
        </Pressable>
      </Pressable>
    </Modal>
  );
}
