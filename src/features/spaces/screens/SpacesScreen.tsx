import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { Header } from '@/components/layout/Header';
import { Screen } from '@/components/layout/Screen';
import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ActivityIcon } from '@/features/activities/components/ActivityIcon';
import type { Space } from '@/features/spaces/types';
import { useT } from '@/i18n';
import { useActivitiesStore } from '@/store/activities-store';
import { useSpacesStore } from '@/store/spaces-store';
import { useThemeColors } from '@/theme/colors';

export function SpacesScreen() {
  const t = useT();
  const colors = useThemeColors();
  const spaces = useSpacesStore((state) => state.items);
  const members = useSpacesStore((state) => state.members);
  const activities = useActivitiesStore((state) => state.items);

  const subtitleFor = (space: Space) => {
    if (space.type === 'personal') {
      return t('spaces.onlyYou');
    }
    if (space.type === 'private') {
      return t('spaces.privateSpace');
    }
    const count = members.filter((member) => member.spaceId === space.id).length;
    return count === 1 ? t('spaces.memberCountOne') : t('spaces.memberCount', { count });
  };

  return (
    <Screen scroll contentContainerClassName="px-5 pb-10">
      <Header title={t('spaces.title')} showBack />

      <AppText variant="display" className="mt-2">
        {t('spaces.yourSpaces')}
      </AppText>
      <AppText muted className="mt-1">
        {t('spaces.subtitle')}
      </AppText>

      <View className="mt-6" style={{ gap: 10 }}>
        {spaces.map((space) => {
          const count = activities.filter((item) => item.spaceId === space.id).length;
          return (
            <Pressable
              key={space.id}
              accessibilityRole="button"
              accessibilityLabel={space.name}
              onPress={() => router.push(`/spaces/${space.id}`)}
            >
              <Card className="flex-row items-center">
                <ActivityIcon name={space.icon} color={space.color} size="sm" />
                <View className="ml-3 flex-1">
                  <AppText className="font-sans-semibold">{space.name}</AppText>
                  <AppText variant="caption" className="mt-0.5">
                    {subtitleFor(space)}
                    {count > 0
                      ? ` · ${count === 1 ? t('spaces.activityCountOne') : t('spaces.activityCount', { count })}`
                      : ''}
                  </AppText>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.inkSubtle} />
              </Card>
            </Pressable>
          );
        })}
      </View>

      <Button
        label={t('spaces.createNew')}
        icon="plus"
        className="mt-8"
        onPress={() => router.push('/spaces/new')}
      />
    </Screen>
  );
}
