import { useEffect, useMemo, useRef, useState } from 'react';
import { Modal, Pressable, ScrollView, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { IconButton } from '@/components/ui/IconButton';
import { useT } from '@/i18n';
import { useThemeColors } from '@/theme/colors';
import { cx } from '@/utils/cx';

/**
 * `ActivityReminder` is `{ enabled, time }` — a single daily time and nothing else, so
 * this sheet offers exactly that. Weekday sets, custom days and "if I haven't done this
 * in N days" would all be UI with nowhere to store their answer.
 */
const HOURS = Array.from({ length: 24 }, (_, i) => i);
/** Five-minute steps: fine enough for a daily nudge, short enough to scan. */
const MINUTES = Array.from({ length: 12 }, (_, i) => i * 5);
const ROW_HEIGHT = 44;
const COLUMN_HEIGHT = ROW_HEIGHT * 4;
const FALLBACK = { hour: 9, minute: 0 };

const pad = (value: number) => String(value).padStart(2, '0');

function parse(time: string | null) {
  if (!time) {
    return FALLBACK;
  }
  const [rawHour, rawMinute] = time.split(':');
  const hour = Number(rawHour);
  const minute = Number(rawMinute);
  if (!Number.isFinite(hour) || !Number.isFinite(minute)) {
    return FALLBACK;
  }
  // Snap a stored value onto the grid so it lands on a real row.
  return { hour, minute: Math.round(minute / 5) * 5 % 60 };
}

type Props = {
  visible: boolean;
  /** Currently chosen time, or null when no reminder is set. */
  value: string | null;
  onSelect: (time: string) => void;
  onRemove: () => void;
  onClose: () => void;
};

export function ReminderSheet({ visible, value, onSelect, onRemove, onClose }: Props) {
  const t = useT();
  const colors = useThemeColors();
  const insets = useSafeAreaInsets();
  const initial = useMemo(() => parse(value), [value]);
  const [hour, setHour] = useState(initial.hour);
  const [minute, setMinute] = useState(initial.minute);
  const hourRef = useRef<ScrollView>(null);
  const minuteRef = useRef<ScrollView>(null);

  // Reopening starts from whatever is saved, and scrolls that row into view rather than
  // leaving the user to hunt for it.
  useEffect(() => {
    if (!visible) {
      return;
    }
    const next = parse(value);
    setHour(next.hour);
    setMinute(next.minute);
    const centre = (index: number) => Math.max(0, index * ROW_HEIGHT - COLUMN_HEIGHT / 2 + ROW_HEIGHT / 2);
    hourRef.current?.scrollTo({ y: centre(next.hour), animated: false });
    minuteRef.current?.scrollTo({ y: centre(next.minute / 5), animated: false });
  }, [value, visible]);

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable className="flex-1 justify-end bg-overlay" onPress={onClose}>
        <Pressable
          className="overflow-hidden rounded-t-[28px] bg-surface px-5 pt-3"
          style={{ paddingBottom: Math.max(insets.bottom, 16) + 8 }}
          onPress={(event) => event.stopPropagation()}
        >
          <View className="mb-3 items-center">
            <View className="h-1.5 w-12 rounded-full bg-border" />
          </View>
          <View className="mb-1 flex-row items-center justify-between">
            <AppText variant="heading">{t('newActivity.reminderSheetTitle')}</AppText>
            <IconButton icon="close" label={t('common.close')} onPress={onClose} />
          </View>
          <AppText variant="caption">{t('newActivity.reminderFrequency')}</AppText>

          <View className="mt-5 items-center">
            <AppText className="font-display-bold text-[40px] leading-[46px]">
              {`${pad(hour)}:${pad(minute)}`}
            </AppText>
          </View>

          <AppText variant="label" className="mb-2 mt-4 text-ink-muted">
            {t('newActivity.reminderPickTime')}
          </AppText>
          <View className="flex-row rounded-3xl bg-input p-2" style={{ gap: 8 }}>
            <Column
              innerRef={hourRef}
              label={t('newActivity.reminderHour')}
              values={HOURS}
              selected={hour}
              onSelect={setHour}
            />
            <Column
              innerRef={minuteRef}
              label={t('newActivity.reminderMinute')}
              values={MINUTES}
              selected={minute}
              onSelect={setMinute}
            />
          </View>

          <Button
            label={t('newActivity.reminderSave')}
            variant="dark"
            className="mt-5"
            onPress={() => onSelect(`${pad(hour)}:${pad(minute)}`)}
          />

          {value !== null ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={t('newActivity.reminderRemove')}
              onPress={onRemove}
              className="mt-2 h-12 flex-row items-center justify-center rounded-2xl"
            >
              <Ionicons name="trash-outline" size={17} color={colors.semantic.error} />
              <AppText className="ml-2 font-sans-semibold text-error">
                {t('newActivity.reminderRemove')}
              </AppText>
            </Pressable>
          ) : null}
        </Pressable>
      </Pressable>
    </Modal>
  );
}

function Column({
  innerRef,
  label,
  values,
  selected,
  onSelect,
}: {
  innerRef: React.RefObject<ScrollView | null>;
  label: string;
  values: number[];
  selected: number;
  onSelect: (value: number) => void;
}) {
  const colors = useThemeColors();

  return (
    <View className="flex-1">
      <AppText variant="caption" className="mb-1 text-center">
        {label}
      </AppText>
      {/* Tap to choose rather than a snapping wheel: the target is unambiguous, it
          announces its own selected state, and it behaves the same on every platform. */}
      <ScrollView
        ref={innerRef}
        style={{ height: COLUMN_HEIGHT }}
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled
      >
        {values.map((item) => {
          const isSelected = item === selected;
          return (
            <Pressable
              key={item}
              accessibilityRole="radio"
              accessibilityState={{ selected: isSelected, checked: isSelected }}
              accessibilityLabel={pad(item)}
              onPress={() => onSelect(item)}
              className={cx('items-center justify-center rounded-2xl')}
              style={{
                height: ROW_HEIGHT,
                backgroundColor: isSelected ? colors.brand.lavender : 'transparent',
              }}
            >
              <AppText
                className={cx('text-[17px]', isSelected ? 'font-sans-bold' : 'font-sans-semibold')}
                muted={!isSelected}
              >
                {pad(item)}
              </AppText>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}
