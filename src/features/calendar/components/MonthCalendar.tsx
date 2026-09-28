import { useMemo } from 'react';
import { View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { IconButton } from '@/components/ui/IconButton';
import { CalendarDay } from '@/features/calendar/components/CalendarDay';
import { useT } from '@/i18n';
import { useThemeColors } from '@/theme/colors';
import { formatMonthYear, getMonthGrid, getWeekdays, isSameDay, toDateKey } from '@/utils/dates';

type Props = {
  month: Date;
  selectedKey: string;
  marks: Map<string, number>;
  onChangeMonth: (next: Date) => void;
  onSelect: (dateKey: string) => void;
};

const WEEK_STARTS_ON = 1 as const;

export function MonthCalendar({ month, selectedKey, marks, onChangeMonth, onSelect }: Props) {
  const t = useT();
  const colors = useThemeColors();
  const today = new Date();
  const cells = useMemo(() => getMonthGrid(month, WEEK_STARTS_ON), [month]);
  const weekdays = useMemo(() => getWeekdays(WEEK_STARTS_ON), []);
  const rows = useMemo(() => {
    const out: Array<Array<Date | null>> = [];
    for (let i = 0; i < cells.length; i += 7) {
      out.push(cells.slice(i, i + 7));
    }
    return out;
  }, [cells]);

  const shift = (amount: number) =>
    onChangeMonth(new Date(month.getFullYear(), month.getMonth() + amount, 1));

  return (
    <View>
      <View className="flex-row items-center justify-between">
        <AppText variant="title">{formatMonthYear(month)}</AppText>
        <View className="flex-row items-center">
          <IconButton
            icon="chevron-back"
            label={t('calendar.prevMonth')}
            size={18}
            color={colors.muted}
            onPress={() => shift(-1)}
          />
          <IconButton
            icon="chevron-forward"
            label={t('calendar.nextMonth')}
            size={18}
            color={colors.muted}
            onPress={() => shift(1)}
          />
        </View>
      </View>

      <View className="mt-3 flex-row">
        {weekdays.map((day) => (
          <AppText key={day} variant="caption" className="flex-1 text-center">
            {day}
          </AppText>
        ))}
      </View>

      <View className="mt-1">
        {rows.map((row, rowIndex) => (
          <View key={rowIndex} className="flex-row">
            {row.map((date, cellIndex) => {
              if (!date) {
                return <View key={`empty-${cellIndex}`} className="h-11 flex-1" />;
              }
              const key = toDateKey(date);
              const count = marks.get(key) ?? 0;
              return (
                <CalendarDay
                  key={key}
                  date={date}
                  dateKey={key}
                  dots={count}
                  selected={key === selectedKey}
                  isToday={isSameDay(date, today)}
                  label={
                    count > 0
                      ? t('calendar.dayA11y', { date: key, count })
                      : t('calendar.dayEmptyA11y', { date: key })
                  }
                  onSelect={onSelect}
                />
              );
            })}
          </View>
        ))}
      </View>
    </View>
  );
}
