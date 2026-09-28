import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { BottomTabBarProps } from 'expo-router/tabs';
import { Ionicons } from '@expo/vector-icons';

import { UiIcon } from '@/components/icons/UiIcon';
import { AppText } from '@/components/ui/AppText';
import { useT } from '@/i18n';
import { useShadows } from '@/theme/shadows';
import { useThemeColors } from '@/theme/colors';
import { cx } from '@/utils/cx';

const ICON_SIZE = 22;
const LABEL_GAP = 2;
const LABEL_LINE = 14;
const TAB_HEIGHT = 48;
const PLUS_SIZE = 56;
const PLUS_KEY = 'plus';
/** Gap between the floating plus and the bar it sits above (the `mb-3` below). */
const PLUS_GAP = 12;
const BAR_PAD_TOP = 8;

/**
 * How much room anything floating over a tab screen has to leave at the bottom to clear
 * the bar *and* the plus above it. Exported so overlays stay in step when the bar's
 * metrics change, instead of carrying a number that quietly goes stale.
 */
export function useTabBarClearance(): number {
  const insets = useSafeAreaInsets();
  return BAR_PAD_TOP + TAB_HEIGHT + Math.max(insets.bottom, 10) + PLUS_GAP + PLUS_SIZE;
}

const TAB_META: Record<
  string,
  {
    labelKey: 'tabs.home' | 'tabs.calendar' | 'tabs.me';
    icon: keyof typeof Ionicons.glyphMap;
    iconActive: keyof typeof Ionicons.glyphMap;
  }
> = {
  index: { labelKey: 'tabs.home', icon: 'home-outline', iconActive: 'home' },
  calendar: { labelKey: 'tabs.calendar', icon: 'calendar-outline', iconActive: 'calendar' },
  profile: { labelKey: 'tabs.me', icon: 'person-outline', iconActive: 'person' },
};

type TabBarProps = BottomTabBarProps & {
  onPlus: () => void;
  plusLabel: string;
};

export function TabBar({ state, descriptors, navigation, onPlus, plusLabel }: TabBarProps) {
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const shadows = useShadows();
  const t = useT();
  // NativeWind owns the `style` prop on className'd components, so Pressable's own
  // `style={({ pressed }) => ...}` never lands. Tracking the press ourselves keeps the
  // feedback in classes, where the rest of the component already lives.
  const [pressedKey, setPressedKey] = useState<string | null>(null);
  const plusPressed = pressedKey === PLUS_KEY;

  const renderTab = (route: (typeof state.routes)[number], index: number) => {
    const selected = state.index === index;
    const meta = TAB_META[route.name] ?? {
      labelKey: 'tabs.home' as const,
      icon: 'ellipse-outline' as const,
      iconActive: 'ellipse' as const,
    };
    const options = descriptors[route.key]?.options;
    const label = typeof options?.title === 'string' ? options.title : t(meta.labelKey);

    return (
      <Pressable
        key={route.key}
        accessibilityRole="tab"
        accessibilityState={{ selected }}
        accessibilityLabel={label}
        className={cx(
          'flex-1 items-center justify-center',
          pressedKey === route.key && 'opacity-50',
        )}
        style={{ height: TAB_HEIGHT }}
        onPressIn={() => setPressedKey(route.key)}
        onPressOut={() => setPressedKey(null)}
        onPress={() => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!selected && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        }}
      >
        {/* The glyph's line box is a shade taller than its size; the fixed box keeps every
            label on the same line whatever icon sits above it. */}
        <View style={{ height: ICON_SIZE }} className="justify-center">
          <Ionicons
            name={selected ? meta.iconActive : meta.icon}
            size={ICON_SIZE}
            color={selected ? colors.accent : colors.muted}
          />
        </View>
        <AppText
          className={cx(
            'text-[11px] font-sans-semibold',
            selected ? 'text-accent' : 'text-ink-muted',
          )}
          style={{ marginTop: LABEL_GAP, lineHeight: LABEL_LINE }}
        >
          {t(meta.labelKey)}
        </AppText>
      </Pressable>
    );
  };

  return (
    <View className="absolute bottom-0 left-0 right-0">
      {/* The plus floats clear of the bar rather than sitting in it, so `box-none` lets
          taps on the rest of this row reach the screen underneath. */}
      <View pointerEvents="box-none" className="mb-3 items-end px-5">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={plusLabel}
          // The one place the brand colour gets to be the button: lavender carries a
          // Plum Ink glyph (10.9:1), which the light lavender could never do with white.
          className="items-center justify-center rounded-full bg-lavender"
          style={[
            {
              width: PLUS_SIZE,
              height: PLUS_SIZE,
              // A raised button needs more than a fade to feel pressed; the tabs, flat in
              // the bar, stay with the plain opacity the rest of the app uses.
              transform: [{ scale: plusPressed ? 0.94 : 1 }],
              opacity: plusPressed ? 0.9 : 1,
            },
            shadows.floating,
          ]}
          onPressIn={() => setPressedKey(PLUS_KEY)}
          onPressOut={() => setPressedKey(null)}
          onPress={onPlus}
        >
          <UiIcon name="plus" size={26} color={colors.ink} />
        </Pressable>
      </View>

      <View
        className="flex-row items-center border-t border-border bg-surface"
        style={{ paddingTop: BAR_PAD_TOP, paddingBottom: Math.max(insets.bottom, 10) }}
      >
        {state.routes.map(renderTab)}
      </View>
    </View>
  );
}
