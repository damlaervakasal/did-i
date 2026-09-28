import { Image, Pressable, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';

import { AppText } from '@/components/ui/AppText';
import { useT } from '@/i18n';
import { useThemeColors } from '@/theme/colors';

type Props = {
  note: string;
  photoUri: string | null;
  onChangeNote: (value: string) => void;
  onChangePhoto: (uri: string | null) => void;
};

/**
 * Describes the thing being tracked, not a time it was done — "the big one by the
 * window", with a photo of which plant that is. Completion details (what happened on a
 * given day) remain a separate flow on the completion itself.
 */
export function ActivityNoteField({ note, photoUri, onChangeNote, onChangePhoto }: Props) {
  const t = useT();
  const colors = useThemeColors();

  const pickPhoto = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.8,
    });
    const asset = result.canceled ? null : result.assets[0];
    if (asset) {
      onChangePhoto(asset.uri);
    }
  };

  return (
    <View>
      <TextInput
        value={note}
        onChangeText={onChangeNote}
        placeholder={t('newActivity.notePlaceholder')}
        placeholderTextColor={colors.muted}
        accessibilityLabel={t('newActivity.noteLabel')}
        multiline
        className="min-h-[88px] rounded-2xl border border-border bg-surface p-4 font-sans text-base text-ink"
        style={{ textAlignVertical: 'top' }}
      />

      {photoUri ? (
        <View className="mt-3 self-start">
          <Image
            source={{ uri: photoUri }}
            resizeMode="cover"
            style={{ width: 88, height: 88, borderRadius: 18 }}
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('newActivity.photoRemove')}
            hitSlop={8}
            onPress={() => onChangePhoto(null)}
            className="absolute -right-2 -top-2 h-7 w-7 items-center justify-center rounded-full bg-ink"
          >
            <Ionicons name="close" size={14} color={colors.surface} />
          </Pressable>
        </View>
      ) : (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('newActivity.photoAdd')}
          onPress={pickPhoto}
          className="mt-3 h-11 flex-row items-center self-start rounded-full bg-input px-4"
        >
          <Ionicons name="image-outline" size={17} color={colors.ink} />
          <AppText className="ml-2 font-sans-semibold text-[14px]">
            {t('newActivity.photoAdd')}
          </AppText>
        </Pressable>
      )}
    </View>
  );
}
