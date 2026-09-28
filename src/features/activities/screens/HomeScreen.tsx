import { useMemo, useState } from 'react';
import { Alert, View } from 'react-native';
import { router } from 'expo-router';

import { EmptyHomeState } from '@/components/home/EmptyHomeState';
import { HomeHeader } from '@/components/home/HomeHeader';
import { CloudMascot } from '@/components/mascot/CloudMascot';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { IconButton } from '@/components/ui/IconButton';
import { SearchBar } from '@/components/ui/SearchBar';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Screen } from '@/components/layout/Screen';
import { ActivityFilterSheet } from '@/features/activities/components/ActivityFilterSheet';
import { AddCompletionDetailsSheet } from '@/features/activities/components/AddCompletionDetailsSheet';
import { ActivityList } from '@/features/activities/components/ActivityList';
import { ActivityOptionsSheet } from '@/features/activities/components/ActivityOptionsSheet';
import { DoneCelebration } from '@/features/activities/components/DoneCelebration';
import { UndoToast } from '@/features/activities/components/UndoToast';
import { useActivityActions } from '@/features/activities/hooks/useActivityActions';
import type { Activity } from '@/features/activities/types';
import { useT } from '@/i18n';
import { SpaceSelector } from '@/features/spaces/components/SpaceSelector';
import { useActiveSpace } from '@/store/spaces-store';
import { useCompletionsStore } from '@/store/completions-store';
import { useUiStore } from '@/store/ui-store';
import { useThemeColors } from '@/theme/colors';
import { lastCompletedAt, lastCompletionFor } from '@/features/activities/utils/completions';
import { isToday } from '@/utils/dates';

