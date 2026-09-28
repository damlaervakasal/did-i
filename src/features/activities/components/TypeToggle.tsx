import { Ionicons } from '@expo/vector-icons';
import { Pressable, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import type { ActivityKind } from '@/features/activities/types';
import { useT } from '@/i18n';
import { useThemeColors } from '@/theme/colors';
import { cx } from '@/utils/cx';

type TypeToggleProps = {
  value: ActivityKind;
  onChange: (value: ActivityKind) => void;
};

export function TypeToggle({ value, onChange }: TypeToggleProps) {
  const t = useT();
  const colors = useThemeColors();

  const options: Array<{ id: ActivityKind; label: string; icon: keyof typeof Ionicons.glyphMap }> = [
    { id: 'did-i', label: t('filters.didI'), icon: 'time-outline' },
    { id: 'last-time', label: t('filters.lastTime'), icon: 'time-outline' },
  ];

  return (
    <View className="h-[52px] flex-row rounded-full bg-input p-1">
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
              'h-full flex-1 flex-row items-center justify-center rounded-full px-3',
              selected ? 'bg-ink' : 'bg-surface',
            )}
          >
            {selected ? (
              <Ionicons
                name={option.icon}
                size={16}
                color={colors.text.inverse}
                style={{ marginRight: 6 }}
              />
            ) : null}
            <AppText
              className={cx(
                'font-sans-semibold text-[15px]',
                selected ? 'text-on-ink' : 'text-ink',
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
