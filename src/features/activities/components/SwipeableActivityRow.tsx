import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import { AppText } from '@/components/ui/AppText';
import { useT } from '@/i18n';
import { useThemeColors } from '@/theme/colors';

const ACTION_WIDTH = 88;
/** How far the row must travel before releasing snaps it open instead of shut. */
const OPEN_THRESHOLD = ACTION_WIDTH / 2;
const SPRING = { damping: 20, stiffness: 220, mass: 0.6 } as const;

type Props = {
  children: ReactNode;
  onEdit: () => void;
  onDelete: () => void;
};

/**
 * Follows the platform convention rather than inventing one: the destructive action
 * lives under a leftward swipe (trailing edge), the safe one under a rightward swipe
 * (leading edge) — the same way Mail, Reminders and most list apps behave.
 *
 * Built on `Gesture.Pan` rather than the library's Swipeable: the exported one is
 * deprecated and its leading-edge panel never opens under react-native-web, and the
 * replacement has no public entry point in 2.32. This uses only public API and behaves
 * the same on both platforms.
 *
 * Both actions stay reachable without swiping — the card still opens its options sheet
 * on long press — so this is a shortcut, never the only route.
 */
export function SwipeableActivityRow({ children, onEdit, onDelete }: Props) {
  const t = useT();
  const colors = useThemeColors();
  const offset = useSharedValue(0);
  const start = useSharedValue(0);

  const close = () => {
    offset.value = withSpring(0, SPRING);
  };

  const pan = Gesture.Pan()
    // Only claim the gesture once it is clearly horizontal, so the list still scrolls.
    .activeOffsetX([-14, 14])
    .failOffsetY([-10, 10])
    .onBegin(() => {
      start.value = offset.value;
    })
    .onUpdate((event) => {
      const next = start.value + event.translationX;
      offset.value = Math.max(-ACTION_WIDTH, Math.min(ACTION_WIDTH, next));
    })
    .onEnd(() => {
      const target =
        offset.value > OPEN_THRESHOLD
          ? ACTION_WIDTH
          : offset.value < -OPEN_THRESHOLD
            ? -ACTION_WIDTH
            : 0;
      offset.value = withSpring(target, SPRING);
    });

  const rowStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: offset.value }],
  }));

  // Each panel fades in with the drag, so a half-open row reads as half-open.
  const leftStyle = useAnimatedStyle(() => ({
    opacity: Math.max(0, Math.min(1, offset.value / ACTION_WIDTH)),
  }));
  const rightStyle = useAnimatedStyle(() => ({
    opacity: Math.max(0, Math.min(1, -offset.value / ACTION_WIDTH)),
  }));

  const run = (handler: () => void) => {
    offset.value = withSpring(0, SPRING, (finished) => {
      if (finished) {
        runOnJS(handler)();
      }
    });
  };

  const panel = (
    label: string,
    icon: keyof typeof Ionicons.glyphMap,
    background: string,
    foreground: string,
    onPress: () => void,
  ) => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={() => run(onPress)}
      className="flex-1 items-center justify-center rounded-[22px]"
      style={{ backgroundColor: background }}
    >
      <Ionicons name={icon} size={20} color={foreground} />
      <AppText className="mt-1 text-[11px] font-sans-semibold" style={{ color: foreground }}>
        {label}
      </AppText>
    </Pressable>
  );

  return (
    <View>
      {/* The panels sit behind the card and are revealed, not pushed in. */}
      <Animated.View
        pointerEvents="box-none"
        style={[
          { position: 'absolute', left: 0, top: 0, bottom: 0, width: ACTION_WIDTH },
          leftStyle,
        ]}
      >
        {panel(
          t('activity.edit'),
          'pencil-outline',
          colors.brand.lavender,
          colors.ink,
          onEdit,
        )}
      </Animated.View>
      <Animated.View
        pointerEvents="box-none"
        style={[
          { position: 'absolute', right: 0, top: 0, bottom: 0, width: ACTION_WIDTH },
          rightStyle,
        ]}
      >
        {panel(
          t('activity.delete'),
          'trash-outline',
          colors.semantic.error,
          colors.surface,
          onDelete,
        )}
      </Animated.View>

      <GestureDetector gesture={pan}>
        <Animated.View style={rowStyle}>{children}</Animated.View>
      </GestureDetector>
    </View>
  );
}
