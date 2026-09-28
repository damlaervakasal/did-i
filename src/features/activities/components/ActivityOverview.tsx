import { Image, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import type { Activity, Completion } from '@/features/activities/types';
import type { ActivityStats } from '@/features/activities/utils/completions';
import { useT } from '@/i18n';
import {
  formatHistoryStamp,
  formatMonthYear,
  formatRelativeDay,
  formatTime,
  isToday,
  parseIso,
} from '@/utils/dates';

type Props = {
  activity: Activity;
  last: Completion | null;
  stats: ActivityStats;
  onComplete: () => void;
};

function Stat({ value, unit, label }: { value: string; unit: string; label: string }) {
  return (
    <Card className="flex-1 items-center py-4">
      <AppText variant="title">{value}</AppText>
      <AppText variant="caption" className="mt-0.5">
        {unit}
      </AppText>
      <AppText variant="caption" className="mt-1 text-center">
        {label}
      </AppText>
    </Card>
  );
}

/** The headline answers the activity's own question; stats stay deliberately secondary. */
export function ActivityOverview({ activity, last, stats, onComplete }: Props) {
  const t = useT();
  const lastDate = last ? parseIso(last.completedAt) : null;
  const doneToday = Boolean(lastDate && isToday(lastDate));
  const isDidI = activity.kind === 'did-i';

  return (
    <View>
      {/* The state is carried by the heading below, not by a green card. */}
      <Card variant="surface" className="py-5">
        <AppText variant="caption">{isDidI ? t('activity.today') : t('activity.lastDone')}</AppText>
        <AppText variant="heading" className="mt-1">
          {isDidI
            ? doneToday && lastDate
              ? t('activity.doneAt', { time: formatTime(lastDate) })
              : t('activity.notDoneYet')
            : lastDate
              ? formatRelativeDay(lastDate)
              : t('activity.notYet')}
        </AppText>
        {!isDidI && lastDate ? (
          <AppText variant="caption" className="mt-1">
            {formatHistoryStamp(lastDate)}
          </AppText>
        ) : null}
      </Card>

      {!doneToday ? (
        <Button label={t('activity.iDidIt')} variant="dark" className="mt-4" onPress={onComplete} />
      ) : null}

      {/* The note describes the thing being tracked, so it sits with the activity
          rather than in History, which belongs to individual completions. */}
      {activity.note || activity.photoUri ? (
        <Card variant="surface" className="mt-4 flex-row items-start">
          {activity.photoUri ? (
            <Image
              source={{ uri: activity.photoUri }}
              resizeMode="cover"
              style={{ width: 64, height: 64, borderRadius: 16 }}
              accessibilityIgnoresInvertColors
            />
          ) : null}
          {activity.note ? (
            <AppText className={activity.photoUri ? 'ml-3 flex-1 text-[15px]' : 'flex-1 text-[15px]'}>
              {activity.note}
            </AppText>
          ) : null}
        </Card>
      ) : null}

      {stats.total > 0 ? (
        <View className="mt-6 flex-row" style={{ gap: 10 }}>
          <Stat
            value={String(stats.doneThisMonth)}
            unit={t('activity.statDone')}
            label={t('activity.statThisMonth')}
          />
          <Stat
            value={String(stats.streakDays)}
            unit={t('activity.statStreak')}
            label={t('activity.statStreakLabel')}
          />
          <Stat
            value={String(stats.total)}
            unit={t('activity.statTotal')}
            label={
              stats.firstCompletedAt
                ? t('activity.statSince', {
                    date: formatMonthYear(parseIso(stats.firstCompletedAt)),
                  })
                : ''
            }
          />
        </View>
      ) : null}
    </View>
  );
}
