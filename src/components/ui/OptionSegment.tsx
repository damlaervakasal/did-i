import { Pressable, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { cx } from '@/utils/cx';

type Option<T extends string> = {
  id: T;
  label: string;
};

type OptionSegmentProps<T extends string> = {
  value: T;
  options: Array<Option<T>>;
  onChange: (value: T) => void;
};

export function OptionSegment<T extends string>({ value, options, onChange }: OptionSegmentProps<T>) {
  return (
    <View className="flex-row rounded-full bg-input p-1">
      {options.map((option) => {
        const selected = option.id === value;
        return (
          <Pressable
            key={option.id}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            accessibilityLabel={option.label}
            onPress={() => onChange(option.id)}
            className={cx(
              'h-10 min-w-[44px] flex-1 items-center justify-center rounded-full px-3',
              selected ? 'bg-ink' : 'bg-transparent',
            )}
          >
            <AppText
              className={cx(
                'font-sans-semibold text-sm',
                selected ? 'text-on-ink' : 'text-ink-muted',
              )}
            >
              {option.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}
