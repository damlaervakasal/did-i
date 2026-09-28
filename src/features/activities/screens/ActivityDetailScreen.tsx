import { useMemo, useState } from 'react';
import { Pressable, Switch, View } from 'react-native';
import { router } from 'expo-router';

import { Header, HeaderIcon } from '@/components/layout/Header';
import { Screen } from '@/components/layout/Screen';
import { CloudMascot } from '@/components/mascot/CloudMascot';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import {
  ActivityDetailTabs,
  type DetailTab,
} from '@/features/activities/components/ActivityDetailTabs';
import { ActivityHistoryItem } from '@/features/activities/components/ActivityHistoryItem';
import { ActivityIcon } from '@/features/activities/components/ActivityIcon';
import { ActivityOptionsSheet } from '@/features/activities/components/ActivityOptionsSheet';
import { ActivityOverview } from '@/features/activities/components/ActivityOverview';
import { AddCompletionDetailsSheet } from '@/features/activities/components/AddCompletionDetailsSheet';
import { useActivityActions } from '@/features/activities/hooks/useActivityActions';
import { completionsFor, getActivityStats } from '@/features/activities/utils/completions';
import { useT } from '@/i18n';
import { useActivitiesStore } from '@/store/activities-store';
import { useCompletionsStore } from '@/store/completions-store';
import { LOCAL_USER_ID, useSpacesStore } from '@/store/spaces-store';

type ActivityDetailScreenProps = {
  id: string;
};

const PAGE_SIZE = 10;

export function ActivityDetailScreen({ id }: ActivityDetailScreenProps) {
  const t = useT();
  const items = useActivitiesStore((state) => state.items);
  const updateActivity = useActivitiesStore((state) => state.updateActivity);
  const allCompletions = useCompletionsStore((state) => state.items);
  const addDetails = useCompletionsStore((state) => state.addDetails);
  const spaces = useSpacesStore((state) => state.items);
  const members = useSpacesStore((state) => state.members);
  const { markDone, deleteActivity } = useActivityActions();

  const [tab, setTab] = useState<DetailTab>('overview');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [optionsOpen, setOptionsOpen] = useState(false);
  const [detailsFor, setDetailsFor] = useState<string | null>(null);

  const activity = items.find((item) => item.id === id);
  const history = useMemo(() => completionsFor(allCompletions, id), [allCompletions, id]);
  const stats = useMemo(() => getActivityStats(allCompletions, id), [allCompletions, id]);

  if (!activity) {
    return (
      <Screen>
        <Header title={t('activity.titleFallback')} showBack />
        <View className="mt-10 items-center">
          <CloudMascot pose="thinking" size="md" />
          <AppText muted className="mt-4 text-center">
            {t('activity.missing')}
          </AppText>
        </View>
      </Screen>
    );
  }

  const space = spaces.find((item) => item.id === activity.spaceId);
  const shared = space?.type === 'shared';
  const nameFor = (userId?: string | null) => {
    if (!shared || !userId || userId === LOCAL_USER_ID) {
      return null;
    }
    return members.find((member) => member.userId === userId)?.name ?? null;
  };

  const reminder = activity.reminder;
  const subtitle = [
    activity.kind === 'did-i' ? t('newActivity.didIQuestion') : t('newActivity.lastTimeQuestion'),
    reminder?.enabled ? t('newActivity.reminderEveryDay', { time: reminder.time }) : null,
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <Screen scroll contentContainerClassName="pb-16">
      <Header
        showBack
        right={
          <HeaderIcon
            name="ellipsis-horizontal"
            label={t('activity.options')}
            onPress={() => setOptionsOpen(true)}
          />
        }
      />

      <View className="items-center pt-1">
        <ActivityIcon name={activity.iconName} color={activity.iconColor} size="lg" />
        <AppText variant="title" className="mt-4 text-center">
          {activity.title}
        </AppText>
        <AppText muted className="mt-1 text-center text-[14px]">
          {subtitle}
        </AppText>
      </View>

      <View className="mt-6">
        <ActivityDetailTabs value={tab} onChange={setTab} />
      </View>

      <View className="mt-6">
        {tab === 'overview' ? (
          <ActivityOverview
            activity={activity}
            last={history[0] ?? null}
            stats={stats}
            onComplete={() => {
              // The moment is saved first; details are an optional follow-up.
              const completion = markDone(activity.id);
              if (completion) {
                setDetailsFor(completion.id);
              }
            }}
          />
        ) : null}

        {tab === 'history' ? (
          history.length === 0 ? (
            <Card className="flex-row items-center py-3">
              <CloudMascot pose="calm" size="sm" decorative />
              <AppText muted className="ml-3 min-w-0 flex-1">
                {t('activity.emptyHistory')}
              </AppText>
            </Card>
          ) : (
            <View style={{ gap: 8 }}>
              {history.slice(0, visibleCount).map((completion) => (
                <ActivityHistoryItem
                  key={completion.id}
                  completion={completion}
                  byName={nameFor(completion.completedBy)}
                />
              ))}
              {history.length > visibleCount ? (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={t('activity.loadMore')}
                  onPress={() => setVisibleCount((count) => count + PAGE_SIZE)}
                >
                  <Card className="items-center py-3">
                    <AppText className="font-sans-semibold">{t('activity.loadMore')}</AppText>
                  </Card>
                </Pressable>
              ) : null}
            </View>
          )
        ) : null}

        {tab === 'reminders' ? (
          <Card className="flex-row items-center py-5">
            <View className="flex-1 pr-4">
              <AppText className="font-sans-semibold">
                {reminder?.enabled
                  ? t('newActivity.reminderEveryDay', { time: reminder.time })
                  : t('activity.reminderOff')}
              </AppText>
              <AppText variant="caption" className="mt-1">
                {reminder?.enabled ? t('newActivity.reminderTitle') : t('activity.reminderOffBody')}
              </AppText>
            </View>
            <Switch
              value={Boolean(reminder?.enabled)}
              onValueChange={(enabled) =>
                updateActivity(activity.id, {
                  reminder: { enabled, time: reminder?.time ?? '09:00' },
                })
              }
              accessibilityLabel={t('newActivity.remindA11y')}
            />
          </Card>
        ) : null}
      </View>

      <AddCompletionDetailsSheet
        visible={Boolean(detailsFor)}
        completionId={detailsFor}
        onSave={addDetails}
        onClose={() => setDetailsFor(null)}
      />

      <ActivityOptionsSheet
        visible={optionsOpen}
        onClose={() => setOptionsOpen(false)}
        onViewHistory={() => {
          setTab('history');
          setOptionsOpen(false);
        }}
        onEdit={() => {
          setOptionsOpen(false);
          router.push({ pathname: '/activity/edit', params: { id: activity.id } });
        }}
        onDelete={() => {
          deleteActivity(activity.id);
          setOptionsOpen(false);
          router.back();
        }}
      />
    </Screen>
  );
}
