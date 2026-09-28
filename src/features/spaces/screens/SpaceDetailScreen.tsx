import { useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { Header } from '@/components/layout/Header';
import { Screen } from '@/components/layout/Screen';
import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ActivityIcon } from '@/features/activities/components/ActivityIcon';
import { lastCompletedAt } from '@/features/activities/utils/completions';
import { InviteMemberSheet } from '@/features/spaces/components/InviteMemberSheet';
import { canManageMembers } from '@/features/spaces/types';
import { useT } from '@/i18n';
import { useActivitiesStore } from '@/store/activities-store';
import { useCompletionsStore } from '@/store/completions-store';
import { useCurrentRole, useSpaceMembers, useSpacesStore } from '@/store/spaces-store';
import { useThemeColors } from '@/theme/colors';
import { formatRelativeDay } from '@/utils/dates';

type SpaceDetailScreenProps = {
  id: string;
};

export function SpaceDetailScreen({ id }: SpaceDetailScreenProps) {
  const t = useT();
  const colors = useThemeColors();
  const spaces = useSpacesStore((state) => state.items);
  const setActiveSpace = useSpacesStore((state) => state.setActiveSpace);
  const members = useSpaceMembers(id);
  const role = useCurrentRole(id);
  const activities = useActivitiesStore((state) => state.items);
  const completions = useCompletionsStore((state) => state.items);
  const [inviteOpen, setInviteOpen] = useState(false);

  const space = spaces.find((item) => item.id === id);
  const spaceActivities = useMemo(
    () => activities.filter((item) => item.spaceId === id),
    [activities, id],
  );

  if (!space) {
    return (
      <Screen>
        <Header title={t('spaces.title')} showBack />
        <AppText muted>{t('spaces.missing')}</AppText>
      </Screen>
    );
  }

  const shared = space.type === 'shared';

  return (
    <Screen scroll contentContainerClassName="px-5 pb-10">
      <Header title="" showBack />

      <View className="items-center pt-2">
        <ActivityIcon name={space.icon} color={space.color} size="lg" />
        <AppText variant="title" className="mt-4 text-center">
          {space.name}
        </AppText>
        <AppText muted className="mt-1">
          {space.type === 'personal'
            ? t('spaces.onlyYou')
            : shared
              ? members.length === 1
                ? t('spaces.memberCountOne')
                : t('spaces.memberCount', { count: members.length })
              : t('spaces.privateSpace')}
        </AppText>
      </View>

      {shared && canManageMembers(role) ? (
        <Button
          label={t('spaces.invite')}
          variant="soft"
          className="mt-6"
          onPress={() => setInviteOpen(true)}
        />
      ) : null}

      {shared ? (
        <View className="mt-8">
          <SectionHeader title={t('spaces.members')} />
          <View className="mt-3" style={{ gap: 8 }}>
            {members.length === 0 ? (
              <Card>
                <AppText muted>{t('spaces.noMembers')}</AppText>
              </Card>
            ) : (
              members.map((member) => (
                <Card key={member.userId} className="flex-row items-center">
                  <View className="h-10 w-10 items-center justify-center rounded-full bg-input">
                    <Ionicons name="person-outline" size={18} color={colors.ink} />
                  </View>
                  <View className="ml-3 flex-1">
                    <AppText className="font-sans-semibold">{member.name}</AppText>
                    <AppText variant="caption" className="mt-0.5">
                      {member.pending
                        ? t('spaces.pendingInvite')
                        : t(`spaces.role.${member.role}`)}
                    </AppText>
                  </View>
                </Card>
              ))
            )}
          </View>
        </View>
      ) : null}

      <View className="mt-8">
        <SectionHeader title={t('spaces.activities')} />
        <View className="mt-3" style={{ gap: 8 }}>
          {spaceActivities.length === 0 ? (
            <Card>
              <AppText muted>{t('spaces.noActivities')}</AppText>
            </Card>
          ) : (
            spaceActivities.map((activity) => {
              const last = lastCompletedAt(completions, activity.id);
              return (
                <Pressable
                  key={activity.id}
                  accessibilityRole="button"
                  accessibilityLabel={activity.title}
                  onPress={() => router.push(`/activity/${activity.id}`)}
                >
                  <Card className="flex-row items-center">
                    <ActivityIcon name={activity.iconName} color={activity.iconColor} size="sm" />
                    <View className="ml-3 flex-1">
                      <AppText className="font-sans-semibold">{activity.title}</AppText>
                      <AppText variant="caption" className="mt-0.5">
                        {last ? formatRelativeDay(last) : t('activity.notLoggedYet')}
                      </AppText>
                    </View>
                    <Ionicons name="chevron-forward" size={18} color={colors.inkSubtle} />
                  </Card>
                </Pressable>
              );
            })
          )}
        </View>
      </View>

      <Button
        label={t('spaces.openInHome')}
        variant="dark"
        className="mt-8"
        onPress={() => {
          setActiveSpace(space.id);
          router.replace('/(tabs)');
        }}
      />

      <InviteMemberSheet
        visible={inviteOpen}
        spaceId={space.id}
        spaceName={space.name}
        onClose={() => setInviteOpen(false)}
      />
    </Screen>
  );
}
