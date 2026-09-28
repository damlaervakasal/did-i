import { Modal, Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/AppText';
import { IconButton } from '@/components/ui/IconButton';
import { ActivityIcon } from '@/features/activities/components/ActivityIcon';
import type { Space } from '@/features/spaces/types';
import { useT } from '@/i18n';
import { useSpacesStore } from '@/store/spaces-store';
import { useThemeColors } from '@/theme/colors';

type SpaceSwitcherSheetProps = {
  visible: boolean;
  onClose: () => void;
};

export function SpaceSwitcherSheet({ visible, onClose }: SpaceSwitcherSheetProps) {
  const t = useT();
  const colors = useThemeColors();
  const insets = useSafeAreaInsets();
  const spaces = useSpacesStore((state) => state.items);
  const members = useSpacesStore((state) => state.members);
  const activeSpaceId = useSpacesStore((state) => state.activeSpaceId);
  const setActiveSpace = useSpacesStore((state) => state.setActiveSpace);

  const subtitleFor = (space: Space) => {
    if (space.type === 'personal') {
      return t('spaces.onlyYou');
    }
    if (space.type === 'private') {
      return t('spaces.privateSpace');
    }
    const count = members.filter((member) => member.spaceId === space.id).length;
    return count === 1
      ? t('spaces.memberCountOne')
      : t('spaces.memberCount', { count });
  };

  const go = (path: '/spaces' | '/spaces/new') => {
    onClose();
    router.push(path);
  };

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
            <AppText variant="heading">{t('spaces.yourSpaces')}</AppText>
            <IconButton icon="close" label={t('common.close')} onPress={onClose} />
          </View>

          <View style={{ gap: 6 }}>
            {spaces.map((space) => {
              const selected = space.id === activeSpaceId;
              return (
                <Pressable
                  key={space.id}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  accessibilityLabel={space.name}
                  onPress={() => {
                    setActiveSpace(space.id);
                    onClose();
                  }}
                  className="min-h-[64px] flex-row items-center rounded-2xl px-2"
                >
                  <ActivityIcon name={space.icon} color={space.color} size="sm" />
                  <View className="ml-3 flex-1">
                    <AppText className="font-sans-semibold">{space.name}</AppText>
                    <AppText variant="caption" className="mt-0.5">
                      {subtitleFor(space)}
                    </AppText>
                  </View>
                  {selected ? (
                    <Ionicons name="checkmark-circle" size={22} color={colors.accent} />
                  ) : null}
                </Pressable>
              );
            })}
          </View>

          <View className="mt-2 h-px bg-border" />

          <Pressable
            accessibilityRole="button"
            onPress={() => go('/spaces/new')}
            className="min-h-[52px] flex-row items-center px-2"
          >
            <Ionicons name="add" size={20} color={colors.ink} />
            <AppText className="ml-3 font-sans-semibold">{t('spaces.createNew')}</AppText>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => go('/spaces')}
            className="min-h-[52px] flex-row items-center px-2"
          >
            <Ionicons name="options-outline" size={20} color={colors.muted} />
            <AppText className="ml-3 text-ink-muted">{t('spaces.manage')}</AppText>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
