import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Modal, Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';

import { UiIcon } from '@/components/icons/UiIcon';
import { AppText } from '@/components/ui/AppText';
import { IconButton } from '@/components/ui/IconButton';
import { useT } from '@/i18n';
import { useThemeColors, useTints, type TintName } from '@/theme/colors';
import { cx } from '@/utils/cx';

type CreateSheetProps = {
  visible: boolean;
  onClose: () => void;
};

/**
 * A shortcut, not a step: both rows land on the same Add Activity screen with the mode
 * already chosen. The glyphs and tints match the tracking cards there, so the card you
 * tapped here is the card you see selected on arrival.
 */
export function CreateSheet({ visible, onClose }: CreateSheetProps) {
  const t = useT();
  const insets = useSafeAreaInsets();
  const [pressedKey, setPressedKey] = useState<string | null>(null);

  const open = (type: 'did-i' | 'last-time') => {
    onClose();
    router.push({ pathname: '/activity/new', params: { type } });
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable className="flex-1 justify-end bg-overlay" onPress={onClose}>
        <Pressable
          className="rounded-t-[28px] bg-surface px-5 pt-3"
          style={{ paddingBottom: Math.max(insets.bottom, 16) + 8 }}
          onPress={(event) => event.stopPropagation()}
        >
          <View className="mb-3 items-center">
            <View className="h-1.5 w-12 rounded-full bg-border" />
          </View>
          <View className="mb-4 flex-row items-center justify-between">
            <AppText variant="heading">{t('create.title')}</AppText>
            <IconButton icon="close" label={t('common.close')} onPress={onClose} />
          </View>

          <View style={{ gap: 12 }}>
            <CreateRow
              rowKey="did-i"
              icon="checkmark-circle-outline"
              tint="lavender"
              title={t('newActivity.didIQuestion')}
              subtitle={t('create.didISubtitle')}
              pressedKey={pressedKey}
              setPressedKey={setPressedKey}
              onPress={() => open('did-i')}
            />
            <CreateRow
              rowKey="last-time"
              icon="time-outline"
              tint="butter"
              title={t('newActivity.lastTimeQuestion')}
              subtitle={t('create.lastTimeSubtitle')}
              pressedKey={pressedKey}
              setPressedKey={setPressedKey}
              onPress={() => open('last-time')}
            />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

function CreateRow({
  rowKey,
  icon,
  tint,
  title,
  subtitle,
  pressedKey,
  setPressedKey,
  onPress,
}: {
  rowKey: string;
  icon: keyof typeof Ionicons.glyphMap;
  tint: TintName;
  title: string;
  subtitle: string;
  pressedKey: string | null;
  setPressedKey: (key: string | null) => void;
  onPress: () => void;
}) {
  const colors = useThemeColors();
  const tints = useTints();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${subtitle}`}
      onPress={onPress}
      // NativeWind owns `style` on a className'd component, so the pressed state is
      // tracked here and expressed as a class like everywhere else in the app.
      onPressIn={() => setPressedKey(rowKey)}
      onPressOut={() => setPressedKey(null)}
      // A quiet warm fill rather than an outline: the sheet is already soft white, and
      // the colour system asks for hierarchy from background, not heavy borders.
      className={cx(
        'flex-row items-center rounded-3xl bg-input p-4',
        pressedKey === rowKey && 'opacity-70',
      )}
    >
      <View
        className="h-12 w-12 items-center justify-center rounded-2xl"
        style={{ backgroundColor: tints[tint].background }}
      >
        <Ionicons name={icon} size={22} color={colors.ink} />
      </View>
      <View className="ml-3 min-w-0 flex-1 pr-2">
        <AppText className="font-sans-bold text-[16px] leading-5">{title}</AppText>
        <AppText variant="caption" className="mt-1">
          {subtitle}
        </AppText>
      </View>
      <UiIcon name="chevron-right" size={18} color={colors.muted} />
    </Pressable>
  );
}
