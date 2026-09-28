import { memo } from 'react';
import { Pressable, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { cx } from '@/utils/cx';

type Props = {
  date: Date;
  dateKey: string;
  dots: number;
  selected: boolean;
  isToday: boolean;
  label: string;
  onSelect: (dateKey: string) => void;
};

export const CalendarDay = memo(function CalendarDay({
  date,
  dateKey,
  dots,
  selected,
  isToday,
  label,
  onSelect,
}: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={label}
      onPress={() => onSelect(dateKey)}
      className="h-11 flex-1 items-center justify-center"
    >
      <View
        className={cx(
          'h-9 w-9 items-center justify-center rounded-full',
          // Today keeps a ring; once selected the filled treatment takes over so the
          // two states never read as the same thing.
          selected ? 'bg-lavender' : isToday ? 'border border-accent' : undefined,
        )}
      >
        <AppText
          className={cx(
            'text-[14px]',
            selected ? 'font-sans-bold text-ink' : isToday ? 'font-sans-semibold' : 'font-sans',
          )}
        >
          {date.getDate()}
        </AppText>
      </View>
      <View className="mt-0.5 h-1.5 flex-row items-center" style={{ gap: 3 }}>
        {Array.from({ length: dots }).map((_, index) => (
          <View
            key={index}
            className={cx('h-1.5 w-1.5 rounded-full', selected ? 'bg-accent' : 'bg-ink')}
            style={selected ? undefined : { opacity: 0.45 }}
          />
        ))}
      </View>
    </Pressable>
  );
});
