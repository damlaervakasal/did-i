import { useMemo, useState } from 'react';
import { Modal, Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/AppText';
import { IconButton } from '@/components/ui/IconButton';
import { SearchBar } from '@/components/ui/SearchBar';
import { useT } from '@/i18n';
import { useSpacesStore } from '@/store/spaces-store';
import { useThemeColors } from '@/theme/colors';

type InviteMemberSheetProps = {
  visible: boolean;
  spaceId: string;
  spaceName: string;
  onClose: () => void;
};

/**
 * Invites are local records for now — there is no backend to deliver them yet, so a
 * newly invited person shows as pending until real connections exist.
 */
export function InviteMemberSheet({
  visible,
  spaceId,
  spaceName,
  onClose,
}: InviteMemberSheetProps) {
  const t = useT();
  const colors = useThemeColors();
  const insets = useSafeAreaInsets();
  const inviteMember = useSpacesStore((state) => state.inviteMember);
  const members = useSpacesStore((state) => state.members);
  const [query, setQuery] = useState('');

  const alreadyInvited = useMemo(
    () =>
      new Set(
        members.filter((member) => member.spaceId === spaceId).map((member) => member.name.toLowerCase()),
      ),
    [members, spaceId],
  );

  const trimmed = query.trim();
  const canInvite = trimmed.length > 1 && !alreadyInvited.has(trimmed.toLowerCase());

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
            <AppText variant="heading" numberOfLines={1} className="flex-1 pr-2">
              {t('spaces.inviteTo', { name: spaceName })}
            </AppText>
            <IconButton icon="close" label={t('common.close')} onPress={onClose} />
          </View>

          <SearchBar
            value={query}
            onChangeText={setQuery}
            placeholder={t('spaces.searchPeople')}
            accessibilityLabel={t('spaces.searchPeople')}
            autoCapitalize="none"
            autoCorrect={false}
          />

          {canInvite ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={t('spaces.invite')}
              onPress={() => {
                inviteMember(spaceId, trimmed);
                setQuery('');
              }}
              className="mt-4 min-h-[60px] flex-row items-center rounded-2xl bg-input px-4"
            >
              <View className="h-10 w-10 items-center justify-center rounded-full bg-surface">
                <Ionicons name="person-outline" size={18} color={colors.ink} />
              </View>
              <AppText className="ml-3 flex-1 font-sans-semibold" numberOfLines={1}>
                {trimmed}
              </AppText>
              <AppText className="font-sans-semibold text-[13px] text-accent">
                {t('spaces.invite')}
              </AppText>
            </Pressable>
          ) : (
            <AppText muted variant="caption" className="mt-4 text-center">
              {t('spaces.inviteHint')}
            </AppText>
          )}
        </Pressable>
      </Pressable>
    </Modal>
  );
}
