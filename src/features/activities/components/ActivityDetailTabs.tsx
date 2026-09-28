import { Pressable, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { useT } from '@/i18n';
import { cx } from '@/utils/cx';

export type DetailTab = 'overview' | 'history' | 'reminders';

type Props = {
  value: DetailTab;
  onChange: (tab: DetailTab) => void;
};

const TABS: Array<{ id: DetailTab; key: 'activity.overview' | 'activity.historyTab' | 'activity.remindersTab' }> = [
  { id: 'overview', key: 'activity.overview' },
  { id: 'history', key: 'activity.historyTab' },
  { id: 'reminders', key: 'activity.remindersTab' },
];

export function ActivityDetailTabs({ value, onChange }: Props) {
  const t = useT();
  return (
    <View className="flex-row rounded-full bg-input p-1">
      {TABS.map((tab) => {
        const selected = tab.id === value;
        return (
          <Pressable
            key={tab.id}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            accessibilityLabel={t(tab.key)}
            onPress={() => onChange(tab.id)}
            className={cx(
              'h-11 flex-1 items-center justify-center rounded-full',
              selected && 'bg-surface',
            )}
          >
            <AppText
              className={cx('text-[14px]', selected ? 'font-sans-bold' : 'font-sans text-ink-muted')}
            >
              {t(tab.key)}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}