export function HomeScreen() {
  const t = useT();
  const colors = useThemeColors();
  const homeFilter = useUiStore((state) => state.homeFilter);
  const setHomeFilter = useUiStore((state) => state.setHomeFilter);
  const showCompleted = useUiStore((state) => state.homeShowCompleted);
  const setShowCompleted = useUiStore((state) => state.setHomeShowCompleted);
  const setCreateSheetOpen = useUiStore((state) => state.setCreateSheetOpen);
  const {
    items,
    completions,
    celebration,
    toast,
    highlightedId,
    markDone,
    undo,
    deleteActivity,
    dismissCelebration,
  } = useActivityActions();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Activity | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [detailsFor, setDetailsFor] = useState<string | null>(null);
  const addDetails = useCompletionsStore((state) => state.addDetails);
  const activeSpace = useActiveSpace();
  // Home is one screen in many contexts: the active space decides what it shows.
  const spaceItems = useMemo(
    () => items.filter((item) => item.spaceId === activeSpace.id),
    [activeSpace.id, items],
  );
  const isEmpty = spaceItems.length === 0;

  const groups = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const matches = spaceItems.filter((item) => {
      const matchesFilter = homeFilter === 'all' || item.kind === homeFilter;
      const matchesQuery = !needle || item.title.toLowerCase().includes(needle);
      return matchesFilter && matchesQuery;
    });

    const done: Activity[] = [];
    const waiting: Activity[] = [];
    const aWhile: Activity[] = [];

    for (const item of matches) {
      const last = lastCompletedAt(completions, item.id);
      if (last && isToday(last)) {
        done.push(item);
      } else if (item.kind === 'did-i') {
        waiting.push(item);
      } else {
        aWhile.push(item);
      }
    }

    // Never-done first, then the ones sitting untouched the longest.
    aWhile.sort((left, right) => {
      const leftAt = lastCompletionFor(completions, left.id)?.completedAt;
      const rightAt = lastCompletionFor(completions, right.id)?.completedAt;
      if (!leftAt) {
        return rightAt ? -1 : 0;
      }
      if (!rightAt) {
        return 1;
      }
      return leftAt.localeCompare(rightAt);
    });

    return { done, waiting, aWhile, total: matches.length };
  }, [completions, homeFilter, query, spaceItems]);

  const listProps = {
    completions,
    highlightedId,
    onOpen: (activity: Activity) => router.push(`/activity/${activity.id}`),
    onComplete: (activity: Activity) => markDone(activity.id),
    onOptions: setSelected,
    onEdit: (activity: Activity) =>
      router.push({ pathname: '/activity/edit', params: { id: activity.id } }),
    // Swiping is quick, so deleting still asks — the same prompt the options sheet uses.
    onDelete: (activity: Activity) =>
      Alert.alert(t('activity.deleteTitle'), t('activity.deleteBody'), [
        { text: t('common.cancel'), style: 'cancel' },
        {
          text: t('activity.delete'),
          style: 'destructive',
          onPress: () => deleteActivity(activity.id),
        },
      ]),
  };

  const overlays = (
    <>
      <DoneCelebration
        visible={Boolean(celebration)}
        title={celebration?.title ?? ''}
        subtitle={celebration?.subtitle ?? ''}
        pose={celebration?.pose ?? 'happy'}
        onClose={dismissCelebration}
      />
      {toast ? (
        <UndoToast
          message={toast.message}
          timestamp={toast.timestamp}
          pose={toast.pose}
          onUndo={undo}
          onAddDetails={() => setDetailsFor(toast.completionId)}
        />
      ) : null}
      <AddCompletionDetailsSheet
        visible={Boolean(detailsFor)}
        completionId={detailsFor}
        onSave={addDetails}
        onClose={() => setDetailsFor(null)}
      />
      <ActivityOptionsSheet
        visible={Boolean(selected)}
        onClose={() => setSelected(null)}
        onViewHistory={() => {
          if (selected) {
            router.push(`/activity/${selected.id}`);
          }
          setSelected(null);
        }}
        onEdit={() => {
          if (selected) {
            router.push({ pathname: '/activity/edit', params: { id: selected.id } });
          }
          setSelected(null);
        }}
        onDelete={() => {
          if (selected) {
            deleteActivity(selected.id);
          }
          setSelected(null);
        }}
      />
    </>
  );

  if (isEmpty) {
    return (
      <View className="flex-1">
        <Screen edges={['top', 'left', 'right']} padded={false} contentContainerClassName="flex-1 px-5">
          <View className="pt-1">
            <SpaceSelector />
          </View>
          <HomeHeader />
          <EmptyHomeState onAdd={() => setCreateSheetOpen(true)} />
        </Screen>
        {overlays}
      </View>
    );
  }

  return (
    <View className="flex-1">
      <Screen scroll edges={['top', 'left', 'right']} contentContainerClassName="pb-36">
        <View className="pt-1">
          <SpaceSelector />
        </View>
        <HomeHeader />
        <SearchBar
          placeholder={t('home.search')}
          value={query}
          onChangeText={setQuery}
          containerClassName="mt-5"
        />

        <View className="mt-4 flex-row items-center">
          <AppText muted className="flex-1 pr-3 text-[15px]">
            {t('home.summary', { done: groups.done.length, waiting: groups.waiting.length })}
          </AppText>
          <IconButton
            icon="options-outline"
            label={t('home.filters')}
            size={20}
            color={colors.muted}
            onPress={() => setFiltersOpen(true)}
          />
        </View>

        {groups.total === 0 ? (
          <View className="mt-10 items-center">
            <CloudMascot pose="thinking" size="sm" />
            <AppText muted className="mt-3 text-center">
              {t('home.noMatches')}
            </AppText>
          </View>
        ) : null}

        {groups.waiting.length > 0 ? (
          <View className="mt-6">
            <SectionHeader title={t('home.sectionWaiting')} />
            <View className="mt-3">
              <ActivityList activities={groups.waiting} {...listProps} />
            </View>
          </View>
        ) : null}

        {/* Only a real finish is worth celebrating: with nothing done yet this would greet
            an untouched list — including never-done items below — with "all done". */}
        {groups.done.length > 0 && groups.waiting.length === 0 && homeFilter !== 'last-time' ? (
          <Card variant="lavender" className="mt-6 flex-row items-center py-3">
            <View className="min-w-0 flex-1 pr-3">
              <AppText className="font-sans-semibold">{t('home.allDoneTitle')}</AppText>
              <AppText variant="caption" className="mt-1">
                {t('home.allDoneBody')}
              </AppText>
            </View>
            <CloudMascot pose="love" size="sm" decorative />
          </Card>
        ) : null}

        {groups.aWhile.length > 0 ? (
          <View className="mt-7">
            <SectionHeader title={t('home.sectionAWhile')} />
            <View className="mt-3">
              <ActivityList activities={groups.aWhile} {...listProps} />
            </View>
          </View>
        ) : null}

        {showCompleted && groups.done.length > 0 ? (
          <View className="mt-7">
            <SectionHeader title={t('home.sectionDone')} />
            <View className="mt-3">
              <ActivityList activities={groups.done} {...listProps} />
            </View>
          </View>
        ) : null}
      </Screen>

      <ActivityFilterSheet
        visible={filtersOpen}
        filter={homeFilter}
        showCompleted={showCompleted}
        onChangeFilter={setHomeFilter}
        onChangeShowCompleted={setShowCompleted}
        onClose={() => setFiltersOpen(false)}
      />
      {overlays}
    </View>
  );
}
